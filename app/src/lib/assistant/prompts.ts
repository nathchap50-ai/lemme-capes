/**
 * Construction des requêtes à l'assistant (docs/06 § 6.5). Fonctions pures, à base de règles :
 * pour chaque action, on choisit ce qui part (et seulement cela), on le met en forme,
 * et on écrit la consigne et le format de réponse. Le candidat n'écrit jamais de prompt.
 */
import { LIBELLES_ACTIVITES } from '$lib/types';
import type { ActionAssistant, ContexteAction, ElementEnvoye, RequeteIA } from './contrat';

/* ------------------------------------------------------------------ */
/* Catalogue des actions                                               */
/* ------------------------------------------------------------------ */

export interface DefinitionAction {
  id: ActionAssistant;
  /** Libellé du bouton, à la première personne comme les niveaux d'aide. */
  libelle: string;
  /** Une phrase qui dit ce que l'action fait. */
  description: string;
}

export const ACTIONS: Record<ActionAssistant, DefinitionAction> = {
  indice: { id: 'indice', libelle: 'Donne-moi un indice', description: 'Une piste en une ou deux phrases, jamais la solution.' },
  'etape-fragile': {
    id: 'etape-fragile',
    libelle: "Trouve l'étape fragile",
    description: 'Le passage de ta copie qui ne tient pas encore, et pourquoi.'
  },
  corriger: {
    id: 'corriger',
    libelle: 'Corrige ma copie',
    description: 'Un verdict et des remarques sur ta copie ; une autre démarche valide est acceptée.'
  },
  'expliquer-ligne': { id: 'expliquer-ligne', libelle: 'Explique cette ligne', description: 'Une explication courte de la ligne choisie.' },
  'exemple-simple': { id: 'exemple-simple', libelle: 'Un exemple plus simple', description: 'Un exemple guidé sur la même idée, plus accessible.' },
  'question-jury': { id: 'question-jury', libelle: 'Pose-moi une question de jury', description: 'Une question de relance, comme à l’oral.' },
  entretien: { id: 'entretien', libelle: "Simule l'entretien", description: 'Une question du jury, puis un retour sur ta réponse.' },
  'lire-photo': { id: 'lire-photo', libelle: 'Lis ma photo', description: 'La transcription de ta copie ; les passages douteux te sont soumis.' },
  conversation: { id: 'conversation', libelle: 'Question libre', description: 'Une question sur ce que tu as sous les yeux, avec la suite de l’échange.' }
};

/** Types d'activité qui relèvent de l'oral. */
const ORAL = new Set(['oral-lecon', 'oral-exercice', 'entretien']);

/**
 * Actions proposées pour une activité, selon le moment (pendant le travail ou après) et ce que
 * le candidat a produit. L'ordre est celui de l'affichage.
 */
export function actionsDisponibles(
  ctx: Pick<ContexteAction, 'activite' | 'texte' | 'photos' | 'expression' | 'choix'>,
  phase: 'travail' | 'correction'
): ActionAssistant[] {
  const type = ctx.activite.type;
  const copie = aCopie(ctx);
  const photos = (ctx.photos?.length ?? 0) > 0;
  const res: ActionAssistant[] = [];
  if (type === 'entretien') {
    res.push('entretien');
  } else if (phase === 'travail') {
    res.push('indice');
    if (copie) res.push('etape-fragile');
    if (ORAL.has(type)) res.push('question-jury');
  } else {
    if (copie) res.push('corriger', 'etape-fragile');
    res.push('expliquer-ligne', 'exemple-simple');
    if (ORAL.has(type)) res.push('question-jury');
  }
  if (photos) res.push('lire-photo');
  return res;
}

function aCopie(ctx: Pick<ContexteAction, 'texte' | 'photos' | 'expression' | 'choix'>): boolean {
  return !!ctx.texte?.trim() || (ctx.photos?.length ?? 0) > 0 || !!ctx.expression?.trim() || (ctx.choix?.length ?? 0) > 0;
}

/* ------------------------------------------------------------------ */
/* Consignes                                                           */
/* ------------------------------------------------------------------ */

