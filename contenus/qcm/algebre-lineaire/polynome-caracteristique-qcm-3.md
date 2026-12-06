---
id: polynome-caracteristique-qcm-3
notions: [polynome-caracteristique]
geste: appliquer
difficulte: 2
duree: 2
confusions: [multiplicite-dimension]
origine: lemme
relecture: a-relire
---

## Question
Soit $A\in\mathcal{M}_3(\mathbb{R})$ avec $\chi_A=(X-1)^2(X+2)$. Quelles affirmations sont vraies ?

## Choix
- [x] $\operatorname{tr}A=0$ et $\det A=-2$.
  > Juste : la trace est la somme des valeurs propres comptées avec multiplicité, $1+1-2=0$, et le déterminant leur produit, $1\cdot 1\cdot(-2)$.
- [ ] $\dim E_1=2$.
  > Faux : on sait seulement $1\leq\dim E_1\leq 2$ ; par exemple $\begin{pmatrix}1&1&0\\0&1&0\\0&0&-2\end{pmatrix}$ a ce polynôme caractéristique et $\dim E_1=1$.
- [x] $\dim E_{-2}=1$.
  > Juste : $-2$ est racine simple, et $1\leq\dim E_{-2}\leq 1$.
- [ ] $A$ est inversible si et seulement si $\operatorname{tr}A\neq 0$.
  > Faux : $A$ est inversible car $0$ n'est pas racine de $\chi_A$ ; la trace n'y est pour rien.
