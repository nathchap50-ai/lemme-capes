/**
 * État global de l'app (Svelte 5). Seul point qui relie données, moteur et interface :
 * les écrans lisent `app.*` et appellent ses méthodes, jamais le dépôt directement.
 */
import { contenus } from '$lib/contenus';
import { completerReglages, ouvrirDepot, reglagesParDefaut, type Depot } from '$lib/donnees';
import {
  ajusterSeance,
  alternativesTheme,
  apercuChemins,
  calculerPlan,
  cheminsDisponibles,
  idCheminPrincipal,
  jourDeSeanceDatee,
  lireIdSeance,
  seanceSuivante,
  calculerProgression,
  noteDepuisTentative,
  optionsRevision,
  profilActif,
  regularite,
  reviser,
  suggestionsLibres,
  type EntreeMoteur,
  type NoteRevision
} from '$lib/moteur';
import type { AjustementsSeance, AvancementSeance, BaseContenus, Conversation, DocumentPerso, EnregistrementOral, ErreurCarnet, EtatMemoire, Jour, PhotoCopie, Plan, Reglages, SeancePrevue, SerieLibre, Signalement, SujetChrono, Tentative } from '$lib/types';
import { lireSauvegarde, preparerSauvegarde } from '$lib/donnees/sauvegarde';
import { ecrireCopieDuJour, INTERVALLE_COPIE_MS, rappelSauvegarde, restaurerFichiers, type SauvegardeChoisie } from '$lib/donnees/copies';
import { ajouterJours, ecartJours, jourLocal } from '$lib/outils/dates';
import { identifiant } from '$lib/outils/id';

/** Jour forcé pour les essais : `?jour=2027-01-10` dans l'URL ou `localStorage['lemme:jour']`. */
function jourForce(): Jour | undefined {
  if (typeof window === 'undefined') return undefined;
  const p = new URLSearchParams(window.location.search).get('jour') ?? localStorage.getItem('lemme:jour');
  return p && /^\d{4}-\d{2}-\d{2}$/.test(p) ? p : undefined;
}

export class EtatApp {
  readonly base: BaseContenus = contenus();
  depot: Depot | null = null;

  pret = $state(false);
  erreurChargement = $state<string | null>(null);
  aujourdhui = $state<Jour>(jourLocal());
  reglages = $state<Reglages>(reglagesParDefaut(jourLocal()));
  tentatives = $state.raw<Tentative[]>([]);
  memoire = $state.raw<Record<string, EtatMemoire>>({});
  erreurs = $state.raw<ErreurCarnet[]>([]);
  /** Séances commencées (collection `seances`), par id de séance : pause, reprise, fin. */
  avancements = $state.raw<Record<string, AvancementSeance>>({});
  /** Ajustements de séance choisis sur l'accueil, par id de séance (collection `seances-ajustees`). */
  ajustements = $state.raw<Record<string, AjustementsSeance>>({});
  /** Sujets officiels traités en conditions réelles (collection `sujets`), par id. */
  sujets = $state.raw<Record<string, SujetChrono>>({});
  /** Séries d'entraînement libre, en cours ou terminées (collection `series`), par id. */
  series = $state.raw<Record<string, SerieLibre>>({});
  /** Conversations avec l'assistant (panneau « Demander »), par id. */
  conversations = $state.raw<Record<string, Conversation>>({});
  /** Contenus signalés par le candidat (bouton « Signaler »), du plus récent au plus ancien. */
  signalements = $state.raw<Signalement[]>([]);
  /** Enregistrements de l'oral gardés à la demande, du plus récent au plus ancien. */
  enregistrements = $state.raw<EnregistrementOral[]>([]);
  /** Documents personnels (« Mes documents »), du plus récent au plus ancien. */
  documents = $state.raw<DocumentPerso[]>([]);
  /** Dernière copie automatique (ISO) et état du dossier externe, pour Réglages › Mes données. */
  copie = $state<{ derniere?: string; erreurExterne?: string; erreur?: string }>({});
  private derniereCopieEcrite: string | undefined;
  /** Dernière ouverture avant celle-ci : sert aux animations « une fois par jour » et au retour d'absence. */
  ouverturePrecedente = $state<Jour | undefined>(undefined);

