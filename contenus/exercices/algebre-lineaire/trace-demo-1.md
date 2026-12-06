---
id: trace-demo-1
type: demonstration
titre: "Pas de matrices telles que AB − BA = I"
notions: [trace]
geste: rediger-preuve
difficulte: 1
duree: 8
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n\geq 1$.
1. Montre qu'il n'existe pas $A,B\in\mathcal{M}_n(\mathbb{K})$ telles que $AB-BA=I_n$.
2. Plus généralement, montre que $AB-BA$ n'est jamais égale à $\lambda I_n$ avec $\lambda\neq 0$.

## Indices
1. Applique la trace aux deux membres.

## Étape clé
$\operatorname{tr}(AB-BA)=\operatorname{tr}(AB)-\operatorname{tr}(BA)=0$ par linéarité de la trace et $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.

## Corrigé
**1.** Par linéarité, $\operatorname{tr}(AB-BA)=\operatorname{tr}(AB)-\operatorname{tr}(BA)=0$. Or $\operatorname{tr}I_n=n\neq 0$. L'égalité $AB-BA=I_n$ est donc impossible.

**2.** De même, $\operatorname{tr}(\lambda I_n)=n\lambda\neq 0$ si $\lambda\neq 0$ (on est dans $\mathbb{K}=\mathbb{R}$ ou $\mathbb{C}$, où $n\neq 0$).

## Erreurs fréquentes
- Écrire $AB=BA$ « donc » $AB-BA=0$ : deux matrices ne commutent pas en général ; seule leur trace est égale.
