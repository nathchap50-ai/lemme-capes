---
id: edo-ordre-2-coefficients-constants-calcul-1
type: calcul
titre: "Racine double et deux seconds membres"
notions: [edo-ordre-2-coefficients-constants]
geste: appliquer
difficulte: 2
duree: 25
profils: []
confusions: [oubli-facteur-x-ordre-2]
reponse: 'y(x)=\frac{x(x+1)}{2}e^{x}-\frac{\sin x}{2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine l'unique solution sur $\mathbb{R}$ du problème

$$
y'' - 2y' + y = e^x + \cos x, \qquad y(0) = 0, \qquad y'(0) = 0 .
$$

## Indices
1. Résous l'équation homogène : $r^2 - 2r + 1$ a une racine double.
2. Principe de superposition : cherche séparément une solution particulière pour $e^x$ et pour $\cos x$.
3. Pour $e^x$ : $1$ est racine **double**, cherche $Ax^2e^x$. Pour $\cos x$ : $i$ n'est pas racine, cherche $A\cos x + B\sin x$.
4. Écris la solution générale, **puis** impose les deux conditions initiales.

## Étape clé
Pour le second membre $e^x$, la multiplicité de $1$ comme racine vaut $2$ : la solution particulière est $\frac{x^2}{2}e^x$. Le calcul se fait vite en posant $y = u\,e^x$, qui transforme $y'' - 2y' + y$ en $u''e^x$.

## Corrigé
**Équation homogène.** $r^2 - 2r + 1 = (r-1)^2$ : racine double $1$. Les solutions sont les $x \mapsto (\lambda x + \mu)e^x$.

**Second membre $e^x$.** Pour $y = u\,e^x$ avec $u$ deux fois dérivable, $y' = (u' + u)e^x$ et $y'' = (u'' + 2u' + u)e^x$, donc

$$
y'' - 2y' + y = \bigl(u'' + 2u' + u - 2u' - 2u + u\bigr)e^x = u''e^x .
$$

Il suffit que $u'' = 1$ : on prend $u(x) = \frac{x^2}{2}$, d'où $y_1(x) = \frac{x^2}{2}e^x$. (C'est la forme $x^2Q(x)e^x$ avec $Q$ constant, attendue pour une racine double.)

**Second membre $\cos x$.** $\pm i$ ne sont pas racines ; pour $y_2 = A\cos x + B\sin x$,

$$
y_2'' - 2y_2' + y_2 = (-A\cos x - B\sin x) - 2(-A\sin x + B\cos x) + (A\cos x + B\sin x) = -2B\cos x + 2A\sin x .
$$

Il faut $-2B = 1$ et $2A = 0$ : $y_2(x) = -\frac{\sin x}{2}$.

**Solution générale** (superposition) : $y(x) = (\lambda x + \mu)e^x + \frac{x^2}{2}e^x - \frac{\sin x}{2}$, de dérivée

$$
y'(x) = \Bigl(\lambda x + \lambda + \mu + \frac{x^2}{2} + x\Bigr)e^x - \frac{\cos x}{2} .
$$

**Conditions initiales.** $y(0) = \mu = 0$ et $y'(0) = \lambda + \mu - \frac12 = 0$, donc $\lambda = \frac12$ :

$$
y(x) = \frac{x(x+1)}{2}\,e^x - \frac{\sin x}{2} .
$$

**Vérification.** Avec $u(x) = \frac{x^2 + x}{2}$, $u'' = 1$, donc la partie $u\,e^x$ donne $e^x$, et la partie $-\frac{\sin x}{2}$ donne $\cos x$. De plus $y(0) = 0$ et $y'(0) = \frac12 - \frac12 = 0$.

## Erreurs fréquentes
- Chercher $Axe^x$ pour le second membre $e^x$ : $xe^x$ est solution de l'équation homogène (racine double), on aboutit à « $0 = e^x$ ».
- Imposer les conditions initiales à la seule solution homogène, puis ajouter les solutions particulières.
- Oublier l'une des deux solutions particulières en appliquant la superposition.
