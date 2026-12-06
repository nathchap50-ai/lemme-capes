---
id: polynome-caracteristique-demo-1
type: demonstration
titre: "AB et BA ont le même polynôme caractéristique"
notions: [polynome-caracteristique]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $A,B\in\mathcal{M}_n(\mathbb{K})$ avec $A$ inversible. Montre que $\chi_{AB}=\chi_{BA}$. En déduire que $AB$ et $BA$ ont la même trace et le même déterminant.

## Indices
1. Exprime $AB$ à l'aide de $BA$ et de $A$.
2. Deux matrices semblables ont le même polynôme caractéristique.

## Étape clé
$AB=A(BA)A^{-1}$ : $AB$ et $BA$ sont semblables.

## Corrigé
Comme $A$ est inversible, $A(BA)A^{-1}=AB$. Les matrices $AB$ et $BA$ sont donc semblables, d'où
$$
\chi_{AB}=\det(XI_n-A(BA)A^{-1})=\det\big(A(XI_n-BA)A^{-1}\big)=\det A\,\chi_{BA}\,\frac{1}{\det A}=\chi_{BA}.
$$
En comparant les coefficients de $X^{n-1}$ et les termes constants : $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ et $\det(AB)=\det(BA)$.

**Remarque.** Le résultat $\chi_{AB}=\chi_{BA}$ reste vrai sans hypothèse d'inversibilité (par un argument de densité ou de calcul par blocs), mais $AB$ et $BA$ ne sont alors plus forcément semblables : $A=E_{11}$, $B=E_{12}$ donnent $AB=E_{12}\neq 0$ et $BA=0$.

## Erreurs fréquentes
- Écrire $XI_n=A(XI_n)A^{-1}$ sans le justifier : c'est vrai car $XI_n$ commute avec $A$.
