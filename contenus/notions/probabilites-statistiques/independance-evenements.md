---
id: independance-evenements
titre: "Indépendance d'événements"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[probabilites-conditionnelles]]"]
ouvre_sur: ["[[loi-binomiale]]", "[[variables-independantes]]"]
voir_aussi: ["[[experience-aleatoire]]", "[[arbres-ponderes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $(\Omega,P)$ un espace probabilisé.

- Deux événements $A$ et $B$ sont **indépendants** si $P(A\cap B)=P(A)P(B)$. Si $P(B)>0$, cela équivaut à $P_B(A)=P(A)$.
- Des événements $A_1,\dots,A_n$ sont **deux à deux indépendants** si $P(A_i\cap A_j)=P(A_i)P(A_j)$ pour tous $i\neq j$.
- Ils sont **mutuellement indépendants** (ou simplement indépendants) si, pour **toute** partie $I\subset\llbracket 1,n\rrbracket$ non vide,
  $$
  P\Big(\bigcap_{i\in I}A_i\Big)=\prod_{i\in I}P(A_i).
  $$

## Énoncé

1. L'indépendance mutuelle entraîne l'indépendance deux à deux ; la réciproque est fausse dès $n=3$.
2. Si $A$ et $B$ sont indépendants, alors $A$ et $\overline{B}$, $\overline{A}$ et $B$, $\overline{A}$ et $\overline{B}$ le sont aussi. Plus généralement, si $A_1,\dots,A_n$ sont mutuellement indépendants, on peut remplacer n'importe lesquels d'entre eux par leurs contraires.
3. **Incompatibilité et indépendance.** Si $A$ et $B$ sont incompatibles et indépendants, alors $P(A)P(B)=P(\varnothing)=0$, donc l'un des deux est de probabilité nulle. Deux événements incompatibles de probabilités non nulles ne sont donc **jamais** indépendants.

## Exemples et contre-exemples

- **Deux à deux sans être mutuellement indépendants.** Deux lancers d'une pièce équilibrée, $\Omega=\{PP,PF,FP,FF\}$ équiprobable. $A$ = « pile au 1er lancer », $B$ = « pile au 2nd », $C$ = « les deux résultats sont identiques » $=\{PP,FF\}$. Chacun a probabilité $\frac12$ ; $A\cap B=A\cap C=B\cap C=\{PP\}$ de probabilité $\frac14$ : indépendance deux à deux. Mais $P(A\cap B\cap C)=\frac14\neq\frac18=P(A)P(B)P(C)$.
- **L'égalité sur l'intersection des trois ne suffit pas.** Avec $\Omega=\llbracket 1,8\rrbracket$ équiprobable, $A=\{1,2,3,4\}$, $B=\{1,5,6,7\}$, $C=\{1,5,6,8\}$ : $P(A\cap B\cap C)=P(\{1\})=\frac18=P(A)P(B)P(C)$, mais $P(A\cap B)=\frac18\neq\frac14=P(A)P(B)$.
- Avec un dé équilibré, $A=\{2,4,6\}$ et $B=\{1,2\}$ sont indépendants : $P(A\cap B)=\frac16=\frac12\cdot\frac13$. Pourtant rien dans l'expérience ne les « sépare » : l'indépendance est une propriété de la probabilité, pas des événements seuls.

## Erreurs classiques

- Confondre **incompatibles** ($A\cap B=\varnothing$, notion ensembliste) et **indépendants** (notion qui dépend de $P$).
- Déduire l'indépendance mutuelle de l'indépendance deux à deux, ou l'inverse de la seule égalité sur l'intersection totale.
- Affirmer l'indépendance sans la justifier : elle se démontre par le calcul ou se pose comme **hypothèse de modélisation** (épreuves physiquement indépendantes), qu'il faut alors expliciter.

## À l'oral

Leçon 02 et leçon 03 (schéma de Bernoulli). Au lycée, l'indépendance de deux événements est définie en première via $P_B(A)=P(A)$ ou l'égalité produit ; la répétition d'épreuves indépendantes est modélisée en terminale par un arbre où les probabilités ne dépendent pas de la branche.
