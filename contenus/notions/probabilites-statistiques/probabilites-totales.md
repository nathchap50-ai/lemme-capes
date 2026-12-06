---
id: probabilites-totales
titre: "Formule des probabilités totales"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[probabilites-conditionnelles]]"]
ouvre_sur: ["[[formule-de-bayes]]", "[[chaines-de-markov]]"]
voir_aussi: ["[[arbres-ponderes]]", "[[experience-aleatoire]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $(A_1,\dots,A_n)$ un **système complet d'événements** de $\Omega$ : événements deux à deux incompatibles dont la réunion est $\Omega$. Pour tout événement $B$,
$$
P(B)=\sum_{i=1}^{n}P(A_i\cap B).
$$
Si de plus $P(A_i)>0$ pour tout $i$,
$$
P(B)=\sum_{i=1}^{n}P(A_i)\,P_{A_i}(B).
$$

Cas usuel : pour $A$ tel que $0<P(A)<1$, $P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$.

Preuve : $B$ est la réunion des $A_i\cap B$, deux à deux incompatibles ; on applique l'additivité puis la formule des probabilités composées (voir [[probabilites-conditionnelles]]).

Version dénombrable (cadre général, [[espaces-probabilises-generaux]]) : même formule avec une suite $(A_i)_{i\in\mathbb{N}}$ d'événements deux à deux incompatibles de réunion $\Omega$, la somme devenant une série convergente. C'est l'outil de base pour les lois de variables discrètes définies par étapes.

## Exemples et contre-exemples

- Une maladie touche 1 % d'une population. Un test est positif chez 99 % des malades et chez 2 % des non-malades. Avec $M$ = « malade » et $T$ = « test positif » : $P(T)=0{,}01\times 0{,}99+0{,}99\times 0{,}02=0{,}0297$.
- Si les $A_i$ ne recouvrent pas $\Omega$ (par exemple $A_1=\{1,2\}$, $A_2=\{3\}$ pour un dé), la somme vaut seulement $P(B\cap(A_1\cup A_2))$, qui peut être strictement inférieure à $P(B)$.

## Erreurs classiques

- Oublier de vérifier (ou d'expliciter) que la famille utilisée est un système complet.
- Mal borner l'indice de sommation : la somme porte sur **tout** le système complet (dans le rapport du jury 2026 bac+3, l'indice devait parcourir toutes les valeurs possibles, pas seulement celles qui semblaient utiles).
- Écrire $P(B)=\sum_i P_{A_i}(B)$ en oubliant les poids $P(A_i)$.

## À l'oral

Leçon 02 et leçon 03 ; c'est aussi le moteur des [[chaines-de-markov|chaînes de Markov]] (leçon 26). Au lycée, la formule est présentée en première sur un arbre ou une partition de l'univers.
