---
id: applications-injections-surjections
titre: "Applications : injections, surjections, bijections"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[ensembles-operations]]", "[[quantificateurs]]"]
ouvre_sur: ["[[image-directe-reciproque]]", "[[ensembles-denombrables]]", "[[groupe-symetrique]]", "[[cardinal-ensemble-fini]]"]
voir_aussi: ["[[theoreme-bijection]]", "[[fonctions-generalites]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une **application** $f : E \to F$ associe à chaque $x \in E$ un unique élément $f(x) \in F$. Elle est :

- **injective** si $\forall (x, x') \in E^2,\ f(x) = f(x') \Rightarrow x = x'$ (tout élément de $F$ a au plus un antécédent) ;
- **surjective** si $\forall y \in F,\ \exists x \in E,\ y = f(x)$ (tout élément de $F$ a au moins un antécédent) ;
- **bijective** si elle est injective et surjective, c'est-à-dire si $\forall y \in F,\ \exists !\, x \in E,\ y = f(x)$.

Négations : $f$ n'est pas injective si $\exists (x,x') \in E^2,\ x \neq x' \text{ et } f(x) = f(x')$ ; $f$ n'est pas surjective si $\exists y \in F,\ \forall x \in E,\ f(x) \neq y$.

## Énoncé

1. $f : E \to F$ est bijective si et seulement s'il existe $g : F \to E$ telle que $g \circ f = \mathrm{id}_E$ et $f \circ g = \mathrm{id}_F$. Alors $g$ est unique : c'est la **réciproque** $f^{-1}$.
2. Si $f : E \to F$ et $g : F \to G$ sont injectives (resp. surjectives), $g \circ f$ l'est aussi. Si $g \circ f$ est injective, $f$ est injective ; si $g \circ f$ est surjective, $g$ est surjective.
3. Si $E$ et $F$ sont **finis de même cardinal**, $f : E \to F$ est injective $\iff$ surjective $\iff$ bijective (voir [[cardinal-ensemble-fini]]).

## Exemples et contre-exemples

- $x \mapsto x^2$ n'est ni injective ni surjective de $\mathbb{R}$ dans $\mathbb{R}$ ($f(-1) = f(1)$, $-1$ sans antécédent) ; elle est bijective de $[0,+\infty[$ dans $[0,+\infty[$. La nature d'une application dépend de ses ensembles de départ et d'arrivée.
- Le point 3 est faux pour des ensembles infinis : $n \mapsto n+1$ est injective de $\mathbb{N}$ dans $\mathbb{N}$ sans être surjective ($0$ n'a pas d'antécédent) ; $n \mapsto \lfloor n/2 \rfloor$ est surjective sans être injective.

## Erreurs classiques

- Écrire l'injectivité « à l'envers » : $x = x' \Rightarrow f(x) = f(x')$ est vrai pour toute application.
- Parler de $f^{-1}$ (réciproque) sans avoir établi la bijectivité ; ne pas la confondre avec l'image réciproque $f^{-1}(B)$, définie pour toute application (voir [[image-directe-reciproque]]).
- Conclure qu'une fonction strictement monotone sur un intervalle est bijective sur $\mathbb{R}$ : elle l'est de l'intervalle sur son image (voir [[theoreme-bijection]]).
- Confondre la fonction $f$ et le nombre $f(x)$ (« la fonction $f(x)$ est injective »).

## À l'oral

Bac+3 : notion mise en jeu de l'oral 2026 ; le jury attend les définitions avec quantificateurs, leurs négations et des contre-exemples pour un ensemble infini. Bac+5 : leçon 01 (dénombrements, par bijection).
