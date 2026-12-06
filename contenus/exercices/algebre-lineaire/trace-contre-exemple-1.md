---
id: trace-contre-exemple-1
type: contre-exemple
titre: "Ce que la trace ne permet pas"
notions: [trace]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: [capes-ext-bac3-2027]
confusions: [trace-permutation-quelconque, invariants-suffisants-similitude]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Trouve $A,B,C\in\mathcal{M}_2(\mathbb{K})$ telles que $\operatorname{tr}(ABC)\neq\operatorname{tr}(ACB)$.
2. Trouve deux matrices de $\mathcal{M}_2(\mathbb{K})$ de même trace et de même déterminant, qui ne sont pas semblables.

## Indices
1. Essaie des matrices élémentaires $E_{ij}$, avec $E_{ij}E_{kl}=\delta_{jk}E_{il}$.
2. Quelles matrices sont semblables à $I_2$ ?

## Étape clé
$P^{-1}I_2P=I_2$ : la seule matrice semblable à $I_2$ est $I_2$.

## Corrigé
**1.** $A=E_{11}$, $B=E_{12}$, $C=E_{21}$ : $ABC=E_{12}E_{21}=E_{11}$, de trace $1$ ; $ACB=(E_{11}E_{21})E_{12}=0$, de trace $0$.

**2.** $I_2$ et $T=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ont pour trace $2$ et pour déterminant $1$. Si $T=P^{-1}I_2P$, alors $T=I_2$, ce qui est faux.

## Erreurs fréquentes
- Proposer des matrices qui commutent pour la question 1 : alors $ABC=ACB$ et l'exemple échoue.
