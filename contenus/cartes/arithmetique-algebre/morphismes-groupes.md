---
notions: [morphismes-groupes]
origine: lemme
relecture: a-relire
---

## Définis un morphisme de groupes $f : (G, *) \to (G', \cdot)$ {#definition}
$f(x * y) = f(x) \cdot f(y)$ pour tous $x, y \in G$. Bijectif, c'est un isomorphisme ; sa réciproque est alors un morphisme.

## Que valent $f(e)$ et $f(x^{-1})$ ? {#neutre}
$f(e) = e'$ (car $f(e) = f(e)f(e)$) et $f(x^{-1}) = f(x)^{-1}$.

## Définis le noyau et l'image d'un morphisme {#noyau-image}
$\operatorname{Ker} f = \{x \in G,\ f(x) = e'\}$, sous-groupe de $G$ ; $\operatorname{Im} f = f(G)$, sous-groupe de $G'$.

## Critère d'injectivité {#injectivite}
Un morphisme $f$ est injectif si et seulement si $\operatorname{Ker} f = \{e\}$, car $f(x) = f(y) \iff xy^{-1} \in \operatorname{Ker} f$.

## Trois exemples de morphismes {#exemples}
$\exp : (\mathbb{R}, +) \to (\mathbb{R}_+^*, \times)$ ; $z \mapsto |z|$ de $\mathbb{C}^*$ dans $\mathbb{R}_+^*$, de noyau $\mathbb{U}$ ; $\theta \mapsto e^{i\theta}$ de $\mathbb{R}$ dans $\mathbb{C}^*$, de noyau $2\pi\mathbb{Z}$.

## Le critère du noyau vaut-il pour toute application ? {#critere-abus}
Non : $x \mapsto x^2$ sur $\mathbb{R}$ ne s'annule qu'en $0$ sans être injective ; ce n'est pas un morphisme de $(\mathbb{R}, +)$.
