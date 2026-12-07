---
id: theoreme-fondamental-analyse-calcul-1
type: calcul
titre: "Dériver une intégrale à bornes variables"
notions: [theoreme-fondamental-analyse]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [primitive-sans-derivee-interieure]
reponse: '2\mathrm{e}^{-4x^2}-\mathrm{e}^{-x^2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $x\in\mathbb{R}$, on pose $G(x)=\displaystyle\int_x^{2x}\mathrm{e}^{-t^2}\,\mathrm{d}t$.

1. Justifie que $G$ est dérivable sur $\mathbb{R}$ et calcule $G'(x)$.
2. Montre que $G$ est impaire.
3. Détermine le sens de variation de $G$ sur $[0,+\infty[$.

## Indices
1. Introduis $F$, une primitive de $t\mapsto\mathrm{e}^{-t^2}$ sur $\mathbb{R}$ : pourquoi existe-t-elle ? Écris $G$ à l'aide de $F$.
2. Pour la parité, montre d'abord que la primitive $F$ de $t\mapsto\mathrm{e}^{-t^2}$ nulle en $0$ est impaire, en dérivant $x\mapsto F(-x)+F(x)$.
3. Compare $2\mathrm{e}^{-4x^2}$ et $\mathrm{e}^{-x^2}$ en passant au logarithme.

## Étape clé
Écrire $G(x)=F(2x)-F(x)$ avec $F$ primitive (qui existe par continuité de l'intégrande, sans formule explicite), puis dériver une composée.

## Corrigé
**1.** La fonction $\varphi:t\mapsto\mathrm{e}^{-t^2}$ est continue sur $\mathbb{R}$ ; par le théorème fondamental, elle admet une primitive $F$ sur $\mathbb{R}$ (par exemple $F(x)=\int_0^x\varphi$). Alors $G(x)=F(2x)-F(x)$, et $G$ est dérivable sur $\mathbb{R}$ comme composée et différence de fonctions dérivables :

$$
G'(x)=2F'(2x)-F'(x)=2\mathrm{e}^{-4x^2}-\mathrm{e}^{-x^2}.
$$

**2.** Prenons $F(x)=\int_0^x\varphi$. La fonction $x\mapsto F(-x)+F(x)$ a pour dérivée $-\varphi(-x)+\varphi(x)=0$ ($\varphi$ est paire) et vaut $0$ en $0$ : sur l'intervalle $\mathbb{R}$, elle est nulle, donc $F$ est impaire. Alors

$$
G(-x)=F(-2x)-F(-x)=-F(2x)+F(x)=-G(x).
$$

**3.** Pour $x\geq0$ : $G'(x)\geq0\iff2\mathrm{e}^{-4x^2}\geq\mathrm{e}^{-x^2}\iff\ln2-4x^2\geq-x^2\iff x^2\leq\frac{\ln2}3$ (le logarithme est strictement croissant). Avec $x_0=\sqrt{\frac{\ln2}{3}}\approx0{,}48$, $G$ est croissante sur $[0,x_0]$ et décroissante sur $[x_0,+\infty[$, avec $G(0)=0$.

## Erreurs fréquentes
- Écrire $G'(x)=\mathrm{e}^{-4x^2}-\mathrm{e}^{-x^2}$ en oubliant le facteur $2$ venant de la borne $2x$.
- Chercher une primitive explicite de $\mathrm{e}^{-t^2}$.
- Écrire $G'(x)=\mathrm{e}^{-(2x)^2}\cdot2x-\dots$ : on dérive la borne $2x$, ce qui donne $2$, pas $2x$.