/** Rôle commun : un membre du jury du CAPES, exigeant et juste. */
export const CONSIGNES_SYSTEME = `Tu es membre du jury du CAPES externe de mathématiques. Tu aides une personne qui prépare le concours, en travaillant à partir de ce que l'application Lemme te transmet : énoncé, copie, corrigé de référence.

Règles :
- Exactitude mathématique avant tout : hypothèses complètes, quantificateurs explicites, notations du programme, contre-exemples vérifiés.
- Tu juges un raisonnement, pas sa ressemblance avec le corrigé. Une démarche différente, correcte et complète, est valide : tu le dis.
- Le corrigé de référence est une aide, pas une vérité absolue. S'il te semble faux ou incomplet, signale-le avec prudence.
- Tu t'appuies sur ce qui est écrit dans la copie et tu le cites. Tu n'inventes pas ce qui n'y figure pas ; si un passage est illisible, tu le dis.
- Ton : tutoiement, précis, sobre et bienveillant. Pas de compliments vagues, pas de superlatifs, pas de points d'exclamation, pas d'emoji.
- Formules en LaTeX entre $…$ (par exemple $f'(a) = 0$).
- Tu réponds uniquement par un objet JSON valide qui suit le format demandé, sans texte avant ni après, sans bloc de code.`;

interface DefinitionPrompt {
  consigne: string;
  /** Format montré au modèle (exemple commenté). */
  format: string;
  schema: Record<string, unknown>;
}

const texte = { type: 'string' } as const;
const entier = { type: 'integer' } as const;
const objet = (proprietes: Record<string, unknown>, requis: string[]) => ({
  type: 'object',
  properties: proprietes,
  required: requis,
  additionalProperties: false
});

/* Panneau « Demander » (conversation suivie) : la requête est construite dans `conversation.ts`. */
export const CONSIGNE_CONVERSATION = `Action : répondre à une question du candidat, dans une conversation suivie.
- Appuie-toi sur le contexte transmis (fiche, énoncé, corrigé) et sur les échanges précédents ; si la question sort de ce contexte, réponds quand même si elle relève du programme du CAPES.
- Réponse claire et courte : quelques paragraphes au plus, en Markdown sobre (listes si utile), formules en LaTeX entre $…$ ou $$…$$.
- Si tu proposes un exemple ou un contre-exemple, vérifie-le. Si tu n'es pas sûr, dis-le.
- "relances" : zéro à trois questions courtes que le candidat pourrait poser ensuite, formulées à la première personne (par exemple « Et si la fonction n'est pas continue ? »).`;

export const CONSIGNE_TRAVAIL = `Le candidat cherche encore cet exercice : guide-le sans donner la solution. Ni le résultat, ni la réponse vrai/faux, ni le contre-exemple attendu, ni l'étape décisive rédigée. Préfère une question qui oriente ou un rappel de cours.`;

export const FORMAT_CONVERSATION = '{"texte": "…", "relances": ["…"]}';
export const SCHEMA_CONVERSATION = {
  type: 'object',
  properties: { texte: { type: 'string' }, relances: { type: 'array', items: { type: 'string' } } },
  required: ['texte', 'relances'],
  additionalProperties: false
};

