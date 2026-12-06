---
id: operations-derivees-critique-1
type: critique
titre: "Une preuve naïve de la dérivée d'une composée"
notions: [operations-derivees]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: []
confusions: []
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $v$ dérivable en $a$ et $u$ dérivable en $b = v(a)$ (sur des intervalles convenables). Un candidat démontre que $(u \circ v)'(a) = v'(a)\,u'(b)$ ainsi. Trouve la ligne fausse, donne un exemple où elle échoue, et répare la démonstration.

## Raisonnement
1. Pour $x \neq a$, on veut la limite de $\dfrac{u(v(x)) - u(v(a))}{x - a}$ quand $x \to a$.
2. Pour $x \neq a$, on écrit $\dfrac{u(v(x)) - u(v(a))}{x - a} = \dfrac{u(v(x)) - u(v(a))}{v(x) - v(a)} \times \dfrac{v(x) - v(a)}{x - a}$.
3. Quand $x \to a$, $v(x) \to v(a)$ car $v$ est continue en $a$, donc le premier facteur tend vers $u'(v(a))$.
4. Le second facteur tend vers $v'(a)$, d'où $(u \circ v)'(a) = v'(a)\,u'(v(a))$.

## Indices
1. L'écriture de la ligne 2 a-t-elle un sens pour tout $x \neq a$ ?
2. Cherche une fonction $v$ dérivable en $0$ telle que $v(x) = v(0)$ pour des $x \neq 0$ arbitrairement proches de $0$.
3. Pour réparer, introduis la fonction $\varphi(y) = \frac{u(y) - u(b)}{y - b}$ pour $y \neq b$, et $\varphi(b) = u'(b)$.

## Étape clé
Voir que la ligne 2 divise par $v(x) - v(a)$, qui peut être nul pour des $x$ aussi proches de $a$ qu'on veut, et le contourner par une fonction auxiliaire définie aussi en $b$.

## Corrigé
La ligne **2** est fausse : elle divise par $v(x) - v(a)$, qui peut s'annuler pour $x \neq a$. Si $v$ est injective au voisinage de $a$, ou plus généralement si $v(x) \neq v(a)$ pour $x$ proche de $a$, $x \neq a$, le raisonnement est correct. Mais il existe des $v$ dérivables qui reprennent la valeur $v(a)$ infiniment souvent près de $a$ : par exemple $v(x) = x^2 \sin\frac1x$, $v(0) = 0$, est dérivable en $0$ et s'annule en tous les $x_n = \frac{1}{n\pi}$, qui tendent vers $0$. Pour ces $x_n$, l'expression de la ligne 2 n'est pas définie, et la limite de la ligne 3 n'a pas de sens.

(Remarque : la ligne 3 contient aussi une imprécision, puisqu'on compose des limites sans savoir que $v(x) \neq v(a)$ ; c'est la même difficulté.)

**Réparation.** On définit sur l'intervalle de définition de $u$ :
$$
\varphi(y) = \frac{u(y) - u(b)}{y - b} \ \text{ si } y \neq b, \qquad \varphi(b) = u'(b).
$$
Par définition de $u'(b)$, $\varphi$ est continue en $b$. Et pour **tout** $y$, $u(y) - u(b) = \varphi(y)(y - b)$ (si $y = b$, les deux membres sont nuls). Avec $y = v(x)$ :
$$
\frac{u(v(x)) - u(v(a))}{x - a} = \varphi\big(v(x)\big) \times \frac{v(x) - v(a)}{x - a}, \qquad x \neq a.
$$
Quand $x \to a$, $v(x) \to b$ (continuité de $v$ en $a$, conséquence de la dérivabilité), donc $\varphi(v(x)) \to \varphi(b) = u'(b)$ par continuité de $\varphi$ en $b$ ; le second facteur tend vers $v'(a)$. Donc $u \circ v$ est dérivable en $a$ et $(u \circ v)'(a) = v'(a)\,u'(v(a))$.

## Erreurs fréquentes
- Désigner la ligne 3 parce qu'elle « utilise la continuité » : la continuité de $v$ est juste ; le problème est la division de la ligne 2.
- Croire que le cas $v(x) = v(a)$ ne peut arriver que si $v$ est constante.
- Réparer en supposant $v'(a) \neq 0$ : alors le taux d'accroissement de $v$ est non nul près de $a$, donc $v(x) \neq v(a)$ pour $x \neq a$ proche de $a$, et la preuve naïve fonctionne. Mais c'est une hypothèse supplémentaire : le cas $v'(a) = 0$ reste à traiter.
