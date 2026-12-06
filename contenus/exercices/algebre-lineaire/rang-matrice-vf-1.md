---
id: rang-matrice-vf-1
type: vrai-faux
titre: "Un produit 3 × 2 par 2 × 3"
notions: [rang-matrice]
geste: appliquer
difficulte: 2
duree: 6
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour toutes $A\in\mathcal{M}_{3,2}(\mathbb{R})$ et $B\in\mathcal{M}_{2,3}(\mathbb{R})$, la matrice $AB\in\mathcal{M}_3(\mathbb{R})$ n'est pas inversible.

## Indices
1. Majore $\operatorname{rg}A$.
2. Utilise $\operatorname{rg}(AB)\leq\operatorname{rg}A$.

## Étape clé
$\operatorname{rg}(AB)\leq\operatorname{rg}A\leq 2<3$.

## Corrigé
**Vrai.** $A$ a deux colonnes, donc $\operatorname{rg}A\leq 2$. Comme $\operatorname{Im}(AB)\subset\operatorname{Im}A$, $\operatorname{rg}(AB)\leq 2<3$ : $AB$ n'est pas inversible.

En revanche $BA\in\mathcal{M}_2(\mathbb{R})$ peut être inversible : avec $A=\begin{pmatrix}1&0\\0&1\\0&0\end{pmatrix}$ et $B=A^{\top}$, $BA=I_2$.

## Erreurs fréquentes
- Calculer un exemple et conclure : il faut un argument valable pour toutes les matrices.
