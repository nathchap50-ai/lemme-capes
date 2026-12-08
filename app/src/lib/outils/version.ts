/** Version de l'application (celle de package.json, mise à jour par `npm run publier`). */
import { version } from '../../../package.json';

export const VERSION: string = version;

/** Page de téléchargement de la dernière version (installateurs Windows et Mac). */
export const PAGE_DERNIERE_VERSION = 'https://capes.lepixelai.fr/#lemme';
