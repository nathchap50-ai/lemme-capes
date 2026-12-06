---
id: solides-espace-vf-1
type: vrai-faux
titre: "Sections planes d'un cube"
notions: [solides-espace]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [section-cube-toujours-rectangle]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : toute section d'un cube par un plan, lorsqu'elle est un polygone, est un rectangle (éventuellement un carré).

## Indices
1. Coupe un cube près d'un sommet.
2. Considère le plan passant par trois sommets voisins d'un même sommet.

## Étape clé
Le plan $(BDE)$ coupe le cube $ABCDEFGH$ selon un triangle.

## Corrigé
**Faux.** Dans le cube $ABCDEFGH$ (face $ABCD$ en bas, $E$ au-dessus de $A$), les points $B$, $D$, $E$ sont les extrémités des trois arêtes issues de $A$. Le plan $(BDE)$ coupe les trois faces contenant $A$ selon les segments $[BD]$, $[DE]$, $[EB]$, et laisse $A$ d'un côté et les quatre autres sommets $C,F,G,H$ de l'autre : la section est le triangle $BDE$. Ses côtés sont des diagonales de faces, de même longueur $a\sqrt2$ : il est équilatéral.

D'autres plans donnent des pentagones ou des hexagones (le plan médiateur d'une grande diagonale coupe le cube selon un hexagone régulier).

## Erreurs fréquentes
- Ne considérer que des plans parallèles à une face ou contenant une arête.
- Affirmer que $BDE$ est équilatéral d'après la figure en perspective, sans calcul de longueurs.
