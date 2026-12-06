---
notions: [limite-de-la-derivee]
origine: lemme
relecture: a-relire
---

## Énonce le théorème de la limite de la dérivée {#enonce}
Si $f$ est continue sur un intervalle $I$, dérivable sur $I \setminus \{a\}$, et si $f'(x) \to \ell \in \mathbb{R}$ quand $x \to a$, alors $f$ est dérivable en $a$, $f'(a) = \ell$, et $f'$ est continue en $a$.

## Que se passe-t-il si $f'(x) \to +\infty$ en $a$ (avec $f$ continue en $a$) ? {#infini}
Le taux d'accroissement tend vers $+\infty$ : $f$ n'est pas dérivable en $a$, tangente verticale (exemple : $\sqrt{x}$ en $0$).

## Quelle hypothèse oublie-t-on souvent ? {#continuite}
La continuité en $a$. Contre-exemple : $f(x) = x$ pour $x \leq 0$, $x+1$ pour $x > 0$ ; $f' \to 1$ mais $f$ n'est pas dérivable en $0$.

## La réciproque est-elle vraie ? {#reciproque}
Non : $x^2\sin\frac1x$ prolongée par $0$ est dérivable en $0$ ($f'(0) = 0$), mais $f'(x) = 2x\sin\frac1x - \cos\frac1x$ n'a pas de limite en $0$.

## Idée de la preuve {#preuve}
Accroissements finis entre $a$ et $x$ : $\frac{f(x)-f(a)}{x-a} = f'(c_x)$ avec $c_x$ strictement entre $a$ et $x$, donc $c_x \to a$ et $f'(c_x) \to \ell$.

## Classe de $x \mapsto x|x|$ sur $\mathbb{R}$ {#x-abs-x}
$\mathcal{C}^1$ avec $f'(x) = 2|x|$ (théorème de la limite de la dérivée en $0$), mais pas deux fois dérivable en $0$.

## Méthode : montrer qu'un prolongement par continuité est $\mathcal{C}^1$ {#methode}
Vérifier la continuité en $a$, calculer $f'$ pour $x \neq a$, montrer que $f'(x)$ a une limite finie $\ell$ en $a$ ; conclure $f'(a) = \ell$ et $f$ de classe $\mathcal{C}^1$.
