---
id: calcul-determinants-critique-1
type: critique
titre: "Une formule de blocs inventée"
notions: [calcul-determinants]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [det-blocs-quelconques]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
On considère
$$
M=\begin{pmatrix}1&0&1&0\\0&1&0&1\\1&0&1&0\\0&0&0&1\end{pmatrix}.
$$
Un candidat calcule son déterminant. Trouve la ligne fausse et donne la bonne valeur.

## Raisonnement
1. On découpe $M$ en blocs $2\times 2$ : $A=I_2$, $B=I_2$, $C=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $D=I_2$.
2. On a $\det A=\det B=\det D=1$ et $\det C=0$.
3. Par la formule des blocs, $\det M=\det A\det D-\det B\det C$.
4. Donc $\det M=1-0=1$, et $M$ est inversible.

## Indices
1. Compare les lignes $1$ et $3$ de $M$.
2. Quelle formule par blocs connais-tu vraiment, et sous quelle hypothèse ?

## Étape clé
La formule « $ad-bc$ » ne se transpose pas aux blocs ; seule la formule triangulaire par blocs est au programme.

## Corrigé
**La ligne 3 est fausse** : la formule $\det A\det D-\det B\det C$ n'existe pas pour des blocs. Ici le bloc $C$ n'est pas nul, et aucune formule simple ne s'applique.

**Bonne valeur.** Les lignes $1$ et $3$ de $M$ sont égales, donc $\det M=0$ : $M$ n'est pas inversible.

**Pour aller plus loin.** Quand $A$ est inversible, on a $\det M=\det A\,\det(D-CA^{-1}B)$ ; ici $D-CA^{-1}B=I_2-C=\begin{pmatrix}0&0\\0&1\end{pmatrix}$, de déterminant nul, ce qui confirme le résultat.

## Erreurs fréquentes
- Accepter le résultat sans contrôle : repérer deux lignes égales prend quelques secondes.
