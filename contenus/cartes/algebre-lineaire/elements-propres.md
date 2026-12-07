---
notions: [elements-propres]
origine: lemme
relecture: a-relire
---

## Valeur propre et vecteur propre {#definition}
$\lambda\in\mathbb{K}$ est valeur propre de $f$ s'il existe $x$ **non nul** tel que $f(x)=\lambda x$ ; $x$ est alors un vecteur propre associé à $\lambda$.

## Sous-espace propre {#sous-espace}
$E_\lambda(f)=\operatorname{Ker}(f-\lambda\,\mathrm{id}_E)$ : les vecteurs propres associés à $\lambda$ et le vecteur nul.

## Quand $0$ est-il valeur propre ? {#zero}
Si et seulement si $f$ n'est pas injective ; en dimension finie, si et seulement si $f$ n'est pas inversible.

## Vecteurs propres de valeurs propres distinctes {#libre}
Une famille de vecteurs propres associés à des valeurs propres deux à deux distinctes est libre ; les sous-espaces propres correspondants sont en somme directe.

## Valeurs propres et polynôme annulateur {#annulateur}
Si $a_0\,\mathrm{id}_E+a_1f+\dots+a_mf^m=0$, toute valeur propre $\lambda$ vérifie $a_0+a_1\lambda+\dots+a_m\lambda^m=0$. La réciproque est fausse : $\mathrm{id}_E$ vérifie $f^2=f$ sans avoir $0$ pour valeur propre.

## Valeurs propres d'une matrice triangulaire {#triangulaire}
Ce sont ses coefficients diagonaux.
