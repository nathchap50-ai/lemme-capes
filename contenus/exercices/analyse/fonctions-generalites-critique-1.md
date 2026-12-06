---
id: fonctions-generalites-critique-1
type: critique
titre: "Le produit de deux fonctions croissantes"
notions: [fonctions-generalites]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: []
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève veut démontrer : « si $f$ et $g$ sont croissantes sur un intervalle $I$, alors $fg$ est croissante sur $I$ ». Trouve la ligne fausse, donne un contre-exemple à l'énoncé, puis propose une hypothèse supplémentaire qui le rend vrai, avec sa preuve.

## Raisonnement
1. Soient $x, y \in I$ avec $x \leq y$.
2. Comme $f$ et $g$ sont croissantes, $f(x) \leq f(y)$ et $g(x) \leq g(y)$.
3. En multipliant membre à membre ces deux inégalités, $f(x)g(x) \leq f(y)g(y)$.
4. Donc $fg$ est croissante sur $I$.

## Indices
1. Multiplie membre à membre $-2 \leq -1$ et $-2 \leq -1$.
2. Essaie $f = g = \operatorname{id}$ sur $\mathbb{R}$.
3. Pour réparer, ajoute une hypothèse de signe sur $f$ et $g$.

## Étape clé
On ne multiplie membre à membre deux inégalités que si les quantités sont **positives**.

## Corrigé
**La ligne 3 est fausse.** La multiplication membre à membre de $a \leq b$ et $c \leq d$ donne $ac \leq bd$ seulement si $a, b, c, d$ sont positifs (par exemple $-2 \leq -1$ et $-2 \leq -1$, mais $4 > 1$).

**Contre-exemple.** $f = g : x \mapsto x$ sont croissantes sur $\mathbb{R}$, mais $fg : x \mapsto x^2$ ne l'est pas : $-1 \leq 0$ et $(-1)^2 = 1 > 0$.

**Énoncé correct.** Si $f$ et $g$ sont croissantes et **positives** sur $I$, alors $fg$ est croissante sur $I$. Preuve : soient $x \leq y$ dans $I$. Alors
$$
f(y)g(y) - f(x)g(x) = f(y)\big(g(y) - g(x)\big) + g(x)\big(f(y) - f(x)\big),
$$
et chaque terme est un produit de deux nombres positifs ($f(y) \geq 0$, $g(y) - g(x) \geq 0$, $g(x) \geq 0$, $f(y) - f(x) \geq 0$). Donc $f(x)g(x) \leq f(y)g(y)$.

## Erreurs fréquentes
- Accuser la ligne 4 : elle découle correctement de la ligne 3, c'est la ligne 3 qui est fausse.
- Exiger seulement $f \geq 0$ : avec $f = 1$ et $g = \operatorname{id}$ c'est vrai, mais avec $f(x) = e^x$ et $g(x) = x$ sur $\mathbb{R}$, $(fg)'(x) = (1 + x)e^x < 0$ pour $x < -1$.
