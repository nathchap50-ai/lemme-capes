---
notions: [applications-lineaires]
origine: lemme
relecture: a-relire
---

## Définition d'une application linéaire $f:E\to F$ {#definition}
Pour tous $x,y\in E$ et $\lambda\in\mathbb{K}$ : $f(\lambda x+y)=\lambda f(x)+f(y)$.

## Que vaut $f(0_E)$ pour $f$ linéaire ? {#zero}
$f(0_E)=0_F$, car $f(0_E)=f(0\cdot 0_E)=0\cdot f(0_E)$. Une application qui n'envoie pas $0$ sur $0$, comme $x\mapsto x+1$, n'est pas linéaire.

## Vocabulaire {#vocabulaire}
Endomorphisme : $E\to E$. Isomorphisme : linéaire bijective. Automorphisme : endomorphisme bijectif. On note $\mathcal{L}(E,F)$, $\mathcal{L}(E)$ et $GL(E)$.

## Une application linéaire est déterminée par... {#base}
... les images des vecteurs d'une base. Si $(e_1,\dots,e_n)$ est une base de $E$ et $y_1,\dots,y_n\in F$ sont quelconques, il existe une unique $f\in\mathcal{L}(E,F)$ telle que $f(e_k)=y_k$ pour tout $k$.

## La réciproque d'une bijection linéaire est-elle linéaire ? {#reciproque}
Oui : appliquer $f$ à $\lambda f^{-1}(u)+f^{-1}(v)$ donne $\lambda u+v$, d'où $f^{-1}(\lambda u+v)=\lambda f^{-1}(u)+f^{-1}(v)$.

## La conjugaison $z\mapsto\bar z$ est-elle linéaire ? {#conjugaison}
Elle est $\mathbb{R}$-linéaire, mais pas $\mathbb{C}$-linéaire : $\overline{i\cdot 1}=-i\neq i\cdot\bar 1$.
