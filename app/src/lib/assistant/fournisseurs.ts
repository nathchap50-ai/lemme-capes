/**
 * Pont vers la partie native (Rust, `src-tauri/src/assistant/`) : connexions et envoi des requêtes.
 * Dans le navigateur (développement), les fournisseurs sont indisponibles : rien n'est envoyé.
 * Lemme ne voit jamais les jetons : ils restent côté Rust (ChatGPT) ou dans Claude Code (Claude).
 */
import { dansTauri } from '$lib/donnees/depot';
import type { FournisseurActif, OptionsEnvoi, RaisonIndisponible, ReponseTransport, RequeteIA, Transport } from './contrat';
import { etatSimule, simulationActive, transportSimule } from './simulation';

export interface ModeleChatgpt {
  slug: string;
  nom: string;
}

export interface EtatChatgpt {
  connecte: boolean;
  /** L'autorisation « utiliser mon abonnement ChatGPT » a été accordée. */
  usagePlan: boolean;
  /** Adresse du compte, pour que le candidat reconnaisse le sien. */
  compte?: string;
  modele?: string;
  /** Une connexion est en cours (navigateur ouvert, en attente du retour). */
  enCours?: boolean;
  erreur?: string;
}

export interface EtatClaude {
  installe: boolean;
  chemin?: string;
  version?: string;
  /** `null` : on n'a pas pu le savoir (ancienne version de Claude Code). */
  connecte: boolean | null;
  /** Méthode de connexion annoncée par Claude Code (abonnement ou clé d'API). */
  methode?: string;
  erreur?: string;
}

export interface EtatConnexions {
  /** Faux dans le navigateur : les connexions n'existent que dans l'app de bureau. */
  bureau: boolean;
  chatgpt: EtatChatgpt;
  claude: EtatClaude;
}

/** Erreur renvoyée par une commande native. */
export interface ErreurNative {
  raison: RaisonIndisponible;
  message: string;
}

export const ETAT_HORS_BUREAU: EtatConnexions = {
  bureau: false,
  chatgpt: { connecte: false, usagePlan: false },
  claude: { installe: false, connecte: false }
};

export const PAGE_INSTALLATION_CLAUDE = 'https://code.claude.com/docs/en/setup';
export const PAGE_USAGE_CHATGPT = 'https://chatgpt.com/settings/usage';

const RAISONS: readonly RaisonIndisponible[] = [
  'non-connecte',
  'hors-ligne',
  'quota',
  'plafond',
  'reconnexion',
  'non-eligible',
  'delai',
  'reponse-illisible',
  'erreur'
];

/** Lit une erreur de commande native, quelle que soit sa forme. */
export function lireErreurNative(e: unknown): ErreurNative {
  if (e && typeof e === 'object') {
    const o = e as Record<string, unknown>;
    const raison = RAISONS.includes(o.raison as RaisonIndisponible) ? (o.raison as RaisonIndisponible) : 'erreur';
    const message = typeof o.message === 'string' ? o.message : '';
    return { raison, message };
  }
  return { raison: 'erreur', message: typeof e === 'string' ? e : '' };
}

async function appeler<T>(commande: string, args?: Record<string, unknown>): Promise<T> {
  const { invoke } = await import('@tauri-apps/api/core');
  return invoke<T>(commande, args);
}

export async function lireEtatConnexions(): Promise<EtatConnexions> {
  if (!dansTauri()) return simulationActive() ? etatSimule() : ETAT_HORS_BUREAU;
  const [chatgpt, claude] = await Promise.all([
    appeler<EtatChatgpt>('chatgpt_etat').catch((e) => ({ connecte: false, usagePlan: false, erreur: lireErreurNative(e).message })),
    appeler<EtatClaude>('claude_etat').catch((e) => ({ installe: false, connecte: false, erreur: lireErreurNative(e).message }) as EtatClaude)
  ]);
  return { bureau: true, chatgpt, claude };
}

/**
 * Ouvre le navigateur sur la page de connexion de ChatGPT et attend le retour (cinq minutes au plus).
 * `reconsentement` : redemande l'accord, quand l'usage de l'abonnement n'avait pas été accepté.
 */
export function connecterChatgpt(reconsentement = false): Promise<EtatChatgpt> {
  return appeler<EtatChatgpt>('chatgpt_connecter', { reconsentement });
}

export function annulerConnexionChatgpt(): Promise<void> {
  return appeler<void>('chatgpt_annuler');
}

/** Révoque la connexion auprès d'OpenAI et efface les jetons. Renvoie un avertissement si la révocation n'a pas été confirmée. */
export function deconnecterChatgpt(): Promise<{ revoque: boolean }> {
  return appeler<{ revoque: boolean }>('chatgpt_deconnecter');
}

export function modelesChatgpt(): Promise<ModeleChatgpt[]> {
  return appeler<ModeleChatgpt[]>('chatgpt_modeles');
}

export function choisirModeleChatgpt(slug: string): Promise<void> {
  return appeler<void>('chatgpt_choisir_modele', { slug });
}

/** Ouvre un terminal qui lance Claude Code : la connexion se fait là, chez Claude, jamais dans Lemme. */
export function ouvrirTerminalClaude(): Promise<void> {
  return appeler<void>('claude_ouvrir_terminal');
}

/**
 * Transport natif : la requête part de Rust, vers le fournisseur indiqué. Avec `surMorceau`, la réponse
 * remonte morceau par morceau sur un canal Tauri (`assistant_envoyer_flux`).
 */
export function transportNatif(fournisseur: FournisseurActif): Transport {
  return {
    fournisseur,
    async envoyer(requete: RequeteIA, options: OptionsEnvoi = {}): Promise<ReponseTransport> {
      if (!dansTauri()) {
        if (simulationActive()) return transportSimule(fournisseur).envoyer(requete, options);
        return { ok: false, raison: 'non-connecte', message: "Les assistants ne fonctionnent que dans l'application de bureau." };
      }
      const demande = {
        fournisseur,
        instructions: requete.instructions,
        message: requete.message,
        images: requete.images,
        schema: requete.schema
      };
      try {
        let texte: string;
        if (options.surMorceau) {
          const { Channel } = await import('@tauri-apps/api/core');
          const morceaux = new Channel<string>();
          const surMorceau = options.surMorceau;
          morceaux.onmessage = (m) => surMorceau(m);
          texte = await appeler<string>('assistant_envoyer_flux', { demande, morceaux });
        } else {
          texte = await appeler<string>('assistant_envoyer', { demande });
        }
        return { ok: true, texte };
      } catch (e) {
        const err = lireErreurNative(e);
        return { ok: false, raison: err.raison, message: err.message };
      }
    }
  };
}
