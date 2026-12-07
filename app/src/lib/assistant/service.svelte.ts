/**
 * Service de l'assistant : relie les actions, les garde-fous, le journal et un fournisseur.
 * Rien ne part sans une action du candidat ; avant le premier envoi, et avant toute photo
 * (sauf réglage contraire), le service renvoie `confirmation` avec la liste exacte de ce qui partira.
 */
import type { Depot } from '$lib/donnees';
import { identifiant } from '$lib/outils/id';
import type { EnvoiAssistant, Exercice, PhotoCopie, ReglagesAssistant } from '$lib/types';
import { analyserReponse, filtrerConfusions } from './analyse';
import {
  NOMS_FOURNISSEURS,
  RAISONS_EN_ATTENTE,
  type ActionAssistant,
  type ContexteAction,
  type ElementEnvoye,
  type FournisseurActif,
  type OptionsEnvoi,
  type RaisonIndisponible,
  type ReponseAssistant,
  type RequeteIA,
  type Transport
} from './contrat';
import {
  conserverContexte,
  demandesARelancer,
  entreeJournal,
  jourDe,
  messageIndisponible,
  motifConfirmation,
  plafondAtteint,
  reponsesArrivees,
  TENTATIVES_MAX,
  type DemandeEnAttente,
  type MotifConfirmation
} from './garde-fous';
import { construireRequete, requeteEssai } from './prompts';

export type IssueDemande =
  | { statut: 'reponse'; reponse: ReponseAssistant; fournisseur: FournisseurActif; envoi: EnvoiAssistant }
  | { statut: 'confirmation'; motif: MotifConfirmation; fournisseur: FournisseurActif; elements: ElementEnvoye[] }
  | { statut: 'indisponible'; raison: RaisonIndisponible; message: string; peutAttendre: boolean; detail?: string };

export interface DependancesService {
  depot: () => Depot | null;
  reglages: () => ReglagesAssistant;
  /** Le transport d'un fournisseur ; `undefined` s'il n'est pas branché. */
  transport: (f: FournisseurActif) => Transport | undefined;
  /** Relit une activité par son id (file d'attente). */
  activite: (id: string) => Exercice | undefined;
  photos: (ids: string[]) => Promise<PhotoCopie[]>;
  /** Contexte complémentaire d'une activité (notions, confusions) pour relancer une demande gardée. */
  complements?: (a: Exercice) => Pick<ContexteAction, 'notions' | 'confusions'>;
  enLigne?: () => boolean;
  maintenant?: () => Date;
}

/** Le fournisseur choisi dans les réglages, s'il est branché dans cette version. */
export function fournisseurChoisi(r: Pick<ReglagesAssistant, 'fournisseur' | 'avertissementClaudeAccepte'>): FournisseurActif | undefined {
  if (r.fournisseur === 'chatgpt') return 'chatgpt';
  // Claude n'est actif qu'après l'écran d'avertissement accepté (docs/06 § 6.4).
  if (r.fournisseur === 'claude' && r.avertissementClaudeAccepte) return 'claude';
  return undefined;
}

export class ServiceAssistant {
  envois = $state.raw<EnvoiAssistant[]>([]);
  file = $state.raw<DemandeEnAttente[]>([]);
  /** Une demande est en route : on évite les doubles clics (une requête par action). */
  occupe = $state(false);
  private relanceEnCours = false;

  constructor(private d: DependancesService) {}

  private get maintenant() {
    return this.d.maintenant?.() ?? new Date();
  }

  async charger() {
    const depot = this.d.depot();
    if (!depot) return;
    this.envois = await depot.tous<EnvoiAssistant>('envois');
    this.file = await depot.tous<DemandeEnAttente>('assistant-attente');
  }

  /** Nombre de demandes parties aujourd'hui. */
  get envoisAujourdhui(): number {
    const j = jourDe(this.maintenant.toISOString());
    return this.envois.filter((e) => jourDe(e.instant) === j).length;
  }

  get enAttente(): DemandeEnAttente[] {
    return this.file.filter((d) => d.statut === 'en-attente');
  }

  reponsesPour(activiteId: string): DemandeEnAttente[] {
    return reponsesArrivees(this.file, activiteId);
  }

