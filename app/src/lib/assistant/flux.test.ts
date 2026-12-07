import { describe, expect, it } from 'vitest';
import { FICHIERS } from '$lib/activites/fixtures';
import { construireBase } from '$lib/contenus/base';
import { analyserReponse } from './analyse';
import { ADRESSE_CHATGPT, normaliserReponseCollee, texteACopier } from './copier';
import { construireRequeteConversation, contexteObjet } from './conversation';
import { texteAffichable, texteEnCours } from './flux';
import { DepotMemoire } from '$lib/donnees/depot';
import type { EnvoiAssistant, ReglagesAssistant } from '$lib/types';
import { ServiceAssistant } from './service.svelte';
import { reponseSimulee, transportSimule } from './simulation';

const base = construireBase(FICHIERS);

describe('lecture du flux', () => {
  it('suit le texte au fur et à mesure, morceau par morceau', () => {
    const complet = JSON.stringify({ texte: 'Si $f\'(a)=0$, "rien" n\'est sûr.\nÀ voir : \\o/', relances: ['Et ensuite ?'] });
    let deja = '';
    let precedent = '';
    for (let i = 0; i < complet.length; i += 3) {
      deja += complet.slice(i, i + 3);
      const t = texteEnCours(deja);
      // Le texte ne fait que grandir : pas de retour en arrière visible.
      expect(t.startsWith(precedent)).toBe(true);
      precedent = t;
    }
    expect(texteEnCours(complet)).toBe('Si $f\'(a)=0$, "rien" n\'est sûr.\nÀ voir : \\o/');
  });

  it('n’affiche rien tant que le texte n’a pas commencé', () => {
    expect(texteEnCours('')).toBe('');
    expect(texteEnCours('{"rel')).toBe('');
    expect(texteEnCours('```json\n{')).toBe('');
    expect(texteEnCours('{"texte": "')).toBe('');
  });

  it('attend la fin d’un échappement coupé', () => {
    expect(texteEnCours('{"texte": "a\\')).toBe('a');
    expect(texteEnCours('{"texte": "a\\u00')).toBe('a');
    expect(texteEnCours('{"texte": "a\\u00e9b')).toBe('aéb');
  });

  it('accepte un bloc de code, une introduction, ou du texte libre', () => {
    expect(texteEnCours('```json\n{"texte":"Bonjour')).toBe('Bonjour');
    expect(texteEnCours('Voici ma réponse.\n{"rel')).toBe('Voici ma réponse.');
    expect(texteEnCours('Une réponse sans format')).toBe('Une réponse sans format');
  });

  it('retient une formule pas encore fermée', () => {
    expect(texteAffichable('On a $f(x) = x')).toBe('On a');
    expect(texteAffichable('On a $f(x)$ et $$\\int')).toBe('On a $f(x)$ et');
    expect(texteAffichable('Prix : 3 \\$ et $x$')).toBe('Prix : 3 \\$ et $x$');
    expect(texteAffichable('Fini $x$.')).toBe('Fini $x$.');
  });

  it('la réponse simulée suit le format et arrive par morceaux', async () => {
    const ctx = contexteObjet(base, { type: 'notion', id: 'extremum-local' }, 'apres')!;
    const r = construireRequeteConversation({ contexte: ctx, messages: [], question: 'Pourquoi ?', phase: 'apres' });
    const recus: string[] = [];
    const res = await transportSimule('chatgpt', 0).envoyer(r, { surMorceau: (m) => recus.push(m) });
    expect(res.ok).toBe(true);
    expect(recus.length).toBeGreaterThan(5);
    expect(recus.join('')).toBe(res.ok ? res.texte : '');
    const a = analyserReponse('conversation', reponseSimulee(r));
    expect(a.ok && a.valeur.action === 'conversation' && a.valeur.relances.length).toBe(2);
  });
});

