---
id: formule-grassmann
titre: "Dimension d'une somme : formule de Grassmann"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[somme-directe]]", "[[base-incomplete]]"]
ouvre_sur: []
voir_aussi: ["[[somme-directe]]", "[[droites-plans-espace]]", "[[alignement-intersection]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Formule de Grassmann.** Soient $F$ et $G$ deux sous-espaces de dimension finie d'un $\mathbb{K}$-espace vectoriel $E$. Alors $F+G$ est de dimension finie et
$$
\dim(F+G)=\dim F+\dim G-\dim(F\cap G).
$$

**Preuve possible.** On part d'une base $(u_1,\dots,u_r)$ de $F\cap G$, que l'on complète en une base $(u_1,\dots,u_r,v_1,\dots,v_s)$ de $F$ et en une base $(u_1,\dots,u_r,w_1,\dots,w_t)$ de $G$ ([[base-incomplete]]). On vérifie que $(u_1,\dots,u_r,v_1,\dots,v_s,w_1,\dots,w_t)$ est une base de $F+G$ ; le point délicat est la liberté : si $\sum\alpha_i u_i+\sum\beta_j v_j+\sum\gamma_k w_k=0$, alors $\sum\gamma_k w_k\in F\cap G$, d'où les $\gamma_k$ nuls, puis tous les coefficients nuls. Autre preuve, plus loin : [[theoreme-du-rang]] appliqué à $F\times G\to E$, $(x,y)\mapsto x+y$, de noyau isomorphe à $F\cap G$.

Conséquence : la somme $F+G$ est directe si et seulement si $\dim(F+G)=\dim F+\dim G$.

## Exemples et contre-exemples

- Deux plans vectoriels distincts $P$ et $Q$ de $\mathbb{R}^3$ : $P+Q$ contient strictement $P$, donc $P+Q=\mathbb{R}^3$, et $\dim(P\cap Q)=2+2-3=1$. Leur intersection est une droite.
- Plus généralement, deux sous-espaces distincts de dimension $n-1$ d'un espace de dimension $n\geq 2$ se coupent selon un sous-espace de dimension $n-2$.
- Pas de formule « d'inclusion-exclusion » pour trois sous-espaces : avec trois droites distinctes de $\mathbb{R}^2$, toutes les intersections sont nulles, mais $\dim(D_1+D_2+D_3)=2\neq 1+1+1$.

## Erreurs classiques

- Écrire la formule avec $F\cup G$ à la place de $F+G$ : la réunion n'est en général pas un sous-espace.
- Généraliser à trois sous-espaces par analogie avec le cardinal d'une réunion d'ensembles.
- Oublier que $\dim(F+G)\leq\dim E$, ce qui fournit la minoration utile $\dim(F\cap G)\geq\dim F+\dim G-\dim E$.

## À l'oral

Notion mise en jeu à l'oral bac+3 ; en bac+5, elle justifie au niveau du professeur les positions relatives de droites et plans de l'espace (leçons 13 et 23).
