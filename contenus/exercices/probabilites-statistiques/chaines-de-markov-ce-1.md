---
id: chaines-de-markov-ce-1
type: contre-exemple
titre: "Une chaîne dont la loi ne converge pas"
notions: [chaines-de-markov]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [invariante-donc-limite]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne une chaîne de Markov sur un ensemble fini d'états, une loi invariante $\pi$ de cette chaîne et une loi initiale $\pi_0$ telles que la suite des lois $(\pi_n)$ ne converge pas.

## Indices
1. Cherche une chaîne qui change d'état à coup sûr à chaque pas.
2. Pour deux états, prends $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$.

## Étape clé
Calculer $P^n$ : il ne dépend que de la parité de $n$.

## Corrigé
Soit la chaîne sur $\{1,2\}$ de matrice $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, stochastique (coefficients positifs, lignes de somme $1$).

*Loi invariante.* $\pi=\left(\frac12,\frac12\right)$ vérifie $\pi P=\left(\frac12,\frac12\right)=\pi$.

*Non-convergence.* On a $P^2=I_2$, donc $P^n=I_2$ si $n$ est pair et $P^n=P$ si $n$ est impair. Avec $\pi_0=(1,0)$ (départ dans l'état $1$), $\pi_n=\pi_0P^n$ vaut $(1,0)$ pour $n$ pair et $(0,1)$ pour $n$ impair : la suite $(\pi_n)$ ne converge pas.

La chaîne est périodique : on ne revient dans un état qu'aux instants pairs. L'existence d'une loi invariante ne garantit donc pas la convergence ; il faut des hypothèses supplémentaires (pour deux états, $a+b<2$).

## Erreurs fréquentes
- Partir de la loi invariante elle-même : alors $\pi_n=\pi$ pour tout $n$, et la suite converge.