  /**
   * Demande une action. Sans `confirme`, renvoie `confirmation` si le candidat doit d'abord voir
   * ce qui part ; avec `confirme`, envoie.
   */
  async demander(action: ActionAssistant, ctx: ContexteAction, options: { confirme?: boolean } = {}): Promise<IssueDemande> {
    const fournisseur = fournisseurChoisi(this.d.reglages());
    if (!fournisseur) return this.indisponible('non-connecte', false);
    const requete = construireRequete(action, ctx);
    if (!options.confirme) {
      const motif = motifConfirmation(requete, this.d.reglages(), fournisseur, this.envois);
      if (motif) return { statut: 'confirmation', motif, fournisseur, elements: requete.elements };
    }
    return this.envoyer(fournisseur, requete, ctx.activite, ctx);
  }

  /**
   * Un message du panneau « Demander ». La requête est construite par `construireRequeteConversation`.
   * `nouvelles` : pièces pas encore acceptées dans ce fil ; s'il y en a (ou au premier envoi vers ce
   * fournisseur), le service renvoie `confirmation` avec la liste complète de ce qui part.
   */
  async converser(requete: RequeteIA, nouvelles: ElementEnvoye[], options: { confirme?: boolean } & OptionsEnvoi = {}): Promise<IssueDemande> {
    const fournisseur = fournisseurChoisi(this.d.reglages());
    if (!fournisseur) return this.indisponible('non-connecte', false);
    if (!options.confirme) {
      const motif = motifConfirmation(requete, this.d.reglages(), fournisseur, this.envois) ?? (nouvelles.length ? 'conversation' : undefined);
      if (motif) return { statut: 'confirmation', motif, fournisseur, elements: requete.elements };
    }
    return this.envoyer(fournisseur, requete, undefined, undefined, undefined, { surMorceau: options.surMorceau });
  }

  /** Une demande d'essai, sans donnée personnelle, pour vérifier une connexion. */
  async essayer(fournisseur: FournisseurActif): Promise<IssueDemande> {
    return this.envoyer(fournisseur, requeteEssai(), undefined, undefined, 'essai');
  }

  private indisponible(raison: RaisonIndisponible, peutAttendre: boolean, fournisseur?: FournisseurActif, detail?: string): IssueDemande {
    return {
      statut: 'indisponible',
      raison,
      message: messageIndisponible(raison, fournisseur ? NOMS_FOURNISSEURS[fournisseur] : undefined),
      peutAttendre,
      detail
    };
  }

  private async envoyer(
    fournisseur: FournisseurActif,
    requete: RequeteIA,
    activite?: Exercice,
    ctx?: ContexteAction,
    actionJournal?: string,
    optionsEnvoi?: OptionsEnvoi
  ): Promise<IssueDemande> {
    const transport = this.d.transport(fournisseur);
    if (!transport) return this.indisponible('non-connecte', false, fournisseur);
    if (this.d.enLigne && !this.d.enLigne()) return this.indisponible('hors-ligne', !!ctx, fournisseur);
    const jour = jourDe(this.maintenant.toISOString());
    if (plafondAtteint(this.envois, jour, this.d.reglages().plafondQuotidien)) return this.indisponible('plafond', !!ctx, fournisseur);
    if (this.occupe) return this.indisponible('erreur', false, fournisseur, 'Une demande est déjà en cours.');

    this.occupe = true;
    try {
      const res = await transport.envoyer(requete, optionsEnvoi);
      if (!res.ok && (res.raison === 'hors-ligne' || res.raison === 'non-connecte')) {
        // Rien n'est parti : pas d'entrée au journal.
        return this.indisponible(res.raison, res.raison === 'hors-ligne' && !!ctx, fournisseur, res.message);
      }
      const envoi = entreeJournal(
        { action: (actionJournal ?? requete.action) as ActionAssistant, elements: requete.elements },
        fournisseur,
        this.maintenant.toISOString(),
        identifiant('envoi'),
        activite?.id
      );
      if (!res.ok) {
        await this.journaliser({ ...envoi, statut: 'echec', detail: messageIndisponible(res.raison) });
        return this.indisponible(res.raison, RAISONS_EN_ATTENTE.includes(res.raison) && !!ctx, fournisseur, res.message);
      }
      const analyse = analyserReponse(requete.action, res.texte, activite);
      if (!analyse.ok) {
        await this.journaliser({ ...envoi, statut: 'echec', detail: `Réponse écartée : ${analyse.raison}` });
        return this.indisponible('reponse-illisible', false, fournisseur, analyse.raison);
      }
      let reponse = analyse.valeur;
      if (reponse.action === 'corriger') {
        const connues = (ctx?.confusions ?? []).map((c) => c.id);
        reponse = { ...reponse, retour: { ...reponse.retour, confusions: filtrerConfusions(reponse.retour.confusions, connues) } };
      }
      const ok = { ...envoi, statut: 'repondu' as const };
      await this.journaliser(ok);
      return { statut: 'reponse', reponse, fournisseur, envoi: ok };
    } finally {
      this.occupe = false;
    }
  }

