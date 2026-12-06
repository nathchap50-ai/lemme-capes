---
notions: [edo-lineaire-ordre-1]
origine: lemme
relecture: a-relire
---

## Solutions de $y' + a(x)y = 0$ sur un intervalle $I$, $a$ continue {#homogene}
Les fonctions $x \mapsto \lambda e^{-A(x)}$, $\lambda \in \mathbb{R}$, où $A$ est une primitive de $a$ sur $I$. Elles forment une droite vectorielle.

## Structure des solutions de $y' + a(x)y = b(x)$ {#structure}
Solution particulière $+$ solutions de l'équation homogène : $y = y_p + \lambda e^{-A}$. Même structure qu'un système linéaire $AX = B$.

## Méthode de variation de la constante {#variation}
On cherche $y = C(x)e^{-A(x)}$ ; l'équation devient $C'(x) = b(x)e^{A(x)}$, et l'on prend pour $C$ une primitive de cette fonction.

## Énonce le théorème de Cauchy pour $y' + a(x)y = b(x)$ {#cauchy}
Si $a$ et $b$ sont continues sur l'intervalle $I$, pour tout $x_0 \in I$ et tout $y_0 \in \mathbb{R}$, il existe une unique solution sur $I$ telle que $y(x_0) = y_0$.

## Solutions de $y' = ay + b$ avec $a \neq 0$ et $b$ réels {#lycee}
Les fonctions $x \mapsto Ce^{ax} - \frac{b}{a}$, $C \in \mathbb{R}$ ; la constante $-\frac ba$ est la solution d'équilibre.

## Pourquoi faut-il un intervalle où le coefficient de $y'$ ne s'annule pas ? {#intervalle}
Pour diviser par ce coefficient. Sinon la structure peut changer : les solutions de $xy' - 2y = 0$ sur $\mathbb{R}$ sont les fonctions égales à $\lambda x^2$ pour $x \geq 0$ et $\mu x^2$ pour $x < 0$ : un plan, et le problème de Cauchy en $0$ n'a pas une unique solution.

## Méthode : résoudre $\alpha(x)y' + \beta(x)y = \gamma(x)$ sur $\mathbb{R}$ quand $\alpha$ s'annule {#raccord}
Résoudre sur chaque intervalle où $\alpha \neq 0$, puis chercher les fonctions définies sur $\mathbb{R}$ qui coïncident avec ces solutions, sont dérivables aux points de raccord et vérifient l'équation en ces points.

## Pourquoi éviter « $\frac{y'}{y} = -a$ » pour résoudre l'équation homogène ? {#division-par-y}
Il faudrait savoir que $y$ ne s'annule pas. La preuve par $z = ye^{A}$, de dérivée nulle sur un intervalle, ne demande rien.
