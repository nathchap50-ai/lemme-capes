/**
 * Chemins d'un profil (`contenus/chemins/<idProfil>.yaml`) : lecture, résolution des étapes, contrôles.
 * Comme le reste du chargement, rien ne lève d'exception : les problèmes deviennent des avertissements.
 *
 * Format :
 * ```yaml
 * profil: capes-ext-bac5-2027
 * bases: [nombres-relatifs, …]        # acquises : pas de découverte (sauf chemins « enseigner »)
 * rappels: [suites-generalites, …]    # lycée utile au concours : rappel court, puis niveau concours
 * a_consulter: [rediger-copie, …]      # rubrique « Le concours »
 * chemins:
 *   - id: ecrit-1
 *     titre: "Écrit 1 : l'épreuve disciplinaire"
 *     description: …
 *     epreuves: [ecrit-disciplinaire]
 *     etapes: parcours                 # toutes les étapes du parcours… (ou une liste, voir plus bas)
 *     sans_domaines: [didactique]      # … sauf celles de ces domaines
 *     ajouter: [{ id, titre, domaine, notions }]   # étapes ajoutées à la fin
 *     angle: enseigner                 # facultatif
 *     annales: ecrit-disciplinaire     # facultatif : les sujets officiels de cette épreuve ferment le chemin
 *     par_defaut: true                 # facultatif
 * ```
 * Une liste d'étapes mêle des ids d'étapes du parcours et des étapes écrites sur place.
 */
import { parse as parseYaml } from 'yaml';
import { DOMAINES, type BaseContenus, type CheminsProfil, type DefinitionChemin, type Domaine, type EtapeParcours, type IdProfil } from '$lib/types';
import { clesCamel, listeIds } from './source';

/** Ce que contient le fichier, avant résolution des étapes du parcours. */
export interface CheminsBruts {
  fichier: string;
  profil: IdProfil;
  bases: string[];
  rappels: string[];
  aConsulter: string[];
  chemins: {
    id: string;
    titre: string;
    description: string;
    epreuves: string[];
    /** `parcours` ou une liste (id d'étape du parcours, ou étape écrite sur place). */
    etapes: 'parcours' | (string | EtapeParcours)[];
    sansDomaines: Domaine[];
    ajouter: EtapeParcours[];
    angle?: 'enseigner';
    annales?: string;
    parDefaut: boolean;
  }[];
}

const texte = (v: unknown): string | undefined => (v == null || String(v).trim() === '' ? undefined : String(v).trim());

function lireEtape(x: unknown, ou: string, av: string[]): EtapeParcours | null {
  const e = x as Record<string, unknown>;
  const domaine = texte(e.domaine) as Domaine | undefined;
  if (!texte(e.id) || !domaine) {
    av.push(`${ou} : une étape écrite sur place doit avoir un id et un domaine.`);
    return null;
  }
  if (!DOMAINES.includes(domaine)) {
    av.push(`${ou} : domaine inconnu « ${domaine} ».`);
    return null;
  }
  return { id: texte(e.id)!, titre: texte(e.titre) ?? texte(e.id)!, domaine, notions: listeIds(e.notions) };
}

export function lireChemins(fichier: string, source: string): { valeur: CheminsBruts | null; avertissements: string[] } {
  const av: string[] = [];
  let brut: Record<string, unknown>;
  try {
    brut = clesCamel(parseYaml(source)) as Record<string, unknown>;
  } catch (err) {
    return { valeur: null, avertissements: [`${fichier} : YAML invalide (${(err as Error).message}).`] };
  }
  const profil = texte(brut.profil) ?? fichier.split('/').pop()!.replace(/\.ya?ml$/, '');
  const liste = Array.isArray(brut.chemins) ? brut.chemins : [];
  if (liste.length === 0) av.push(`${fichier} : aucun chemin.`);
  const chemins: CheminsBruts['chemins'] = [];
  liste.forEach((x, i) => {
    const c = x as Record<string, unknown>;
    const id = texte(c.id);
    const ou = `${fichier} (chemin ${id ?? i + 1})`;
    if (!id) {
      av.push(`${ou} : id manquant.`);
      return;
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(id)) av.push(`${ou} : un id de chemin ne doit pas ressembler à une date.`);
    let etapes: CheminsBruts['chemins'][number]['etapes'];
    if (c.etapes === 'parcours') etapes = 'parcours';
    else if (Array.isArray(c.etapes)) {
      etapes = c.etapes.flatMap((e): (string | EtapeParcours)[] => {
        if (typeof e === 'string') return [e];
        const lue = lireEtape(e, ou, av);
        return lue ? [lue] : [];
      });
    } else {
      av.push(`${ou} : « etapes » doit valoir « parcours » ou être une liste.`);
      etapes = [];
    }
    const angle = texte(c.angle);
    if (angle && angle !== 'enseigner') av.push(`${ou} : angle inconnu « ${angle} ».`);
    const sansDomaines = listeIds(c.sansDomaines) as Domaine[];
    for (const d of sansDomaines) if (!DOMAINES.includes(d)) av.push(`${ou} : domaine inconnu « ${d} ».`);
    chemins.push({
      id,
      titre: texte(c.titre) ?? id,
      description: texte(c.description) ?? '',
      epreuves: listeIds(c.epreuves),
      etapes,
      sansDomaines,
      ajouter: (Array.isArray(c.ajouter) ? c.ajouter : []).flatMap((e) => {
        const lue = lireEtape(e, ou, av);
        return lue ? [lue] : [];
      }),
      ...(angle === 'enseigner' ? { angle: 'enseigner' as const } : {}),
      ...(texte(c.annales) ? { annales: texte(c.annales) } : {}),
      parDefaut: c.parDefaut === true
    });
  });
  return {
    valeur: { fichier, profil, bases: listeIds(brut.bases), rappels: listeIds(brut.rappels), aConsulter: listeIds(brut.aConsulter), chemins },
    avertissements: av
  };
}

