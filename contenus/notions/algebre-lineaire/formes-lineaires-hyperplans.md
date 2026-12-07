---
id: formes-lineaires-hyperplans
titre: "Formes linéaires, hyperplans et bases duales"
domaine: algebre-lineaire
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[theoreme-du-rang]]"]
ouvre_sur: []
voir_aussi: ["[[applications-lineaires]]", "[[noyau-image]]", "[[droites-plans-espace]]", "[[trace]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un $\mathbb{K}$-espace vectoriel. Une **forme linéaire** sur $E$ est une application linéaire $\varphi:E\to\mathbb{K}$. L'ensemble $E^*=\mathcal{L}(E,\mathbb{K})$ des formes linéaires est le **dual** de $E$.

Si $\dim E=n\geq 1$, un **hyperplan** (vectoriel) de $E$ est un sous-espace de dimension $n-1$. C'est une droite vectorielle si $n=2$, un plan vectoriel si $n=3$. En dimension quelconque, on appelle hyperplan un sous-espace qui admet une droite pour supplémentaire.

## Énoncé

On suppose $\dim E=n\geq 1$.
- **Noyau d'une forme non nulle.** Une forme linéaire non nulle $\varphi$ est surjective, car $\operatorname{Im}\varphi$ est un sous-espace non nul de $\mathbb{K}$, qui est de dimension $1$. Par le [[theoreme-du-rang]], $\operatorname{Ker}\varphi$ est un hyperplan.
- **Réciproque.** Tout hyperplan $H$ est le noyau d'une forme linéaire non nulle. De plus, pour tout $u\notin H$, on a $E=H\oplus\operatorname{Vect}(u)$.
- **Formes de même noyau.** Si $\varphi$ et $\psi$ sont non nulles et $\operatorname{Ker}\varphi=\operatorname{Ker}\psi$, il existe $\lambda\in\mathbb{K}^*$ tel que $\psi=\lambda\varphi$. Preuve : on fixe $u\notin H=\operatorname{Ker}\varphi$ et l'on pose $\lambda=\frac{\psi(u)}{\varphi(u)}$. Alors $\psi-\lambda\varphi$ est nulle sur $H$ et en $u$, donc sur $E=H\oplus\operatorname{Vect}(u)$.
- **Équation dans une base.** Soit $\mathcal{B}=(e_1,\dots,e_n)$ une base de $E$ et $x=\sum_{i=1}^{n}x_ie_i$. Toute forme linéaire s'écrit $\varphi(x)=a_1x_1+\dots+a_nx_n$, avec $a_i=\varphi(e_i)$. Les hyperplans sont donc exactement les ensembles $\{x\in E,\ a_1x_1+\dots+a_nx_n=0\}$ avec $(a_1,\dots,a_n)\neq(0,\dots,0)$ ; l'équation est unique à un facteur non nul près.
- **Base duale.** Pour $i\in\llbracket 1,n\rrbracket$, soit $e_i^*$ la forme linéaire définie par $e_i^*(e_j)=\delta_{ij}$. Alors $(e_1^*,\dots,e_n^*)$ est une base de $E^*$, la **base duale** de $\mathcal{B}$ ; en particulier $\dim E^*=n$. La forme $e_i^*$ associe à $x$ sa $i$-ième coordonnée : $e_i^*(x)=x_i$. Pour tous $x\in E$ et $\varphi\in E^*$ : $x=\sum_{i=1}^{n}e_i^*(x)\,e_i$ et $\varphi=\sum_{i=1}^{n}\varphi(e_i)\,e_i^*$.

## Exemples et contre-exemples

- Plus loin : la [[trace]] est une forme linéaire non nulle sur $\mathcal{M}_n(\mathbb{K})$ ; son noyau est un hyperplan, de dimension $n^2-1$.
- Dans $\mathbb{R}^3$, $\{(x,y,z),\ x+y+z=0\}$ est un plan vectoriel, donc un hyperplan. En revanche, $\{x+y+z=1\}$ ne contient pas $0$ : c'est un hyperplan **affine**, pas un sous-espace.
- Plus loin, avec les polynômes : si $a_0,\dots,a_n$ sont des réels deux à deux distincts et si $(L_0,\dots,L_n)$ sont les polynômes de Lagrange associés, les formes $P\mapsto P(a_i)$ vérifient $L_j(a_i)=\delta_{ij}$. Elles forment donc la base duale de $(L_0,\dots,L_n)$ dans $\mathbb{R}_n[X]^*$, et $P=\sum_{i=0}^{n}P(a_i)L_i$ ([[interpolation-lagrange]]).
- $e_i^*$ dépend de toute la base, pas seulement de $e_i$. Dans $\mathbb{R}^2$, avec la base canonique on a $e_1^*(x,y)=x$. Avec la base $(e_1,e_1+e_2)$, on a $(x,y)=(x-y)e_1+y(e_1+e_2)$, donc la première forme duale est $(x,y)\mapsto x-y$, alors que le premier vecteur n'a pas changé.

## Erreurs classiques

- Croire qu'une forme linéaire non nulle est injective : elle ne l'est jamais si $n\geq 2$, puisque son noyau est de dimension $n-1\geq 1$.
- Parler de « l'équation » d'un hyperplan : elle n'est définie qu'à un facteur multiplicatif non nul près.
- Noter $e_i^*$ comme si cette forme ne dépendait que du vecteur $e_i$ (dernier exemple).
- Confondre hyperplan et plan : un hyperplan de $\mathbb{R}^4$ est de dimension $3$.

## À l'oral

Notion mise en jeu à l'oral bac+3 (profil licence). Une partie de l'écrit 2 bac+3 de 2026 lui est consacrée. Au lycée, l'équation cartésienne $ax+by+cz=0$ d'un plan vectoriel en est la forme élémentaire.
