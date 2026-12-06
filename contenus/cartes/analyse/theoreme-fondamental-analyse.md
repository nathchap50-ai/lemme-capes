---
notions: [theoreme-fondamental-analyse]
origine: lemme
relecture: a-relire
---

## Définition d'une primitive {#def-primitive}
Une primitive de $f$ sur l'intervalle $I$ est une fonction $F$ dérivable sur $I$ telle que $F'=f$ sur $I$.

## Énoncer le théorème fondamental de l'analyse {#tfa}
Si $f$ est continue sur l'intervalle $I$ et $a\in I$, alors $x\mapsto\int_a^xf(t)\,\mathrm{d}t$ est dérivable sur $I$, de dérivée $f$ : c'est l'unique primitive de $f$ nulle en $a$.

## Deux primitives d'une même fonction diffèrent d'une constante : à quelle condition ? {#constante}
Sur un **intervalle**. Sur $\mathbb{R}^*$, $\arctan x+\arctan\frac1x$ vaut $\frac\pi2$ pour $x>0$ et $-\frac\pi2$ pour $x<0$.

## Dérivée de $x\mapsto\int_{u(x)}^{v(x)}f(t)\,\mathrm{d}t$ {#bornes-variables}
$v'(x)f(v(x))-u'(x)f(u(x))$, pour $f$ continue et $u$, $v$ dérivables à valeurs dans l'intervalle de continuité de $f$.

## Pourquoi $\int_{-1}^1\frac{\mathrm{d}x}{x^2}=\left[-\frac1x\right]_{-1}^1=-2$ est-il faux ? {#piege-1-x2}
$x\mapsto\frac1{x^2}$ n'est pas continue sur $[-1,1]$ (pas définie en $0$) : la formule $G(b)-G(a)$ ne s'applique pas. L'intégrale généralisée diverge.

## Une fonction sans primitive {#sans-primitive}
$f=0$ sur $[-1,0[$, $f=1$ sur $[0,1]$ : une dérivée vérifie la propriété des valeurs intermédiaires (Darboux), $f$ non.

## Primitives d'une fonction continue paire, impaire {#parite}
$f$ impaire : toutes ses primitives sont paires. $f$ paire : seule la primitive nulle en $0$ est impaire.

## Ce que le programme de terminale démontre {#lycee}
Le théorème pour $f$ continue, positive et croissante (encadrement de l'aire par deux rectangles). L'existence de primitives pour toute fonction continue est admise.
