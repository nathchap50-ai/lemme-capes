/**
 * Stockage local des données du candidat, sous forme de collections de documents JSON.
 * - Dans l'app : SQLite (fichier `lemme.db` dans le dossier de données de l'app).
 * - Dans le navigateur (développement) : localStorage.
 * - Dans les tests : mémoire.
 * Rien ne quitte l'ordinateur.
 */

/** Les collections connues. Ajouter ici toute nouvelle collection. */
export type Collection =
  | 'reglages'
  | 'tentatives'
  | 'memoire'
  | 'erreurs'
  | 'photos'
  | 'envois'
  | 'documents'
  | 'seances'
  /** Ajustements du jour (thème changé, séance raccourcie), par id de séance. */
  | 'seances-ajustees'
  | 'brouillons'
  /** Sujets officiels traités en conditions réelles (`SujetChrono`). */
  | 'sujets'
  /** Séries d'entraînement libre, en cours ou terminées (`SerieLibre`). */
  | 'series'
  /** Enregistrements audio de l'oral gardés à la demande (`EnregistrementOral`). */
  | 'enregistrements'
  /** Conversations avec l'assistant, rattachées à une notion, une activité ou une erreur (`Conversation`). */
  | 'conversations'
  /** Demandes à l'assistant mises en attente (hors ligne), et leurs réponses arrivées depuis. */
  | 'assistant-attente'
  /** Contenus signalés par le candidat (`Signalement`), gardés sur l'ordinateur. */
  | 'signalements';

export interface Depot {
  lire<T>(collection: Collection, id: string): Promise<T | undefined>;
  tous<T>(collection: Collection): Promise<T[]>;
  ecrire<T>(collection: Collection, id: string, valeur: T): Promise<void>;
  /** Écrit plusieurs documents d'un coup (une transaction en SQLite). */
  ecrireLot<T>(collection: Collection, valeurs: { id: string; valeur: T }[]): Promise<void>;
  supprimer(collection: Collection, id: string): Promise<void>;
  /** Exporte toutes les données (sauvegarde). */
  exporter(): Promise<Record<string, Record<string, unknown>>>;
  /** Remplace toutes les données par une sauvegarde. */
  importer(donnees: Record<string, Record<string, unknown>>): Promise<void>;
}

const clone = <T>(v: T): T => (v === undefined ? v : (JSON.parse(JSON.stringify(v)) as T));

export class DepotMemoire implements Depot {
  protected donnees = new Map<string, Map<string, unknown>>();

  private col(c: string) {
    let m = this.donnees.get(c);
    if (!m) this.donnees.set(c, (m = new Map()));
    return m;
  }
  async lire<T>(c: Collection, id: string) {
    return clone(this.col(c).get(id) as T | undefined);
  }
  async tous<T>(c: Collection) {
    return [...this.col(c).values()].map((v) => clone(v as T));
  }
  async ecrire<T>(c: Collection, id: string, v: T) {
    this.col(c).set(id, clone(v));
    this.persister();
  }
  async ecrireLot<T>(c: Collection, vs: { id: string; valeur: T }[]) {
    for (const { id, valeur } of vs) this.col(c).set(id, clone(valeur));
    this.persister();
  }
  async supprimer(c: Collection, id: string) {
    this.col(c).delete(id);
    this.persister();
  }
  async exporter() {
    const res: Record<string, Record<string, unknown>> = {};
    for (const [c, m] of this.donnees) res[c] = Object.fromEntries([...m].map(([k, v]) => [k, clone(v)]));
    return res;
  }
  async importer(d: Record<string, Record<string, unknown>>) {
    this.donnees = new Map(Object.entries(d).map(([c, m]) => [c, new Map(Object.entries(clone(m)))]));
    this.persister();
  }
  protected persister() {}
}

