import { describe, expect, it, vi } from 'vitest';
import { DepotMemoire } from '$lib/donnees';
import type { EnvoiAssistant, Exercice, PhotoCopie, ReglagesAssistant } from '$lib/types';
import { analyserReponse, extraireJson, indiceDonneLaSolution, phrases, transcriptionDepuisLignes } from './analyse';
import { assistantPour, type ContexteAction, type ReponseTransport, type RequeteIA, type Transport } from './contrat';
import { lireErreurNative } from './fournisseurs';
import { demandesARelancer, envoisDuJour, motifConfirmation, plafondAtteint, type DemandeEnAttente } from './garde-fous';
import { actionsDisponibles, construireRequete, piecesAction, requeteEssai } from './prompts';
import { fournisseurChoisi, ServiceAssistant } from './service.svelte';

const PROV = { origine: 'lemme' as const, relecture: { statut: 'relu' as const } };

function exercice(e: Partial<Exercice> = {}): Exercice {
  return {
    id: 'ex-vf',
    type: 'vrai-faux',
    titre: 'Dérivée nulle et extremum',
    enonce: "Si $f'(a)=0$, alors $f$ admet un extremum local en $a$.",
    indices: ['Pense à $x^3$.'],
    etapeCle: 'Croissante ne suffit pas.',
    corrige: 'Faux, avec $x\\mapsto x^3$ : $f(x) < f(0) < f(y)$ pour $x < 0 < y$.',
    bareme: '2 points : contre-exemple ; 2 points : justification.',
    erreursFrequentes: 'Conclure avec « croissante ».',
    reponseVraiFaux: false,
    notions: ['extremum-local'],
    geste: 'verifier-hypotheses',
    difficulte: 1,
    dureeMinutes: 10,
    profils: [],
    confusions: ['croissante-donc-pas-extremum'],
    chemin: 'exercices/analyse/ex-vf.md',
    ...PROV,
    ...e
  };
}

const photo = (id: string, ordre: number, transcription?: string): PhotoCopie => ({
  id,
  chemin: `photos/${id}.jpg`,
  ordre,
  ajouteeLe: '2026-12-06T10:00:00.000Z',
  transcription
});

const reglages = (r: Partial<ReglagesAssistant> = {}): ReglagesAssistant => ({
  fournisseur: 'chatgpt',
  confirmerEnvoiPhoto: true,
  plafondQuotidien: 40,
  avertissementClaudeAccepte: false,
  ...r
});

const envoi = (instant: string, fournisseur: EnvoiAssistant['fournisseur'] = 'chatgpt'): EnvoiAssistant => ({
  id: `e-${instant}`,
  instant,
  action: 'indice',
  fournisseur,
  elements: []
});

/* ------------------------------------------------------------------ */

