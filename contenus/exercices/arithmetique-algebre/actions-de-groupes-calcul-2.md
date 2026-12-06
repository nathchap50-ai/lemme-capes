---
id: actions-de-groupes-calcul-2
type: calcul
titre: "Rotations du cube et arêtes"
notions: [actions-de-groupes]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: '2'
origine: lemme
relecture: a-relire
---

## Énoncé
Le groupe $G$ des rotations d'un cube a $24$ éléments et agit transitivement (une seule orbite) sur les $12$ arêtes. Détermine le cardinal du stabilisateur d'une arête et décris ses éléments.

## Indices
1. Relation orbite-stabilisateur.
2. Une rotation qui envoie une arête sur elle-même doit conserver son milieu.

## Étape clé
$|G_a| = |G| / |G \cdot a| = 24 / 12$.

## Corrigé
Par la relation orbite-stabilisateur, $|G_a| = 24 / 12 = 2$.

Ses éléments : l'identité, et le demi-tour (rotation d'angle $\pi$) d'axe la droite passant par le milieu de l'arête $a$ et le milieu de l'arête opposée (symétrique de $a$ par rapport au centre du cube). Ce demi-tour échange les deux extrémités de $a$ et envoie donc $a$ sur elle-même.
