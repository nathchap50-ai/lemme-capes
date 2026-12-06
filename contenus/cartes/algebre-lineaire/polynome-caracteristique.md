---
notions: [polynome-caracteristique]
origine: lemme
relecture: a-relire
---

## Définition de $\chi_A$ {#definition}
$\chi_A=\det(XI_n-A)$ : polynôme unitaire de degré $n$. Certains ouvrages prennent $\det(A-XI_n)=(-1)^n\chi_A$.

## Polynôme caractéristique en taille $2$ {#taille-2}
$\chi_A=X^2-(\operatorname{tr}A)X+\det A$.

## Coefficients connus de $\chi_A$ {#coefficients}
$\chi_A=X^n-(\operatorname{tr}A)X^{n-1}+\dots+(-1)^n\det A$.

## Encadrement de la dimension d'un sous-espace propre {#multiplicite}
$1\leq\dim E_\lambda\leq m(\lambda)$, où $m(\lambda)$ est la multiplicité de $\lambda$ comme racine de $\chi_A$.

## Deux matrices semblables ont-elles le même polynôme caractéristique ? La réciproque ? {#semblables}
Oui. La réciproque est fausse : $I_2$ et $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ont toutes deux $(X-1)^2$.

## $A$ et $A^{\top}$ {#transposee}
Elles ont le même polynôme caractéristique, car $\det\big((XI_n-A)^{\top}\big)=\det(XI_n-A)$.
