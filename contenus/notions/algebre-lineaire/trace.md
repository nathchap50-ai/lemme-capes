---
id: trace
titre: "Trace d'une matrice et d'un endomorphisme"
domaine: algebre-lineaire
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[matrices-equivalentes-semblables]]"]
ouvre_sur: []
voir_aussi: ["[[homotheties-projections-symetries]]", "[[elements-propres]]"]
origine: lemme
relecture: a-relire
---

## Définition

La **trace** de $A=(a_{ij})\in\mathcal{M}_n(\mathbb{K})$ est la somme de ses coefficients diagonaux : $\operatorname{tr} A=\sum_{i=1}^{n}a_{ii}$.

## Énoncé

- $\operatorname{tr}$ est une forme linéaire sur $\mathcal{M}_n(\mathbb{K})$.
- Pour $A\in\mathcal{M}_{n,p}(\mathbb{K})$ et $B\in\mathcal{M}_{p,n}(\mathbb{K})$ : $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.
- Deux matrices semblables ont la même trace : $\operatorname{tr}(P^{-1}AP)=\operatorname{tr}(APP^{-1})=\operatorname{tr} A$. On définit donc la **trace d'un endomorphisme** $f$ d'un espace de dimension finie comme la trace de sa matrice dans n'importe quelle base.
- Plus loin, le [[polynome-caracteristique]] (notion suivante) s'écrit $\chi_A=X^n-(\operatorname{tr} A)X^{n-1}+\dots+(-1)^n\det A$. Sur $\mathbb{C}$, $\operatorname{tr} A$ est donc la somme des valeurs propres comptées avec leur multiplicité.
- La trace d'un projecteur est égale à son rang (dans une base adaptée, sa matrice est $\operatorname{diag}(1,\dots,1,0,\dots,0)$).

## Exemples et contre-exemples

- Il n'existe pas $A,B\in\mathcal{M}_n(\mathbb{K})$ ($n\geq 1$) telles que $AB-BA=I_n$ : la trace du premier membre est nulle, celle de $I_n$ vaut $n$.
- L'invariance n'est que **cyclique** : avec les matrices élémentaires $A=E_{11}$, $B=E_{12}$, $C=E_{21}$, on a $ABC=E_{11}$ de trace $1$, mais $ACB=0$.
- $\operatorname{tr}(AB)\neq\operatorname{tr} A\operatorname{tr} B$ en général : $\operatorname{tr}(I_2\cdot I_2)=2$ et $\operatorname{tr} I_2\cdot\operatorname{tr} I_2=4$.

## Erreurs classiques

- Écrire $\operatorname{tr}(ABC)=\operatorname{tr}(ACB)$ : seules les permutations circulaires sont permises.
- Croire que la trace est multiplicative.
- Conclure que deux matrices de même trace sont semblables.

## À l'oral

Notion mise en jeu à l'oral bac+3 (profil licence) : le jury attend la preuve de $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ par le calcul des coefficients et l'argument de bonne définition pour un endomorphisme.
