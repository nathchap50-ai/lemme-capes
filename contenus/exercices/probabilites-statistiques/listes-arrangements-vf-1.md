---
id: listes-arrangements-vf-1
type: vrai-faux
titre: "Mots contenant au moins un A"
notions: [listes-arrangements]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [au-moins-un-compte-double]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
On appelle « mot » toute suite de $4$ lettres de l'alphabet à $26$ lettres. Vrai ou faux : le nombre de mots qui contiennent au moins une fois la lettre A est $4\times 26^3$, car on choisit la position d'un A ($4$ choix) puis les trois autres lettres ($26^3$ choix).

## Indices
1. Le mot AAAA est-il obtenu une seule fois par ce procédé ?
2. Compte plutôt les mots qui ne contiennent **aucun** A.

## Étape clé
Repérer qu'un procédé de construction qui produit plusieurs fois le même objet ne permet pas d'appliquer le principe multiplicatif.

## Corrigé
**Faux.** Le procédé construit le mot AAAA quatre fois (une fois par position choisie pour « le » A), et plus généralement un mot contenant $j$ lettres A est construit $j$ fois. Le nombre $4\times 26^3=70\,304$ surestime donc le résultat.

Les mots sans A sont les $4$-listes de lettres prises parmi $25$ : il y en a $25^4=390\,625$. Les mots contenant au moins un A sont donc au nombre de
$$
26^4-25^4=456\,976-390\,625=66\,351.
$$

## Erreurs fréquentes
- Corriger en divisant par $4$ : les mots ne sont pas tous comptés le même nombre de fois, il n'y a pas de facteur commun.