/** Résout les étapes de chaque chemin à partir du parcours du profil, et contrôle les références. */
export function resoudreChemins(base: BaseContenus, bruts: CheminsBruts[]): Map<IdProfil, CheminsProfil> {
  const av = base.avertissements;
  const res = new Map<IdProfil, CheminsProfil>();
  for (const b of bruts) {
    const profil = base.profils.get(b.profil);
    if (!profil) av.push(`${b.fichier} : profil inconnu « ${b.profil} ».`);
    if (res.has(b.profil)) av.push(`${b.fichier} : chemins du profil « ${b.profil} » définis deux fois.`);
    const parcours = base.parcours.get(b.profil);
    const etapesParcours = new Map((parcours?.etapes ?? []).map((e) => [e.id, e]));
    for (const [cle, ids] of [
      ['bases', b.bases],
      ['rappels', b.rappels],
      ['a_consulter', b.aConsulter]
    ] as const) {
      for (const n of ids) if (!base.notions.has(n)) av.push(`${b.fichier} : notion inconnue « ${n} » (${cle}).`);
    }
    for (const n of b.rappels) if (b.bases.includes(n)) av.push(`${b.fichier} : « ${n} » est à la fois une base et un rappel.`);

    const vus = new Set<string>();
    const chemins: DefinitionChemin[] = [];
    for (const c of b.chemins) {
      const ou = `${b.fichier} (chemin ${c.id})`;
      if (vus.has(c.id)) av.push(`${ou} : id de chemin en double.`);
      vus.add(c.id);
      if (profil) for (const e of c.epreuves) if (!profil.epreuves.some((x) => x.id === e)) av.push(`${ou} : épreuve inconnue « ${e} ».`);
      if (c.annales && profil && !profil.epreuves.some((x) => x.id === c.annales)) av.push(`${ou} : épreuve inconnue « ${c.annales} » (annales).`);
      let etapes: EtapeParcours[];
      if (c.etapes === 'parcours') {
        if (!parcours) av.push(`${ou} : pas de parcours pour ce profil.`);
        etapes = [...(parcours?.etapes ?? [])];
      } else {
        etapes = c.etapes.flatMap((e) => {
          if (typeof e !== 'string') return [e];
          const et = etapesParcours.get(e);
          if (!et) av.push(`${ou} : étape inconnue « ${e} » (absente du parcours).`);
          return et ? [et] : [];
        });
      }
      etapes = [...etapes.filter((e) => !c.sansDomaines.includes(e.domaine)), ...c.ajouter];
      const notions = new Set<string>();
      const ids = new Set<string>();
      for (const e of etapes) {
        if (ids.has(e.id)) av.push(`${ou} : étape « ${e.id} » présente deux fois.`);
        ids.add(e.id);
        for (const n of e.notions) {
          if (!base.notions.has(n)) av.push(`${ou} : notion inconnue « ${n} » (étape ${e.id}).`);
          if (notions.has(n)) av.push(`${ou} : notion « ${n} » présente dans deux étapes.`);
          notions.add(n);
        }
      }
      if (etapes.length === 0) av.push(`${ou} : chemin sans étape.`);
      chemins.push({
        id: c.id,
        titre: c.titre,
        description: c.description,
        epreuves: c.epreuves,
        etapes,
        ...(c.angle ? { angle: c.angle } : {}),
        ...(c.annales ? { annales: c.annales } : {}),
        ...(c.parDefaut ? { parDefaut: true } : {})
      });
    }
    if (chemins.length && !chemins.some((c) => c.parDefaut)) av.push(`${b.fichier} : aucun chemin « par_defaut ».`);
    res.set(b.profil, { profil: b.profil, bases: b.bases, rappels: b.rappels, aConsulter: b.aConsulter, chemins });
  }
  return res;
}
