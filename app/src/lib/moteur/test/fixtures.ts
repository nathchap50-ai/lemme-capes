/**
 * Jeux de contenus réalistes pour les tests du moteur, construits avec `construireBase`
 * (mêmes fichiers Markdown/YAML que `contenus/`).
 */
import { construireBase } from '$lib/contenus/base';
import { reglagesParDefaut } from '$lib/donnees/reglages';
import { ajouterJours } from '$lib/outils/dates';
import type { BaseContenus, Domaine, Geste, Jour, Plan, Reglages, Tentative, TypeActivite } from '$lib/types';
import { estJourDeSeance } from '../calendrier';
import type { EntreeMoteur } from '../contrat';

export const P5 = 'capes-bac5';
export const P3 = 'capes-bac3';

const provenance = 'origine: lemme\nrelecture: a-relire';

export function notionMd(id: string, domaine: Domaine, prerequis: string[] = [], programmes = ['lycee']): string {
  return `---\nid: ${id}\ntitre: Titre ${id}\ndomaine: ${domaine}\nprogrammes: [${programmes.join(', ')}]\nprerequis: [${prerequis.map((p) => `"[[${p}]]"`).join(', ')}]\n${provenance}\n---\nFiche de ${id}.`;
}

export function cartesMd(notion: string, n: number): string {
  const cartes = Array.from({ length: n }, (_, i) => `## Question ${i + 1} sur ${notion} {#c${i + 1}}\nRéponse ${i + 1}.`).join('\n\n');
  return `---\nnotions: [${notion}]\n${provenance}\n---\n${cartes}`;
}

export function qcmMd(id: string, notion: string, duree = 2, confusions: string[] = []): string {
  return `---\nid: ${id}\nnotions: [${notion}]\nduree: ${duree}\ndifficulte: 1\nconfusions: [${confusions.join(', ')}]\n${provenance}\n---\n## Question\n?\n## Choix\n- [x] oui\n  > juste\n- [ ] non\n  > faux`;
}

export function exerciceMd(
  id: string,
  type: Exclude<TypeActivite, 'flashcard' | 'qcm'>,
  notions: string[],
  o: { duree?: number; difficulte?: number; geste?: Geste; profils?: string[]; confusions?: string[] } = {}
): string {
  const extra =
    type === 'vrai-faux' ? 'reponse: vrai\n' : type === 'critique' ? 'ligne_fautive: 1\n' : '';
  const raisonnement = type === 'critique' ? '\n## Raisonnement\n1. Étape fausse\n2. Suite' : '';
  return (
    `---\nid: ${id}\ntype: ${type}\ntitre: Exercice ${id}\nnotions: [${notions.join(', ')}]\n` +
    `${o.geste ? `geste: ${o.geste}\n` : ''}difficulte: ${o.difficulte ?? 1}\nduree: ${o.duree ?? 5}\n` +
    `profils: [${(o.profils ?? []).join(', ')}]\nconfusions: [${(o.confusions ?? []).join(', ')}]\n${extra}${provenance}\n---\n` +
    `## Énoncé\nÉnoncé.${raisonnement}\n## Corrigé\nCorrigé.`
  );
}

interface EtapeFixture {
  id: string;
  titre: string;
  domaine: Domaine;
  notions: { id: string; prerequis?: string[]; programmes?: string[] }[];
}

/** Les étapes communes aux deux profils (programme du lycée), plus une étape propre à chacun. */
export const ETAPES: EtapeFixture[] = [
  {
    id: 'derivation',
    titre: 'Dérivation',
    domaine: 'analyse',
    notions: [
      { id: 'derivabilite' },
      { id: 'rolle', prerequis: ['derivabilite', 'extremum'] },
      { id: 'extremum', prerequis: ['derivabilite'] },
      { id: 'convexite', prerequis: ['derivabilite'] }
    ]
  },
  {
    id: 'probabilites',
    titre: 'Probabilités conditionnelles',
    domaine: 'probabilites-statistiques',
    notions: [{ id: 'proba-cond' }, { id: 'independance', prerequis: ['proba-cond'] }, { id: 'bayes', prerequis: ['proba-cond'] }]
  },
  {
    id: 'geometrie',
    titre: 'Produit scalaire',
    domaine: 'geometrie',
    notions: [{ id: 'produit-scalaire' }, { id: 'orthogonalite', prerequis: ['produit-scalaire'] }]
  }
];