describe('copier la question pour ChatGPT', () => {
  it('reprend le contenu de la conversation, sans format JSON', () => {
    const ctx = contexteObjet(base, { type: 'activite', id: 'ex-vf' }, 'apres')!;
    const entree = { contexte: ctx, messages: [], question: 'Pourquoi $x^3$ ?', phase: 'apres' as const };
    const t = texteACopier(entree);
    const r = construireRequeteConversation(entree);
    expect(t).toContain('CAPES externe de mathématiques');
    expect(t).toContain('Si $f\'(a)=0$, alors $f$ admet un extremum local');
    expect(t).toContain('Faux, avec');
    expect(t).toContain('## Ma question\nPourquoi $x^3$ ?');
    expect(t).not.toContain('JSON');
    expect(t).not.toContain('"relances"');
    // Mêmes pièces que la conversation intégrée.
    expect(r.message.replace('## Question du candidat', '## Ma question')).toBe(t.slice(t.indexOf('## Énoncé')).trimEnd());
    expect(ADRESSE_CHATGPT).toBe('https://chatgpt.com/');
  });

  it('pendant un exercice non rendu : pas de corrigé, et la consigne de ne pas donner la solution', () => {
    const ctx = contexteObjet(base, { type: 'activite', id: 'ex-vf' }, 'travail')!;
    const t = texteACopier({ contexte: ctx, messages: [], question: 'Par où commencer ?', phase: 'travail', reponse: 'Je pense que c’est vrai.' });
    expect(t).toContain('sans me donner la solution');
    expect(t).not.toContain('Faux, avec');
    expect(t).toContain('## Ma réponse (en cours)\nJe pense que c’est vrai.');
  });

  it('reprend les échanges précédents à la première personne', () => {
    const ctx = contexteObjet(base, { type: 'notion', id: 'extremum-local' }, 'apres')!;
    const t = texteACopier({
      contexte: ctx,
      messages: [
        { role: 'candidat', texte: 'Question 1', instant: '2026-12-07T10:00:00Z' },
        { role: 'assistant', texte: 'Réponse 1', instant: '2026-12-07T10:00:05Z' }
      ],
      question: 'Question 2',
      phase: 'apres'
    });
    expect(t).toContain('Moi : Question 1');
    expect(t).toContain('Assistant : Réponse 1');
  });

  it('convertit les formules d’une réponse collée', () => {
    expect(normaliserReponseCollee('Soit \\( f(x) = x^3 \\).\r\n\\[\n\\int_0^1 f\n\\]')).toBe('Soit $f(x) = x^3$.\n$$\\int_0^1 f$$');
    expect(normaliserReponseCollee('  déjà $x$  ')).toBe('déjà $x$');
    expect(normaliserReponseCollee('a'.repeat(20000)).length).toBe(12000);
  });
});

describe('conversation au fil de l’eau, par le service', () => {
  const reglages: ReglagesAssistant = { fournisseur: 'chatgpt', confirmerEnvoiPhoto: true, plafondQuotidien: 40, avertissementClaudeAccepte: false };

  it('transmet les morceaux à l’écran, et ne journalise que la réponse complète', async () => {
    const depot = new DepotMemoire();
    const s = new ServiceAssistant({
      depot: () => depot,
      reglages: () => reglages,
      transport: (f) => transportSimule(f, 0),
      activite: () => undefined,
      photos: async () => []
    });
    const ctx = contexteObjet(base, { type: 'notion', id: 'extremum-local' }, 'apres')!;
    const r = construireRequeteConversation({ contexte: ctx, messages: [], question: 'Et la réciproque ?', phase: 'apres' });
    // Premier envoi vers ce fournisseur : confirmation d'abord, rien ne part.
    const premiere = await s.converser(r, r.elements);
    expect(premiere.statut).toBe('confirmation');
    expect(await depot.tous('envois')).toHaveLength(0);

    let vu = '';
    const issue = await s.converser(r, r.elements, { confirme: true, surMorceau: (m) => (vu += m) });
    expect(issue.statut).toBe('reponse');
    expect(texteEnCours(vu)).toContain('La réciproque est fausse');
    const envois = await depot.tous<EnvoiAssistant>('envois');
    expect(envois).toHaveLength(1);
    expect(envois[0].statut).toBe('repondu');
  });

  it('s’arrête au plafond quotidien, sans rien envoyer', async () => {
    const depot = new DepotMemoire();
    let appels = 0;
    const s = new ServiceAssistant({
      depot: () => depot,
      reglages: () => ({ ...reglages, plafondQuotidien: 0 }),
      transport: (f) => ({ fournisseur: f, envoyer: async () => (appels++, { ok: true, texte: '{}' }) }),
      activite: () => undefined,
      photos: async () => []
    });
    const ctx = contexteObjet(base, { type: 'notion', id: 'extremum-local' }, 'apres')!;
    const r = construireRequeteConversation({ contexte: ctx, messages: [], question: 'Q', phase: 'apres' });
    const issue = await s.converser(r, [], { confirme: true, surMorceau: () => {} });
    expect(issue.statut === 'indisponible' && issue.raison).toBe('plafond');
    expect(appels).toBe(0);
  });
});
