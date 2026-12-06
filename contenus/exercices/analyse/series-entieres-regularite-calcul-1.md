---
id: series-entieres-regularite-calcul-1
type: calcul
titre: "Somme de (n+1)(n+2)/2^n"
notions: [series-entieres-regularite]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '16'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Détermine le rayon de convergence $R$ de la série entière $\displaystyle\sum_{n \geq 0} (n+1)(n+2)\,x^n$ et calcule sa somme sur $]-R, R[$.
2. En déduire la valeur de $\displaystyle\sum_{n=0}^{+\infty} \frac{(n+1)(n+2)}{2^n}$.

## Indices
1. Le coefficient $(n+1)(n+2)$ ressemble à celui qu'on obtient en dérivant deux fois $x^{n+2}$.
2. Dérive deux fois $\frac{1}{1-x} = \sum_{m \geq 0} x^m$ sur $]-1,1[$.
3. Après dérivation, fais le changement d'indice $n = m - 2$.

## Étape clé
Justifier la dérivation terme à terme (sur l'intervalle ouvert de convergence) puis gérer correctement le décalage d'indice.

## Corrigé
**1.** Le quotient $\dfrac{(n+2)(n+3)}{(n+1)(n+2)} = \dfrac{n+3}{n+1} \to 1$, donc $R = 1$.

Sur $]-1,1[$, $\frac{1}{1-x} = \sum_{m=0}^{+\infty} x^m$. La somme d'une série entière est de classe $C^\infty$ sur l'intervalle ouvert de convergence et se dérive terme à terme ; en dérivant deux fois :
$$
\frac{2}{(1-x)^3} = \sum_{m=2}^{+\infty} m(m-1)\,x^{m-2} = \sum_{n=0}^{+\infty} (n+2)(n+1)\,x^n \qquad (n = m - 2).
$$
Ainsi $\sum_{n \geq 0} (n+1)(n+2)\,x^n = \dfrac{2}{(1-x)^3}$ pour $x \in \,]-1,1[$.

**2.** $\frac12 \in \,]-1,1[$, donc
$$
\sum_{n=0}^{+\infty} \frac{(n+1)(n+2)}{2^n} = \frac{2}{(1 - 1/2)^3} = \frac{2}{1/8} = 16.
$$

Vérification sur les premiers termes : $2 + 3 + 3 + \frac{20}{8} + \frac{30}{16} + \dots = 2 + 3 + 3 + 2{,}5 + 1{,}875 + \dots$, sommes partielles cohérentes avec $16$.

## Erreurs fréquentes
- Dériver sans dire pourquoi c'est permis (rayon, intervalle ouvert).
- Oublier que les deux premiers termes ($m = 0, 1$) disparaissent à la dérivation seconde, puis se tromper d'indice.
- Écrire $\frac{1}{(1-x)^3}$ en oubliant le facteur $2$.
