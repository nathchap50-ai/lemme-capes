---
id: dl-usuels-vf-1
type: vrai-faux
titre: "Position par rapport à la tangente : l'ordre 2 ne suffit pas"
notions: [dl-usuels]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : x \mapsto \sqrt{1 + 2x} - \ln(1+x)$, définie sur $\left]-\frac12, +\infty\right[$. On considère l'assertion :

« Au voisinage de $0$, la courbe de $f$ est au-dessus de sa tangente en $0$. »

Vraie ou fausse ? Justifie.

## Indices
1. Calcule le DL d'ordre $2$ de $f$ en $0$ : que remarques-tu ?
2. Le signe de $f(x) - f(0) - f'(0)x$ est donné par le premier terme non nul du DL après le terme affine.
3. Pousse les DL de $\sqrt{1+u}$ et de $\ln(1+x)$ jusqu'à l'ordre $3$.

## Étape clé
Le coefficient de $x^2$ est nul : l'ordre $2$ ne décide rien, et le premier terme non nul, en $x^3$, change de signe avec $x$.

## Corrigé
**L'assertion est fausse.**

Avec $(1+u)^{1/2} = 1 + \frac u2 - \frac{u^2}{8} + \frac{u^3}{16} + o(u^3)$ et $u = 2x \to 0$ :

$$
\sqrt{1+2x} = 1 + x - \frac{x^2}{2} + \frac{x^3}{2} + o(x^3) .
$$

(Coefficient de $u^3$ : $\binom{1/2}{3} = \frac{\frac12\cdot\left(-\frac12\right)\cdot\left(-\frac32\right)}{6} = \frac{1}{16}$, et $\frac{8}{16} = \frac12$.) Avec $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} + o(x^3)$ :

$$
f(x) = 1 + \left(\frac12 - \frac13\right)x^3 + o(x^3) = 1 + \frac{x^3}{6} + o(x^3) .
$$

La tangente en $0$ est la droite $y = 1$ ($f(0) = 1$, $f'(0) = 0$), et

$$
f(x) - 1 = x^3\left(\frac16 + o(1)\right).
$$

La parenthèse est strictement positive au voisinage de $0$, donc $f(x) - 1$ a le signe de $x^3$ : la courbe est au-dessous de la tangente à gauche de $0$ et au-dessus à droite. Elle **traverse** sa tangente : $0$ est un point d'inflexion. L'assertion est fausse.

**À retenir.** Un DL d'ordre $2$ de la forme $f(a) + f'(a)(x-a) + 0\cdot(x-a)^2 + o((x-a)^2)$ ne permet pas de conclure : il faut aller jusqu'au premier terme non nul.

## Erreurs fréquentes
- S'arrêter au DL d'ordre $2$, trouver $f(x) = 1 + o(x^2)$ et conclure « la courbe est sur sa tangente ».
- Oublier que $u = 2x$ : le terme $\frac{u^3}{16}$ donne $\frac{x^3}{2}$, pas $\frac{x^3}{16}$.
- Conclure « au-dessus » en ne regardant que $x > 0$.