  private async journaliser(e: EnvoiAssistant) {
    this.envois = [...this.envois, e];
    await this.d.depot()?.ecrire('envois', e.id, e);
  }

  /* -------------------------------- File d'attente -------------------------------- */

  /** Garde une demande pour plus tard (§ 6.7) ; elle partira au retour de la connexion. */
  async mettreEnAttente(action: ActionAssistant, ctx: ContexteAction, raison: RaisonIndisponible): Promise<DemandeEnAttente | undefined> {
    const fournisseur = fournisseurChoisi(this.d.reglages());
    if (!fournisseur) return undefined;
    const demande: DemandeEnAttente = {
      id: identifiant('attente'),
      creeLe: this.maintenant.toISOString(),
      action,
      fournisseur,
      contexte: conserverContexte(ctx),
      raison,
      statut: 'en-attente',
      tentatives: 0
    };
    await this.majDemande(demande);
    return demande;
  }

  async retirer(id: string) {
    this.file = this.file.filter((d) => d.id !== id);
    await this.d.depot()?.supprimer('assistant-attente', id);
  }

  private async majDemande(d: DemandeEnAttente) {
    this.file = [...this.file.filter((x) => x.id !== d.id), d];
    await this.d.depot()?.ecrire('assistant-attente', d.id, d);
  }

  /**
   * Relance les demandes gardées. Les photos ont déjà été confirmées au moment de la mise en attente :
   * on n'en redemande pas la confirmation. S'arrête au premier échec de connexion.
   */
  async relancerFile(): Promise<number> {
    if (this.relanceEnCours) return 0;
    this.relanceEnCours = true;
    let traitees = 0;
    try {
      for (const d of demandesARelancer(this.file)) {
        const activite = this.d.activite(d.contexte.activiteId);
        if (!activite) {
          await this.majDemande({ ...d, statut: 'abandonnee', detail: "L'exercice n'existe plus." });
          continue;
        }
        const photos = d.contexte.photos?.length ? await this.d.photos(d.contexte.photos) : undefined;
        const ctx: ContexteAction = { ...d.contexte, activite, photos, ...this.d.complements?.(activite) };
        if (!fournisseurChoisi(this.d.reglages())) break;
        const issue = await this.demander(d.action, ctx, { confirme: true });
        if (issue.statut === 'reponse') {
          await this.majDemande({ ...d, statut: 'repondue', reponse: issue.reponse, reponduLe: this.maintenant.toISOString(), tentatives: d.tentatives + 1 });
          traitees++;
          continue;
        }
        if (issue.statut === 'indisponible') {
          const tentatives = d.tentatives + 1;
          const garder = issue.peutAttendre && tentatives < TENTATIVES_MAX;
          await this.majDemande({ ...d, tentatives, raison: issue.raison, detail: issue.message, statut: garder ? 'en-attente' : 'abandonnee' });
          // Toujours hors ligne ou plafond atteint : inutile d'essayer les suivantes.
          if (issue.raison === 'hors-ligne' || issue.raison === 'plafond' || issue.raison === 'quota') break;
        }
      }
    } finally {
      this.relanceEnCours = false;
    }
    return traitees;
  }
}
