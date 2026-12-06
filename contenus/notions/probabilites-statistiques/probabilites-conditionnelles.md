---
id: probabilites-conditionnelles
titre: "Probabilités conditionnelles"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[espaces-probabilises-finis]]"]
ouvre_sur: ["[[arbres-ponderes]]", "[[probabilites-totales]]", "[[independance-evenements]]"]
voir_aussi: ["[[formule-de-bayes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $(\Omega,P)$ un espace probabilisé (fini, ou général avec sa tribu) et $B$ un événement tel que $P(B)>0$. La **probabilité de $A$ sachant $B$** est
$$
P_B(A)=P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$

## Énoncé

1. Si $P(B)>0$, l'application $P_B:A\mapsto P_B(A)$ est une probabilité sur $\Omega$ ; elle vérifie toutes les règles de calcul d'une probabilité, par exemple $P_B(\overline{A})=1-P_B(A)$.
2. **Formule des probabilités composées.** Si $P(B)>0$, $P(A\cap B)=P(B)P_B(A)$ ; si de plus $P(A)>0$, c'est aussi $P(A)P_A(B)$. Plus généralement, si $P(A_1\cap\dots\cap A_{n-1})>0$,
   $$
   P(A_1\cap\dots\cap A_n)=P(A_1)\,P_{A_1}(A_2)\,P_{A_1\cap A_2}(A_3)\cdots P_{A_1\cap\dots\cap A_{n-1}}(A_n).
   $$

Ces deux résultats fondent les règles de calcul sur un arbre (voir [[arbres-ponderes]]) et la [[probabilites-totales|formule des probabilités totales]].

## Exemples et contre-exemples

- Une urne contient 3 boules rouges et 2 noires ; on tire successivement deux boules sans remise. $P(R_1\cap R_2)=\frac35\times\frac24=\frac{3}{10}$.
- En général $P_B(A)\neq P_A(B)$ : avec un dé équilibré, $A=\{6\}$, $B=\{2,4,6\}$, on a $P_B(A)=\frac13$ et $P_A(B)=1$.
- $P_B$ est une probabilité en $A$, pas en $B$ : $P_B(A)+P_{\overline{B}}(A)$ n'a aucune raison de valoir $1$.

## Erreurs classiques

- Confondre $P_B(A)$ et $P(A\cap B)$ (« la probabilité que $A$ et $B$ » au lieu de « la probabilité de $A$ sachant $B$ »).
- Inverser le conditionnement : $P_B(A)$ et $P_A(B)$ (erreur du procureur).
- Écrire $P_B(A)$ sans avoir vérifié $P(B)>0$.
- Écrire $P(A\mid B)$ comme la probabilité d'un « événement $A\mid B$ » : il n'existe pas d'événement « $A$ sachant $B$ ».

## À l'oral

Leçon 02 (expérience aléatoire, probabilité, probabilité conditionnelle). En première, la probabilité conditionnelle est introduite avec la notation $P_B(A)$ à partir de tableaux croisés d'effectifs et d'arbres.
