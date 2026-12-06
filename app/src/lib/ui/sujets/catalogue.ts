/**
 * Classement des sujets officiels pour l'écran « Sujets du CAPES » : par concours, puis par session
 * (la plus récente d'abord), puis dans l'ordre des épreuves du profil.
 */
import { memeUrl } from '$lib/contenus/annales';
import type { Annale, BaseContenus, RapportJury } from '$lib/types';

export interface SessionSujets {
  session: number;
  annales: Annale[];
  rapport?: RapportJury;
}

export interface GroupeSujets {
  /** id du profil, ou `autres` pour les sujets sans profil connu */
  profil: string;
  nom: string;
  sessions: SessionSujets[];
}

/** Nom de l'épreuve tel que le profil le donne (« Épreuve écrite disciplinaire »). */
export function nomEpreuve(base: BaseContenus, annale: Annale): string {
  const p = annale.profil ? base.profils.get(annale.profil) : undefined;
  const ep = p?.epreuves.find((e) => e.id === annale.epreuve);
  if (ep) return ep.nom;
  // Repli : la fin du titre, après la session (« …, session 2026, épreuve écrite disciplinaire »).
  const m = /session\s+\d{4},\s*(.+)$/i.exec(annale.titre);
  return m ? m[1].charAt(0).toUpperCase() + m[1].slice(1) : annale.titre;
}

function rangEpreuve(base: BaseContenus, annale: Annale): number {
  const p = annale.profil ? base.profils.get(annale.profil) : undefined;
  const i = p?.epreuves.findIndex((e) => e.id === annale.epreuve) ?? -1;
  return i < 0 ? 99 : i;
}

/** Le rapport du jury qui commente un sujet : même URL que le champ `rapport`, sinon même profil et même session. */
export function rapportDuSujet(base: BaseContenus, annale: Annale): RapportJury | undefined {
  const rapports = [...(base.rapports?.values() ?? [])];
  return (
    rapports.find((r) => memeUrl(r.url, annale.rapport)) ??
    rapports.find((r) => r.session === annale.session && (!r.profil || !annale.profil || r.profil === annale.profil))
  );
}

/** « p. 18-24 » ou « p. 23-36, 57-60 ». */
export function pagesLisibles(pages: string | undefined): string | undefined {
  return pages ? `p. ${pages}` : undefined;
}

export function grouperSujets(base: BaseContenus, profilActif?: string): GroupeSujets[] {
  const groupes = new Map<string, Annale[]>();
  for (const a of base.annales?.values() ?? []) {
    const cle = a.profil && base.profils.has(a.profil) ? a.profil : 'autres';
    const l = groupes.get(cle) ?? [];
    l.push(a);
    groupes.set(cle, l);
  }
  const res: GroupeSujets[] = [];
  for (const [profil, annales] of groupes) {
    const sessions = new Map<number, Annale[]>();
    for (const a of annales) {
      const s = a.session ?? 0;
      sessions.set(s, [...(sessions.get(s) ?? []), a]);
    }
    res.push({
      profil,
      nom: base.profils.get(profil)?.nomCourt ?? 'Autres sujets',
      sessions: [...sessions.entries()]
        .sort(([a], [b]) => b - a)
        .map(([session, l]) => {
          const tries = l.sort((x, y) => rangEpreuve(base, x) - rangEpreuve(base, y) || x.id.localeCompare(y.id));
          return { session, annales: tries, rapport: rapportDuSujet(base, tries[0]) };
        })
    });
  }
  const ordre = (g: GroupeSujets) => (g.profil === profilActif ? 0 : g.profil === 'autres' ? 2 : 1);
  return res.sort((a, b) => ordre(a) - ordre(b) || a.nom.localeCompare(b.nom, 'fr'));
}

/** Résumé d'un sujet en une ligne : « 5 h · 2 problèmes · 31 notions ». */
export function resumeSujet(annale: Annale, dureeMinutes: number): string {
  const h = Math.floor(dureeMinutes / 60);
  const m = dureeMinutes % 60;
  const duree = h ? `${h} h${m ? ` ${String(m).padStart(2, '0')}` : ''}` : `${m} min`;
  const n = annale.exercices.length;
  const mot = annale.exercices.every((x) => /^probl/i.test(x.titre)) ? 'problème' : annale.exercices.every((x) => /^partie/i.test(x.titre)) ? 'partie' : 'exercice';
  const parties = n ? ` · ${n} ${mot}${n > 1 ? 's' : ''}` : '';
  const notions = annale.notions.length ? ` · ${annale.notions.length} notion${annale.notions.length > 1 ? 's' : ''}` : '';
  return `${duree}${parties}${notions}`;
}
