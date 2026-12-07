/**
 * « Copier la question et ouvrir ChatGPT » : sans connexion, le candidat colle lui-même la question
 * dans ChatGPT (compte gratuit possible), ouvert dans son navigateur. Lemme ne touche pas à la page :
 * il prépare le texte (le même contenu que la conversation intégrée), le copie, ouvre l'adresse.
 * La réponse peut ensuite être collée dans Lemme pour la garder dans le fil.
 */
import { construireRequeteConversation, type EntreeConversation } from './conversation';

export const ADRESSE_CHATGPT = 'https://chatgpt.com/';

/** Longueur maximale d'une réponse collée. */
export const REPONSE_COLLEE_MAX = 12000;

const CONSIGNE_COPIE = `Je prépare le CAPES externe de mathématiques. Réponds-moi en français, comme le ferait un membre du jury bienveillant : exactitude mathématique, hypothèses complètes, notations du programme. Réponse claire et courte, formules en LaTeX entre $…$. Si tu n'es pas sûr, dis-le.`;

const CONSIGNE_COPIE_TRAVAIL = `Je cherche encore cet exercice : guide-moi sans me donner la solution (ni le résultat, ni la réponse vrai/faux, ni le contre-exemple attendu, ni l'étape décisive). Préfère une question qui m'oriente ou un rappel de cours.`;

/**
 * Le texte copié : une consigne lisible par un humain (pas de format JSON), puis exactement les pièces
 * que la conversation intégrée enverrait (contenu de l'objet, pièces jointes cochées, échanges, question).
 */
export function texteACopier(e: EntreeConversation): string {
  const r = construireRequeteConversation(e);
  const travail = e.phase === 'travail' && !!e.contexte.exerciceId;
  const consigne = travail ? `${CONSIGNE_COPIE}\n\n${CONSIGNE_COPIE_TRAVAIL}` : CONSIGNE_COPIE;
  const message = r.message
    .replace('## Question du candidat\n', '## Ma question\n')
    .replace('## Réponse du candidat (en cours)\n', '## Ma réponse (en cours)\n')
    .replace('## Historique du candidat\n', '## Mon historique\n')
    .replace(/^Candidat : /gm, 'Moi : ')
    .replace(/^Toi : /gm, 'Assistant : ');
  return `${consigne}\n\n${message}\n`;
}

/**
 * Une réponse collée depuis ChatGPT écrit souvent ses formules `\( … \)` et `\[ … \]` : on les
 * convertit en `$…$` et `$$…$$`, que Lemme affiche. Le reste est gardé tel quel (Markdown).
 */
export function normaliserReponseCollee(t: string): string {
  return t
    .replace(/\r\n?/g, '\n')
    .replace(/\\\[([\s\S]*?)\\\]/g, (_, f: string) => `$$${f.trim()}$$`)
    .replace(/\\\(([\s\S]*?)\\\)/g, (_, f: string) => `$${f.trim()}$`)
    .trim()
    .slice(0, REPONSE_COLLEE_MAX);
}

/** Copie un texte dans le presse-papiers. Renvoie `false` si le système l'a refusé. */
export async function copierTexte(t: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(t);
      return true;
    }
  } catch {
    // Repli ci-dessous.
  }
  if (typeof document === 'undefined') return false;
  const zone = document.createElement('textarea');
  zone.value = t;
  zone.setAttribute('readonly', '');
  zone.style.position = 'fixed';
  zone.style.opacity = '0';
  document.body.appendChild(zone);
  zone.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  zone.remove();
  return ok;
}
