---
id: homotheties-projections-symetries-demo-1
type: demonstration
titre: "Un endomorphisme idempotent est une projection"
notions: [homotheties-projections-symetries]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $E$ un $\mathbb{K}$-espace vectoriel (de dimension quelconque) et $p\in\mathcal{L}(E)$ tel que $p\circ p=p$. Montre que $E=\operatorname{Im} p\oplus\operatorname{Ker} p$ et que $p$ est la projection sur $\operatorname{Im} p$ parallèlement à $\operatorname{Ker} p$.

## Indices
1. Pour la décomposition, écris $x=p(x)+\big(x-p(x)\big)$.
2. Pour l'intersection, prends $y=p(x)$ avec $p(y)=0$ et calcule $p(y)$ autrement.

## Étape clé
Sur son image, $p$ agit comme l'identité : si $y=p(x)$, alors $p(y)=p^2(x)=p(x)=y$.

## Corrigé
**Somme.** Pour $x\in E$, $x=p(x)+\big(x-p(x)\big)$, avec $p(x)\in\operatorname{Im} p$ et $p\big(x-p(x)\big)=p(x)-p^2(x)=0$, donc $x-p(x)\in\operatorname{Ker} p$. Ainsi $E=\operatorname{Im} p+\operatorname{Ker} p$.

**Intersection.** Si $y\in\operatorname{Im} p\cap\operatorname{Ker} p$, écrivons $y=p(x)$. Alors $y=p(x)=p^2(x)=p(y)=0$. La somme est directe : $E=\operatorname{Im} p\oplus\operatorname{Ker} p$.

**Identification.** Pour $x\in E$, la décomposition $x=p(x)+\big(x-p(x)\big)$ est **la** décomposition de $x$ selon $\operatorname{Im} p\oplus\operatorname{Ker} p$ ; la projection sur $\operatorname{Im} p$ parallèlement à $\operatorname{Ker} p$ envoie donc $x$ sur $p(x)$. C'est $p$.

## Erreurs fréquentes
- Utiliser le théorème du rang pour obtenir la somme : il n'est pas disponible en dimension infinie, et il ne donne que les dimensions.
