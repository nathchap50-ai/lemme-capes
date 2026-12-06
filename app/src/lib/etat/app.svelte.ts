/**
 * État global de l'app (Svelte 5). Seul point qui relie données, moteur et interface :
 * les écrans lisent `app.*` et appellent ses méthodes, jamais le dépôt directement.
 */
import { contenus } from '$lib/contenus';
import { completerReglages, ouvrirDepot, reglagesParDefaut, type Depot } from '$lib/donnees';
import {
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
import type { AvancementSeance, BaseContenus, ErreurCarnet, EtatMemoire, Jour, PhotoCopie, Reglages, Tentative } from '$lib/types';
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
  /** Dernière ouverture avant celle-ci : sert aux animations « une fois par jour » et au retour d'absence. */
  ouverturePrecedente = $state<Jour | undefined>(undefined);

  entree: EntreeMoteur = $derived({
    base: this.base,
    reglages: this.reglages,
    tentatives: this.tentatives,
    memoire: this.memoire,
    erreurs: this.erreurs,
    aujourdhui: this.aujourdhui
  });
  profil = $derived(profilActif(this.base, this.reglages));
  plan = $derived(calculerPlan(this.entree));
  seance = $derived(seanceDuJour(this.plan, this.aujourdhui));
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
      const r = await this.depot.lire<Partial<Reglages>>('reglages', 'courant');
      this.reglages = r ? completerReglages(r, this.aujourdhui) : reglagesParDefaut(this.aujourdhui);
      this.tentatives = (await this.depot.tous<Tentative>('tentatives')).sort((a, b) => a.instant.localeCompare(b.instant));
      this.memoire = Object.fromEntries((await this.depot.tous<EtatMemoire>('memoire')).map((m) => [m.id, m]));
      this.erreurs = await this.depot.tous<ErreurCarnet>('erreurs');
      this.avancements = Object.fromEntries((await this.depot.tous<AvancementSeance>('seances')).map((a) => [a.id, a]));
      this.ouverturePrecedente = this.reglages.derniereOuverture;
      if (this.reglages.derniereOuverture !== this.aujourdhui) await this.majReglages({ derniereOuverture: this.aujourdhui });
      this.surveillerMinuit();
      this.pret = true;
    } catch (e) {
      console.error(e);
      this.erreurChargement = (e as Error).message ?? String(e);
    }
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

  titreNotion = (id: string): string | undefined => this.base.notions.get(id)?.titre;
}

export const app = new EtatApp();
