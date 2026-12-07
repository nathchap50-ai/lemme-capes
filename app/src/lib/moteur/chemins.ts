/**
 * Chemins du profil (docs/04 § 4.2) : lequel calculer, quelles notions en sont exclues, et les séances
 * déjà faites dans ce chemin. Les séances n'ont plus de date : elles sont numérotées dans leur chemin
 * (`seance-<chemin>-<numéro>`). Les séances datées d'avant les chemins (`seance-AAAA-MM-JJ`) appartiennent
 * au chemin par défaut, dans l'ordre où elles ont été faites : rien ne se perd.
 */
import type { BaseContenus, CheminsProfil, DefinitionChemin, ProfilEpreuves, Reglages } from '$lib/types';
import { jourDeSeanceDatee, toutesLesSeancesFaites, type Historique, type SeanceFaite } from './historique';

export const ID_CHEMIN_GENERAL = 'general';

/** Chemins d'un profil ; sans fichier `contenus/chemins/`, un seul chemin général qui reprend le parcours. */
export function cheminsDuProfil(base: BaseContenus, profil: ProfilEpreuves): CheminsProfil {
  const def = base.chemins?.get(profil.id);
  if (def && def.chemins.length) return def;
  const parcours = base.parcours.get(profil.id);
  return {
    profil: profil.id,
    bases: def?.bases ?? [],
    rappels: def?.rappels ?? [],
    aConsulter: def?.aConsulter ?? [],
    chemins: [
      {
        id: ID_CHEMIN_GENERAL,
        titre: 'Chemin général',
        description: 'Un peu de tout, dosé selon le poids des épreuves et le temps dont tu disposes.',
        epreuves: profil.epreuves.map((x) => x.id),
        etapes: parcours?.etapes ?? [],
        parDefaut: true
      }
    ]
  };
}

export function cheminParDefaut(chemins: CheminsProfil): DefinitionChemin {
  return chemins.chemins.find((c) => c.parDefaut) ?? chemins.chemins[0];
}

/** Le chemin demandé (ou le chemin principal des réglages), sinon le chemin par défaut. */
export function choisirChemin(chemins: CheminsProfil, reglages: Reglages, id?: string): DefinitionChemin {
  const voulu = id ?? reglages.cheminPrincipal;
  return chemins.chemins.find((c) => c.id === voulu) ?? cheminParDefaut(chemins);
}

export const idSeanceChemin = (chemin: string, numero: number): string => `seance-${chemin}-${numero}`;

/** Chemin et numéro d'une séance sans date, d'après son id. */
export function lireIdSeance(id: string): { chemin: string; numero: number } | undefined {
  if (jourDeSeanceDatee(id)) return undefined;
  const m = /^seance-(.+)-(\d+)$/.exec(id);
  return m ? { chemin: m[1], numero: Number(m[2]) } : undefined;
}

/** À quel chemin appartient une séance : son id le dit ; une séance datée revient au chemin par défaut. */
export function cheminDeSeance(id: string, parDefaut: string): string | undefined {
  if (jourDeSeanceDatee(id)) return parDefaut;
  return lireIdSeance(id)?.chemin;
}

export interface SeancesDuChemin {
  /** Séances faites dans ce chemin, dans l'ordre : la k-ième est la séance n° k. */
  faites: SeanceFaite[];
  /** Séance commencée et pas finie, qui sera la prochaine (elle garde son id et ses étapes figées). */
  enCours?: { id: string; debut: string };
}

/** Séances faites (et celle en cours) d'un chemin. */
export function seancesDuChemin(h: Historique, chemin: string, parDefaut: string): SeancesDuChemin {
  const faites = toutesLesSeancesFaites(h).filter((s) => cheminDeSeance(s.id, parDefaut) === chemin);
  const dernierDebut = faites.at(-1)?.debut ?? '';
  let enCours: SeancesDuChemin['enCours'];
  for (const [id, statut] of Object.entries(h.statuts ?? {})) {
    if (statut !== 'en-cours' || cheminDeSeance(id, parDefaut) !== chemin) continue;
    const debut = h.horaires?.[id]?.debut ?? h.parSeance.get(id)?.[0]?.instant ?? `${h.horaires?.[id]?.jour ?? jourDeSeanceDatee(id) ?? ''}T00:00:00.000Z`;
    // Une séance laissée en pause avant la dernière séance faite est abandonnée : elle ne bloque pas la suite.
    if (debut < dernierDebut) continue;
    if (!enCours || debut > enCours.debut) enCours = { id, debut };
  }
  return { faites, ...(enCours ? { enCours } : {}) };
}
