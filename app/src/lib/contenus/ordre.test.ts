/**
 * Ordre du chemin : une activité ne s'appuie pas sur une notion présentée plus loin.
 * Le premier bloc teste la règle sur de petits exemples ; le second l'applique aux vrais
 * fichiers de `contenus/` et, en cas d'échec, liste chaque activité à reprendre.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Activite, Parcours } from '$lib/types';
import { analyserQcm } from './analyse';
import { construireBase } from './base';
import { casDeLActivite, decrireCas, verifierOrdre } from './ordre';

const PARCOURS: Parcours = {
  profil: 'p',
  etapes: [
    { id: 'e1', titre: 'Un', domaine: 'nombres-ensembles', notions: ['a', 'b'] },
    { id: 'e2', titre: 'Deux', domaine: 'analyse', notions: ['c'] }
  ]
};

function qcm(entete: string): Activite {
  const r = analyserQcm('qcm/x/q.md', `---\nid: q\n${entete}\n---\n## Question\n?\n## Choix\n- [x] Oui\n- [ ] Non\n`);
  return r.valeur!;
}

describe('règle d’ordre', () => {
  it('lit le champ utilise', () => {
    expect(qcm('notions: [a]\nutilise: [b, "[[c]]"]').utilise).toEqual(['b', 'c']);
    expect(qcm('notions: [a]').utilise).toBeUndefined();
  });

  it('accepte une notion de la même étape ou d’une étape antérieure', () => {
    expect(casDeLActivite(qcm('notions: [b, a]'), PARCOURS)).toEqual([]);
    expect(casDeLActivite(qcm('notions: [c]\nutilise: [a, b]'), PARCOURS)).toEqual([]);
  });

  it('signale une notion postérieure, dans notions comme dans utilise', () => {
    const cas = casDeLActivite(qcm('notions: [a, c]\nutilise: [c]'), PARCOURS);
    expect(cas.map((c) => [c.utilisee, c.champ, c.etapeUtilisee])).toEqual([
      ['c', 'notions', 'e2'],
      ['c', 'utilise', 'e2']
    ]);
    expect(decrireCas(cas[0])).toContain('« c »');
  });

  it('ignore les notions absentes du parcours', () => {
    expect(casDeLActivite(qcm('notions: [z, c]'), PARCOURS)).toEqual([]);
    expect(casDeLActivite(qcm('notions: [a]\nutilise: [z]'), PARCOURS)).toEqual([]);
  });

  it('signale une notion inconnue dans utilise', () => {
    const base = construireBase({
      'notions/analyse/a.md': '---\nid: a\ntitre: A\ndomaine: analyse\n---\ntexte',
      'qcm/analyse/q.md': '---\nid: q\nnotions: [a]\nutilise: [fantome]\n---\n## Question\n?\n## Choix\n- [x] Oui\n- [ ] Non\n'
    });
    expect(base.avertissements.some((a) => a.includes('fantome'))).toBe(true);
  });
});

const RACINE = join(__dirname, '../../../../contenus');

function lireTout(dossier: string, res: Record<string, string> = {}): Record<string, string> {
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) lireTout(chemin, res);
    else if (/\.(md|ya?ml)$/.test(nom)) res[relative(RACINE, chemin).split('\\').join('/')] = readFileSync(chemin, 'utf8');
  }
  return res;
}

/**
 * Cas connus, tous en didactique : la notion de mathématiques citée est le contenu d'une production
 * d'élève ou d'une leçon, travaillé plus loin dans le chemin. À traiter avec la relecture de la
 * didactique (chemin écrit 2) ; la liste ne doit que diminuer.
 */
