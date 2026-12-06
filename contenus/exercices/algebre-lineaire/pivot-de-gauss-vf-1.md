---
id: pivot-de-gauss-vf-1
type: vrai-faux
titre: "Même forme réduite, même noyau"
notions: [pivot-de-gauss]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : deux matrices $A,B\in\mathcal{M}_{n,p}(\mathbb{K})$ qui ont la même forme échelonnée réduite (par opérations sur les lignes) ont le même noyau.

## Indices
1. Traduis matriciellement : $R=QA$ avec $Q$ inversible.
2. Compare $\operatorname{Ker}A$ et $\operatorname{Ker}(QA)$.

## Étape clé
Multiplier à gauche par une matrice inversible ne change pas le noyau.

## Corrigé
**Vrai.** Les opérations sur les lignes reviennent à multiplier à gauche par des matrices inversibles : il existe $Q,Q'\in GL_n(\mathbb{K})$ avec $R=QA=Q'B$, où $R$ est la forme réduite commune. Pour une colonne $X$, $AX=0\iff QAX=0$ (car $Q$ est inversible), donc $\operatorname{Ker}A=\operatorname{Ker}R$. De même $\operatorname{Ker}B=\operatorname{Ker}R$.

En revanche les **images** peuvent différer : $\begin{pmatrix}1\\0\end{pmatrix}$ et $\begin{pmatrix}0\\1\end{pmatrix}$ ont la même forme réduite $\begin{pmatrix}1\\0\end{pmatrix}$, mais engendrent des droites différentes.

## Erreurs fréquentes
- Croire que les opérations sur les lignes conservent l'image (l'espace engendré par les colonnes).
