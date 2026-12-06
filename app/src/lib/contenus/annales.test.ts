import { describe, expect, it } from 'vitest';
import { analyserAnnale, analyserRapport, extraireQuestionsJury, lireElement, lireExercices, memeUrl, questionsDeLExercice } from './annales';
import { analyserExercice } from './analyse';
import { construireBase } from './base';

const ANNALE = `---
id: capes-ext-bac5-2026-ecrit1
titre: "CAPES externe bac+5, session 2026, épreuve écrite disciplinaire"
profil: capes-ext-bac5-2027
session: 2026
epreuve: ecrit-disciplinaire
duree_minutes: 300
origine: officiel
source: "Épreuve disciplinaire (EBE MAT 1)"
url: https://www.devenirenseignant.gouv.fr/media/19853/download
rapport: https://www.devenirenseignant.gouv.fr/media/21037/download
pages_rapport: "18-24"
champ_inconnu: on l'ignore
---

## Présentation

Deux problèmes indépendants.

## Exercices et problèmes

### Problème 1 — Vrai-faux justifié (26 assertions)

- **Calculs dans R (1 à 4)** : encadrement d'une différence. Notions : [[limite-suite]], [[derivabilite]].
- **Analyse réelle (5 à 13)** : une suite convergente est bornée,
  dérivée de $x \\mapsto 2^x$. Notions : [[limite-suite]].

### Problème 2 — Irrationalités

- **I. Triangle rectangle (1 à 10)** : preuve de Pythagore. Notions : [[derivabilite]].

## Ce qu'en dit le jury

- **Langue et notations** (p. 18) : le symbole $\\Rightarrow$ ne remplace pas « donc ».
- **Vrai-faux** (p. 19-20) : un exemple ne démontre rien.
`;

const NOTION = (id: string) => `---
id: ${id}
titre: ${id}
domaine: analyse
origine: lemme
relecture: a-relire
---
Corps.`;

const QUESTION = `---
id: limite-suite-annale-1
type: annale-question
titre: "Trois vrai-faux"
notions: [limite-suite]
origine: lemme
relecture: a-relire
url: http://www.devenirenseignant.gouv.fr/media/19853/download/
---
## Énoncé
E
## Corrigé
C`;