describe('construction des requêtes', () => {
  const ctx: ContexteAction = {
    activite: exercice(),
    texte: 'Faux.\nContre-exemple : x^3.',
    choix: [0],
    photos: [photo('p2', 2), photo('p1', 1, 'Faux.')],
    notions: ['Extremum local'],
    confusions: [{ id: 'croissante-donc-pas-extremum', libelle: "Croissante, donc pas d'extremum" }],
    indicesVus: ['Pense à $x^3$.']
  };

  it("l'indice transmet énoncé, copie et corrigé, et interdit la solution", () => {
    const r = construireRequete('indice', ctx);
    expect(r.message).toContain('## Énoncé');
    expect(r.message).toContain('Réponse choisie : faux.');
    expect(r.message).toContain('1. Faux.\n2. Contre-exemple : x^3.');
    expect(r.message).toContain('## Corrigé de référence (relu)');
    expect(r.message).toContain('## Indices déjà donnés');
    expect(r.message).not.toContain('## Barème');
    expect(r.instructions).toMatch(/Ne donne jamais la solution/);
    expect(r.instructions).toMatch(/membre du jury du CAPES/);
    expect(r.instructions).toMatch(/autre démarche|Une démarche différente, correcte et complète, est valide/);
  });

  it('joint les photos dans l’ordre des pages et les liste une à une', () => {
    const r = construireRequete('indice', ctx);
    expect(r.images).toEqual(['photos/p1.jpg', 'photos/p2.jpg']);
    expect(r.elements.filter((e) => e.nature === 'photo').map((e) => e.photoId)).toEqual(['p1', 'p2']);
    expect(r.message).toContain('Transcription vérifiée par le candidat');
  });

  it('« Corrige ma copie » ajoute barème, erreurs fréquentes, rapport et confusions', () => {
    const r = construireRequete('corriger', { ...ctx, rapportJury: 'Le jury attend une comparaison directe.' });
    for (const s of ['## Barème', '## Erreurs fréquentes', '## Extrait du rapport du jury', 'croissante-donc-pas-extremum']) expect(r.message).toContain(s);
    expect(r.elements.map((e) => e.libelle)).toContain('Le rapport du jury');
    expect(r.schema).toMatchObject({ required: expect.arrayContaining(['resultat', 'titre']) });
  });

  it("« Lis ma photo » n'envoie que les photos", () => {
    const r = construireRequete('lire-photo', ctx);
    expect(r.elements.every((e) => e.nature === 'photo')).toBe(true);
    expect(r.message).not.toContain('Énoncé');
    expect(r.message).not.toContain('Corrigé');
    expect(r.message).not.toContain('Transcription vérifiée');
  });

  it('« Explique cette ligne » envoie la ligne, et le corrigé seulement si elle en vient', () => {
    const copie = construireRequete('expliquer-ligne', { ...ctx, ligne: { texte: 'Or f′(x) ≥ 0', source: 'copie' } });
    expect(copie.message).toContain('Or f′(x) ≥ 0');
    expect(copie.message).not.toContain('Corrigé');
    expect(copie.images).toEqual([]);
    const corrige = construireRequete('expliquer-ligne', { ...ctx, ligne: { texte: 'f(x) < f(0)', source: 'corrige' } });
    expect(corrige.message).toContain('Corrigé de référence');
  });

  it("l'entretien transmet la réponse du tour précédent", () => {
    const a = exercice({ type: 'entretien', titre: 'Laïcité' });
    const premier = construireRequete('entretien', { activite: a });
    expect(premier.message).not.toContain('Tour précédent');
    const second = construireRequete('entretien', { activite: a, entretien: { question: 'Que faites-vous si… ?', reponse: 'Je rappelle le cadre.' } });
    expect(second.message).toContain('Je rappelle le cadre.');
  });

  it('chaque action a sa liste de pièces, sans barème pour un indice', () => {
    expect(piecesAction('indice')).not.toContain('bareme');
    expect(piecesAction('lire-photo')).toEqual(['photos']);
  });

  it('un corrigé non relu est annoncé comme tel', () => {
    const r = construireRequete('etape-fragile', { ...ctx, activite: exercice({ relecture: { statut: 'a-relire' } }) });
    expect(r.message).toContain('pas encore relu');
  });

  it("la requête d'essai ne contient aucune donnée personnelle", () => {
    const r = requeteEssai();
    expect(r.images).toEqual([]);
    expect(r.elements).toHaveLength(1);
  });
});

describe('actions proposées', () => {
  const a = exercice();
  it('pendant le travail : indice, puis étape fragile dès qu’il y a une copie', () => {
    expect(actionsDisponibles({ activite: a }, 'travail')).toEqual(['indice']);
    expect(actionsDisponibles({ activite: a, texte: 'Faux.' }, 'travail')).toEqual(['indice', 'etape-fragile']);
  });
  it('après : correction si copie, explication, exemple, et lecture si photos', () => {
    expect(actionsDisponibles({ activite: a, photos: [photo('p', 1)] }, 'correction')).toEqual([
      'corriger',
      'etape-fragile',
      'expliquer-ligne',
      'exemple-simple',
      'lire-photo'
    ]);
  });
  it('oral : question de jury ; entretien : simulation', () => {
    expect(actionsDisponibles({ activite: exercice({ type: 'oral-lecon' }) }, 'travail')).toContain('question-jury');
    expect(actionsDisponibles({ activite: exercice({ type: 'entretien' }) }, 'travail')).toEqual(['entretien']);
  });
});

