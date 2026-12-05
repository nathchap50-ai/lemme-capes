import { describe, expect, it } from 'vitest';
import { messageAccueil, type EntreeAccueil } from './etat';

const e = (m: Partial<EntreeAccueil> = {}): EntreeAccueil => ({
  aujourdhui: '2026-12-09',
  dateDebut: '2026-12-07',
  dateEcrits: '2027-03-16',
  dateFinEcrits: '2027-03-17',
  aSeance: true,
  seanceFaite: false,
  ouverturePrecedente: '2026-12-08',
  ...m
});

describe("message d'accueil", () => {
  it('propose la séance un jour ordinaire', () => {
    const m = messageAccueil(e());
    expect(m.cas).toBe('seance');
    expect(m.retour).toBe(false);
    expect(m.titre).toMatch(/suite du chemin/);
  });

  it('accueille sans reproche après plus de 3 jours d’absence', () => {
    const m = messageAccueil(e({ ouverturePrecedente: '2026-12-01' }));
    expect(m.retour).toBe(true);
    expect(m.titre).toBe('Te revoilà.');
    expect(m.sousTitre).toMatch(/Rien à rattraper/);
    expect(`${m.titre} ${m.sousTitre}`).not.toMatch(/retard|manqu/i);
  });

  it('ne parle pas de retour après 3 jours exactement', () => {
    expect(messageAccueil(e({ ouverturePrecedente: '2026-12-06' })).retour).toBe(false);
  });

  it('salue le premier lancement', () => {
    expect(messageAccueil(e({ ouverturePrecedente: undefined })).premiereFois).toBe(true);
  });

  it('distingue séance faite et jour libre', () => {
    expect(messageAccueil(e({ seanceFaite: true })).cas).toBe('seance-faite');
    const libre = messageAccueil(e({ aSeance: false, prochaine: '2026-12-10' }));
    expect(libre.cas).toBe('repos');
    expect(libre.sousTitre).toBe('Prochaine séance jeudi 10 décembre.');
  });

  it('avant la date de début', () => {
    expect(messageAccueil(e({ dateDebut: '2026-12-14', aSeance: false })).cas).toBe('avant-debut');
  });

  it('la veille, les jours et le lendemain des écrits', () => {
    expect(messageAccueil(e({ aujourdhui: '2027-03-13', aSeance: false })).cas).toBe('derniers-jours');
    expect(messageAccueil(e({ aujourdhui: '2027-03-15', aSeance: false })).cas).toBe('veille-ecrits');
    expect(messageAccueil(e({ aujourdhui: '2027-03-16', aSeance: false })).cas).toBe('jour-ecrits');
    expect(messageAccueil(e({ aujourdhui: '2027-03-17', aSeance: false })).cas).toBe('jour-ecrits');
    expect(messageAccueil(e({ aujourdhui: '2027-03-18', aSeance: false })).cas).toBe('apres-ecrits');
  });
});