  entree: EntreeMoteur = $derived({
    base: this.base,
    reglages: this.reglages,
    tentatives: this.tentatives,
    memoire: this.memoire,
    erreurs: this.erreurs,
    aujourdhui: this.aujourdhui,
    statutsSeances: Object.fromEntries(Object.values(this.avancements).map((a) => [a.id, a.statut])),
    // Début et fin réels des séances : ils ordonnent les séances enchaînées le même jour.
    horairesSeances: Object.fromEntries(
      Object.values(this.avancements).map((a) => [a.id, { debut: a.commenceeLe, jour: a.jour, ...(a.termineeLe ? { fin: a.termineeLe } : {}) }])
    )
  });
  profil = $derived(profilActif(this.base, this.reglages));
  /** Plan du chemin principal. */
  plan = $derived(calculerPlan(this.entree));
  /** Id du chemin principal effectif. */
  cheminPrincipal = $derived(idCheminPrincipal(this.base, this.reglages));
  /** Chemins proposés pour le concours choisi. */
  cheminsProposes = $derived(cheminsDisponibles(this.base, this.reglages));
  /** Tous les chemins avec leur avancement (calculé à la demande : l'accueil seulement). */
  chemins = $derived(apercuChemins(this.entree, this.plan));
  /** La prochaine séance du chemin principal, avant tout ajustement (disponible tout de suite). */
  seancePrevue = $derived(this.plan.prochaine ?? null);
  /** La prochaine séance, avec les ajustements choisis (raccourcie, autre thème). */
  seance = $derived(this.seancePrevue ? this.appliquerAjustements(this.seancePrevue) : null);
  /** Thèmes proposés par « Changer de thème » pour la prochaine séance. */
  alternatives = $derived(this.seancePrevue ? alternativesTheme(this.entree, this.plan, this.seancePrevue) : []);
  progression = $derived(calculerProgression(this.entree));
  suggestions = $derived(suggestionsLibres(this.entree));
  joursAvantEcrits = $derived(this.profil ? ecartJours(this.aujourdhui, this.profil.dateEcrits) : 0);
  /**
   * La prochaine séance a-t-elle été terminée ? Si un avancement existe, il fait foi
   * (une séance commencée puis mise en pause n'est pas faite) ; sinon, une tentative suffit.
   * Une séance finie laisse aussitôt place à la suivante : c'est surtout un garde-fou.
   */
  seanceFaite = $derived.by(() => {
    if (!this.seance) return false;
    const a = this.avancements[this.seance.id];
    if (a) return a.statut === 'terminee';
    return this.tentatives.some((t) => t.seanceId === this.seance!.id);
  });
  /** Séances terminées aujourd'hui (tous chemins), de la plus ancienne à la plus récente. */
  faitesAujourdhui = $derived(
    Object.values(this.avancements)
      .filter((a) => a.statut === 'terminee' && a.jour === this.aujourdhui)
      .sort((a, b) => (a.termineeLe ?? '').localeCompare(b.termineeLe ?? ''))
  );

  /** Plans des autres chemins, recalculés seulement quand l'entrée change. */
  private plansChemins = new WeakMap<EntreeMoteur, Map<string, Plan>>();

  /** Plan d'un chemin du profil (le principal si `id` est absent ou est le principal). */
  planDuChemin(id?: string): Plan {
    if (!id || id === this.cheminPrincipal) return this.plan;
    let parChemin = this.plansChemins.get(this.entree);
    if (!parChemin) this.plansChemins.set(this.entree, (parChemin = new Map()));
    let p = parChemin.get(id);
    if (!p) parChemin.set(id, (p = calculerPlan({ ...this.entree, chemin: id })));
    return p;
  }

  /** Chemin d'une séance d'après son id (une séance datée d'avant les chemins appartient au chemin par défaut). */
  cheminDeSeance(id: string): string | undefined {
    if (jourDeSeanceDatee(id)) return this.cheminsProposes[0]?.id;
    return lireIdSeance(id)?.chemin;
  }

  /** Passe à un autre chemin principal : il reprend là où il en était. */
  async changerChemin(id: string) {
    if (id === this.cheminPrincipal || !this.cheminsProposes.some((c) => c.id === id)) return;
    await this.majReglages({ cheminPrincipal: id });
  }