/** Pour le développement dans un navigateur : même comportement, conservé dans localStorage. */
export class DepotLocal extends DepotMemoire {
  constructor(private cle = 'lemme') {
    super();
    const brut = localStorage.getItem(cle);
    if (brut) {
      const d = JSON.parse(brut) as Record<string, Record<string, unknown>>;
      this.donnees = new Map(Object.entries(d).map(([c, m]) => [c, new Map(Object.entries(m))]));
    }
  }
  protected persister() {
    const obj: Record<string, Record<string, unknown>> = {};
    for (const [c, m] of this.donnees) obj[c] = Object.fromEntries(m);
    localStorage.setItem(this.cle, JSON.stringify(obj));
  }
}

/** Interface minimale de `@tauri-apps/plugin-sql`, pour pouvoir la simuler. */
interface BaseSql {
  execute(sql: string, params?: unknown[]): Promise<unknown>;
  select<T>(sql: string, params?: unknown[]): Promise<T>;
}

export class DepotSqlite implements Depot {
  private constructor(private db: BaseSql) {}

  static async ouvrir(fichier = 'sqlite:lemme.db'): Promise<DepotSqlite> {
    const { default: Database } = await import('@tauri-apps/plugin-sql');
    const db = await Database.load(fichier);
    await db.execute(
      `CREATE TABLE IF NOT EXISTS documents (
        collection TEXT NOT NULL,
        id TEXT NOT NULL,
        donnees TEXT NOT NULL,
        maj TEXT NOT NULL,
        PRIMARY KEY (collection, id)
      )`
    );
    await db.execute('PRAGMA journal_mode = WAL');
    return new DepotSqlite(db);
  }

  async lire<T>(c: Collection, id: string) {
    const r = await this.db.select<{ donnees: string }[]>('SELECT donnees FROM documents WHERE collection = $1 AND id = $2', [c, id]);
    return r[0] ? (JSON.parse(r[0].donnees) as T) : undefined;
  }
  async tous<T>(c: Collection) {
    const r = await this.db.select<{ donnees: string }[]>('SELECT donnees FROM documents WHERE collection = $1 ORDER BY id', [c]);
    return r.map((x) => JSON.parse(x.donnees) as T);
  }
  async ecrire<T>(c: Collection, id: string, v: T) {
    await this.db.execute(
      `INSERT INTO documents (collection, id, donnees, maj) VALUES ($1, $2, $3, $4)
       ON CONFLICT(collection, id) DO UPDATE SET donnees = excluded.donnees, maj = excluded.maj`,
      [c, id, JSON.stringify(v), new Date().toISOString()]
    );
  }
  async ecrireLot<T>(c: Collection, vs: { id: string; valeur: T }[]) {
    // Le plugin n'expose pas de transaction multi-requêtes fiable : on enchaîne simplement.
    for (const { id, valeur } of vs) await this.ecrire(c, id, valeur);
  }
  async supprimer(c: Collection, id: string) {
    await this.db.execute('DELETE FROM documents WHERE collection = $1 AND id = $2', [c, id]);
  }
  async exporter() {
    const r = await this.db.select<{ collection: string; id: string; donnees: string }[]>('SELECT collection, id, donnees FROM documents');
    const res: Record<string, Record<string, unknown>> = {};
    for (const x of r) (res[x.collection] ??= {})[x.id] = JSON.parse(x.donnees);
    return res;
  }
  async importer(d: Record<string, Record<string, unknown>>) {
    await this.db.execute('DELETE FROM documents');
    for (const [c, m] of Object.entries(d)) for (const [id, v] of Object.entries(m)) await this.ecrire(c as Collection, id, v);
  }
}

export function dansTauri(): boolean {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
}

/** Ouvre le bon dépôt selon l'environnement. */
export async function ouvrirDepot(): Promise<Depot> {
  if (dansTauri()) return DepotSqlite.ouvrir();
  if (typeof localStorage !== 'undefined') return new DepotLocal();
  return new DepotMemoire();
}
