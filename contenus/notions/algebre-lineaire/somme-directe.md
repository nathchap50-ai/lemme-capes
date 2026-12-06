---
id: somme-directe
titre: "Somme et somme directe de sous-espaces, supplémentaires"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[bases-dimension]]"]
ouvre_sur: ["[[formule-grassmann]]", "[[homotheties-projections-symetries]]", "[[diagonalisation]]"]
voir_aussi: ["[[formule-grassmann]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soient $F$ et $G$ deux sous-espaces d'un $\mathbb{K}$-espace vectoriel $E$. Leur **somme** est $F+G=\{x+y,\ x\in F,\ y\in G\}$ ; c'est le plus petit sous-espace contenant $F\cup G$.

La somme est **directe**, notée $F\oplus G$, si tout vecteur de $F+G$ s'écrit de manière **unique** $x+y$ avec $x\in F$, $y\in G$. Plus généralement, la somme $F_1+\dots+F_p$ est directe si
$$
x_1+\dots+x_p=0_E \ \text{ avec } x_i\in F_i \text{ pour tout } i \implies x_1=\dots=x_p=0_E.
$$
$F$ et $G$ sont **supplémentaires** dans $E$ si $E=F\oplus G$.

## Énoncé

- Pour **deux** sous-espaces : la somme $F+G$ est directe si et seulement si $F\cap G=\{0_E\}$.
- En dimension finie : $E=F\oplus G \iff \big(F\cap G=\{0_E\}$ et $\dim F+\dim G=\dim E\big)$.
- En dimension finie, la somme $F_1+\dots+F_p$ est directe si et seulement si $\dim(F_1+\dots+F_p)=\sum_{i=1}^{p}\dim F_i$, si et seulement si la concaténation de bases des $F_i$ est libre (elle est alors une base de la somme).
- En dimension finie, tout sous-espace admet au moins un supplémentaire ([[base-incomplete]]).

## Exemples et contre-exemples

- $\mathbb{R}^2=\operatorname{Vect}\big((1,0)\big)\oplus\operatorname{Vect}\big((1,1)\big)$, et aussi $\mathbb{R}^2=\operatorname{Vect}\big((1,0)\big)\oplus\operatorname{Vect}\big((0,1)\big)$ : un supplémentaire n'est pas unique.
- Fonctions paires et fonctions impaires sont supplémentaires dans $\mathcal{F}(\mathbb{R},\mathbb{R})$ : $f(x)=\frac{f(x)+f(-x)}{2}+\frac{f(x)-f(-x)}{2}$.
- Trois droites distinctes de $\mathbb{R}^2$, $D_1=\operatorname{Vect}\big((1,0)\big)$, $D_2=\operatorname{Vect}\big((0,1)\big)$, $D_3=\operatorname{Vect}\big((1,1)\big)$ : leurs intersections deux à deux sont nulles, mais la somme n'est pas directe car $(1,0)+(0,1)-(1,1)=0$.

## Erreurs classiques

- Pour trois sous-espaces ou plus, se contenter de $F_i\cap F_j=\{0_E\}$ pour $i\neq j$ (contre-exemple des trois droites).
- Confondre supplémentaire et complémentaire : $E\setminus F$ n'est jamais un sous-espace (il ne contient pas $0_E$).
- Parler « du » supplémentaire d'un sous-espace (sauf cas triviaux $F=\{0_E\}$ ou $F=E$).
- Appliquer le critère de dimension sans vérifier aussi $F\cap G=\{0_E\}$ (ou $F+G=E$).

## À l'oral

Notion mise en jeu à l'oral bac+3, base des [[homotheties-projections-symetries|projections et symétries]] et de la [[diagonalisation]].
