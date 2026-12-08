/** Version de l'application (celle de package.json, mise à jour par `npm run publier`). */
import { version } from '../../../package.json';

export const VERSION: string = version;

/** Page publique de la dernière version (installateurs Windows et Mac). */
export const PAGE_DERNIERE_VERSION = 'https://github.com/nathchap50-ai/lemme-capes/releases/latest';
