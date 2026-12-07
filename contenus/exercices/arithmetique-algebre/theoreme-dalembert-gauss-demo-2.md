---
id: theoreme-dalembert-gauss-demo-2
type: demonstration
titre: "Toute matrice complexe a une valeur propre"
notions: [polynome-caracteristique, theoreme-dalembert-gauss]
geste: rediger-preuve
difficulte: 2
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \geq 1$ et $M \in \mathcal{M}_n(\mathbb{C})$. Montre que $M$ admet au moins une valeur propre complexe. Montre ensuite que la matrice réelle $R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ n'a pas de valeur propre réelle.

## Indices
1. $\lambda$ est valeur propre de $M$ si et seulement si $\det(M - \lambda I_n) = 0$.
2. $\chi_M(X) = \det(XI_n - M)$ est un polynôme de degré $n$.
3. Calcule $\chi_R$.

## Étape clé
Le polynôme caractéristique est de degré $n \geq 1$, donc non constant : d'Alembert-Gauss s'applique.

## Corrigé
Le polynôme caractéristique $\chi_M = \det(XI_n - M)$ est unitaire de degré $n \geq 1$, donc non constant. Par le théorème de d'Alembert-Gauss, il a une racine $\lambda \in \mathbb{C}$. Alors $\det(\lambda I_n - M) = 0$ : $M - \lambda I_n$ n'est pas inversible, il existe $v \neq 0$ avec $Mv = \lambda v$.

Pour $R$ : $\chi_R = \det\begin{pmatrix} X & 1 \\ -1 & X \end{pmatrix} = X^2 + 1$, sans racine réelle. $R$ (rotation d'angle $\frac{\pi}{2}$) n'a pas de valeur propre réelle ; ses valeurs propres complexes sont $i$ et $-i$.
