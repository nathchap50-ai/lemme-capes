/**
 * Construit la base de contenus indexée à partir des fichiers bruts.
 * Les chemins sont relatifs au dossier `contenus/` (ex. `notions/analyse/extremum-local.md`).
 */
import type { Activite, BaseContenus, Confusion, Notion } from '$lib/types';
import {
  analyserCartes,
  analyserConfusions,
  analyserExercice,
  analyserNotion,
  analyserParcours,
  analyserProfil,
  analyserQcm
} from './analyse';
import { analyserAnnale, analyserRapport, indexerAnnales } from './annales';
import { lireChemins, resoudreChemins, type CheminsBruts } from './chemins';
import { liensDuTexte } from './source';

/** Fichiers ignorés : documentation du dossier, brouillons. */
function ignore(chemin: string): boolean {
  const nom = chemin.split('/').pop() ?? '';
  return nom.toLowerCase() === 'readme.md' || nom.startsWith('_') || nom.startsWith('.');
}

export function construireBase(fichiers: Record<string, string>): BaseContenus {
  const base: BaseContenus = {
    profils: new Map(),
    parcours: new Map(),
    notions: new Map(),
    activites: new Map(),
    confusions: new Map(),
    activitesParNotion: new Map(),
    retroliens: new Map(),
    avertissements: [],
    annales: new Map(),
    rapports: new Map()
  };
  const av = base.avertissements;
  const chemins: CheminsBruts[] = [];

  const ajouterActivite = (a: Activite) => {
    if (base.activites.has(a.id)) av.push(`${a.chemin} : id d'activité en double « ${a.id} ».`);
    base.activites.set(a.id, a);
  };
  const ajouterNotion = (n: Notion) => {
    if (base.notions.has(n.id)) av.push(`${n.chemin} : id de notion en double « ${n.id} ».`);
    base.notions.set(n.id, n);
  };
  const ajouterConfusion = (c: Confusion, chemin: string) => {
    if (base.confusions.has(c.id)) av.push(`${chemin} : confusion en double « ${c.id} ».`);
    base.confusions.set(c.id, c);
  };

  for (const chemin of Object.keys(fichiers).sort()) {
    if (ignore(chemin)) continue;
    const source = fichiers[chemin];
    const categorie = chemin.split('/')[0];
    switch (categorie) {
      case 'notions': {
        const r = analyserNotion(chemin, source);
        av.push(...r.avertissements);
        if (r.valeur) ajouterNotion(r.valeur);
        break;
      }
      case 'exercices': {
        const r = analyserExercice(chemin, source);
        av.push(...r.avertissements);
        if (r.valeur) ajouterActivite(r.valeur);
        break;
      }
      case 'qcm': {
        const r = analyserQcm(chemin, source);
        av.push(...r.avertissements);
        if (r.valeur) ajouterActivite(r.valeur);
        break;
      }
      case 'cartes': {
        const r = analyserCartes(chemin, source);
        av.push(...r.avertissements);
        r.valeur?.forEach(ajouterActivite);
        break;
      }
      case 'profils': {
        const r = analyserProfil(chemin, source);
        av.push(...r.avertissements);
        if (r.valeur) base.profils.set(r.valeur.id, r.valeur);
        break;
      }
      case 'parcours': {
        const r = analyserParcours(chemin, source);
        av.push(...r.avertissements);
        if (r.valeur) base.parcours.set(r.valeur.profil, r.valeur);
        break;
      }
      case 'confusions': {
        const r = analyserConfusions(chemin, source);
        av.push(...r.avertissements);
        r.valeur?.forEach((c) => ajouterConfusion(c, chemin));
        break;
      }
      case 'annales': {
        const r = analyserAnnale(chemin, source);
        av.push(...r.avertissements);
        if (r.valeur) {
          if (base.annales!.has(r.valeur.id)) av.push(`${chemin} : sujet en double « ${r.valeur.id} ».`);
          base.annales!.set(r.valeur.id, r.valeur);
        }
        break;
      }
      case 'rapports-jury': {
        const r = analyserRapport(chemin, source);
        av.push(...r.avertissements);
        if (r.valeur) base.rapports!.set(r.valeur.id, r.valeur);
        break;
      }
      case 'chemins': {
        const r = lireChemins(chemin, source);
        av.push(...r.avertissements);
        if (r.valeur) chemins.push(r.valeur);
        break;
      }
      default:
        // programme, sujets zéro… : documents de référence lus ailleurs.
        break;
    }
  }

  indexer(base);
  verifier(base);
  indexerAnnales(base);
  base.chemins = resoudreChemins(base, chemins);
  return base;
}

function pousser(m: Map<string, string[]>, cle: string, valeur: string) {
  const l = m.get(cle);
  if (l) {
    if (!l.includes(valeur)) l.push(valeur);
  } else m.set(cle, [valeur]);
}

function indexer(base: BaseContenus) {
  for (const a of base.activites.values()) for (const n of a.notions) pousser(base.activitesParNotion, n, a.id);
  for (const n of base.notions.values()) {
    const cibles = new Set([...n.prerequis, ...n.ouvreSur, ...n.voirAussi, ...liensDuTexte(n.corps)]);
    for (const c of cibles) if (c !== n.id) pousser(base.retroliens, c, n.id);
  }
}

/** Contrôles de cohérence : liens cassés, références inconnues. Ne bloque jamais. */
function verifier(base: BaseContenus) {
  const av = base.avertissements;
  const existe = (id: string) => base.notions.has(id);
  for (const n of base.notions.values()) {
    for (const c of [...n.prerequis, ...n.ouvreSur, ...n.voirAussi, ...liensDuTexte(n.corps)]) {
      if (!existe(c)) av.push(`${n.chemin} : lien vers une notion absente « ${c} ».`);
    }
    for (const p of n.profils) if (base.profils.size && !base.profils.has(p)) av.push(`${n.chemin} : profil inconnu « ${p} ».`);
  }
  for (const a of base.activites.values()) {
    for (const c of a.notions) if (!existe(c)) av.push(`${a.chemin} : notion inconnue « ${c} ».`);
    for (const c of a.utilise ?? []) if (!existe(c)) av.push(`${a.chemin} : notion inconnue dans « utilise » « ${c} ».`);
    for (const c of a.confusions) if (!base.confusions.has(c)) av.push(`${a.chemin} : confusion inconnue « ${c} ».`);
  }
  for (const p of base.parcours.values()) {
    if (!base.profils.has(p.profil)) av.push(`parcours/${p.profil} : profil inconnu.`);
    const vues = new Set<string>();
    for (const e of p.etapes) {
      for (const n of e.notions) {
        if (!existe(n)) av.push(`parcours/${p.profil} : notion inconnue « ${n} » (étape ${e.id}).`);
        if (vues.has(n)) av.push(`parcours/${p.profil} : notion « ${n} » présente dans deux étapes.`);
        vues.add(n);
      }
    }
  }
  for (const c of base.confusions.values()) {
    for (const n of c.notions) if (!existe(n)) av.push(`confusions : notion inconnue « ${n} » (${c.id}).`);
  }
}

/** Activités d'une notion, filtrées par profil (une activité sans profil vaut pour tous). */
export function activitesDe(base: BaseContenus, notion: string, profil?: string): Activite[] {
  return (base.activitesParNotion.get(notion) ?? [])
    .map((id) => base.activites.get(id)!)
    .filter((a) => !profil || a.profils.length === 0 || a.profils.includes(profil));
}