  /** Séance qui suit `id` dans son chemin (bouton « Continuer : séance N+1 »), avec ses ajustements. */
  seanceApres(id: string): SeancePrevue | null {
    const s = seanceSuivante(this.planDuChemin(this.cheminDeSeance(id)), id);
    return s ? this.appliquerAjustements(s) : null;
  }

  regularite(semaines = 12) {
    return regularite(this.entree, semaines);
  }

  async demarrer(depot?: Depot) {
    try {
      this.aujourdhui = jourForce() ?? jourLocal();
      this.depot = depot ?? (await ouvrirDepot());
      await this.charger();
      this.ouverturePrecedente = this.reglages.derniereOuverture;
      if (this.reglages.derniereOuverture !== this.aujourdhui) await this.majReglages({ derniereOuverture: this.aujourdhui });
      this.surveillerMinuit();
      this.pret = true;
      this.programmerCopies();
    } catch (e) {
      console.error(e);
      this.erreurChargement = (e as Error).message ?? String(e);
    }
  }

  /** Lit toutes les données du candidat depuis le dépôt. */
  private async charger() {
    if (!this.depot) return;
    const r = await this.depot.lire<Partial<Reglages>>('reglages', 'courant');
    this.reglages = r ? completerReglages(r, this.aujourdhui) : reglagesParDefaut(this.aujourdhui);
    this.tentatives = (await this.depot.tous<Tentative>('tentatives')).sort((a, b) => a.instant.localeCompare(b.instant));
    this.memoire = Object.fromEntries((await this.depot.tous<EtatMemoire>('memoire')).map((m) => [m.id, m]));
    this.erreurs = await this.depot.tous<ErreurCarnet>('erreurs');
    this.ajustements = Object.fromEntries((await this.depot.tous<AjustementsSeance>('seances-ajustees')).map((a) => [a.seanceId, a]));
    this.avancements = Object.fromEntries((await this.depot.tous<AvancementSeance>('seances')).map((a) => [a.id, a]));
    this.sujets = Object.fromEntries((await this.depot.tous<SujetChrono>('sujets')).map((s) => [s.id, s]));
    this.series = Object.fromEntries((await this.depot.tous<SerieLibre>('series')).map((x) => [x.id, x]));
    this.conversations = Object.fromEntries((await this.depot.tous<Conversation>('conversations')).map((c) => [c.id, c]));
    this.signalements = (await this.depot.tous<Signalement>('signalements')).sort((a, b) => b.creeLe.localeCompare(a.creeLe));
    this.enregistrements = (await this.depot.tous<EnregistrementOral>('enregistrements')).sort((a, b) => b.creeLe.localeCompare(a.creeLe));
    this.documents = (await this.depot.tous<DocumentPerso>('documents')).sort((a, b) => b.ajouteLe.localeCompare(a.ajouteLe));
  }

  /** Passe au jour suivant si l'app reste ouverte après minuit. */
  private surveillerMinuit() {
    if (typeof window === 'undefined' || jourForce()) return;
    setInterval(() => {
      const j = jourLocal();
      if (j !== this.aujourdhui) this.aujourdhui = j;
    }, 60_000);
  }

