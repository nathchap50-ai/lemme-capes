/**
 * Rendu Markdown → HTML pour les fiches, énoncés et corrigés :
 * formules `$…$` / `$$…$$` (KaTeX, hors ligne) et liens `[[id]]` / `[[id|texte]]` vers les notions.
 */
import MarkdownIt from 'markdown-it';
import katexBrut from '@vscode/markdown-it-katex';

// Module CommonJS : selon l'outil (Vite, Vitest), l'export par défaut arrive emballé ou non.
const katex = ((katexBrut as unknown as { default?: typeof katexBrut }).default ?? katexBrut) as typeof katexBrut;

export interface OptionsRendu {
  /** Titre d'une notion, pour afficher `[[id]]` lisiblement. `undefined` = lien cassé. */
  titreNotion?: (id: string) => string | undefined;
  /** Rendu sur une seule ligne (pas de paragraphe englobant), pour les choix de QCM ou les rectos. */
  enLigne?: boolean;
}

function echapper(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

type Env = { titreNotion?: OptionsRendu['titreNotion'] };

/** Règle inline : `[[id]]` ou `[[id|texte]]`. */
const wikiliens = (md: InstanceType<typeof MarkdownIt>) => {
  md.inline.ruler.before('link', 'wikilien', (state, silent) => {
    const src = state.src;
    const pos = state.pos;
    if (src.charCodeAt(pos) !== 0x5b || src.charCodeAt(pos + 1) !== 0x5b) return false;
    const fin = src.indexOf(']]', pos + 2);
    if (fin < 0) return false;
    const interieur = src.slice(pos + 2, fin);
    if (!interieur || interieur.includes('\n') || interieur.includes('[')) return false;
    if (!silent) {
      const [id, texte] = interieur.split('|').map((x: string) => x.trim());
      const jeton = state.push('wikilien', '', 0);
      jeton.meta = { id, texte };
    }
    state.pos = fin + 2;
    return true;
  });
  md.renderer.rules.wikilien = (tokens, idx, _opts, envBrut) => {
    const env = envBrut as Env | undefined;
    const { id, texte } = tokens[idx].meta as { id: string; texte?: string };
    const titre = env?.titreNotion?.(id);
    const libelle = echapper(texte || titre || id);
    if (env?.titreNotion && titre === undefined) {
      return `<span class="lien-notion lien-casse" title="Notion pas encore rédigée">${libelle}</span>`;
    }
    return `<a class="lien-notion" href="/notions/${encodeURIComponent(id)}" data-notion="${echapper(id)}">${libelle}</a>`;
  };
};

const md = new MarkdownIt({ html: false, linkify: false, typographer: false, breaks: false })
  .use(katex, { throwOnError: false, errorColor: '#B4361F' })
  .use(wikiliens);

// Liens externes : ouverts hors de l'app (le composant Contenu intercepte les clics).
const lienOuvrant = md.renderer.rules.link_open ?? ((t, i, o, _e, s) => s.renderToken(t, i, o));
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const href = String(tokens[idx].attrGet('href') ?? '');
  if (/^https?:/.test(href)) tokens[idx].attrSet('data-externe', '');
  return lienOuvrant(tokens, idx, options, env, self);
};

export function rendreMarkdown(source: string, options: OptionsRendu = {}): string {
  const env: Env = { titreNotion: options.titreNotion };
  return options.enLigne ? md.renderInline(source, env) : md.render(source, env);
}

/** Texte brut (sans Markdown ni formule) pour les aperçus et la recherche. */
export function texteBrut(source: string): string {
  return source
    .replace(/\$\$[\s\S]*?\$\$/g, ' … ')
    .replace(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, (_m: string, id: string, t?: string) => t || id)
    .replace(/[*_`#>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