describe('annales', () => {
  it('lit l’en-tête, la présentation, les exercices et le jury', () => {
    const { valeur: a, avertissements } = analyserAnnale('annales/x.md', ANNALE);
    expect(avertissements).toEqual([]);
    expect(a).toMatchObject({
      id: 'capes-ext-bac5-2026-ecrit1',
      profil: 'capes-ext-bac5-2027',
      session: 2026,
      epreuve: 'ecrit-disciplinaire',
      dureeMinutes: 300,
      origine: 'officiel',
      pagesRapport: '18-24',
      presentation: 'Deux problèmes indépendants.'
    });
    expect(a!.exercices.map((x) => [x.id, x.numero])).toEqual([
      ['probleme-1', 1],
      ['probleme-2', 2]
    ]);
    const p1 = a!.exercices[0];
    expect(p1.parties[0]).toEqual({ titre: 'Calculs dans R (1 à 4)', resume: "encadrement d'une différence.", notions: ['limite-suite', 'derivabilite'] });
    expect(p1.parties[1].resume).toContain('dérivée de');
    expect(p1.notions).toEqual(['limite-suite', 'derivabilite']);
    expect(a!.notions).toEqual(['limite-suite', 'derivabilite']);
    expect(a!.jury).toEqual([
      { titre: 'Langue et notations', pages: '18', texte: 'le symbole $\\Rightarrow$ ne remplace pas « donc ».' },
      { titre: 'Vrai-faux', pages: '19-20', texte: 'un exemple ne démontre rien.' }
    ]);
  });

  it('tolère un fichier minimal ou sans sous-titres', () => {
    const { valeur, avertissements } = analyserAnnale('annales/vide.md', 'Rien du tout.');
    expect(avertissements).toEqual([]);
    expect(valeur).toMatchObject({ id: 'vide', titre: 'vide', origine: 'officiel', exercices: [], jury: [], presentation: 'Rien du tout.' });
    const sansTitres = lireExercices('- **Exercice A** : suites. Notions : [[a]].\n- Probabilités, sans gras [[b]]');
    expect(sansTitres.map((x) => [x.id, x.titre, x.notions])).toEqual([
      ['exercice-1', 'Exercice A', ['a']],
      ['exercice-2', 'Exercice 2', ['b']]
    ]);
    expect(lireExercices('Un seul paragraphe avec [[c]].')).toMatchObject([{ id: 'sujet', notions: ['c'] }]);
  });

  it('lit un élément « **titre** (p. n) : texte »', () => {
    expect(lireElement('**A** (pages 3-4) : b')).toEqual({ titre: 'A', pages: '3-4', texte: 'b' });
    expect(lireElement('sans titre')).toEqual({ titre: '', texte: 'sans titre' });
  });

  it('compare les URL sans protocole ni barre finale', () => {
    expect(memeUrl('https://a.fr/x/', 'http://A.fr/x')).toBe(true);
    expect(memeUrl('https://a.fr/x', undefined)).toBe(false);
  });

  it('indexe sujets, notions et questions, et signale les notions absentes', () => {
    const base = construireBase({
      'notions/analyse/limite-suite.md': NOTION('limite-suite'),
      'notions/analyse/derivabilite.md': NOTION('derivabilite'),
      'annales/capes-ext-bac5-2026-ecrit1.md': ANNALE,
      'exercices/analyse/limite-suite-annale-1.md': QUESTION,
      'rapports-jury/r.md': '---\nid: r\ntitre: Rapport\nurl: https://x\n---\n## Sommaire\nTexte'
    });
    expect(base.avertissements).toEqual([]);
    expect(base.annalesParNotion!.get('limite-suite')).toEqual(['capes-ext-bac5-2026-ecrit1']);
    expect(base.questionsParAnnale!.get('capes-ext-bac5-2026-ecrit1')).toEqual(['limite-suite-annale-1']);
    const a = base.annales!.get('capes-ext-bac5-2026-ecrit1')!;
    expect(questionsDeLExercice(base, a, a.exercices[0])).toEqual(['limite-suite-annale-1']);
    expect(questionsDeLExercice(base, a, a.exercices[1])).toEqual([]);
    expect(base.rapports!.get('r')).toMatchObject({ titre: 'Rapport', origine: 'jury', corps: '## Sommaire\nTexte' });

    const casse = construireBase({ 'annales/a.md': '## Exercices\n- **E** : [[absente]]' });
    expect(casse.avertissements).toEqual(['annales/a.md : lien vers une notion absente « absente ».']);
  });

  it('rattache une question par son champ « annale »', () => {
    const base = construireBase({
      'notions/analyse/limite-suite.md': NOTION('limite-suite'),
      'annales/s.md': '---\nid: s\n---\n## Exercices\n- **E** : [[limite-suite]]',
      'exercices/analyse/q.md': QUESTION.replace('url:', 'annale: s\nancienne_url:')
    });
    expect(base.questionsParAnnale!.get('s')).toEqual(['limite-suite-annale-1']);
  });
});

describe('questions du jury (oral)', () => {
  it('lit la section dédiée', () => {
    expect(extraireQuestionsJury('1. Pourquoi ?\n2. Et si $n=0$ ?', '')).toEqual(['Pourquoi ?', 'Et si $n=0$ ?']);
  });

  it('les retrouve dans le corrigé, sous un titre ou une ligne en gras', () => {
    const corrige = `Plan…\n\n### Questions probables du jury\n- Q1\n- Q2\n\n### Autre\n- pas une question`;
    expect(extraireQuestionsJury(undefined, corrige)).toEqual(['Q1', 'Q2']);
    expect(extraireQuestionsJury(undefined, '**Questions du jury :**\n1. A\n2. B')).toEqual(['A', 'B']);
    expect(extraireQuestionsJury(undefined, 'Rien ici.\n- liste')).toEqual([]);
  });

  it('les range dans l’exercice d’oral', () => {
    const src = `---\nid: l1\ntype: oral-lecon\ntitre: Leçon\nnotions: [limite-suite]\n---\n## Énoncé\nE\n## Corrigé\nC\n## Questions du jury\n1. Q ?`;
    expect(analyserExercice('exercices/didactique/l1.md', src).valeur?.questionsJury).toEqual(['Q ?']);
  });
});

describe('rapports', () => {
  it('retire le titre de tête', () => {
    expect(analyserRapport('rapports-jury/x.md', '# Titre\n\nCorps').valeur?.corps).toBe('Corps');
  });
});
