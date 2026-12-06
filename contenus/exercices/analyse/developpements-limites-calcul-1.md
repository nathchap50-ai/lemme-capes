---
id: developpements-limites-calcul-1
type: calcul
titre: "DL d'ordre 4 de ln(cos x)"
notions: [developpements-limites]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [dl-compose-sans-limite-nulle]
reponse: '-\frac{x^2}{2} - \frac{x^4}{12} + o(x^4)'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine le développement limité d'ordre $4$ en $0$ de $f : x \mapsto \ln(\cos x)$, définie sur $\left]-\frac\pi2, \frac\pi2\right[$. Vérifie ensuite ton résultat par une seconde méthode.

## Indices
1. $f$ est paire : seuls les coefficients d'indice pair peuvent être non nuls.
2. Pose $u = \cos x - 1$ : cette quantité tend vers $0$ et $\ln(\cos x) = \ln(1 + u)$.
3. $u$ est d'ordre $2$ en $x$ : pour un DL d'ordre $4$, il suffit de développer $\ln(1+u)$ à l'ordre $2$ en $u$.
4. Pour vérifier : $f'(x) = -\tan x$, et l'on peut intégrer un DL.

## Étape clé
Choisir l'ordre en $u$ : comme $u \sim -\frac{x^2}{2}$, on a $u^3 = O(x^6) = o(x^4)$, donc $\ln(1+u) = u - \frac{u^2}{2} + o(u^2)$ suffit, et $o(u^2) = o(x^4)$.

## Corrigé
**Composition.** Quand $x \to 0$,

$$
u = \cos x - 1 = -\frac{x^2}{2} + \frac{x^4}{24} + o(x^4), \qquad u \to 0.
$$

Comme $u \to 0$, on peut composer avec $\ln(1+u) = u - \frac{u^2}{2} + o(u^2)$. De plus $u^2 = \frac{x^4}{4} + o(x^4)$ (le produit des deux DL tronqué à l'ordre $4$), et $u \sim -\frac{x^2}{2}$ donne $o(u^2) = o(x^4)$. D'où

$$
\ln(\cos x) = -\frac{x^2}{2} + \frac{x^4}{24} - \frac{x^4}{8} + o(x^4) = -\frac{x^2}{2} - \frac{x^4}{12} + o(x^4).
$$

**Vérification par primitivation.** $f$ est dérivable sur $\left]-\frac\pi2, \frac\pi2\right[$ et $f'(x) = -\frac{\sin x}{\cos x} = -\tan x = -x - \frac{x^3}{3} + o(x^3)$. En intégrant ce DL et avec $f(0) = \ln 1 = 0$ :

$$
f(x) = -\frac{x^2}{2} - \frac{x^4}{12} + o(x^4).
$$

Les deux méthodes concordent ; les coefficients impairs sont nuls, comme l'impose la parité.

## Erreurs fréquentes
- Oublier le terme $-\frac{u^2}{2}$ : on obtient $\frac{x^4}{24}$ au lieu de $-\frac{x^4}{12}$.
- Développer $\ln$ autour de $\cos x$ comme si $\cos x \to 0$.
- Garder $u^3$ « par sécurité » et mal le tronquer : $u^3 = -\frac{x^6}{8} + \dots$ ne contribue pas à l'ordre $4$.
