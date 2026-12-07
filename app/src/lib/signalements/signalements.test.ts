import { describe, expect, it } from 'vitest';
import { FICHIERS } from '$lib/activites/fixtures';
import { construireBase } from '$lib/contenus/base';
import { DepotMemoire } from '$lib/donnees/depot';
import type { Signalement } from '$lib/types';
import { decrireContenu, exporterSignalements, LIBELLES_MOTIFS, MOTIFS, nomFichierExport, nouveauSignalement, signalementsSur } from './signalements';

const base = construireBase(FICHIERS);
const INSTANT = '2026-12-07T15:30:00.000Z';

describe('signalements', () => {
  it('propose les cinq motifs demandés', () => {
    expect(MOTIFS.map((m) => m.libelle)).toEqual([
      'Pas en lien avec le cours',
      "Erreur dans l'énoncé ou le corrigé",
      'Trop facile',
      'Trop difficile',
      'Autre'
    ]);
  });

  it('décrit chaque sorte de contenu, avec son fichier source', () => {
    expect(decrireContenu(base, { type: 'activite', id: 'ex-vf' })).toMatchObject({ nature: 'Exercice · Vrai ou faux, à justifier', titre: 'Dérivée nulle et extremum' });
    expect(decrireContenu(base, { type: 'activite', id: 'qcm-simple' })?.nature).toBe('QCM');
    expect(decrireContenu(base, { type: 'activite', id: 'qcm-simple' })?.titre).toContain("Que vaut $f'(0)$");
    expect(decrireContenu(base, { type: 'notion', id: 'extremum-local' })).toMatchObject({ nature: 'Fiche de cours', titre: 'Extremum local' });
    expect(decrireContenu(base, { type: 'notion', id: 'extremum-local' })?.fichier).toContain('notions/analyse/extremum-local.md');
    const carte = [...base.activites.values()].find((a) => a.type === 'flashcard')!;
    expect(decrireContenu(base, { type: 'activite', id: carte.id })?.nature).toBe('Carte de révision');
    expect(decrireContenu(base, { type: 'activite', id: 'inconnu' })).toBeUndefined();
  });

  it('nettoie et borne le commentaire', () => {
    const s = nouveauSignalement('s1', { type: 'activite', id: 'ex-vf' }, 'Titre', 'erreur', '  ' + 'a'.repeat(3000) + '  ', INSTANT);
    expect(s.commentaire.length).toBe(2000);
    expect(nouveauSignalement('s2', { type: 'notion', id: 'n' }, 'T', 'autre', '  ok \n', INSTANT).commentaire).toBe('ok');
  });

  it('retrouve les signalements faits sur un contenu', () => {
    const a = nouveauSignalement('a', { type: 'activite', id: 'ex-vf' }, 'T', 'trop-facile', '', '2026-12-01T10:00:00Z');
    const b = nouveauSignalement('b', { type: 'activite', id: 'ex-vf' }, 'T', 'erreur', '', '2026-12-05T10:00:00Z');
    const c = nouveauSignalement('c', { type: 'notion', id: 'ex-vf' }, 'T', 'erreur', '', '2026-12-06T10:00:00Z');
    expect(signalementsSur([a, b, c], { type: 'activite', id: 'ex-vf' }).map((s) => s.id)).toEqual(['b', 'a']);
  });

  it('exporte en Markdown et en texte, du plus ancien au plus récent', () => {
    const tous: Signalement[] = [
      nouveauSignalement('b', { type: 'notion', id: 'extremum-local' }, 'Extremum local', 'hors-cours', 'Rien à voir\navec la fiche', '2026-12-07T09:00:00Z'),
      nouveauSignalement('a', { type: 'activite', id: 'ex-vf' }, 'Dérivée nulle', 'erreur', 'Le corrigé est faux', '2026-12-06T09:00:00Z'),
      nouveauSignalement('c', { type: 'activite', id: 'disparu' }, 'Ancien exercice', 'autre', '', '2026-12-07T10:00:00Z')
    ];
    const md = exporterSignalements(tous, base, 'markdown', INSTANT);
    expect(md).toMatch(/^# Signalements de contenus · Lemme/);
    expect(md).toContain('3 signalements');
    expect(md.indexOf('Dérivée nulle et extremum')).toBeLessThan(md.indexOf('Extremum local'));
    expect(md).toContain(`**Motif** : ${LIBELLES_MOTIFS['hors-cours']}`);
    expect(md).toContain('`ex-vf`');
    expect(md).toContain('> Rien à voir\n> avec la fiche');
    expect(md).toContain('## 3. Ancien exercice');
    expect(md).toContain("n'existe plus");
    const txt = exporterSignalements(tous, base, 'texte', INSTANT);
    expect(txt).not.toContain('**');
    expect(txt).toContain('Motif : Pas en lien avec le cours');
    expect(txt).toContain('Commentaire : Rien à voir\n   avec la fiche');
    expect(exporterSignalements([], base, 'texte', INSTANT)).toContain('Aucun signalement.');
  });

  it('nomme le fichier exporté', () => {
    expect(nomFichierExport('markdown', '2026-12-07')).toBe('signalements-lemme-2026-12-07.md');
    expect(nomFichierExport('texte', '2026-12-07')).toBe('signalements-lemme-2026-12-07.txt');
  });

  it('se range dans la collection « signalements » du dépôt', async () => {
    const d = new DepotMemoire();
    const s = nouveauSignalement('s1', { type: 'activite', id: 'ex-vf' }, 'T', 'trop-difficile', 'dur', INSTANT);
    await d.ecrire('signalements', s.id, s);
    expect(await d.tous<Signalement>('signalements')).toEqual([s]);
    expect(Object.keys((await d.exporter()).signalements)).toEqual(['s1']);
  });
});
