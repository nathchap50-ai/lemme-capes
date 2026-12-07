/**
 * Affichage d'une réponse au fil de l'eau. Le fournisseur renvoie, morceau par morceau, un objet JSON
 * `{"texte": "…", "relances": […]}` (format demandé dans les consignes, ou imposé par le schéma pour
 * Claude Code). Pendant l'arrivée, on montre le texte déjà reçu ; à la fin, la réponse complète est lue
 * par `analyserReponse`, qui seule fait foi (le texte provisoire n'est jamais enregistré).
 */

const CLE_TEXTE = /"texte"\s*:\s*"/;

/**
 * Décode le début d'une chaîne JSON (ce qui suit le guillemet ouvrant) jusqu'au guillemet fermant
 * ou jusqu'à la fin du morceau reçu. Un échappement coupé en fin de morceau attend le suivant.
 */
function decoderChaine(s: string): string {
  let r = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '"') return r;
    if (c !== '\\') {
      r += c;
      continue;
    }
    const e = s[i + 1];
    if (e === undefined) return r;
    switch (e) {
      case 'n':
        r += '\n';
        break;
      case 't':
        r += '\t';
        break;
      case 'r':
        break;
      case 'b':
      case 'f':
        break;
      case 'u': {
        const hex = s.slice(i + 2, i + 6);
        if (hex.length < 4) return r;
        const code = Number.parseInt(hex, 16);
        if (!Number.isNaN(code)) r += String.fromCharCode(code);
        i += 4;
        break;
      }
      default:
        // \" \\ \/ et tout autre caractère échappé.
        r += e;
    }
    i++;
  }
  return r;
}

/**
 * Le texte de la réponse tel qu'il est déjà arrivé, à partir du brut reçu.
 * - un objet JSON (éventuellement dans un bloc de code) : la valeur de `texte`, même incomplète ;
 * - du texte libre (le modèle n'a pas suivi le format) : le texte tel quel ;
 * - le début d'un objet sans `texte` encore : rien.
 */
export function texteEnCours(brut: string): string {
  const m = CLE_TEXTE.exec(brut);
  if (m) return decoderChaine(brut.slice(m.index + m[0].length));
  const debut = brut.trimStart();
  if (!debut) return '';
  if (debut.startsWith('{') || debut.startsWith('`') || debut.startsWith('[')) return '';
  // Texte d'introduction suivi d'un objet JSON : on n'affiche que l'introduction.
  const accolade = brut.indexOf('{');
  return (accolade >= 0 ? brut.slice(0, accolade) : brut).trimEnd();
}

/**
 * Une formule `$…$` ouverte mais pas encore fermée s'afficherait brute un instant :
 * on retient la fin du texte à partir du dernier `$` ouvert, jusqu'au morceau suivant.
 */
export function texteAffichable(texte: string): string {
  let ouvert = -1;
  let i = 0;
  while (i < texte.length) {
    if (texte[i] === '\\') {
      i += 2;
      continue;
    }
    if (texte[i] === '$') {
      const double = texte[i + 1] === '$';
      if (ouvert < 0) ouvert = i;
      else ouvert = -1;
      i += double ? 2 : 1;
      continue;
    }
    i++;
  }
  return ouvert >= 0 ? texte.slice(0, ouvert).trimEnd() : texte;
}
