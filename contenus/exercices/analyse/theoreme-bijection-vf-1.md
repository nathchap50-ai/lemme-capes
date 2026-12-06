---
id: theoreme-bijection-vf-1
type: vrai-faux
titre: "Stricte monotonie sans continuité"
notions: [theoreme-bijection]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [monotone-sans-continuite-bijection]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ une fonction strictement croissante sur $[0,2]$.

Vrai ou faux : $f$ réalise une bijection de $[0,2]$ sur $[f(0), f(2)]$.

## Indices
1. La stricte croissance donne l'injectivité. Que manque-t-il pour la surjectivité ?
2. Construis une fonction strictement croissante qui « saute » en $1$.

## Étape clé
Voir que la surjectivité sur $[f(0), f(2)]$ vient du théorème des valeurs intermédiaires, donc de la continuité, et non de la monotonie.

## Corrigé
**Faux.** Soit $f$ définie sur $[0,2]$ par $f(x) = x$ si $0 \leq x \leq 1$ et $f(x) = x + 1$ si $1 < x \leq 2$.

- $f$ est strictement croissante : sur chacun des deux morceaux, c'est clair ; et si $x \leq 1 < x'$, $f(x) = x \leq 1 < 2 < x' + 1 = f(x')$.
- $f(0) = 0$ et $f(2) = 3$. Mais $f([0,2]) = [0,1] \cup \,]2,3]$ : la valeur $\frac32$ n'a pas d'antécédent.

Donc $f$ n'est pas une bijection de $[0,2]$ sur $[0,3]$. L'énoncé devient vrai si l'on ajoute que $f$ est continue sur $[0,2]$ (théorème de la bijection).

## Erreurs fréquentes
- Répondre « vrai » en récitant le théorème sans vérifier que toutes ses hypothèses sont données.
- Proposer une fonction seulement croissante (non strictement) : elle n'est pas injective, ce qui répond aussi « faux », mais pour une autre raison que celle visée.
