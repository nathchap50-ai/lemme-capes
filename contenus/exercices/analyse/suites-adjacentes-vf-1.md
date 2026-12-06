---
id: suites-adjacentes-vf-1
type: vrai-faux
titre: "Croissante sous décroissante"
notions: [suites-adjacentes]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [adjacentes-sans-difference]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $(u_n)$ une suite croissante et $(v_n)$ une suite décroissante telles que $u_n \leq v_n$ pour tout $n$.

Vrai ou faux : $(u_n)$ et $(v_n)$ convergent vers la même limite.

## Indices
1. Les deux suites convergent-elles ? Utilise le théorème de la limite monotone.
2. Quelle hypothèse du théorème des suites adjacentes manque ?
3. Cherche deux suites séparées par un écart qui ne se referme pas.

## Étape clé
Distinguer ce que donnent les hypothèses (convergence des deux suites) de ce qu'elles ne donnent pas (l'égalité des limites).

## Corrigé
L'assertion est **fausse**. Pour $n \geq 1$, posons $u_n = -\frac1n$ et $v_n = 1 + \frac1n$. Alors $(u_n)$ est croissante, $(v_n)$ décroissante, et $u_n < 0 < 1 < v_n$. Mais $u_n \to 0$ et $v_n \to 1$.

Ce qui reste vrai : $u_n \leq v_n \leq v_0$ donc $(u_n)$ est croissante majorée, et $v_n \geq u_n \geq u_0$ donc $(v_n)$ est décroissante minorée ; les deux suites convergent, vers $\ell$ et $\ell'$ avec $\ell \leq \ell'$. Elles ont la même limite si et seulement si $v_n - u_n \to 0$, c'est-à-dire si elles sont adjacentes.

## Erreurs fréquentes
- Répondre « vrai » en confondant cette situation avec celle du théorème des suites adjacentes.
- Répondre « faux » en affirmant que les suites peuvent diverger : elles convergent toutes les deux.