const CAS_CONNUS_DIDACTIQUE = new Set([
  "capes-ext-bac3-2027 (general) · exercices/didactique/oral-exercice-notion-oral-1.md : « theoreme-bezout » (notions, étape pgcd-bezout) vient après « oral-exercice-notion » (étape concours-attendus).",
  "capes-ext-bac3-2027 (general) · exercices/didactique/oral-exercice-notion-oral-1.md : « lemme-de-gauss » (notions, étape pgcd-bezout) vient après « oral-exercice-notion » (étape concours-attendus).",
  "capes-ext-bac3-2027 (general) · exercices/didactique/oral-exercice-notion-oral-1.md : « algorithme-euclide » (notions, étape pgcd-bezout) vient après « oral-exercice-notion » (étape concours-attendus).",
  "capes-ext-bac3-2027 (general) · exercices/didactique/oral-exercice-notion-oral-2.md : « theoreme-valeurs-intermediaires » (notions, étape continuite) vient après « oral-exercice-notion » (étape concours-attendus).",
  "capes-ext-bac3-2027 (general) · exercices/didactique/oral-exercice-notion-oral-2.md : « dichotomie » (notions, étape algorithmes-numeriques) vient après « oral-exercice-notion » (étape concours-attendus).",
  "capes-ext-bac5-2027 (general) · exercices/didactique/analyser-production-eleve-prod-5.md : « probabilites-conditionnelles » (notions, étape probabilites-finies) vient après « analyser-production-eleve » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (general) · exercices/didactique/analyser-production-eleve-prod-5.md : « arbres-ponderes » (notions, étape probabilites-finies) vient après « analyser-production-eleve » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (general) · exercices/didactique/analyser-production-eleve-prod-5.md : « probabilites-totales » (notions, étape probabilites-finies) vient après « analyser-production-eleve » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (general) · exercices/didactique/analyser-production-eleve-prod-6.md : « suites-recurrentes » (notions, étape recurrences-edo) vient après « analyser-production-eleve » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (general) · exercices/didactique/concevoir-sequence-prod-1.md : « outils-numeriques » (notions, étape lecon) vient après « concevoir-sequence » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (general) · exercices/didactique/concevoir-sequence-prod-1.md : « histoire-des-mathematiques » (notions, étape lecon) vient après « concevoir-sequence » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (general) · exercices/didactique/lecon-plan-lecon-2.md : « dichotomie » (notions, étape algorithmes-numeriques) vient après « lecon-plan » (étape lecon).",
  "capes-ext-bac5-2027 (ecrit-2) · exercices/didactique/analyser-production-eleve-prod-1.md : « nombres-decimaux-approximations » (notions, étape enseigner-calcul) vient après « analyser-production-eleve » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (ecrit-2) · exercices/didactique/analyser-production-eleve-prod-2.md : « calcul-litteral » (notions, étape enseigner-calcul) vient après « analyser-production-eleve » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (ecrit-2) · exercices/didactique/analyser-production-eleve-prod-3.md : « proportionnalite » (notions, étape enseigner-calcul) vient après « analyser-production-eleve » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (ecrit-2) · exercices/didactique/analyser-production-eleve-prod-4.md : « theoreme-pythagore » (notions, étape enseigner-geometrie) vient après « analyser-production-eleve » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (ecrit-2) · exercices/didactique/analyser-production-eleve-prod-5.md : « probabilites-conditionnelles » (notions, étape enseigner-probabilites-raisonnement) vient après « analyser-production-eleve » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (ecrit-2) · exercices/didactique/analyser-production-eleve-prod-5.md : « arbres-ponderes » (notions, étape enseigner-probabilites-raisonnement) vient après « analyser-production-eleve » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (ecrit-2) · exercices/didactique/analyser-production-eleve-prod-5.md : « probabilites-totales » (notions, étape enseigner-probabilites-raisonnement) vient après « analyser-production-eleve » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (ecrit-2) · exercices/didactique/analyser-production-eleve-prod-6.md : « raisonnement-par-recurrence » (notions, étape enseigner-probabilites-raisonnement) vient après « analyser-production-eleve » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (ecrit-2) · exercices/didactique/analyser-production-eleve-prod-6.md : « suites-recurrentes » (notions, étape enseigner-probabilites-raisonnement) vient après « analyser-production-eleve » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (ecrit-2) · exercices/didactique/concevoir-sequence-prod-1.md : « suites-arithmetiques-geometriques » (notions, étape enseigner-fonctions-donnees) vient après « concevoir-sequence » (étape eleves-sequence).",
  "capes-ext-bac5-2027 (oral-1) · exercices/didactique/lecon-plan-lecon-1.md : « types-de-raisonnement » (notions, étape lecons-notions) vient après « lecon-plan » (étape lecon).",
  "capes-ext-bac5-2027 (oral-1) · exercices/didactique/lecon-plan-lecon-2.md : « theoreme-valeurs-intermediaires » (notions, étape lecons-notions) vient après « lecon-plan » (étape lecon).",
  "capes-ext-bac5-2027 (oral-1) · exercices/didactique/lecon-plan-lecon-2.md : « dichotomie » (notions, étape lecons-notions) vient après « lecon-plan » (étape lecon).",
  "capes-ext-bac5-2027 (oral-1) · exercices/didactique/lecon-plan-lecon-3.md : « experience-aleatoire » (notions, étape lecons-notions) vient après « lecon-plan » (étape lecon).",
  "capes-ext-bac5-2027 (oral-1) · exercices/didactique/lecon-plan-lecon-4.md : « divisibilite-division-euclidienne » (notions, étape lecons-notions) vient après « lecon-plan » (étape lecon).",
  "capes-ext-bac5-2027 (oral-1) · exercices/didactique/lecon-plan-lecon-5.md : « produit-scalaire-plan » (notions, étape lecons-notions) vient après « lecon-plan » (étape lecon).",
  "capes-ext-bac5-2027 (oral-1) · exercices/didactique/lecon-plan-lecon-6.md : « proportionnalite » (notions, étape lecons-notions) vient après « lecon-plan » (étape lecon).",
  "capes-ext-bac5-2027 (entretien) · exercices/didactique/mises-en-situation-entretien-1.md : « evaluation » (notions, étape situations-classe) vient après « mises-en-situation » (étape entretien).",
  "capes-ext-bac5-2027 (entretien) · exercices/didactique/mises-en-situation-entretien-5.md : « remediation-differenciation » (notions, étape situations-classe) vient après « mises-en-situation » (étape entretien).",
  "capes-ext-bac5-2027 (entretien) · exercices/didactique/mises-en-situation-entretien-5.md : « evaluation » (notions, étape situations-classe) vient après « mises-en-situation » (étape entretien)."
]);

describe('contenus livrés', () => {
  const cas = verifierOrdre(construireBase(lireTout(RACINE))).map(decrireCas);

  it('aucune activité ne s’appuie sur une notion présentée plus loin dans le chemin', () => {
    expect(cas.filter((c) => !CAS_CONNUS_DIDACTIQUE.has(c))).toEqual([]);
  });

  it('les cas connus de didactique existent encore (sinon, les retirer de la liste)', () => {
    expect([...CAS_CONNUS_DIDACTIQUE].filter((c) => !cas.includes(c))).toEqual([]);
  });
});
