---
id: formule-de-bayes
titre: "Formule de Bayes"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[probabilites-totales]]"]
ouvre_sur: []
voir_aussi: ["[[arbres-ponderes]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $(A_1,\dots,A_n)$ un système complet d'événements tel que $P(A_i)>0$ pour tout $i$, et $B$ un événement tel que $P(B)>0$. Pour tout $j\in\llbracket 1,n\rrbracket$,
$$
P_B(A_j)=\frac{P(A_j)\,P_{A_j}(B)}{\displaystyle\sum_{i=1}^{n}P(A_i)\,P_{A_i}(B)}.
$$

Forme simple : si $P(A)>0$ et $P(B)>0$, $P_B(A)=\dfrac{P(A)\,P_A(B)}{P(B)}$.

Preuve : $P_B(A_j)=\frac{P(A_j\cap B)}{P(B)}$, puis probabilités composées au numérateur et [[probabilites-totales|probabilités totales]] au dénominateur. La formule permet de « remonter » le conditionnement : passer de $P_{A}(B)$ (cause vers effet) à $P_B(A)$ (effet vers cause).

## Exemples et contre-exemples

Dépistage : prévalence 1 %, sensibilité $P_M(T)=0{,}99$, taux de faux positifs $P_{\overline{M}}(T)=0{,}02$. Alors
$$
P_T(M)=\frac{0{,}01\times 0{,}99}{0{,}01\times 0{,}99+0{,}99\times 0{,}02}=\frac{0{,}0099}{0{,}0297}=\frac13.
$$
Un test positif ne donne qu'une chance sur trois d'être malade, bien que le test soit « fiable à 99 % » : la maladie est rare, donc les faux positifs sont plus nombreux que les vrais positifs.

## Erreurs classiques

- Confondre $P_T(M)$ et $P_M(T)$ (erreur dite du procureur).
- Négliger la probabilité a priori $P(A)$ (oubli du taux de base).
- Utiliser au dénominateur une famille qui n'est pas un système complet.

## À l'oral

Leçon 02 ; bon exemple pour la leçon 44 (applications à d'autres disciplines : médecine, justice). Au lycée, on traite ces situations par un arbre pondéré ou un tableau d'effectifs, sans énoncer la formule de Bayes comme résultat exigible.
