---
id: sens-de-variation-derivee-demo-1
type: demonstration
titre: "Encadrer le sinus par des études de fonctions"
notions: [sens-de-variation-derivee]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Montre que pour tout réel $x > 0$,
$$
x - \frac{x^3}{6} < \sin x < x .
$$

## Indices
1. Pour l'inégalité de droite, étudie $f(x) = x - \sin x$ sur $[0, +\infty[$.
2. Pour l'inégalité de gauche, étudie $g(x) = \sin x - x + \frac{x^3}{6}$ ; sa dérivée n'a pas un signe évident.
3. Étudie alors $h = g'$ : sa dérivée est liée à la première question.

## Étape clé
Obtenir des inégalités **strictes** : il faut des dérivées strictement positives sur $]0, +\infty[$ (ou nulles en des points isolés), et la continuité en $0$ pour comparer à la valeur en $0$.

## Corrigé
**Inégalité de droite.** Soit $f(x) = x - \sin x$ sur $[0, +\infty[$, dérivable, avec $f'(x) = 1 - \cos x \geq 0$, nulle seulement aux points $2k\pi$, qui sont isolés. Donc $f$ est strictement croissante sur $[0,+\infty[$ (une fonction dérivable sur un intervalle, de dérivée positive qui ne s'annule sur aucun intervalle ouvert non vide, est strictement croissante). Comme $f(0) = 0$, $f(x) > 0$ pour $x > 0$ : $\sin x < x$.

**Inégalité de gauche.** Soit $g(x) = \sin x - x + \frac{x^3}{6}$, dérivable sur $[0,+\infty[$ avec $g'(x) = \cos x - 1 + \frac{x^2}{2}$. Posons $h = g'$ : $h$ est dérivable et $h'(x) = -\sin x + x = f(x) > 0$ pour $x > 0$. La fonction $h$ est continue sur $[0, +\infty[$ et de dérivée strictement positive sur $]0, +\infty[$, donc strictement croissante sur $[0, +\infty[$ ; avec $h(0) = 1 - 1 + 0 = 0$, on obtient $h(x) > 0$ pour $x > 0$. Ainsi $g' > 0$ sur $]0, +\infty[$, $g$ est strictement croissante sur $[0, +\infty[$, et $g(x) > g(0) = 0$ pour $x > 0$ :
$$
\sin x > x - \frac{x^3}{6}.
$$

## Erreurs fréquentes
- Étudier $g$ sans voir qu'il faut dériver deux fois.
- Conclure avec des inégalités larges seulement, ou oublier de calculer les valeurs en $0$.
- Écrire « $1 - \cos x > 0$ pour $x > 0$ » : c'est faux en $x = 2\pi$.