const ETAPE_BAC5: EtapeFixture = {
  id: 'didactique',
  titre: 'Erreurs d’élèves',
  domaine: 'didactique',
  notions: [{ id: 'analyse-erreurs', programmes: ['specifique-bac5'] }]
};
const ETAPE_BAC3: EtapeFixture = {
  id: 'series',
  titre: 'Séries',
  domaine: 'analyse',
  notions: [{ id: 'series', prerequis: [], programmes: ['licence'] }]
};

function profilYaml(id: string, voie: 'bac3' | 'bac5', programmes: string[], propres: TypeActivite[], dateEcrits: Jour): string {
  return (
    `id: ${id}\nnom: CAPES ${voie}\nnom_court: CAPES ${voie}\nvoie: ${voie}\nsession: 2027\ndate_ecrits: ${dateEcrits}\n` +
    `date_fin_ecrits: ${ajouterJours(dateEcrits, 1)}\nepreuves: []\nprogrammes: [${programmes.join(', ')}]\n` +
    `activites_propres: [${propres.join(', ')}]\npoids_domaines:\n  analyse: 1.2\n  probabilites-statistiques: 1\n  geometrie: 0.6\n  didactique: 1\n`
  );
}

function parcoursYaml(profil: string, etapes: EtapeFixture[]): string {
  return `profil: ${profil}\netapes:\n${etapes.map((e) => `  - {id: ${e.id}, titre: "${e.titre}", domaine: ${e.domaine}, notions: [${e.notions.map((n) => n.id).join(', ')}]}`).join('\n')}\n`;
}

export interface OptionsBase {
  dateEcrits?: Jour;
  /** Activités par notion (cartes, QCM, exercices) : `false` = notions seules. */
  activites?: boolean;
  etapes?: EtapeFixture[];
}

/** Fichiers d'une base réaliste : deux profils, quatre étapes chacun, activités variées. */
export function fichiersRealistes(o: OptionsBase = {}): Record<string, string> {
  const dateEcrits = o.dateEcrits ?? '2027-03-16';
  const communes = o.etapes ?? ETAPES;
  const f: Record<string, string> = {
    [`profils/${P5}.yaml`]: profilYaml(P5, 'bac5', ['specifique-bac5', 'lycee'], ['oral-lecon', 'analyse-production'], dateEcrits),
    [`profils/${P3}.yaml`]: profilYaml(P3, 'bac3', ['licence', 'lycee'], ['oral-exercice'], dateEcrits),
    [`parcours/${P5}.yaml`]: parcoursYaml(P5, [...communes, ETAPE_BAC5]),
    [`parcours/${P3}.yaml`]: parcoursYaml(P3, [...communes, ETAPE_BAC3]),
    'confusions/analyse.yaml': `- id: croissante-pas-extremum\n  libelle: Croissante donc pas d'extremum\n  notions: [extremum]\n`
  };
  for (const et of [...communes, ETAPE_BAC5, ETAPE_BAC3]) {
    for (const n of et.notions) {
      f[`notions/${et.domaine}/${n.id}.md`] = notionMd(n.id, et.domaine, n.prerequis, n.programmes);
      if (o.activites === false) continue;
      f[`cartes/${et.domaine}/${n.id}.md`] = cartesMd(n.id, 3);
      f[`qcm/${et.domaine}/${n.id}-qcm.md`] = qcmMd(`${n.id}-qcm`, n.id, 2, n.id === 'extremum' ? ['croissante-pas-extremum'] : []);
      f[`exercices/${et.domaine}/${n.id}-calcul.md`] = exerciceMd(`${n.id}-calcul`, 'calcul', [n.id], { duree: 8, difficulte: 1 });
      f[`exercices/${et.domaine}/${n.id}-vf.md`] = exerciceMd(`${n.id}-vf`, 'vrai-faux', [n.id], { duree: 5, difficulte: 2 });
      f[`exercices/${et.domaine}/${n.id}-demo.md`] = exerciceMd(`${n.id}-demo`, 'demonstration', [n.id], { duree: 15, difficulte: 3 });
    }
  }
  // Activités transversales : annales, croisements, oraux.
  if (o.activites !== false) {
    f['exercices/analyse/annale-rolle.md'] = exerciceMd('annale-rolle', 'annale-question', ['rolle', 'extremum'], { duree: 20, difficulte: 3 });
    f['exercices/analyse/annale-convexite.md'] = exerciceMd('annale-convexite', 'annale-question', ['convexite'], { duree: 20, difficulte: 2 });
    f['exercices/probabilites-statistiques/annale-bayes.md'] = exerciceMd('annale-bayes', 'annale-question', ['bayes', 'proba-cond'], { duree: 20, difficulte: 2 });
    f['exercices/analyse/croise-extremum-convexite.md'] = exerciceMd('croise-extremum-convexite', 'calcul', ['extremum', 'convexite'], { duree: 10, difficulte: 2 });
    f['exercices/analyse/lecon-derivation.md'] = exerciceMd('lecon-derivation', 'oral-lecon', ['derivabilite'], { duree: 30, difficulte: 3, profils: [P5] });
    f['exercices/analyse/oral-ex-rolle.md'] = exerciceMd('oral-ex-rolle', 'oral-exercice', ['rolle'], { duree: 25, difficulte: 2, profils: [P3] });
  }
  return f;
}

