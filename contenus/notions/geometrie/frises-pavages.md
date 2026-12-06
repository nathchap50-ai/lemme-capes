---
id: frises-pavages
titre: "Frises et pavages"
domaine: geometrie
programmes: [college]
profils: [capes-ext-bac5-2027]
prerequis: ["[[transformations-du-plan]]"]
ouvre_sur: []
voir_aussi: ["[[groupes-isometries-figures]]", "[[isometries-affines-plan]]"]
origine: lemme
relecture: a-relire
---

## Définition

- Une **frise** est une figure du plan invariante par une translation de vecteur $\vec u\neq\vec 0$, et dont les translations qui la conservent sont exactement celles de vecteur $k\vec u$, $k\in\mathbb{Z}$ (un « motif » répété dans une seule direction).
- Un **pavage** du plan est un recouvrement du plan par des **tuiles** (polygones, en général) dont les intérieurs sont deux à deux disjoints : pas de trou ni de chevauchement. Un pavage **périodique** est invariant par deux translations de vecteurs non colinéaires.
- Un pavage est **régulier** si ses tuiles sont des polygones réguliers isométriques, assemblés bord à bord (sommet contre sommet).

Le groupe des isométries qui conservent une frise ou un pavage périodique est appelé groupe de symétrie de la figure (voir [[groupes-isometries-figures]]).

## Énoncé

1. **Pavages réguliers.** Il en existe exactement trois : par triangles équilatéraux, par carrés, par hexagones réguliers. En effet, si $n$ polygones réguliers à $p$ côtés se rencontrent en un sommet, $n\cdot\frac{(p-2)\pi}{p}=2\pi$, ce qui équivaut à $(n-2)(p-2)=4$, d'où $(p,n)\in\{(3,6),(4,4),(6,3)\}$.
2. **Classifications** (culture du professeur) : il y a $7$ types de frises et $17$ types de pavages périodiques (groupes cristallographiques du plan), classés selon les isométries qu'ils contiennent : translations, rotations, réflexions, symétries glissées.
3. **Restriction cristallographique.** Une rotation qui conserve un pavage périodique a un ordre égal à $1$, $2$, $3$, $4$ ou $6$ : il n'existe pas de pavage périodique invariant par une rotation d'angle $\frac{2\pi}{5}$.

Au cycle 4, frises et pavages servent à reconnaître et utiliser les transformations (symétries, translations, rotations, puis homothéties) : identifier la transformation qui fait passer d'un motif à un autre, compléter ou construire une frise ou un pavage, éventuellement avec un logiciel de géométrie dynamique ou Scratch.

## Exemples et contre-exemples

- Le pentagone régulier ne pave pas le plan de façon régulière : son angle intérieur vaut $108°$, et $360$ n'est pas multiple de $108$.
- Tout triangle et tout quadrilatère (même non convexe) pavent le plan, en utilisant des copies obtenues par symétries centrales de centre les milieux des côtés.
- Une frise ne possède jamais de rotation d'angle autre que $0$ ou $\pi$ : une rotation d'un autre angle changerait la direction des translations.

## Erreurs classiques

- Confondre la symétrie glissée avec une réflexion ou une translation seule.
- Croire qu'il n'y a que trois pavages possibles par polygones : il n'y a que trois pavages **réguliers**, mais une infinité de pavages.
- Identifier la transformation sur un motif en ne regardant que la position, sans l'orientation (une translation et une symétrie centrale peuvent envoyer un motif symétrique au même endroit).

## À l'oral

Leçon 14 (transformations, frises et pavages).
