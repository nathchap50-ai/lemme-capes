---
id: orientation-produit-vectoriel-vf-1
type: vrai-faux
titre: "Simplifier dans un produit vectoriel ?"
notions: [orientation-produit-vectoriel]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [simplification-produit-vectoriel]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : dans un espace euclidien orienté de dimension $3$, si $u\neq 0$ et $u\wedge v=u\wedge w$, alors $v=w$.

## Indices
1. Écris l'égalité sous la forme $u\wedge(v-w)=0$.
2. Quand un produit vectoriel est-il nul ?

## Étape clé
$u\wedge(v-w)=0$ équivaut à $v-w$ colinéaire à $u$.

## Corrigé
**Faux.** Dans une base orthonormée directe $(e_1,e_2,e_3)$, prenons $u=e_1$, $v=e_2$ et $w=e_1+e_2$. Alors $u\wedge w=e_1\wedge e_1+e_1\wedge e_2=0+e_3=e_3=u\wedge v$, mais $v\neq w$.

En général, $u\wedge v=u\wedge w$ équivaut, par bilinéarité, à $u\wedge(v-w)=0$, c'est-à-dire à $v-w$ colinéaire à $u$. Pour conclure $v=w$, il faudrait en plus, par exemple, $\langle u,v\rangle=\langle u,w\rangle$.

## Erreurs fréquentes
- Traiter $\wedge$ comme un produit de nombres et « diviser » par $u$.
- Oublier que $u\wedge u=0$.