const PROMPTS: Record<ActionAssistant, DefinitionPrompt> = {
  indice: {
    consigne: `Action : donner UN indice.
- Une ou deux phrases au plus, de préférence une question qui oriente.
- Ne donne jamais la solution : ni le résultat, ni la réponse vrai/faux, ni le contre-exemple, ni l'étape décisive rédigée.
- Pars de là où en est la copie, s'il y en a une. Ne répète pas un indice déjà donné : va un cran plus loin, sans franchir la ligne.`,
    format: '{"indice": "…"}',
    schema: objet({ indice: texte }, ['indice'])
  },
  'etape-fragile': {
    consigne: `Action : trouver l'étape fragile de la copie.
- Désigne UN passage précis de la copie (cite-le), celui qui ne tient pas ou pas encore.
- Explique en deux à quatre phrases pourquoi il ne suffit pas, et ce qu'il faudrait établir. Ne rédige pas la suite de la preuve.
- Si la copie est juste et complète, dis-le dans "explication" et cite le passage le plus délicat.
- "ligne" : numéro de ligne dans la copie si tu peux le donner ; "photo" : numéro de la photo (1 = première).`,
    format: '{"passage": "citation du passage", "ligne": 3, "photo": 1, "explication": "…"}',
    schema: objet({ passage: texte, ligne: entier, photo: entier, explication: texte }, ['passage', 'explication'])
  },
  corriger: {
    consigne: `Action : corriger la copie comme au concours.
- "resultat" : "reussi" (juste et complet), "partiel" (idée juste, rédaction ou justification insuffisante) ou "echoue".
- "titre" : une ligne sobre qui résume le verdict (par exemple « Bonne réponse, une étape à consolider »).
- "commentaire" : deux ou trois phrases ; renvoie aux remarques par leur numéro.
- "remarques" : une par passage à reprendre, numérotées à partir de 1, avec la citation exacte du passage et, si possible, la ligne et la photo.
- "autreDemarche" : true si la copie suit une démarche différente du corrigé et qu'elle est valide.
- "confusions" : identifiants pris UNIQUEMENT dans la liste des confusions fournie, s'il y en a qui s'appliquent ; sinon [].
- "lecturesIncertaines" : passages de la photo que tu as lus sans certitude (ligne et ce que tu as lu) ; sinon [].
- Applique le barème s'il est fourni.`,
    format:
      '{"resultat": "partiel", "titre": "…", "commentaire": "…", "remarques": [{"repere": 1, "citation": "…", "ligne": 3, "photo": 1, "texte": "…"}], "autreDemarche": false, "confusions": [], "lecturesIncertaines": [{"ligne": 2, "lu": "…"}]}',
    schema: objet(
      {
        resultat: { type: 'string', enum: ['reussi', 'partiel', 'echoue'] },
        titre: texte,
        commentaire: texte,
        remarques: {
          type: 'array',
          items: objet({ repere: entier, citation: texte, ligne: entier, photo: entier, texte }, ['repere', 'texte'])
        },
        autreDemarche: { type: 'boolean' },
        confusions: { type: 'array', items: texte },
        lecturesIncertaines: { type: 'array', items: objet({ ligne: entier, lu: texte }, ['ligne', 'lu']) }
      },
      ['resultat', 'titre', 'commentaire', 'remarques', 'confusions']
    )
  },
  'expliquer-ligne': {
    consigne: `Action : expliquer la ligne indiquée.
- Trois à six phrases : ce que dit la ligne, pourquoi elle est vraie ici (quelle hypothèse ou quel résultat du cours elle utilise), et ce qu'elle apporte à la suite.
- Reste sur cette ligne : ne refais pas tout l'exercice.`,
    format: '{"explication": "…"}',
    schema: objet({ explication: texte }, ['explication'])
  },
  'exemple-simple': {
    consigne: `Action : proposer un exemple plus simple sur la même idée.
- Un énoncé court et accessible qui isole la difficulté de l'exercice (ou l'erreur commise, si elle est indiquée).
- Trois à cinq étapes guidées, chacune en une phrase, puis une conclusion qui fait le lien avec l'exercice.
- Vérifie chaque calcul et chaque contre-exemple.`,
    format: '{"enonce": "…", "etapes": ["…", "…"], "conclusion": "…"}',
    schema: objet({ enonce: texte, etapes: { type: 'array', items: texte }, conclusion: texte }, ['enonce', 'etapes', 'conclusion'])
  },
  'question-jury': {
    consigne: `Action : poser UNE question de relance, comme le jury à l'oral.
- Une question précise, qui teste la compréhension (hypothèse oubliée, cas limite, lien avec une autre notion, justification d'un choix).
- "intention" : en une phrase, ce que la question cherche à vérifier (affiché après la réponse du candidat).`,
    format: '{"question": "…", "intention": "…"}',
    schema: objet({ question: texte, intention: texte }, ['question'])
  },
  entretien: {
    consigne: `Action : simuler l'entretien avec le jury (épreuve d'oral, partie « motivation et connaissance du métier »).
- Si aucune réponse du candidat n'est fournie : pose UNE question réaliste du jury sur le thème, dans "question".
- Si une réponse est fournie : donne dans "retour" un avis de jury en trois à cinq phrases, avec "pointsForts" et "aAmeliorer" (deux ou trois éléments chacun), et éventuellement une relance dans "question".
- Appuie-toi sur les textes de référence du métier (référentiel de compétences, valeurs de la République, laïcité, inclusion) sans réciter.`,
    format: '{"question": "…", "retour": "…", "pointsForts": ["…"], "aAmeliorer": ["…"]}',
    schema: objet(
      { question: texte, retour: texte, pointsForts: { type: 'array', items: texte }, aAmeliorer: { type: 'array', items: texte } },
      []
    )
  },
  'lire-photo': {
    consigne: `Action : transcrire fidèlement la copie manuscrite photographiée.
- Recopie ligne par ligne ce qui est écrit, y compris les erreurs : ne corrige rien, ne complète rien.
- Formules en LaTeX entre $…$.
- "incertain" : true pour toute ligne dont un symbole ou un mot est douteux (indice, exposant, signe, lettre).
- "photo" : numéro de la photo (1 = première). Numérote les lignes à partir de 1 sur l'ensemble de la copie.
- "remarque" : une phrase si une partie est illisible ou coupée ; sinon omets-la.`,
    format: '{"lignes": [{"numero": 1, "texte": "…", "incertain": false, "photo": 1}], "remarque": "…"}',
    schema: objet(
      {
        lignes: { type: 'array', items: objet({ numero: entier, texte, incertain: { type: 'boolean' }, photo: entier }, ['numero', 'texte', 'incertain']) },
        remarque: texte
      },
      ['lignes']
    )
  },
  conversation: { consigne: CONSIGNE_CONVERSATION, format: FORMAT_CONVERSATION, schema: SCHEMA_CONVERSATION }
};

