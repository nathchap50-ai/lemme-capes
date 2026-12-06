---
id: theoreme-bezout-demo-2
type: demonstration
titre: "Premier avec chaque facteur, premier avec le produit"
notions: [theoreme-bezout]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $a, b, c \in \mathbb{Z}$. Montre que si $\operatorname{pgcd}(a, b) = 1$ et $\operatorname{pgcd}(a, c) = 1$, alors $\operatorname{pgcd}(a, bc) = 1$. En déduire que si $\operatorname{pgcd}(a, b) = 1$, alors $\operatorname{pgcd}(a, b^n) = 1$ pour tout $n \in \mathbb{N}^*$.

## Indices
1. Écris deux relations de Bézout, une pour $(a, b)$, une pour $(a, c)$.
2. Multiplie-les membre à membre.
3. Pour la seconde partie, fais une récurrence sur $n$.

## Étape clé
Développer le produit $(au + bv)(au' + cw)$ et regrouper tous les termes qui contiennent $a$.

## Corrigé
Par le théorème de Bézout, il existe $u, v, u', w \in \mathbb{Z}$ tels que $au + bv = 1$ et $au' + cw = 1$. En multipliant :
$$
1 = (au + bv)(au' + cw) = a(auu' + ucw + bvu') + bc\,(vw).
$$
On a donc $aU + (bc)V = 1$ avec $U = auu' + ucw + bvu' \in \mathbb{Z}$ et $V = vw \in \mathbb{Z}$. Par la réciproque du théorème de Bézout, $\operatorname{pgcd}(a, bc) = 1$.

**Récurrence.** Supposons $\operatorname{pgcd}(a, b) = 1$. Pour $n = 1$ c'est l'hypothèse. Si $\operatorname{pgcd}(a, b^n) = 1$, la première partie appliquée à $b^n$ et $b$ donne $\operatorname{pgcd}(a, b^n \times b) = \operatorname{pgcd}(a, b^{n+1}) = 1$.

## Erreurs fréquentes
- Additionner les deux relations au lieu de les multiplier : on n'obtient pas de terme en $bc$.
