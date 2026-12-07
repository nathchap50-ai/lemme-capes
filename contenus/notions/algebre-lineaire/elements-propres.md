---
id: elements-propres
titre: "Valeurs propres, vecteurs propres, sous-espaces propres"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[noyau-image]]", "[[determinant]]"]
ouvre_sur: ["[[polynome-caracteristique]]"]
voir_aussi: ["[[diagonalisation]]", "[[chaines-de-markov]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $f\in\mathcal{L}(E)$. Un scalaire $\lambda\in\mathbb{K}$ est une **valeur propre** de $f$ s'il existe $x\in E$ **non nul** tel que $f(x)=\lambda x$ ; un tel $x$ est un **vecteur propre** associé à $\lambda$. Le **sous-espace propre** associé est $E_\lambda(f)=\operatorname{Ker}(f-\lambda\,\mathrm{id}_E)$ : il est formé des vecteurs propres associés à $\lambda$ et du vecteur nul. En dimension finie, l'ensemble des valeurs propres est le **spectre** $\operatorname{Sp}(f)$.

Pour $A\in\mathcal{M}_n(\mathbb{K})$, mêmes définitions avec $AX=\lambda X$, $X\in\mathcal{M}_{n,1}(\mathbb{K})$ non nul.

## Énoncé

- $\lambda$ est valeur propre de $f$ si et seulement si $f-\lambda\,\mathrm{id}_E$ n'est pas injective ; en dimension finie, si et seulement si $\det(f-\lambda\,\mathrm{id}_E)=0$. En particulier, $0$ est valeur propre si et seulement si $f$ n'est pas injective.
- Des sous-espaces propres associés à des valeurs propres **deux à deux distinctes** sont en somme directe. Une famille de vecteurs propres associés à des valeurs propres deux à deux distinctes est libre.
- En dimension $n$, $f$ a au plus $n$ valeurs propres.
- Si $a_0\,\mathrm{id}_E+a_1f+\dots+a_mf^m=0$, toute valeur propre $\lambda$ de $f$ vérifie $a_0+a_1\lambda+\dots+a_m\lambda^m=0$ (appliquer la relation à un vecteur propre). C'est la notion de polynôme annulateur ([[polynomes-endomorphisme]]).
- Les valeurs propres d'une matrice triangulaire sont ses coefficients diagonaux.

## Exemples et contre-exemples

- Sur $\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$, la dérivation admet tout réel $\lambda$ comme valeur propre, avec $x\mapsto e^{\lambda x}$ comme vecteur propre.
- $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ (rotation d'angle $\frac{\pi}{2}$) n'a aucune valeur propre réelle, mais $i$ et $-i$ sont valeurs propres de $A$ vue dans $\mathcal{M}_2(\mathbb{C})$.
- Un projecteur $p$ différent de $0$ et de $\mathrm{id}_E$ a pour spectre $\{0,1\}$.

## Erreurs classiques

- Accepter le vecteur nul comme vecteur propre, ou refuser $0$ comme valeur propre.
- Oublier de préciser le corps : le spectre réel et le spectre complexe d'une matrice réelle peuvent différer.
- Croire que les valeurs propres de $A+B$ ou de $AB$ s'obtiennent à partir de celles de $A$ et de $B$.

## À l'oral

Notion mise en jeu à l'oral bac+3 ; en bac+5, elle intervient au niveau du professeur dans les leçons 26 (matrices) et 40 (modèles d'évolution), par exemple pour l'état stable d'une [[chaines-de-markov|chaîne de Markov]].
