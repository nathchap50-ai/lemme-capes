---
id: series-entieres-rayon-vf-1
type: vrai-faux
titre: "Semi-convergence en 1 et rayon"
notions: [series-entieres-rayon]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(a_n)$ une suite réelle. L'assertion suivante est-elle vraie ou fausse ? Justifie.

« Si la série numérique $\sum a_n$ converge sans converger absolument, alors le rayon de convergence de la série entière $\sum a_n x^n$ vaut $1$. »

## Indices
1. Que dit la convergence de $\sum a_n$ sur la suite $(a_n \cdot 1^n)$ ?
2. Que se passerait-il en $x = 1$ si le rayon était strictement supérieur à $1$ ?

## Étape clé
Utiliser les deux moitiés de la caractérisation du rayon : bornée en $1$ donne $R \geq 1$ ; convergence absolue strictement à l'intérieur donne $R \leq 1$.

## Corrigé
**Vrai.** Notons $R$ le rayon.

- $\sum a_n$ converge, donc $a_n \to 0$ ; en particulier la suite $(a_n \cdot 1^n)$ est bornée et, par définition du rayon, $R \geq 1$.
- Si l'on avait $R > 1$, le point $x = 1$ serait strictement à l'intérieur de l'intervalle de convergence, et la série $\sum a_n \cdot 1^n$ convergerait **absolument** (lemme d'Abel), ce qui contredit l'hypothèse. Donc $R \leq 1$.

Ainsi $R = 1$. Exemple : $a_n = \frac{(-1)^n}{n}$ ($n \geq 1$), la série $\sum \frac{(-1)^n}{n} x^n$ a pour rayon $1$.

## Erreurs fréquentes
- Croire que la convergence en $x = 1$ entraîne $R > 1$, ou au contraire qu'elle ne dit rien sur $R$.
- Oublier que la convergence est absolue pour $|x| < R$.
