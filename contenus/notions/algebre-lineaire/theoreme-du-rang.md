---
id: theoreme-du-rang
titre: "Rang et théorème du rang"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[noyau-image]]", "[[bases-dimension]]"]
ouvre_sur: ["[[formes-lineaires-hyperplans]]", "[[rang-matrice]]"]
voir_aussi: ["[[base-incomplete]]", "[[interpolation-lagrange]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $f\in\mathcal{L}(E,F)$ avec $\operatorname{Im} f$ de dimension finie. Le **rang** de $f$ est $\operatorname{rg} f=\dim\operatorname{Im} f$. Le rang d'une famille de vecteurs est la dimension du sous-espace qu'elle engendre.

## Énoncé

**Théorème du rang.** Soit $E$ un espace de dimension finie, $F$ un espace quelconque et $f\in\mathcal{L}(E,F)$. Alors $\operatorname{Im} f$ est de dimension finie et
$$
\dim E=\dim\operatorname{Ker} f+\operatorname{rg} f.
$$
Plus précisément, la restriction de $f$ à tout supplémentaire $S$ de $\operatorname{Ker} f$ dans $E$ est un isomorphisme de $S$ sur $\operatorname{Im} f$.

**Corollaire.** Si $\dim E=\dim F$ (finie) et $f\in\mathcal{L}(E,F)$ — en particulier si $f$ est un endomorphisme d'un espace de dimension finie — alors
$$
f \text{ injective} \iff f \text{ surjective} \iff f \text{ bijective}.
$$

Propriétés du rang : $\operatorname{rg} f\leq\min(\dim E,\dim F)$ ; $\operatorname{rg}(g\circ f)\leq\min(\operatorname{rg} f,\operatorname{rg} g)$ ; composer par un isomorphisme (à gauche ou à droite) ne change pas le rang.

## Exemples et contre-exemples

- **Interpolation.** Pour $a_0,\dots,a_n$ réels deux à deux distincts, $\varphi:\mathcal{P}_n\to\mathbb{R}^{n+1}$, $p\mapsto\big(p(a_0),\dots,p(a_n)\big)$, où $\mathcal{P}_n$ est l'espace des fonctions polynomiales de degré au plus $n$, est injective (une fonction polynomiale de degré au plus $n$ qui s'annule en $n+1$ points est nulle, résultat de lycée repris dans [[racines-multiplicite]]), donc bijective puisque les dimensions valent $n+1$ : c'est l'existence et l'unicité du polynôme d'[[interpolation-lagrange|interpolation de Lagrange]], étudié plus loin.
- En dimension infinie, le corollaire tombe : la dérivation sur $\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$ est surjective et non injective ; $f\mapsto\big(x\mapsto\int_0^x f\big)$ est injective et non surjective.
- $f:(x,y)\mapsto(y,0)$ sur $\mathbb{R}^2$ : $\dim\operatorname{Ker} f+\operatorname{rg} f=1+1=2$, mais $\operatorname{Ker} f=\operatorname{Im} f$.

## Erreurs classiques

- En déduire $E=\operatorname{Ker} f\oplus\operatorname{Im} f$ : faux en général (dernier exemple), même pour un endomorphisme.
- Appliquer « injective $\iff$ surjective » quand $\dim E\neq\dim F$, ou en dimension infinie.
- Oublier que l'hypothèse porte sur l'espace de **départ** : c'est $E$ qui doit être de dimension finie.

## À l'oral

Théorème central de la notion mise en jeu « applications linéaires » à l'oral bac+3 ; le jury demande souvent sa démonstration via un supplémentaire du noyau.