/* ------------------------------------------------------------------ */

describe('analyse défensive', () => {
  it('extrait un JSON entouré de texte ou dans un bloc de code', () => {
    expect(extraireJson('```json\n{"indice": "a"}\n```')).toEqual({ indice: 'a' });
    expect(extraireJson('Voici : {"indice": "a } b"} et voilà')).toEqual({ indice: 'a } b' });
    expect(extraireJson('{"a": "\\"{"}')).toEqual({ a: '"{' });
    expect(extraireJson('pas de JSON')).toBeUndefined();
    expect(extraireJson('{ cassé')).toBeUndefined();
  });

  it('coupe un indice à deux phrases', () => {
    const r = analyserReponse('indice', JSON.stringify({ indice: 'Une. Deux ? Trois. Quatre.' }));
    expect(r).toEqual({ ok: true, valeur: { action: 'indice', indice: 'Une. Deux ?' } });
  });

  it('ne coupe pas une phrase sur un point dans une formule', () => {
    expect(phrases('Regarde $f(0.5)$ et $x^3$. Puis conclus.')).toHaveLength(2);
  });

  it('écarte un indice qui donne la solution', () => {
    const vf = exercice();
    expect(indiceDonneLaSolution("L'affirmation est fausse.", vf)).toBe('verdict annoncé');
    expect(indiceDonneLaSolution('Une fonction strictement croissante peut-elle avoir un extremum ?', vf)).toBeUndefined();
    const critique = exercice({ type: 'critique', ligneFautive: 2 });
    expect(indiceDonneLaSolution("Regarde la ligne 2.", critique)).toBe('ligne fautive désignée');
    const calcul = exercice({ type: 'calcul', reponseAttendue: '2x\\ln x + x' });
    expect(indiceDonneLaSolution('On obtient $2x \\ln x + x$.', calcul)).toBe('résultat donné');
    expect(analyserReponse('indice', '{"indice": "C\'est faux."}', vf).ok).toBe(false);
  });

  it('lit une correction, renumérote les remarques et borne les champs', () => {
    const r = analyserReponse(
      'corriger',
      JSON.stringify({
        resultat: 'partiel',
        titre: 'Bonne réponse, une étape à consolider',
        commentaire: 'Le passage 1 ne suffit pas.',
        remarques: [{ repere: 7, citation: 'f est croissante', ligne: 3, photo: 1, texte: 'Croissante ne suffit pas.' }, { texte: '' }, 'n’importe quoi'],
        confusions: ['croissante-donc-pas-extremum', 42],
        lecturesIncertaines: [{ ligne: 2, lu: "f'(x) = 3x^2" }, { ligne: 'x' }],
        autreDemarche: 'oui'
      })
    );
    expect(r.ok).toBe(true);
    if (!r.ok || r.valeur.action !== 'corriger') return;
    const c = r.valeur.retour;
    expect(c.origine).toBe('ia');
    expect(c.remarques).toEqual([{ repere: 1, texte: 'Croissante ne suffit pas.', citation: 'f est croissante', ancre: { ligne: 3, photo: '1' } }]);
    expect(c.confusions).toEqual(['croissante-donc-pas-extremum']);
    expect(c.lecturesIncertaines).toEqual([{ ligne: 2, lu: "f'(x) = 3x^2" }]);
    expect(c.autreDemarche).toBeUndefined();
  });

  it('refuse une correction sans verdict valide', () => {
    expect(analyserReponse('corriger', '{"resultat": "bien", "titre": "a", "commentaire": "b"}').ok).toBe(false);
  });

  it('lit une transcription, y compris en simples chaînes', () => {
    const r = analyserReponse('lire-photo', '{"lignes": ["Faux.", {"numero": 9, "texte": "f\'(x) = 3x^2", "incertain": true, "photo": 1}]}');
    expect(r.ok && r.valeur.action === 'lire-photo' && r.valeur.lignes).toEqual([
      { numero: 1, texte: 'Faux.', incertain: false },
      { numero: 2, texte: "f'(x) = 3x^2", incertain: true, photo: 1 }
    ]);
    expect(analyserReponse('lire-photo', '{"lignes": []}').ok).toBe(false);
  });

  it('lit les autres actions et refuse ce qui manque', () => {
    expect(analyserReponse('etape-fragile', '{"passage": "l. 3", "explication": "…", "ligne": "3"}')).toMatchObject({ ok: true, valeur: { ligne: 3 } });
    expect(analyserReponse('exemple-simple', '{"enonce": "a", "etapes": [], "conclusion": "c"}').ok).toBe(false);
    expect(analyserReponse('question-jury', '{"question": "Pourquoi ?"}').ok).toBe(true);
    expect(analyserReponse('entretien', '{}').ok).toBe(false);
    expect(analyserReponse('expliquer-ligne', '[1, 2]').ok).toBe(false);
  });

  it('reconstitue la transcription d’une page', () => {
    const lignes = [
      { numero: 1, texte: 'a', incertain: false, photo: 1 },
      { numero: 2, texte: 'b', incertain: false, photo: 2 },
      { numero: 3, texte: 'c', incertain: false }
    ];
    expect(transcriptionDepuisLignes(lignes, 1)).toBe('a\nc');
  });
});