  /** Copie automatique au lancement, toutes les 20 minutes, et quand la fenêtre passe en arrière-plan. */
  private programmerCopies() {
    if (typeof window === 'undefined') return;
    void this.copieAutomatique();
    setInterval(() => void this.copieAutomatique(), INTERVALLE_COPIE_MS);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') void this.copieAutomatique();
    });
  }

  /**
   * Écrit la copie du jour (et dans le dossier externe s'il est choisi). Rien n'est écrit si les données
   * n'ont pas changé depuis la dernière copie. Ne lève jamais d'exception : l'état est dans `copie`.
   */
  async copieAutomatique(force = false) {
    if (!this.depot) return;
    try {
      const donnees = await this.exporterDonnees(false);
      if (!force && donnees === this.derniereCopieEcrite) return;
      const dossier = this.reglages.sauvegarde?.dossierExterne;
      const issue = await ecrireCopieDuJour(this.aujourdhui, donnees, dossier);
      if (!issue) return;
      this.derniereCopieEcrite = donnees;
      this.copie = { derniere: new Date().toISOString(), erreurExterne: issue.erreurExterne ?? undefined };
      // Une fois par jour au plus, on note la copie mise à l'abri (le réglage modifie lui-même les données).
      const derniere = this.reglages.sauvegarde?.derniereHorsOrdinateur;
      if (issue.externe && derniere?.slice(0, 10) !== this.aujourdhui) await this.noterSauvegardeHorsOrdinateur();
    } catch (e) {
      this.copie = { ...this.copie, erreur: (e as Error).message ?? String(e) };
    }
  }

  /** Note qu'une sauvegarde vient d'être mise hors du dossier de l'app (fichier enregistré, dossier externe). */
  async noterSauvegardeHorsOrdinateur() {
    await this.majReglages({ sauvegarde: { ...this.reglages.sauvegarde, derniereHorsOrdinateur: new Date().toISOString() } });
  }

  /** Faut-il rappeler de mettre une sauvegarde à l'abri (pas de dossier externe, rien depuis 14 jours) ? */
  get rappelerSauvegarde(): boolean {
    return rappelSauvegarde(this.reglages.sauvegarde, this.aujourdhui, this.tentatives[0]?.jour);
  }

  async majReglages(modifs: Partial<Reglages>) {
    this.reglages = { ...this.reglages, ...modifs };
    await this.depot?.ecrire('reglages', 'courant', $state.snapshot(this.reglages));
  }

  /**
   * Enregistre une tentative et met à jour la mémoire de la notion principale.
   * `reviserNotion: false` pour une flashcard : la carte a sa propre mémoire (`reviserElement`),
   * et réviser la notion à chaque carte la compterait plusieurs fois le même jour.
   */
  async enregistrerTentative(
    t: Omit<Tentative, 'id' | 'instant' | 'jour' | 'delaiJours'> & Partial<Pick<Tentative, 'id'>>,
    options: { reviserNotion?: boolean } = {}
  ) {
    const derniere = this.tentatives.filter((x) => x.notions.some((n) => t.notions.includes(n))).at(-1);
    const complete: Tentative = {
      ...t,
      id: t.id ?? identifiant('t'),
      jour: this.aujourdhui,
      instant: new Date().toISOString(),
      delaiJours: derniere ? ecartJours(derniere.jour, this.aujourdhui) : null
    };
    this.tentatives = [...this.tentatives, complete];
    await this.depot?.ecrire('tentatives', complete.id, complete);
    if (complete.notions[0] && t.contexte !== 'sujet-chrono' && options.reviserNotion !== false) {
      await this.reviserElement(`notion:${complete.notions[0]}`, noteDepuisTentative(complete));
    }
    return complete;
  }

  /** Révision d'une carte ou d'une notion (FSRS). */
  async reviserElement(id: string, note: NoteRevision) {
    // Rétention selon la charge, et aucune échéance après le dernier jour planifié (retour en phase Sujets).
    const m = reviser(this.memoire[id], id, note, this.aujourdhui, optionsRevision(this.entree));
    this.memoire = { ...this.memoire, [id]: m };
    await this.depot?.ecrire('memoire', id, m);
    return m;
  }

  async enregistrerErreur(e: Omit<ErreurCarnet, 'id' | 'creeLe' | 'tentatives' | 'statut'>) {
    const erreur: ErreurCarnet = {
      ...e,
      id: identifiant('e'),
      creeLe: this.aujourdhui,
      tentatives: [e.tentativeId],
      statut: 'active',
      retenterLe: e.retenterLe ?? ajouterJours(this.aujourdhui, 3)
    };
    this.erreurs = [...this.erreurs, erreur];
    await this.depot?.ecrire('erreurs', erreur.id, erreur);
    return erreur;
  }

  async majErreur(id: string, modifs: Partial<ErreurCarnet>) {
    const e = this.erreurs.find((x) => x.id === id);
    if (!e) return;
    const maj = { ...e, ...modifs };
    this.erreurs = this.erreurs.map((x) => (x.id === id ? maj : x));
    await this.depot?.ecrire('erreurs', id, maj);
  }

  /** Enregistre l'avancement d'une séance (pause, reprise, fin). */
  async enregistrerAvancement(a: AvancementSeance) {
    const copie = $state.snapshot(a) as AvancementSeance;
    this.avancements = { ...this.avancements, [a.id]: copie };
    await this.depot?.ecrire('seances', a.id, copie);
  }

  /** Enregistre (ou met à jour) des photos de copie. Les fichiers sont déjà copiés dans le dossier de l'app. */
  async enregistrerPhotos(photos: PhotoCopie[]) {
    if (!photos.length) return;
    await this.depot?.ecrireLot('photos', photos.map((p) => ({ id: p.id, valeur: p })));
  }

  async lirePhotos(ids: string[]): Promise<PhotoCopie[]> {
    if (!this.depot) return [];
    const res = await Promise.all(ids.map((id) => this.depot!.lire<PhotoCopie>('photos', id)));
    return res.filter((p): p is PhotoCopie => !!p).sort((a, b) => a.ordre - b.ordre);
  }

  async supprimerPhoto(id: string) {
    await this.depot?.supprimer('photos', id);
  }

  /** Ajoute ou met à jour un document personnel (le fichier est déjà copié dans le dossier de l'app). */
  async enregistrerDocument(d: DocumentPerso) {
    this.documents = [d, ...this.documents.filter((x) => x.id !== d.id)].sort((a, b) => b.ajouteLe.localeCompare(a.ajouteLe));
    await this.depot?.ecrire('documents', d.id, d);
  }

  async supprimerDocument(id: string) {
    this.documents = this.documents.filter((x) => x.id !== id);
    await this.depot?.supprimer('documents', id);
  }

  /** Documents reliés à une notion. */
  documentsDe(notion: string): DocumentPerso[] {
    return this.documents.filter((d) => d.notions.includes(notion));
  }

  /** Sujets commencés en conditions réelles et pas encore terminés, du plus récent au plus ancien. */
  get sujetsEnSuspens(): SujetChrono[] {
    return Object.values(this.sujets)
      .filter((s) => s.etape !== 'terminee')
      .sort((a, b) => (b.vuLe ?? b.commenceLe).localeCompare(a.vuLe ?? a.commenceLe));
  }

  /** Enregistre l'état d'un sujet en conditions réelles (début, pause, reprise, copie, bilan). */
  async enregistrerSujet(s: SujetChrono) {
    const copie = $state.snapshot(s) as SujetChrono;
    this.sujets = { ...this.sujets, [s.id]: copie };
    await this.depot?.ecrire('sujets', s.id, copie);
  }

  /** Abandonne un sujet en suspens (rien n'est enregistré dans la progression). */
  async supprimerSujet(id: string) {
    const suite = { ...this.sujets };
    delete suite[id];
    this.sujets = suite;
    await this.depot?.supprimer('sujets', id);
  }

  /** Enregistre une série d'entraînement libre (début, avancement, brouillon, fin). */
  async enregistrerSerie(serie: SerieLibre) {
    const copie = $state.snapshot(serie) as SerieLibre;
    this.series = { ...this.series, [serie.id]: copie };
    await this.depot?.ecrire('series', serie.id, copie);
  }

  /** Retire une série (en cours abandonnée, ou effacée de l'historique). Les tentatives restent dans la progression. */
  async supprimerSerie(id: string) {
    const suite = { ...this.series };
    delete suite[id];
    this.series = suite;
    await this.depot?.supprimer('series', id);
  }

  async enregistrerConversation(c: Conversation) {
    const copie = $state.snapshot(c) as Conversation;
    this.conversations = { ...this.conversations, [c.id]: copie };
    await this.depot?.ecrire('conversations', c.id, copie);
  }

  async supprimerConversation(id: string) {
    const suite = { ...this.conversations };
    delete suite[id];
    this.conversations = suite;
    await this.depot?.supprimer('conversations', id);
  }

  /** Garde un signalement sur l'ordinateur. Rien n'est envoyé. */
  async enregistrerSignalement(sig: Signalement) {
    this.signalements = [sig, ...this.signalements.filter((x) => x.id !== sig.id)];
    await this.depot?.ecrire('signalements', sig.id, sig);
  }

  async supprimerSignalement(id: string) {
    this.signalements = this.signalements.filter((x) => x.id !== id);
    await this.depot?.supprimer('signalements', id);
  }

  /** Garde un enregistrement de l'oral (le fichier est déjà écrit dans `oral/`). */
  async ajouterEnregistrement(e: EnregistrementOral) {
    this.enregistrements = [e, ...this.enregistrements.filter((x) => x.id !== e.id)];
    await this.depot?.ecrire('enregistrements', e.id, e);
  }

  async supprimerEnregistrement(id: string) {
    this.enregistrements = this.enregistrements.filter((x) => x.id !== id);
    await this.depot?.supprimer('enregistrements', id);
  }

  /** Applique à une séance prévue les ajustements enregistrés pour elle (thème, puis durée). */
  private appliquerAjustements(s: SeancePrevue): SeancePrevue {
    const a = this.ajustements[s.id];
    if (!a) return s;
    let res = s;
    if (a.theme) res = ajusterSeance(this.entree, res, { type: 'changer-theme', notion: a.theme });
    if (a.minutes && a.minutes < res.minutes) res = ajusterSeance(this.entree, res, { type: 'raccourcir', minutes: a.minutes });
    return res;
  }

  /**
   * Une séance du plan par son id, avec ses ajustements du jour.
   * À utiliser par le lecteur de séance pour jouer la version raccourcie ou au thème changé.
   */
  seancePourId(id: string): SeancePrevue | undefined {
    const chercher = (p: Plan) => (p.suite ?? []).find((x) => x.id === id) ?? Object.values(p.seances).find((x) => x.id === id);
    const s = chercher(this.plan) ?? chercher(this.planDuChemin(this.cheminDeSeance(id)));
    return s ? this.appliquerAjustements(s) : undefined;
  }

  /**
   * Modifie les ajustements de la séance du jour. `null` retire un ajustement ;
   * sans ajustement restant, la séance redevient celle prévue.
   */
  async ajusterSeanceDuJour(modifs: { theme?: string | null; minutes?: number | null }) {
    const s = this.seancePrevue;
    if (!s) return;
    const avant = this.ajustements[s.id] ?? { seanceId: s.id, jour: s.jour };
    const maj: AjustementsSeance = { ...avant };
    if (modifs.theme !== undefined) {
      if (modifs.theme === null || modifs.theme === s.notionPrincipale) delete maj.theme;
      else maj.theme = modifs.theme;
    }
    if (modifs.minutes !== undefined) {
      if (modifs.minutes === null || modifs.minutes >= s.minutes) delete maj.minutes;
      else maj.minutes = modifs.minutes;
    }
    const vide = maj.theme === undefined && maj.minutes === undefined;
    const suite = { ...this.ajustements };
    if (vide) delete suite[s.id];
    else suite[s.id] = maj;
    this.ajustements = suite;
    if (vide) await this.depot?.supprimer('seances-ajustees', s.id);
    else await this.depot?.ecrire('seances-ajustees', s.id, maj);
  }

  /** Toutes les données du candidat, en texte JSON, pour une sauvegarde dans un fichier. */
  async exporterDonnees(horodater = true): Promise<string> {
    const donnees = this.depot ? await this.depot.exporter() : {};
    // Sans horodatage, deux exports des mêmes données sont identiques : la copie automatique s'en sert.
    return preparerSauvegarde(donnees, horodater ? new Date().toISOString() : `${this.aujourdhui}T00:00:00.000Z`);
  }

  /**
   * Remplace toutes les données par celles d'une sauvegarde, puis recharge l'état.
   * Lève une erreur au message lisible si le fichier n'est pas une sauvegarde de Lemme.
   */
  async importerDonnees(texte: string) {
    const donnees = lireSauvegarde(texte);
    await this.depot?.importer(donnees);
    await this.charger();
  }

  /**
   * Restaure une sauvegarde choisie : vérifie les données, remet en place les fichiers d'un `.lemme`
   * (photos, documents, enregistrements), puis remplace les données. Le dossier externe actuel est gardé :
   * celui de la sauvegarde peut venir d'un autre ordinateur.
   */
  async restaurer(s: SauvegardeChoisie) {
    lireSauvegarde(s.texte);
    const dossierActuel = this.reglages.sauvegarde?.dossierExterne;
    await restaurerFichiers(s.chemin);
    await this.importerDonnees(s.texte);
    await this.majReglages({ sauvegarde: { ...this.reglages.sauvegarde, dossierExterne: dossierActuel } });
    await this.copieAutomatique(true);
  }

  titreNotion = (id: string): string | undefined => this.base.notions.get(id)?.titre;
}

export const app = new EtatApp();
