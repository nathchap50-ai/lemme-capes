---
id: independance-evenements-demo-1
type: demonstration
titre: "Indépendance et passage aux contraires"
notions: [independance-evenements]
geste: rediger-preuve
difficulte: 1
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $A$ et $B$ deux événements indépendants d'un espace probabilisé. Démontre que $A$ et $\overline{B}$ sont indépendants, puis que $\overline{A}$ et $\overline{B}$ sont indépendants.

## Indices
1. $A$ est la réunion disjointe de $A\cap B$ et $A\cap\overline{B}$.
2. Pour la seconde partie, applique la première au couple $(\overline{B},A)$.

## Étape clé
Décomposer $A$ en réunion disjointe pour exprimer $P(A\cap\overline{B})$, puis factoriser.

## Corrigé
**$A$ et $\overline{B}$.** On a $A=(A\cap B)\cup(A\cap\overline{B})$, réunion disjointe, donc
$$
P(A\cap\overline{B})=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)\big(1-P(B)\big)=P(A)P(\overline{B}).
$$
Donc $A$ et $\overline{B}$ sont indépendants.

**$\overline{A}$ et $\overline{B}$.** La définition de l'indépendance est symétrique : $\overline{B}$ et $A$ sont indépendants. En appliquant le résultat précédent au couple $(\overline{B},A)$, on obtient que $\overline{B}$ et $\overline{A}$ sont indépendants.

## Erreurs fréquentes
- Écrire $P(A\cap\overline{B})=P(A)-P(B)$, qui confond $P(A\cap B)$ et $P(B)$.
- Raisonner avec $P_B(A)=P(A)$ sans supposer $P(B)>0$ : la preuve par la définition produit évite cette hypothèse.