/* ------------------------------------------------------------------ */

describe('garde-fous', () => {
  it('compte les envois du jour et applique le plafond', () => {
    const envois = [envoi('2026-12-06T09:00:00'), envoi('2026-12-06T18:00:00'), envoi('2026-12-05T18:00:00')];
    expect(envoisDuJour(envois, '2026-12-06')).toBe(2);
    expect(plafondAtteint(envois, '2026-12-06', 2)).toBe(true);
    expect(plafondAtteint(envois, '2026-12-06', 3)).toBe(false);
    expect(plafondAtteint([], '2026-12-06', 0)).toBe(true);
  });

  it('demande confirmation au premier envoi, puis pour les photos seulement si réglé', () => {
    const sansPhoto = { images: [] };
    const avecPhoto = { images: ['photos/p.jpg'] };
    expect(motifConfirmation(sansPhoto, reglages(), 'chatgpt', [])).toBe('premier-envoi');
    expect(motifConfirmation(sansPhoto, reglages(), 'chatgpt', [envoi('2026-12-06T09:00:00', 'claude')])).toBe('premier-envoi');
    const deja = [envoi('2026-12-06T09:00:00')];
    expect(motifConfirmation(sansPhoto, reglages(), 'chatgpt', deja)).toBeUndefined();
    expect(motifConfirmation(avecPhoto, reglages(), 'chatgpt', deja)).toBe('photo');
    expect(motifConfirmation(avecPhoto, reglages({ confirmerEnvoiPhoto: false }), 'chatgpt', deja)).toBeUndefined();
  });

  it("n'active Claude qu'après l'avertissement accepté", () => {
    expect(fournisseurChoisi(reglages({ fournisseur: 'claude' }))).toBeUndefined();
    expect(fournisseurChoisi(reglages({ fournisseur: 'claude', avertissementClaudeAccepte: true }))).toBe('claude');
    expect(fournisseurChoisi(reglages({ fournisseur: 'antigravity' }))).toBeUndefined();
    expect(assistantPour(reglages({ fournisseur: 'aucun' })).connecte).toBe(false);
  });

  it('relance les demandes en attente de la plus ancienne à la plus récente', () => {
    const d = (id: string, creeLe: string, statut: DemandeEnAttente['statut'] = 'en-attente', tentatives = 0): DemandeEnAttente => ({
      id,
      creeLe,
      action: 'indice',
      fournisseur: 'chatgpt',
      contexte: { activiteId: 'ex-vf' },
      raison: 'hors-ligne',
      statut,
      tentatives
    });
    expect(demandesARelancer([d('b', '2'), d('a', '1'), d('c', '0', 'repondue'), d('e', '0', 'en-attente', 9)]).map((x) => x.id)).toEqual(['a', 'b']);
  });

  it('lit les erreurs natives quelle que soit leur forme', () => {
    expect(lireErreurNative({ raison: 'quota', message: 'x' })).toEqual({ raison: 'quota', message: 'x' });
    expect(lireErreurNative({ raison: 'inconnue' })).toEqual({ raison: 'erreur', message: '' });
    expect(lireErreurNative('boum')).toEqual({ raison: 'erreur', message: 'boum' });
  });
});

