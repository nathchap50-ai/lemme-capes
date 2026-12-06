/**
 * État global de l'app (Svelte 5). Seul point qui relie données, moteur et interface :
 * les écrans lisent `app.*` et appellent ses méthodes, jamais le dépôt directement.
 */
import { contenus } from '$lib/contenus';
import { completerReglages, ouvrirDepot, reglagesParDefaut, type Depot } from '$lib/donnees';
import {
  ajusterSeance,
  alternativesTheme,
  calculerPlan,
  calculerProgression,
  noteDepuisTentative,
  optionsRevision,
  profilActif,
  regularite,
  reviser,
  seanceDuJour,
  suggestionsLibres,
  type EntreeMoteur,
  type NoteRevision
} from '$lib/moteur';
import type { AjustementsSeance, AvancementSeance, BaseContenus, DocumentPerso, ErreurCarnet, EtatMemoire, Jour, PhotoCopie, Reglages, SeancePrevue, SerieLibre, SujetChrono, Tentative } from '$lib/types';
import { lireSauvegarde, preparerSauvegarde } from '$lib/donnees/sauvegarde';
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
  /** Documents personnels (« Mes documents »), du plus récent au plus ancien. */
  documents = $state.raw<DocumentPerso[]>([]);
  /** Dernière ouverture avant celle-ci : sert aux animations « une fois par jour » et au retour d'absence. */
  ouverturePrecedente = $state<Jour | undefined>(undefined);

  entree: EntreeMoteur = $derived({
    base: this.base,
    reglages: this.reglages,
    tentatives: this.tentatives,
    memoire: this.memoire,
    erreurs: this.erreurs,
    aujourdhui: this.aujourdhui,
    statutsSeances: Object.fromEntries(Object.values(this.avancements).map((a) => [a.id, a.statut]))
  });
  profil = $derived(profilActif(this.base, this.reglages));
  plan = $derived(calculerPlan(this.entree));
  /** La séance prévue par le moteur pour aujourd'hui, avant tout ajustement. */
  seancePrevue = $derived(seanceDuJour(this.plan, this.aujourdhui));
  /** La séance du jour, avec les ajustements choisis (raccourcie, autre thème). */
  seance = $derived(this.seancePrevue ? this.appliquerAjustements(this.seancePrevue) : null);
  /** Thèmes proposés par « Changer de thème » pour la séance du jour. */
  alternatives = $derived(this.seancePrevue ? alternativesTheme(this.entree, this.plan, this.seancePrevue) : []);
  progression = $derived(calculerProgression(this.entree));
  suggestions = $derived(suggestionsLibres(this.entree));
  joursAvantEcrits = $derived(this.profil ? ecartJours(this.aujourdhui, this.profil.dateEcrits) : 0);
  /**
   * La séance du jour a-t-elle été terminée ? Si un avancement existe, il fait foi
   * (une séance commencée puis mise en pause n'est pas faite) ; sinon, une tentative suffit.
   */
  seanceFaite = $derived.by(() => {
    if (!this.seance) return false;
    const a = this.avancements[this.seance.id];
    if (a) return a.statut === 'terminee';
    return this.tentatives.some((t) => t.seanceId === this.seance!.id);
  });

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
    const s = Object.values(this.plan.seances).find((x) => x.id === id);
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
  async exporterDonnees(): Promise<string> {
    const donnees = this.depot ? await this.depot.exporter() : {};
    return preparerSauvegarde(donnees, new Date().toISOString());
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

  titreNotion = (id: string): string | undefined => this.base.notions.get(id)?.titre;
}

export const app = new EtatApp();