/* ------------------------------------------------------------------ */
/* Ce qui part, action par action (§ 6.5)                              */
/* ------------------------------------------------------------------ */

type Piece = 'enonce' | 'copie' | 'photos' | 'corrige' | 'bareme' | 'erreurs' | 'rapport' | 'ligne' | 'notions' | 'confusions' | 'indices' | 'entretien';

const PIECES: Record<ActionAssistant, Piece[]> = {
  indice: ['enonce', 'copie', 'photos', 'corrige', 'indices'],
  'etape-fragile': ['enonce', 'copie', 'photos', 'corrige', 'bareme'],
  corriger: ['enonce', 'copie', 'photos', 'corrige', 'bareme', 'erreurs', 'rapport', 'confusions'],
  'expliquer-ligne': ['enonce', 'ligne'],
  'exemple-simple': ['enonce', 'notions', 'confusions'],
  'question-jury': ['enonce', 'notions', 'copie'],
  entretien: ['enonce', 'entretien'],
  'lire-photo': ['photos'],
  // La conversation construit sa requête elle-même (`conversation.ts`).
  conversation: []
};

/** Les pièces que transmet chaque action (exposé pour les tests et l'écran de confirmation). */
export function piecesAction(action: ActionAssistant): readonly string[] {
  return PIECES[action];
}

function lignesNumerotees(t: string): string {
  return t
    .trim()
    .split(/\r?\n/)
    .map((l, i) => `${i + 1}. ${l}`)
    .join('\n');
}

function reponseChoisie(ctx: ContexteAction): string | undefined {
  const a = ctx.activite;
  if (!ctx.choix?.length) return undefined;
  if (a.type === 'vrai-faux') return `Réponse choisie : ${ctx.choix[0] === 1 ? 'vrai' : 'faux'}.`;
  if (a.type === 'critique') return `Ligne désignée comme fausse : ligne ${ctx.choix[0] + 1}.`;
  return undefined;
}

const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

/**
 * Construit la requête complète d'une action. Seules les pièces prévues pour l'action partent ;
 * la liste `elements` dit exactement lesquelles (écran de confirmation, journal).
 */
