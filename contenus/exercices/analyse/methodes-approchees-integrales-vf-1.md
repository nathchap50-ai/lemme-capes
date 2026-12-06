---
id: methodes-approchees-integrales-vf-1
type: vrai-faux
titre: "Exactitude de la méthode des trapèzes"
notions: [methodes-approchees-integrales]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? La méthode des trapèzes donne la valeur exacte de $\int_a^bP(x)\,\mathrm{d}x$ pour tout polynôme $P$ de degré au plus $2$, quel que soit le nombre $n$ d'intervalles.

## Indices
1. Sur chaque intervalle, la méthode remplace $f$ par une fonction affine.
2. Teste $P(x)=x^2$ sur $[0,1]$ avec $n=1$.
3. La majoration de l'erreur fait intervenir $f''$ : est-elle nulle pour $x^2$ ?

## Étape clé
Produire un contre-exemple chiffré, après avoir identifié la classe des fonctions pour lesquelles la méthode est exacte (les fonctions affines).

## Corrigé
**Faux.** Pour $P(x)=x^2$ sur $[0,1]$ et $n=1$ :

$$
T_1=(1-0)\cdot\frac{P(0)+P(1)}2=\frac12,\qquad\int_0^1x^2\,\mathrm{d}x=\frac13 .
$$

Plus généralement, pour $n$ intervalles de longueur $h=\frac1n$, le calcul (ou la formule d'erreur exacte $\int_\alpha^\beta f-h\frac{f(\alpha)+f(\beta)}2=-\frac{h^3}{12}f''$ pour $f$ polynôme de degré au plus $2$) donne $T_n-\frac13=\frac1{6n^2}\neq0$.

Ce qui est vrai : la méthode est exacte pour les polynômes de degré au plus $1$ (alors $M_2=0$). La méthode de Simpson, elle, est exacte jusqu'au degré $3$.

## Erreurs fréquentes
- Confondre la méthode des trapèzes avec celle de Simpson.
- Répondre « vrai » en testant seulement un polynôme de degré $1$.
