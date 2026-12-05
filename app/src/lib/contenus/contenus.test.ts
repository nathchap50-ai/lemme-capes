import { describe, expect, it } from 'vitest';
import { analyserCartes, analyserExercice, analyserNotion, analyserProfil, analyserQcm } from './analyse';
import { construireBase } from './base';
import { rendreMarkdown } from './rendu';
import { elementsListe, listeIds, sections } from './source';

const NOTION = `---
id: derivabilite
titre: Dérivabilité
domaine: analyse
programmes: [licence, lycee]
profils: [capes-ext-bac5-2027]
prerequis: [[limite]]
ouvre_sur: ["[[extremum-local]]"]
origine: lemme
relecture: a-relire
---

# Dérivabilité

## Définition

$f$ est dérivable en $a$ si le taux d'accroissement a une limite. Voir [[extremum-local]].
`;

describe('source', () => {
  it('lit les listes de liens sous toutes leurs formes', () => {
    expect(listeIds([['limite']])).toEqual(['limite']);
    expect(listeIds(['[[a]]', '[[b|B]]'])).toEqual(['a', 'b']);
    expect(listeIds(undefined)).toEqual([]);
  });

  it('découpe les sections sans couper les blocs $$', () => {
    const { sections: s } = sections('## A {#x}\nun\n$$\n## pas un titre\n$$\n## B\ndeux');
    expect(s.map((x) => x.titre)).toEqual(['A', 'B']);
    expect(s[0].ancre).toBe('x');
    expect(s[0].contenu).toContain('pas un titre');
  });

  it('lit les listes avec continuation', () => {
    expect(elementsListe('1. un\n   suite\n2. deux')).toEqual(['un\nsuite', 'deux']);
  });
});

describe('analyse', () => {
  it('analyse une notion et retire le titre redondant', () => {
    const r = analyserNotion('notions/analyse/derivabilite.md', NOTION);
    expect(r.avertissements).toEqual([]);
    expect(r.valeur?.prerequis).toEqual(['limite']);
    expect(r.valeur?.ouvreSur).toEqual(['extremum-local']);
    expect(r.valeur?.corps.startsWith('## Définition')).toBe(true);
    expect(r.valeur?.relecture.statut).toBe('a-relire');
  });

  it('accepte l’ancien « origine: relu »', () => {
    const r = analyserNotion('notions/analyse/x.md', '---\nid: x\ntitre: X\norigine: relu\n---\ntexte');
    expect(r.valeur?.origine).toBe('lemme');
    expect(r.valeur?.relecture.statut).toBe('relu');
  });

  it('analyse un vrai/faux', () => {
    const r = analyserExercice(
      'exercices/analyse/vf.md',
      `---\nid: vf\ntype: vrai-faux\nnotions: [extremum-local]\nreponse: faux\n---\n## Énoncé\nSi f'(a)=0…\n## Indices\n1. Pensez à $x^3$.\n2. Calculez.\n## Corrigé\nFaux.`
    );
    expect(r.avertissements).toEqual([]);
    expect(r.valeur?.reponseVraiFaux).toBe(false);
    expect(r.valeur?.indices).toHaveLength(2);
    expect(r.valeur?.geste).toBe('verifier-hypotheses');
  });

  it('signale une critique sans ligne fautive', () => {
    const r = analyserExercice(
      'exercices/analyse/c.md',
      `---\nid: c\ntype: critique\nnotions: [a]\n---\n## Énoncé\nTrouver l'erreur.\n## Raisonnement\n1. a\n2. b\n## Corrigé\nLigne 2.`
    );
    expect(r.valeur?.raisonnement).toEqual(['a', 'b']);
    expect(r.avertissements.join()).toContain('ligne_fautive');
  });

  it('analyse un QCM avec explications', () => {
    const r = analyserQcm(
      'qcm/analyse/q.md',
      `---\nid: q\nnotions: [a]\n---\n## Question\nCombien ?\n## Choix\n- [ ] Un\n  > Non, car…\n- [x] Deux\n  > Oui.\n`
    );
    expect(r.avertissements).toEqual([]);
    expect(r.valeur?.choix).toEqual([
      { texte: 'Un', correct: false, explication: 'Non, car…' },
      { texte: 'Deux', correct: true, explication: 'Oui.' }
    ]);
  });

  it('analyse un fichier de cartes', () => {
    const r = analyserCartes(
      'cartes/analyse/extremum-local.md',
      `---\norigine: lemme\n---\n## Énoncer le théorème {#enonce}\nSi $f$…\n## Réciproque ?\nFausse.`
    );
    expect(r.valeur?.map((c) => c.id)).toEqual(['extremum-local--enonce', 'extremum-local--2']);
    expect(r.valeur?.[0].notions).toEqual(['extremum-local']);
  });

  it('analyse un profil en snake_case', () => {
    const r = analyserProfil(
      'profils/p.yaml',
      `id: p\nnom: CAPES\nvoie: bac5\nsession: 2027\ndate_ecrits: 2027-03-16\nepreuves:\n  - id: e1\n    nom: Écrit\n    type: ecrit\n    duree_minutes: 300\n    coefficient: 2\n    description: x\npoids_domaines:\n  algebre-lineaire: 2\n`
    );
    expect(r.avertissements).toEqual([]);
    expect(r.valeur?.dateEcrits).toBe('2027-03-16');
    expect(r.valeur?.epreuves[0].dureeMinutes).toBe(300);
    expect(r.valeur?.poidsDomaines['algebre-lineaire']).toBe(2);
  });
});

describe('base', () => {
  it('indexe rétroliens et activités, signale les liens cassés', () => {
    const base = construireBase({
      'notions/analyse/derivabilite.md': NOTION,
      'notions/analyse/extremum-local.md': '---\nid: extremum-local\ntitre: Extremum\ndomaine: analyse\n---\nVoir [[derivabilite]].',
      'qcm/analyse/q.md': `---\nid: q\nnotions: [extremum-local]\n---\n## Question\n?\n## Choix\n- [x] a\n- [ ] b`,
      'README.md': '# ignoré'
    });
    expect(base.notions.size).toBe(2);
    expect(base.retroliens.get('extremum-local')).toEqual(['derivabilite']);
    expect(base.activitesParNotion.get('extremum-local')).toEqual(['q']);
    expect(base.avertissements.some((a) => a.includes('« limite »'))).toBe(true);
  });
});

describe('rendu', () => {
  it('rend formules et liens de notions', () => {
    const html = rendreMarkdown('Si $f\'(a)=0$, voir [[derivabilite]] et [[absente]].', {
      titreNotion: (id) => (id === 'derivabilite' ? 'Dérivabilité' : undefined)
    });
    expect(html).toContain('class="katex"');
    expect(html).toContain('href="/notions/derivabilite"');
    expect(html).toContain('>Dérivabilité</a>');
    expect(html).toContain('lien-casse');
  });

  it('n’interprète pas le HTML brut', () => {
    expect(rendreMarkdown('<script>x</script>')).not.toContain('<script>');
  });
});
