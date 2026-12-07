/**
 * Fournisseur simulé, pour essayer la conversation dans le navigateur (`npm run dev`) sans compte :
 * `http://localhost:1420/?assistant=simule` (retiré avec `?assistant=reel`). Jamais actif dans l'app
 * de bureau ni dans un build : rien n'est envoyé, la réponse est fabriquée ici et arrive par morceaux.
 */
import type { EtatConnexions } from './fournisseurs';
import type { FournisseurActif, OptionsEnvoi, ReponseTransport, RequeteIA, Transport } from './contrat';

const CLE = 'lemme:assistant-simule';

export function simulationActive(): boolean {
  if (!import.meta.env.DEV || typeof window === 'undefined') return false;
  try {
    const p = new URLSearchParams(window.location.search).get('assistant');
    if (p === 'simule') localStorage.setItem(CLE, '1');
    if (p === 'reel') localStorage.removeItem(CLE);
    return localStorage.getItem(CLE) === '1';
  } catch {
    return false;
  }
}

export function etatSimule(): EtatConnexions {
  return {
    bureau: true,
    chatgpt: { connecte: true, usagePlan: true, compte: 'essai@exemple.fr', modele: 'simulé' },
    claude: { installe: true, connecte: true, version: 'simulée', methode: 'claude.ai' }
  };
}

/** Une réponse plausible, au format demandé, qui reprend la question. */
export function reponseSimulee(requete: RequeteIA): string {
  const question = /## Question du candidat\n([\s\S]*)$/.exec(requete.message)?.[1]?.trim() ?? '';
  const travail = requete.instructions.includes('sans donner la solution');
  const texte = travail
    ? `Tu demandes : « ${question.slice(0, 120)} ». Sans te donner la réponse : commence par écrire précisément l'hypothèse. Que vaut $f'(a)$, et que peux-tu dire du signe de $f(x) - f(a)$ au voisinage de $a$ ?\n\nEssaie sur un exemple simple, comme $x \\mapsto x^3$ en $0$.`
    : `Tu demandes : « ${question.slice(0, 120)} ».\n\nReprenons l'idée. Si $f$ est dérivable en $a$, point intérieur, et admet un extremum local en $a$, alors $f'(a) = 0$. La réciproque est fausse :\n\n$$f(x) = x^3, \\quad f'(0) = 0,$$\n\net pourtant $f$ est strictement croissante sur $\\mathbb{R}$, donc sans extremum en $0$.\n\n- Condition **nécessaire** : $f'(a) = 0$.\n- Condition **suffisante** classique : $f'$ change de signe en $a$.`;
  return JSON.stringify({ texte, relances: ['Et si $a$ est au bord de l’intervalle ?', 'Peux-tu me donner un autre contre-exemple ?'] });
}

const attendre = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function transportSimule(fournisseur: FournisseurActif, delai = 18): Transport {
  return {
    fournisseur,
    async envoyer(requete: RequeteIA, options: OptionsEnvoi = {}): Promise<ReponseTransport> {
      if (/\berreur simulée\b/i.test(requete.message)) {
        await attendre(600);
        return { ok: false, raison: 'quota', message: 'Limite simulée atteinte.' };
      }
      const texte = reponseSimulee(requete);
      await attendre(900);
      for (let i = 0; i < texte.length; ) {
        const n = 3 + Math.floor(Math.random() * 8);
        options.surMorceau?.(texte.slice(i, i + n));
        i += n;
        await attendre(delai);
      }
      return { ok: true, texte };
    }
  };
}
