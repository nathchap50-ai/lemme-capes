---
id: base-incomplete-demo-1
type: demonstration
titre: "Existence et non-unicité d'un supplémentaire"
notions: [somme-directe, base-incomplete]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [supplementaire-unique]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie $n$ et $F$ un sous-espace de $E$.
1. Montre que $F$ admet un supplémentaire dans $E$.
2. Dans $\mathbb{R}^2$, on prend $F=\operatorname{Vect}\big((1,0)\big)$. Montre que pour tout réel $t$, $G_t=\operatorname{Vect}\big((t,1)\big)$ est un supplémentaire de $F$, et que les $G_t$ sont deux à deux distincts.

## Indices
1. Pars d'une base $(f_1,\dots,f_p)$ de $F$ (ou de la famille vide si $F=\{0_E\}$) et complète-la.
2. Pour montrer $E=F\oplus G$, montre que tout vecteur se décompose et que la décomposition est unique, ou utilise le fait que la concaténation des bases est une base de $E$.
3. Pour la question 2, quand $(t,1)$ et $(t',1)$ sont-ils colinéaires ?

## Étape clé
Une base $(f_1,\dots,f_p,g_1,\dots,g_{n-p})$ de $E$ donne directement l'existence et l'unicité de l'écriture $x=y+z$ avec $y\in F$, $z\in\operatorname{Vect}(g_1,\dots,g_{n-p})$.

## Corrigé
**1.** Soit $(f_1,\dots,f_p)$ une base de $F$ ($p=0$ si $F=\{0_E\}$). Par le théorème de la base incomplète, on la complète en une base $(f_1,\dots,f_p,g_1,\dots,g_{n-p})$ de $E$. Posons $G=\operatorname{Vect}(g_1,\dots,g_{n-p})$.

Tout $x\in E$ s'écrit de manière unique $x=\sum_{i}a_if_i+\sum_{j}b_jg_j$. Le premier terme est dans $F$, le second dans $G$ : donc $E=F+G$. Si $x=y+z=y'+z'$ avec $y,y'\in F$, $z,z'\in G$, en décomposant $y,y',z,z'$ sur les bases, l'unicité des coordonnées de $x$ dans la base de $E$ donne $y=y'$ et $z=z'$. Ainsi $E=F\oplus G$.

**2.** $(t,1)\notin F$ car sa seconde coordonnée est non nulle. Donc $F\cap G_t=\{0\}$ (un vecteur de $G_t$ est $\lambda(t,1)$, et il est dans $F$ seulement si $\lambda=0$). Comme $\dim F+\dim G_t=2=\dim\mathbb{R}^2$, on a $\mathbb{R}^2=F\oplus G_t$.

Si $t\neq t'$, les vecteurs $(t,1)$ et $(t',1)$ ne sont pas colinéaires (leurs secondes coordonnées sont égales, donc $(t',1)=\lambda(t,1)$ forcerait $\lambda=1$ et $t'=t$), donc $G_t\neq G_{t'}$. Le sous-espace $F$ a une infinité de supplémentaires.

## Erreurs fréquentes
- Parler du « supplémentaire » de $F$ : il n'est pas unique dès que $\{0_E\}\neq F\neq E$.
- Confondre supplémentaire et complémentaire ensembliste : $E\setminus F$ ne contient pas $0_E$, ce n'est jamais un sous-espace.
