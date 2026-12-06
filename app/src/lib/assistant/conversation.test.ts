import { describe, expect, it } from 'vitest';
import { FICHIERS, tentative } from '$lib/activites/fixtures';
import { construireBase } from '$lib/contenus/base';
import type { ErreurCarnet, MessageConversation } from '$lib/types';
import { analyserReponse } from './analyse';
import {
  construireRequeteConversation,
  contexteObjet,
  conversationSur,
  historiqueEnvoye,
  MESSAGES_COMPLETS,
  nouvelleConversation,
  piecesNouvelles,
  resumeHistorique
} from './conversation';

const base = construireBase(FICHIERS);
const libelles = (r: { elements: { libelle: string }[] }) => r.elements.map((e) => e.libelle);
const message = (role: MessageConversation['role'], texte: string): MessageConversation => ({ role, texte, instant: '2027-01-10T10:00:00Z' });

describe('ce qui part avec une question', () => {
  it('envoie la fiche pour une notion', () => {
    const c = contexteObjet(base, { type: 'notion', id: 'extremum-local' }, 'apres')!;
    expect(c.titre).toBe('Extremum local');
    expect(c.pieces[0].texte).toContain("f'(a)=0");
  });

  it('ne joint pas le corrigé tant que l’exercice n’est pas rendu, et guide sans donner la solution', () => {
    const pendant = contexteObjet(base, { type: 'activite', id: 'ex-vf' }, 'travail')!;
    expect(pendant.pieces.map((p) => p.nature)).not.toContain('corrige');
    const r = construireRequeteConversation({ contexte: pendant, messages: [], question: 'Par où commencer ?', phase: 'travail' });
    expect(r.instructions).toContain('sans donner la solution');
    expect(r.message).not.toContain('Faux, avec');

    const apres = contexteObjet(base, { type: 'activite', id: 'ex-vf' }, 'apres')!;
    const r2 = construireRequeteConversation({ contexte: apres, messages: [], question: 'Pourquoi ?', phase: 'apres' });
    expect(r2.message).toContain('Faux, avec');
    expect(r2.instructions).not.toContain('sans donner la solution');
  });

  it('montre la question d’un QCM, et ses explications seulement après la réponse', () => {
    expect(contexteObjet(base, { type: 'activite', id: 'qcm-simple' }, 'travail')!.pieces[0].texte).not.toContain('Oui.');
    expect(contexteObjet(base, { type: 'activite', id: 'qcm-simple' }, 'apres')!.pieces[0].texte).toContain('Oui.');
  });

  it('reprend l’explication et les confusions d’une erreur du carnet', () => {
    const e: ErreurCarnet = {
      id: 'e1',
      creeLe: '2027-01-08',
      activiteId: 'ex-vf',
      tentativeId: 't1',
      notions: ['extremum-local'],
      confusions: ['croissante-donc-pas-extremum'],
      explication: 'J’ai cru que la dérivée nulle suffisait.',
      explicationOrigine: 'utilisateur',
      tentatives: [],
      statut: 'active'
    };
    const c = contexteObjet(base, { type: 'erreur', id: 'e1' }, 'travail', [e])!;
    const textes = c.pieces.map((p) => p.texte).join('\n');
    expect(textes).toContain('dérivée nulle suffisait');
    expect(textes).toContain("Croissante, donc pas d'extremum");
    expect(c.pieces.map((p) => p.nature)).toContain('corrige');
  });

  it('ne joint la réponse et l’historique que s’ils sont fournis', () => {
    const c = contexteObjet(base, { type: 'activite', id: 'ex-vf' }, 'apres')!;
    const sans = construireRequeteConversation({ contexte: c, messages: [], question: 'Et alors ?', phase: 'apres' });
    expect(libelles(sans).join()).not.toMatch(/Ta réponse|historique/);
    const historique = resumeHistorique(base, c.notions, [tentative({ resultat: 'echoue', autonomie: 'corrige' })], []);
    expect(historique).toContain('pas encore, avec le corrigé');
    const avec = construireRequeteConversation({ contexte: c, messages: [], question: 'Et alors ?', phase: 'apres', reponse: 'Vrai.', historique });
    expect(libelles(avec)).toContain('Ta réponse');
    expect(avec.message).toContain('Historique du candidat');
  });
});

describe('le fil de la conversation', () => {
  it('reprend les derniers échanges en entier et rappelle les plus anciennes questions en bref', () => {
    const messages = Array.from({ length: MESSAGES_COMPLETS + 4 }, (_, i) => message(i % 2 ? 'assistant' : 'candidat', `message ${i}`));
    const h = historiqueEnvoye(messages)!;
    expect(h).toContain('Questions plus anciennes');
    expect(h).toContain('- message 0');
    expect(h).not.toContain('message 1\n');
    expect(h).toContain(`Toi : message ${MESSAGES_COMPLETS + 3}`);
  });

  it('ne redemande confirmation que pour des pièces nouvelles', () => {
    const c = contexteObjet(base, { type: 'notion', id: 'extremum-local' }, 'apres')!;
    const r = construireRequeteConversation({ contexte: c, messages: [message('candidat', 'a'), message('assistant', 'b')], question: 'Et ensuite ?', phase: 'apres' });
    expect(piecesNouvelles(r, [])).toHaveLength(1);
    expect(piecesNouvelles(r, ['La fiche « Extremum local »'])).toHaveLength(0);
  });

  it('retrouve la conversation la plus récente sur un objet', () => {
    const a = { ...nouvelleConversation('a', { type: 'notion', id: 'n' }, 'N', '2027-01-01T00:00:00Z'), majLe: '2027-01-02T00:00:00Z' };
    const b = { ...nouvelleConversation('b', { type: 'notion', id: 'n' }, 'N', '2027-01-01T00:00:00Z'), majLe: '2027-01-05T00:00:00Z' };
    const autre = nouvelleConversation('c', { type: 'activite', id: 'n' }, 'X', '2027-01-09T00:00:00Z');
    expect(conversationSur([a, b, autre], { type: 'notion', id: 'n' })?.id).toBe('b');
  });

  it('lit la réponse de l’assistant et ses relances', () => {
    const r = analyserReponse('conversation', '{"texte": "Pense à $x^3$.", "relances": ["Et en dimension 2 ?", "a", "b", "c"]}');
    expect(r.ok && r.valeur.action === 'conversation' && r.valeur.relances).toEqual(['Et en dimension 2 ?', 'a', 'b']);
    expect(analyserReponse('conversation', '{"texte": ""}').ok).toBe(false);
  });
});
