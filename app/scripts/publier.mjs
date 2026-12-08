#!/usr/bin/env node
/**
 * Prépare la publication d'une version validée : `npm run publier -- 0.2.0`
 *
 * 1. vérifie que le dépôt est propre, sur `main`, et que `notes-de-version/v<version>.md` existe ;
 * 2. met le numéro de version dans package.json, package-lock.json, tauri.conf.json, Cargo.toml et Cargo.lock ;
 * 3. lance les tests et le typage ;
 * 4. commite « Publie la version X » et pose l'étiquette vX.
 *
 * Il reste à pousser : `git push origin main vX`. La construction GitHub « Installateurs » publie alors
 * la version de ce dépôt, si les installateurs sont construits. Enfin, dans le dépôt du site :
 * `npm run publier-lemme -- X` puis `git push`, pour la proposer sur capes.lepixelai.fr.
 */
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = join(dirname(fileURLToPath(import.meta.url)), '..');
const racine = join(app, '..');
const sh = (cmd, cwd = racine) => execSync(cmd, { cwd, stdio: 'inherit' });
const lire = (cmd) => execSync(cmd, { cwd: racine, encoding: 'utf8' }).trim();
const arret = (message) => {
  console.error(`\n${message}\n`);
  process.exit(1);
};

const version = process.argv[2];
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) arret('Usage : npm run publier -- 0.2.0');
const etiquette = `v${version}`;

if (lire('git branch --show-current') !== 'main') arret('La publication se fait depuis la branche main.');
if (lire('git status --porcelain')) arret('Le dépôt a des modifications non commitées : commite-les d’abord.');
if (lire(`git tag --list ${etiquette}`)) arret(`L’étiquette ${etiquette} existe déjà.`);
const notes = join(racine, 'notes-de-version', `${etiquette}.md`);
if (!existsSync(notes)) arret(`Écris d’abord les notes de version : notes-de-version/${etiquette}.md`);

const actuelle = JSON.parse(readFileSync(join(app, 'package.json'), 'utf8')).version;
const plus = (a, b) => a.split('.').map(Number).reduce((r, x, i) => r || x - Number(b.split('.')[i]), 0) > 0;
if (!plus(version, actuelle)) arret(`La version doit dépasser la version actuelle (${actuelle}) : Windows ne remplace une installation que par une version plus récente.`);

/** Remplace la première occurrence attendue, ou s'arrête si le fichier a changé de forme. */
function remplacer(fichier, motif, par) {
  const chemin = join(app, fichier);
  const texte = readFileSync(chemin, 'utf8');
  if (!motif.test(texte)) arret(`Numéro de version introuvable dans ${fichier}.`);
  writeFileSync(chemin, texte.replace(motif, par));
}

sh(`npm version ${version} --no-git-tag-version --allow-same-version`, app);
remplacer('src-tauri/tauri.conf.json', /"version": "[^"]+"/, `"version": "${version}"`);
remplacer('src-tauri/Cargo.toml', /^version = "[^"]+"/m, `version = "${version}"`);
remplacer('src-tauri/Cargo.lock', /(name = "lemme"\nversion = )"[^"]+"/, `$1"${version}"`);

sh('npm test', app);
sh('npm run check', app);

sh('git add app/package.json app/package-lock.json app/src-tauri/tauri.conf.json app/src-tauri/Cargo.toml app/src-tauri/Cargo.lock');
sh(`git commit -m "Publie la version ${version}"`);
sh(`git tag -a ${etiquette} -m "Lemme ${version}"`);
console.log(`\nVersion ${version} prête. Pour la publier : git push origin main ${etiquette}`);
console.log(`Une fois la construction finie : dans le dépôt du site, npm run publier-lemme -- ${version} puis git push.\n`);
