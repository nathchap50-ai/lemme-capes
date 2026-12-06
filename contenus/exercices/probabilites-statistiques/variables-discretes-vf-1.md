---
id: variables-discretes-vf-1
type: vrai-faux
titre: "Moment d'ordre 2 et espérance"
notions: [variables-discretes]
geste: rappeler
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $X$ une variable aléatoire discrète. Vrai ou faux : si $X^2$ admet une espérance, alors $X$ admet une espérance.

## Indices
1. Compare $|x|$ et $\frac{1+x^2}{2}$.
2. Utilise le théorème de comparaison pour les séries à termes positifs.

## Étape clé
L'inégalité $|x|\leq\frac{1+x^2}{2}$, qui découle de $(|x|-1)^2\geq 0$.

## Corrigé
**Vrai.** Pour tout réel $x$, $(|x|-1)^2\geq 0$ donne $|x|\leq\frac{1+x^2}{2}$. Si $X(\Omega)=\{x_n,\ n\in\mathbb{N}\}$,
$$
|x_n|P(X=x_n)\leq\frac12P(X=x_n)+\frac12x_n^2P(X=x_n).
$$
Les séries $\sum P(X=x_n)$ (de somme $1$) et $\sum x_n^2P(X=x_n)$ (par hypothèse) convergent, donc par comparaison de séries à termes positifs, $\sum x_nP(X=x_n)$ converge absolument : $X$ admet une espérance. La réciproque est fausse (loi $P(X=n)=\frac{c}{n^3}$).

## Erreurs fréquentes
- Invoquer $|x|\leq x^2$, faux pour $|x|<1$.
