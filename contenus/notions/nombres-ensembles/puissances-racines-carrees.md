---
id: puissances-racines-carrees
titre: "Puissances et racines carrées"
domaine: nombres-ensembles
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[fractions-et-rationnels]]"]
ouvre_sur: ["[[calcul-litteral]]"]
voir_aussi: ["[[nombres-irrationnels]]", "[[fonction-exponentielle]]"]
origine: lemme
relecture: a-relire
---

## Définition

**Puissances entières.** Pour $a$ réel et $n \in \mathbb{N}^*$, $a^n = a \times \cdots \times a$ ($n$ facteurs), et $a^0 = 1$. Pour $a \neq 0$ et $n \in \mathbb{N}$, $a^{-n} = \frac{1}{a^n}$.

Pour $a, b$ non nuls et $m, n \in \mathbb{Z}$ :
$$
a^m a^n = a^{m+n}, \qquad (a^m)^n = a^{mn}, \qquad (ab)^n = a^n b^n, \qquad \frac{a^m}{a^n} = a^{m-n}.
$$

**Racine carrée.** Pour $a \geq 0$, $\sqrt{a}$ est l'unique réel **positif** dont le carré vaut $a$. Pour $a, b \geq 0$ : $\sqrt{ab} = \sqrt{a}\sqrt{b}$, et si $b > 0$, $\sqrt{a/b} = \sqrt{a}/\sqrt{b}$. Pour tout réel $x$, $\sqrt{x^2} = |x|$.

L'existence de $\sqrt{a}$ dans $\mathbb{R}$ découle de l'axiome de la borne supérieure ou du théorème des valeurs intermédiaires appliqué à $x \mapsto x^2$ sur $[0, +\infty[$.

Au collège, les puissances de $10$ et l'écriture scientifique sont vues en quatrième ; la racine carrée apparaît avec le théorème de Pythagore. La seconde étudie les règles de calcul sur les racines et l'irrationalité de $\sqrt{2}$.

## Exemples et contre-exemples

- $\sqrt{9 + 16} = 5$, alors que $\sqrt{9} + \sqrt{16} = 7$ : en général $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$. Pour $a, b > 0$, on a seulement $\sqrt{a+b} < \sqrt{a} + \sqrt{b}$.
- $\sqrt{(-3)^2} = 3$ et non $-3$.
- $(-2)^2 = 4$ mais $-2^2 = -4$ : la puissance porte sur ce qui la précède immédiatement.
- $\frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}$ ; $\frac{1}{\sqrt{3} - 1} = \frac{\sqrt{3} + 1}{2}$ (expression conjuguée).

## Erreurs classiques

- $\sqrt{a+b} = \sqrt{a} + \sqrt{b}$, ou $(a+b)^2 = a^2 + b^2$.
- $\sqrt{x^2} = x$ sans valeur absolue, et « $x^2 = 4 \iff x = 2$ ».
- $a^m + a^n = a^{m+n}$, ou $a^m a^n = a^{mn}$.
- Écrire $\sqrt{ab} = \sqrt{a}\sqrt{b}$ pour $a, b < 0$.

## À l'oral

Bac+5 : leçon 27 (second degré) et leçon 33 (fonctions exponentielles, qui prolongent les puissances entières, voir [[fonction-exponentielle]]). Support classique d'analyse d'erreurs d'élèves au collège.
