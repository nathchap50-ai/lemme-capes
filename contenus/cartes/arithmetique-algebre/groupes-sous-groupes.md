---
notions: [groupes-sous-groupes]
origine: lemme
relecture: a-relire
---

## Énonce les axiomes d'un groupe $(G, *)$ {#axiomes}
Loi interne associative, élément neutre $e$, et tout élément a un symétrique. Le groupe est abélien si la loi est commutative.

## Caractérisation pratique d'un sous-groupe $H$ de $G$ {#caracterisation}
$H \neq \emptyset$ et, pour tous $x, y \in H$, $x y^{-1} \in H$.

## Que vaut $(xy)^{-1}$ dans un groupe ? {#inverse-produit}
$y^{-1}x^{-1}$. L'écriture $x^{-1}y^{-1}$ n'est juste que si $x$ et $y$ commutent.

## Intersection et réunion de sous-groupes {#reunion}
Une intersection de sous-groupes est un sous-groupe. Une réunion de deux sous-groupes n'en est un que si l'un contient l'autre : $2\mathbb{Z} \cup 3\mathbb{Z}$ ne contient pas $5$.

## Pourquoi $(\mathbb{N}, +)$ et $(\mathbb{Z}, \times)$ ne sont-ils pas des groupes ? {#contre-exemples}
$1$ n'a pas d'opposé dans $\mathbb{N}$ ; $2$ n'a pas d'inverse dans $\mathbb{Z}$.

## Le neutre et le symétrique sont-ils uniques ? {#unicite}
Oui : si $e$ et $e'$ sont neutres, $e = ee' = e'$ ; si $x'$ et $x''$ sont symétriques de $x$, $x' = x'(xx'') = (x'x)x'' = x''$.
