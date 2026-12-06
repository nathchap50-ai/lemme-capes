---
id: edo-lineaire-ordre-1-critique-1
type: critique
titre: "Un recollement trop rapide"
notions: [edo-lineaire-ordre-1]
geste: verifier-hypotheses
difficulte: 3
duree: 15
profils: []
confusions: [raccord-constantes-egales]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat résout l'équation $(E) : xy' - 2y = 0$ sur $\mathbb{R}$. Repère la ligne fausse, explique l'erreur et donne l'ensemble des solutions sur $\mathbb{R}$.

## Raisonnement
1. Sur $]0,+\infty[$, $(E)$ équivaut à $y' - \frac2x y = 0$ ; une primitive de $x \mapsto -\frac2x$ est $x \mapsto -2\ln x$, donc les solutions sont les $x \mapsto \lambda x^2$.
2. De même, sur $]-\infty,0[$, les solutions sont les $x \mapsto \mu x^2$.
3. Une solution $y$ sur $\mathbb{R}$ vérifie donc $y(x) = \lambda x^2$ pour $x > 0$, $y(x) = \mu x^2$ pour $x < 0$, et $y(0) = 0$ (par continuité, ou en faisant $x = 0$ dans l'équation).
4. La dérivabilité en $0$ impose $\lambda = \mu$.
5. Les solutions sur $\mathbb{R}$ sont donc les $x \mapsto \lambda x^2$ : elles forment une droite vectorielle.

## Indices
1. Calcule les dérivées à droite et à gauche en $0$ de la fonction décrite à la ligne 3.
2. Ces deux dérivées dépendent-elles de $\lambda$ et $\mu$ ?
3. Vérifie l'équation en $x = 0$ pour cette fonction.

## Étape clé
En $0$, le taux d'accroissement $\frac{y(x)}{x}$ vaut $\lambda x$ ou $\mu x$, qui tendent tous deux vers $0$ : la dérivabilité n'impose rien sur les constantes.

## Corrigé
Les lignes 1 à 3 sont justes. La **ligne 4** est fausse. Pour la fonction $y$ de la ligne 3 :

$$
\frac{y(x) - y(0)}{x - 0} = \lambda x \xrightarrow[x\to0^+]{} 0, \qquad \frac{y(x)-y(0)}{x-0} = \mu x \xrightarrow[x\to0^-]{} 0 .
$$

Elle est donc dérivable en $0$ avec $y'(0) = 0$, **quels que soient** $\lambda$ et $\mu$, et elle vérifie l'équation en $0$ : $0 \cdot 0 - 2 \cdot 0 = 0$.

**Ensemble des solutions sur $\mathbb{R}$** : les fonctions

$$
y_{\lambda,\mu}(x) = \lambda x^2 \text{ si } x \geq 0, \qquad y_{\lambda,\mu}(x) = \mu x^2 \text{ si } x < 0,
$$

avec $(\lambda,\mu) \in \mathbb{R}^2$. C'est un plan vectoriel, engendré par $x \mapsto x^2$ et $x \mapsto x\lvert x\rvert$ (qui correspond à $\lambda = 1$, $\mu = -1$).

**Remarque.** La ligne 5 contredit l'intuition « équation du premier ordre, donc droite de solutions » : cette intuition repose sur le théorème de Cauchy, qui ne s'applique pas sur un intervalle contenant $0$, car le coefficient de $y'$ s'y annule. Le problème de Cauchy $y(0) = 0$ a une infinité de solutions.

## Erreurs fréquentes
- Penser que le recollement impose toujours l'égalité des constantes : cela dépend de l'équation (pour $(1-x)y' + y = 0$, il l'impose).
- Oublier de vérifier l'équation au point de raccord.
