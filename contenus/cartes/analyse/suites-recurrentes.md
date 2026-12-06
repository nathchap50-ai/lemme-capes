---
notions: [suites-recurrentes]
origine: lemme
relecture: a-relire
---

## Pourquoi demander $f(I) \subset I$ ? {#stabilite}
Pour que la suite soit bien définie : chaque $u_n$ reste dans $I$, où $f$ est définie. Contre-exemple : $u_{n+1} = \ln u_n$, $u_0 = 2$ donne $u_2 < 0$.

## Énoncer le résultat « limite = point fixe » avec toutes ses hypothèses {#point-fixe}
Si $u_n \to \ell$ avec $\ell \in I$ et si $f$ est continue en $\ell$, alors $f(\ell) = \ell$.

## Que faut-il avoir établi avant d'écrire $\ell = f(\ell)$ ? {#convergence-avant}
La convergence de $(u_n)$. Pour $u_{n+1} = 2u_n + 1$, $u_0 = 1$ : le point fixe $-1$ n'est pas la limite, la suite tend vers $+\infty$.

## $f$ croissante sur $I$ : que dire de $(u_n)$ ? {#f-croissante}
$(u_n)$ est monotone, de sens donné par le signe de $u_1 - u_0$ (récurrence). La suite n'est pas forcément croissante.

## $f$ décroissante sur $I$ : que dire de $(u_n)$ ? {#f-decroissante}
$(u_{2n})$ et $(u_{2n+1})$ sont monotones de sens contraires, car $f \circ f$ est croissante. $(u_n)$ elle-même n'est en général pas monotone.

## Énoncer le critère de contraction {#contraction}
Si $f(I) \subset I$, $|f(x) - f(y)| \leq k|x - y|$ sur $I$ avec $0 \leq k < 1$, et $f(\ell) = \ell$ avec $\ell \in I$, alors $|u_n - \ell| \leq k^n|u_0 - \ell|$.

## Comment obtenir la constante $k$ en pratique ? {#iaf}
Si $f$ est dérivable sur l'intervalle $I$ et $|f'| \leq k$ sur $I$, l'inégalité des accroissements finis donne $|f(x) - f(y)| \leq k|x - y|$.

## Erreur de Héron pour $\sqrt{2}$ {#heron}
Avec $u_{n+1} = \frac{1}{2}\left(u_n + \frac{2}{u_n}\right)$ : $u_{n+1} - \sqrt{2} = \frac{(u_n - \sqrt{2})^2}{2u_n}$. L'erreur est élevée au carré à chaque étape.