/* ------------------------------------------------------------------ */

function transportSimule(reponses: ReponseTransport[]): Transport & { requetes: RequeteIA[] } {
  const requetes: RequeteIA[] = [];
  return {
    fournisseur: 'chatgpt',
    requetes,
    async envoyer(r) {
      requetes.push(r);
      return reponses.shift() ?? { ok: false, raison: 'erreur' };
    }
  };
}

function service(transport: Transport, r: Partial<ReglagesAssistant> = {}, enLigne = () => true) {
  const depot = new DepotMemoire();
  const a = exercice();
  const s = new ServiceAssistant({
    depot: () => depot,
    reglages: () => reglages(r),
    transport: () => transport,
    activite: (id) => (id === a.id ? a : undefined),
    photos: async (ids) => ids.map((id, i) => photo(id, i + 1)),
    enLigne,
    maintenant: () => new Date('2026-12-06T12:00:00')
  });
  return { s, depot, a };
}

describe('service', () => {
  it('demande confirmation au premier envoi, puis envoie et journalise', async () => {
    const t = transportSimule([{ ok: true, texte: '{"indice": "Une fonction constante est-elle croissante ?"}' }]);
    const { s, depot, a } = service(t);
    const premiere = await s.demander('indice', { activite: a, texte: 'Faux.' });
    expect(premiere).toMatchObject({ statut: 'confirmation', motif: 'premier-envoi' });
    expect(t.requetes).toHaveLength(0);
    const issue = await s.demander('indice', { activite: a, texte: 'Faux.' }, { confirme: true });
    expect(issue).toMatchObject({ statut: 'reponse', reponse: { action: 'indice' } });
    const journal = await depot.tous<EnvoiAssistant>('envois');
    expect(journal).toHaveLength(1);
    expect(journal[0]).toMatchObject({ action: 'indice', fournisseur: 'chatgpt', statut: 'repondu', activiteId: 'ex-vf' });
    expect(journal[0].elements).toContain('Ta réponse écrite au clavier');
  });

  it("n'envoie rien sans fournisseur, et respecte le plafond", async () => {
    const t = transportSimule([]);
    const aucun = service(t, { fournisseur: 'aucun' });
    expect(await aucun.s.demander('indice', { activite: aucun.a }, { confirme: true })).toMatchObject({ statut: 'indisponible', raison: 'non-connecte' });
    const plafond = service(t, { plafondQuotidien: 0 });
    expect(await plafond.s.demander('indice', { activite: plafond.a }, { confirme: true })).toMatchObject({ statut: 'indisponible', raison: 'plafond' });
    expect(t.requetes).toHaveLength(0);
  });

  it('hors ligne : rien ne part, la demande peut attendre et repart au retour', async () => {
    let enLigne = false;
    const t = transportSimule([{ ok: true, texte: '{"indice": "Regarde le signe de $x^3$."}' }]);
    const { s, a } = service(t, {}, () => enLigne);
    const issue = await s.demander('indice', { activite: a, texte: 'Faux.' }, { confirme: true });
    expect(issue).toMatchObject({ statut: 'indisponible', raison: 'hors-ligne', peutAttendre: true });
    await s.mettreEnAttente('indice', { activite: a, texte: 'Faux.' }, 'hors-ligne');
    expect(s.enAttente).toHaveLength(1);
    expect(await s.relancerFile()).toBe(0);
    expect(s.enAttente[0].tentatives).toBe(1);
    enLigne = true;
    expect(await s.relancerFile()).toBe(1);
    expect(s.enAttente).toHaveLength(0);
    expect(s.reponsesPour('ex-vf')[0].reponse).toMatchObject({ action: 'indice' });
    expect(t.requetes[0].message).toContain('1. Faux.');
  });

  it('écarte une réponse illisible et le note au journal', async () => {
    const t = transportSimule([{ ok: true, texte: 'Je ne peux pas répondre en JSON.' }]);
    const { s, a } = service(t);
    s.envois = [envoi('2026-12-01T10:00:00')];
    const issue = await s.demander('expliquer-ligne', { activite: a, ligne: { texte: 'f(0) = 0', source: 'enonce' } });
    expect(issue).toMatchObject({ statut: 'indisponible', raison: 'reponse-illisible' });
    expect(s.envois.at(-1)).toMatchObject({ statut: 'echec' });
  });

  it('quota : noté au journal, la demande peut attendre', async () => {
    const t = transportSimule([{ ok: false, raison: 'quota', message: 'limite' }]);
    const { s, a } = service(t);
    s.envois = [envoi('2026-12-01T10:00:00')];
    const issue = await s.demander('indice', { activite: a }, {});
    expect(issue).toMatchObject({ statut: 'indisponible', raison: 'quota', peutAttendre: true });
    expect(s.envois).toHaveLength(2);
  });

  it('ne garde que les confusions connues de l’activité', async () => {
    const t = transportSimule([
      { ok: true, texte: '{"resultat":"partiel","titre":"t","commentaire":"c","remarques":[],"confusions":["inventee","croissante-donc-pas-extremum"]}' }
    ]);
    const { s, a } = service(t);
    s.envois = [envoi('2026-12-01T10:00:00')];
    const issue = await s.demander('corriger', {
      activite: a,
      texte: 'Faux.',
      confusions: [{ id: 'croissante-donc-pas-extremum', libelle: 'x' }]
    });
    expect(issue.statut === 'reponse' && issue.reponse.action === 'corriger' && issue.reponse.retour.confusions).toEqual(['croissante-donc-pas-extremum']);
  });

  it('demande confirmation pour une photo, puis l’envoie par son chemin', async () => {
    const t = transportSimule([{ ok: true, texte: '{"lignes": [{"numero": 1, "texte": "Faux.", "incertain": false}]}' }]);
    const { s, a } = service(t);
    s.envois = [envoi('2026-12-01T10:00:00')];
    const ctx = { activite: a, photos: [photo('p1', 1)] };
    const c = await s.demander('lire-photo', ctx);
    expect(c).toMatchObject({ statut: 'confirmation', motif: 'photo', elements: [{ nature: 'photo', libelle: 'Photo 1 de ta copie' }] });
    await s.demander('lire-photo', ctx, { confirme: true });
    expect(t.requetes[0].images).toEqual(['photos/p1.jpg']);
  });

  it('refuse un second envoi pendant qu’une demande est en route', async () => {
    let liberer: (r: ReponseTransport) => void = () => {};
    const t: Transport = { fournisseur: 'chatgpt', envoyer: vi.fn(() => new Promise<ReponseTransport>((r) => (liberer = r))) };
    const { s, a } = service(t);
    s.envois = [envoi('2026-12-01T10:00:00')];
    const premier = s.demander('indice', { activite: a });
    const second = await s.demander('indice', { activite: a });
    expect(second).toMatchObject({ statut: 'indisponible', raison: 'erreur' });
    liberer({ ok: true, texte: '{"indice": "Piste."}' });
    expect(await premier).toMatchObject({ statut: 'reponse' });
  });
});
