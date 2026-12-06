---
id: sens-de-variation-derivee
titre: "Sens de variation et signe de la dérivée"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[accroissements-finis]]"]
ouvre_sur: ["[[convexite]]"]
voir_aussi: ["[[extremum-local]]", "[[theoreme-bijection]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $I$ un **intervalle** de $\mathbb{R}$ (non réduit à un point) et $f : I \to \mathbb{R}$ dérivable sur $I$.

1. $f$ est croissante sur $I$ si et seulement si $f'(x) \geq 0$ pour tout $x \in I$ (de même : décroissante si et seulement si $f' \leq 0$).
2. $f$ est constante sur $I$ si et seulement si $f' = 0$ sur $I$.
3. Si $f'(x) > 0$ pour tout $x \in I$, alors $f$ est strictement croissante sur $I$. **La réciproque est fausse.**
4. *Caractérisation de la stricte croissance.* $f$ est strictement croissante sur $I$ si et seulement si $f' \geq 0$ sur $I$ et $f'$ n'est identiquement nulle sur aucun intervalle $]x,y[ \subset I$ avec $x < y$. En particulier, si $f' \geq 0$ et si $f'$ ne s'annule qu'en des points isolés, $f$ est strictement croissante.

Les mêmes résultats valent si $f$ est seulement continue sur $I$ et dérivable sur l'intérieur de $I$, les conditions sur $f'$ portant alors sur l'intérieur.

## Hypothèses à vérifier

- **$I$ doit être un intervalle.** $f(x) = -\frac1x$ sur $\mathbb{R}^*$ : $f'(x) = \frac{1}{x^2} > 0$, mais $f(-1) = 1 > -1 = f(1)$. La fonction est strictement croissante sur $]-\infty, 0[$ et sur $]0, +\infty[$, pas sur leur réunion. Même chose pour $\tan$ sur son ensemble de définition.
- **Continuité aux bornes** (dans la version « dérivable sur l'intérieur »). $f(0) = 1$ et $f(x) = x$ pour $x \in \,]0,1]$ : $f' = 1 > 0$ sur $]0,1[$, mais $f(0) > f(\frac12)$.
- **La stricte positivité n'est pas nécessaire.** $x \mapsto x^3$ est strictement croissante sur $\mathbb{R}$ et sa dérivée s'annule en $0$.
- **Le signe de $f'$ en un seul point ne dit rien des variations au voisinage.** Voir l'exemple $x + 2x^2\sin\frac1x$ ci-dessous.

## Démonstration

**1, sens direct.** Si $f$ est croissante, pour $x \in I$ et $y \in I$, $y \neq x$, le taux $\frac{f(y) - f(x)}{y - x}$ est positif ou nul (numérateur et dénominateur de même signe). Par passage à la limite quand $y \to x$, $f'(x) \geq 0$.

**1, réciproque.** Soit $x < y$ dans $I$. Comme $I$ est un intervalle, $[x,y] \subset I$. L'égalité des [[accroissements-finis]] donne $c \in \,]x,y[$ tel que $f(y) - f(x) = f'(c)(y-x) \geq 0$.

**2.** Appliquer 1 à $f$ et à $-f$.

**3.** Même calcul : $f'(c) > 0$ et $y - x > 0$ donnent $f(y) > f(x)$.

**4.** Si $f$ est strictement croissante, $f' \geq 0$ par 1 ; si $f'$ était nulle sur un $]x,y[$ avec $x < y$, $f$ serait constante sur $[x,y]$ (par 2 et continuité), ce qui contredit la stricte croissance. Réciproquement, supposons $f' \geq 0$ : $f$ est croissante. Si elle n'était pas strictement croissante, il existerait $x < y$ avec $f(x) = f(y)$ ; pour $t \in [x,y]$, $f(x) \leq f(t) \leq f(y) = f(x)$, donc $f$ serait constante sur $[x,y]$ et $f' = 0$ sur $]x,y[$, contradiction.

## Exemples et contre-exemples

- **Dérivée qui s'annule en des points isolés.** $f(x) = x - \sin x$ : $f'(x) = 1 - \cos x \geq 0$, nulle seulement aux points $2k\pi$, isolés. Par 4, $f$ est strictement croissante sur $\mathbb{R}$ ; avec $f(0) = 0$, on obtient $\sin x < x$ pour $x > 0$.
- **Inégalité par étude de fonction.** $g(x) = e^x - 1 - x$ : $g'(x) = e^x - 1$ est négative sur $]-\infty, 0]$ et positive sur $[0, +\infty[$, donc $g$ décroît puis croît et $g(x) \geq g(0) = 0$ : $e^x \geq 1 + x$ pour tout réel $x$.
- **Dérivée strictement positive en un point, sans monotonie locale.** $f(x) = x + 2x^2 \sin\frac1x$ pour $x \neq 0$, $f(0) = 0$. On a $\frac{f(x)}{x} = 1 + 2x\sin\frac1x \to 1$, donc $f'(0) = 1 > 0$. Pour $x \neq 0$, $f'(x) = 1 + 4x\sin\frac1x - 2\cos\frac1x$ ; en $x = \frac{1}{2k\pi}$, $f'(x) = -1 < 0$. Ainsi $f'$ prend des valeurs négatives dans tout intervalle $]0, \varepsilon[$ : $f$ n'est croissante sur aucun intervalle $]-\varepsilon, \varepsilon[$.

## Erreurs classiques

- **Conclure sur une réunion d'intervalles** : « $f' > 0$ sur $\mathbb{R}^*$, donc $f$ est croissante sur $\mathbb{R}^*$ ». On écrit « croissante sur $]-\infty,0[$ et sur $]0,+\infty[$ ».
- **« $f$ strictement croissante, donc $f' > 0$ »** : $x^3$ en $0$.
- **Confondre le signe de $f$ et le sens de variation de $f$**, ou lire les variations de $f$ sur le tableau de signes de $f$.
- **« $f'(a) > 0$, donc $f$ est croissante au voisinage de $a$ »** : faux sans continuité de $f'$ en $a$ (exemple ci-dessus). Si $f'$ est continue en $a$ et $f'(a) > 0$, alors $f' > 0$ sur un voisinage de $a$ et la conclusion devient vraie.

## À l'oral

- **Leçon 32 (nombre dérivé, fonction dérivée)** : c'est le résultat central de la leçon. En première spécialité, le lien entre signe de la dérivée et sens de variation est admis ; le sens « $f$ croissante implique $f' \geq 0$ » se démontre à partir des taux d'accroissement et peut être proposé comme exemple de démonstration. Le professeur doit savoir que la réciproque repose sur les accroissements finis, donc sur la complétude de $\mathbb{R}$ (bornes atteintes).
- **Leçons 33 et 34 (exponentielle, logarithme)**, **leçon 27 (second degré)** et **leçon 40 (modèles d'évolution)** : études de variations et inégalités par étude de fonction ($e^x \geq 1 + x$, $\ln x \leq x - 1$).
- **Oral 1 bac+3** : énoncé avec l'hypothèse d'intervalle, preuve par les accroissements finis, contre-exemples $-\frac1x$ et $x^3$.

## Pour aller plus loin

Une fonction strictement monotone et continue sur un intervalle réalise une bijection sur un intervalle ([[theoreme-bijection]]) ; si de plus sa dérivée ne s'annule pas, la réciproque est dérivable ([[derivee-reciproque]]).