export function construireRequete(action: ActionAssistant, ctx: ContexteAction): RequeteIA {
  const a = ctx.activite;
  const pieces = new Set(PIECES[action]);
  const sections: string[] = [];
  const elements: ElementEnvoye[] = [];
  const images: string[] = [];

  if (pieces.has('enonce')) {
    const entete = [`Type d'activité : ${LIBELLES_ACTIVITES[a.type]}.`, `Titre : ${a.titre}.`];
    let corps = a.enonce.trim();
    if (a.type === 'critique' && a.raisonnement?.length) corps += `\n\nRaisonnement à examiner :\n${a.raisonnement.map((l, i) => `${i + 1}. ${l}`).join('\n')}`;
    sections.push(`## Énoncé\n${entete.join('\n')}\n\n${corps}`);
    elements.push({ nature: 'enonce', libelle: `L'énoncé de l'exercice « ${a.titre} »` });
  }

  if (pieces.has('notions') && ctx.notions?.length) {
    sections.push(`## Notions travaillées\n${ctx.notions.map((n) => `- ${n}`).join('\n')}`);
    elements.push({ nature: 'notion', libelle: `Les notions travaillées (${ctx.notions.join(', ')})` });
  }

  if (pieces.has('copie')) {
    const morceaux: string[] = [];
    const choix = reponseChoisie(ctx);
    if (choix) morceaux.push(choix);
    if (ctx.expression?.trim()) morceaux.push(`Résultat saisi : $${ctx.expression.trim()}$`);
    if (ctx.texte?.trim()) morceaux.push(`Copie rédigée au clavier (lignes numérotées) :\n${lignesNumerotees(ctx.texte)}`);
    if (morceaux.length) {
      sections.push(`## Copie du candidat\n${morceaux.join('\n\n')}`);
      elements.push({ nature: 'copie', libelle: ctx.texte?.trim() ? 'Ta réponse écrite au clavier' : 'Ta réponse' });
    }
  }

  if (pieces.has('photos') && ctx.photos?.length) {
    const photos = [...ctx.photos].sort((x, y) => x.ordre - y.ordre);
    const transcrites = photos.filter((p) => p.transcription?.trim());
    sections.push(
      `## Photos de la copie\n${pluriel(photos.length, 'photo')} jointe${photos.length > 1 ? 's' : ''}, dans l'ordre des pages (photo 1 = première page).` +
        (transcrites.length && action !== 'lire-photo'
          ? `\n\nTranscription vérifiée par le candidat :\n${transcrites.map((p) => `Photo ${photos.indexOf(p) + 1} :\n${p.transcription!.trim()}`).join('\n\n')}`
          : '')
    );
    photos.forEach((p, i) => {
      images.push(p.chemin);
      elements.push({ nature: 'photo', libelle: `Photo ${i + 1} de ta copie`, photoId: p.id });
    });
  }

  if (pieces.has('ligne') && ctx.ligne?.texte.trim()) {
    const provenance = { corrige: 'du corrigé', copie: 'de ta copie', enonce: "de l'énoncé" }[ctx.ligne.source];
    sections.push(`## Ligne à expliquer (${provenance.replace('ta copie', 'la copie')})\n${ctx.ligne.texte.trim()}`);
    elements.push({ nature: 'ligne', libelle: `La ligne choisie ${provenance}` });
    if (ctx.ligne.source === 'corrige') {
      sections.push(`## Corrigé de référence (contexte)\n${a.corrige.trim()}`);
      elements.push({ nature: 'corrige', libelle: 'Le corrigé de Lemme' });
    }
  }

  if (pieces.has('entretien') && ctx.entretien?.reponse.trim()) {
    sections.push(`## Tour précédent\nQuestion du jury : ${ctx.entretien.question.trim()}\n\nRéponse du candidat :\n${ctx.entretien.reponse.trim()}`);
    elements.push({ nature: 'reponse', libelle: 'Ta réponse à la question du jury' });
  }

  if (pieces.has('corrige')) {
    const relu = a.relecture.statut === 'relu' ? 'relu' : 'pas encore relu par un humain';
    sections.push(`## Corrigé de référence (${relu})\n${a.corrige.trim()}`);
    elements.push({ nature: 'corrige', libelle: 'Le corrigé de Lemme' });
  }

  if (pieces.has('bareme') && a.bareme?.trim()) {
    sections.push(`## Barème\n${a.bareme.trim()}`);
    elements.push({ nature: 'bareme', libelle: 'Le barème' });
  }

  if (pieces.has('erreurs') && a.erreursFrequentes?.trim()) {
    sections.push(`## Erreurs fréquentes\n${a.erreursFrequentes.trim()}`);
  }

  if (pieces.has('rapport') && ctx.rapportJury?.trim()) {
    sections.push(`## Extrait du rapport du jury\n${ctx.rapportJury.trim()}`);
    elements.push({ nature: 'rapport', libelle: 'Le rapport du jury' });
  }

  if (pieces.has('confusions') && ctx.confusions?.length) {
    sections.push(`## Confusions possibles (identifiant : description)\n${ctx.confusions.map((c) => `- ${c.id} : ${c.libelle}`).join('\n')}`);
  }

  if (pieces.has('indices') && ctx.indicesVus?.length) {
    sections.push(`## Indices déjà donnés\n${ctx.indicesVus.map((i) => `- ${i}`).join('\n')}`);
    elements.push({ nature: 'indices', libelle: 'Les indices déjà vus' });
  }

  const p = PROMPTS[action];
  return {
    action,
    instructions: `${CONSIGNES_SYSTEME}\n\n${p.consigne}\n\nFormat de la réponse (JSON) :\n${p.format}`,
    message: sections.join('\n\n'),
    images,
    schema: p.schema,
    elements
  };
}

/** Une petite requête sans donnée personnelle, pour « Essayer la connexion ». */
export function requeteEssai(): RequeteIA {
  return {
    action: 'indice',
    instructions: `${CONSIGNES_SYSTEME}\n\n${PROMPTS.indice.consigne}\n\nFormat de la réponse (JSON) :\n${PROMPTS.indice.format}`,
    message: "## Énoncé\nMontrer que la somme de deux entiers pairs est paire.\n\n## Corrigé de référence (relu)\nSi $a = 2k$ et $b = 2l$, alors $a + b = 2(k + l)$ est pair.",
    images: [],
    schema: PROMPTS.indice.schema,
    elements: [{ nature: 'enonce', libelle: "Un exercice d'essai (aucune donnée personnelle)" }]
  };
}
