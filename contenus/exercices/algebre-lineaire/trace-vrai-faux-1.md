---
id: trace-vrai-faux-1
type: vrai-faux
titre: "Une trace nulle qui force la nullité"
notions: [trace]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: [capes-ext-bac3-2027]
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $A\in\mathcal{M}_n(\mathbb{R})$ vérifie $\operatorname{tr}(A^{\top}A)=0$, alors $A=0$.

## Indices
1. Calcule le coefficient diagonal $(A^{\top}A)_{jj}$.
2. Une somme de carrés de réels nulle…

## Étape clé
$\operatorname{tr}(A^{\top}A)=\sum_{i,j}a_{ij}^2$.

## Corrigé
**Vrai.** $(A^{\top}A)_{jj}=\sum_{i=1}^{n}(A^{\top})_{ji}a_{ij}=\sum_{i=1}^{n}a_{ij}^2$, donc
$$
\operatorname{tr}(A^{\top}A)=\sum_{j=1}^{n}\sum_{i=1}^{n}a_{ij}^2.
$$
Une somme de carrés de réels est nulle si et seulement si chaque terme l'est : tous les $a_{ij}$ sont nuls.

**Remarque.** C'est faux sur $\mathbb{C}$ : pour $A=\begin{pmatrix}1&i\\0&0\end{pmatrix}$, $\operatorname{tr}(A^{\top}A)=1^2+i^2=0$ et $A\neq 0$.

## Erreurs fréquentes
- Oublier que l'argument repose sur la positivité des carrés réels.