export function baseRealiste(o: OptionsBase = {}): BaseContenus {
  return construireBase(fichiersRealistes(o));
}

/** Entrée du moteur : préparation qui commence le lundi 7 décembre 2026, 45 min en semaine. */
export function entree(base: BaseContenus, modifs: Omit<Partial<EntreeMoteur>, 'reglages'> & { reglages?: Partial<Reglages> } = {}): EntreeMoteur {
  const { reglages, ...reste } = modifs;
  return {
    base,
    tentatives: [],
    memoire: {},
    erreurs: [],
    aujourdhui: '2026-12-07',
    ...reste,
    reglages: { ...reglagesParDefaut('2026-12-07'), concours: P5, ...reglages }
  };
}

let compteur = 0;
export function tentative(m: Partial<Tentative> & { activiteId: string; jour: Jour }, base?: BaseContenus): Tentative {
  const a = base?.activites.get(m.activiteId);
  return {
    id: `t${++compteur}`,
    notions: a?.notions ?? ['derivabilite'],
    geste: a?.geste ?? 'appliquer',
    instant: `${m.jour}T10:${String(compteur % 60).padStart(2, '0')}:00Z`,
    contexte: 'seance',
    seanceId: `seance-${m.jour}`,
    resultat: 'reussi',
    autonomie: 'seul',
    inedit: true,
    delaiJours: null,
    confusions: [],
    ...m
  };
}

/**
 * Simule une candidate qui fait les séances du chemin, dans l'ordre, chaque jour de séance jusqu'à
 * `jusqua` (exclu), en réussissant toutes ses activités : `parJour` séances enchaînées par jour
 * (1 par défaut). Renvoie l'historique obtenu (les tentatives portent l'id de leur séance).
 */
export function suivreLePlan(
  calculer: (e: EntreeMoteur) => Plan,
  e: EntreeMoteur,
  jusqua: Jour,
  sauter: (jour: Jour) => boolean = () => false,
  parJour = 1
): Tentative[] {
  let tentatives = [...e.tentatives];
  let jour = e.aujourdhui;
  while (jour < jusqua) {
    if (!sauter(jour) && estJourDeSeance(e.reglages, jour)) {
      for (let k = 0; k < parJour; k++) {
        const plan = calculer({ ...e, tentatives, aujourdhui: jour });
        const s = plan.prochaine;
        if (!s) break;
        let m = 0;
        const instant = () => `${jour}T${String(8 + k).padStart(2, '0')}:${String(m++).padStart(2, '0')}:00Z`;
        for (const et of s.etapes) {
          for (const id of et.activites) {
            if (e.base.activites.has(id)) tentatives = [...tentatives, tentative({ activiteId: id, jour, seanceId: s.id, instant: instant() }, e.base)];
            else if (id.startsWith('notion:')) tentatives = [...tentatives, tentative({ activiteId: `fiche-${id}`, jour, seanceId: s.id, instant: instant(), notions: [id.slice(7)] })];
          }
        }
      }
    }
    jour = ajouterJours(jour, 1);
  }
  return tentatives;
}
