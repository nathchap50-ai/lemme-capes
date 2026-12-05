/**
 * Vérifie les vrais fichiers du dossier `contenus/` : aucun avertissement toléré.
 * Si ce test échoue, la liste des problèmes indique le fichier et la ligne à corriger.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { construireBase } from './base';

const RACINE = join(__dirname, '../../../../contenus');

function lireTout(dossier: string, res: Record<string, string> = {}): Record<string, string> {
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) lireTout(chemin, res);
    else if (/\.(md|ya?ml)$/.test(nom)) res[relative(RACINE, chemin).split('\\').join('/')] = readFileSync(chemin, 'utf8');
  }
  return res;
}

describe('contenus livrés', () => {
  const base = construireBase(lireTout(RACINE));

  it('se chargent sans avertissement', () => {
    expect(base.avertissements).toEqual([]);
  });

  it('chaque profil a un parcours', () => {
    for (const id of base.profils.keys()) expect(base.parcours.has(id), `parcours manquant pour ${id}`).toBe(true);
  });
});
