---
id: formule-taylor-young
titre: "Formule de Taylor-Young"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[derivees-successives]]", "[[relations-comparaison]]"]
ouvre_sur: ["[[developpements-limites]]"]
voir_aussi: ["[[taylor-reste-integral]]", "[[tangente-approximation-affine]]", "[[extremum-local]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Formule de Taylor-Young.** Soit $I$ un intervalle de $\mathbb{R}$, $a \in I$, $n \in \mathbb{N}$ et $f : I \to \mathbb{R}$. On suppose que $f$ est $n$ fois dérivable en $a$ (c'est le cas si $f$ est de classe $\mathcal{C}^n$ sur $I$). Alors, quand $x \to a$ :

$$
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}\,(x-a)^k + o\bigl((x-a)^n\bigr).
$$

Le polynôme $T_n f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k$ est le **polynôme de Taylor** de $f$ en $a$ à l'ordre $n$. L'égalité dit que $f - T_n f$ est négligeable devant $(x-a)^n$ au voisinage de $a$ : c'est un **développement limité** de $f$ en $a$ à l'ordre $n$ ([[developpements-limites]]).

« $f$ est $n$ fois dérivable en $a$ » signifie, pour $n \geq 1$ : $f^{(n-1)}$ existe sur un voisinage de $a$ dans $I$ et est dérivable en $a$. Pour $n = 0$, l'hypothèse se lit « $f$ continue en $a$ » et la formule dit $f(x) = f(a) + o(1)$.

## Hypothèses à vérifier

- **Dérivabilité à l'ordre $n$.** Sans dérivabilité, pas de développement à l'ordre $1$ : $x \mapsto |x|$ n'a pas de DL d'ordre $1$ en $0$, car un DL $|x| = c_0 + c_1 x + o(x)$ imposerait $c_0 = 0$ puis $\frac{|x|}{x} \to c_1$, alors que ce quotient vaut $\pm 1$ selon le signe de $x$.
- **La réciproque est fausse dès l'ordre $2$.** Soit $f(x) = x^3\sin\frac1x$ pour $x \neq 0$, $f(0) = 0$. Comme $|f(x)| \leq |x|^3$, $f(x) = o(x^2)$ : $f$ a un DL d'ordre $2$ en $0$, à coefficients nuls. Pourtant $f'(x) = 3x^2\sin\frac1x - x\cos\frac1x$ pour $x \neq 0$, $f'(0) = 0$, et $\frac{f'(x) - f'(0)}{x} = 3x\sin\frac1x - \cos\frac1x$ n'a pas de limite en $0$ : $f$ n'est pas deux fois dérivable en $0$. À l'ordre $1$, en revanche, « DL d'ordre $1$ en $a$ » équivaut à « dérivable en $a$ ».
- **Information seulement locale.** Le terme $o((x-a)^n)$ ne fournit aucune majoration en un point $x$ fixé. Pour estimer une erreur sur un intervalle, il faut une formule globale : reste intégral ou inégalité de Taylor-Lagrange ([[taylor-reste-integral]]). Par exemple, $e^x - \left(1 + x + \frac{x^2}{2}\right) = o(x^2)$ en $0$, mais il n'existe aucune constante $C$ telle que $\left|e^x - 1 - x - \frac{x^2}{2}\right| \leq C x^2$ pour tout réel $x$, puisque le quotient tend vers $+\infty$ en $+\infty$.

## Démonstration

Par récurrence sur $n \geq 1$ (le cas $n = 0$ est la continuité en $a$, conséquence de la dérivabilité). On note $\mathcal{P}(n)$ : « pour toute fonction $g$ $n$ fois dérivable en $a$, $g(x) - T_n g(x) = o((x-a)^n)$ ».

**Initialisation.** Pour $n = 1$, $\frac{g(x) - g(a) - g'(a)(x-a)}{x - a} = \frac{g(x) - g(a)}{x-a} - g'(a) \to 0$ : c'est la définition de $g'(a)$ ([[derivabilite]]).

**Hérédité.** Supposons $\mathcal{P}(n)$ et soit $f$ $(n+1)$ fois dérivable en $a$. Alors $f$ est dérivable sur un intervalle $J \subset I$ contenant $a$ et voisinage de $a$ dans $I$ et $f'$ est $n$ fois dérivable en $a$, avec $f'^{(k)}(a) = f^{(k+1)}(a)$. En dérivant terme à terme, $(T_{n+1} f)' = T_n(f')$. Posons $R = f - T_{n+1} f$ sur $J$ : $R$ est dérivable, $R(a) = 0$ et, par $\mathcal{P}(n)$ appliquée à $f'$,

$$
R'(x) = f'(x) - T_n(f')(x) = o\bigl((x-a)^n\bigr).
$$

Soit $\varepsilon > 0$ et $\delta > 0$ tel que $|R'(t)| \leq \varepsilon |t - a|^n$ pour $t \in J$, $|t - a| < \delta$. Pour un tel $x \neq a$, l'égalité des accroissements finis ([[accroissements-finis]]) sur le segment d'extrémités $a$ et $x$ donne $c$ strictement entre $a$ et $x$ tel que $R(x) = R(x) - R(a) = R'(c)(x - a)$. Comme $|c - a| < |x - a| < \delta$,

$$
|R(x)| \leq \varepsilon |c-a|^n |x-a| \leq \varepsilon |x-a|^{n+1}.
$$

Donc $R(x) = o((x-a)^{n+1})$, ce qui établit $\mathcal{P}(n+1)$.

## Exemples et contre-exemples

- **Exponentielle en $0$.** $\exp^{(k)}(0) = 1$, donc $e^x = \sum_{k=0}^{n} \frac{x^k}{k!} + o(x^n)$.
- **Dérivée seconde symétrique.** Si $f$ est deux fois dérivable en $a$ (intérieur à $I$), en écrivant la formule en $a + h$ et en $a - h$ puis en ajoutant : $\dfrac{f(a+h) + f(a-h) - 2f(a)}{h^2} \to f''(a)$ quand $h \to 0$.
- **Position par rapport à la tangente.** Si $f''(a) \neq 0$, $f(x) - f(a) - f'(a)(x-a) = \frac{f''(a)}{2}(x-a)^2 + o((x-a)^2)$ a le signe de $f''(a)$ au voisinage de $a$ : la courbe est localement au-dessus de sa tangente si $f''(a) > 0$, au-dessous si $f''(a) < 0$.
- **Condition suffisante d'extremum.** Si $f'(a) = 0$ et $f''(a) > 0$ avec $a$ intérieur, $f(x) - f(a) = (x-a)^2\left(\frac{f''(a)}{2} + o(1)\right) > 0$ pour $x \neq a$ voisin de $a$ : minimum local strict ([[extremum-local]]).
- **Contre-exemple** : $x \mapsto x^3 \sin\frac1x$ (prolongée par $0$) a un DL d'ordre $2$ en $0$ sans être deux fois dérivable en $0$.

## Erreurs classiques

- **Utiliser Taylor-Young pour une inégalité sur un intervalle.** « $\ln(1+x) = x - \frac{x^2}{2} + o(x^2)$, donc $\ln(1+x) \geq x - \frac{x^2}{2}$ sur $[0,1]$ » : le $o$ ne dit rien en $x = 1$. Il faut le reste intégral ou une étude de fonction.
- **Écrire $o(x^n)$ au lieu de $o((x-a)^n)$** quand $a \neq 0$.
- **Oublier les factorielles** : le coefficient de $(x-a)^k$ est $\frac{f^{(k)}(a)}{k!}$, pas $f^{(k)}(a)$.
- **Croire qu'un DL d'ordre $n$ garantit $n$ dérivées** : vrai pour $n = 1$, faux ensuite.
- **Confondre avec un développement en série entière** : Taylor-Young est une égalité asymptotique à ordre fixé, pas une somme infinie ; le rapport du jury bac+3 2026 relève cette confusion.

## À l'oral

La formule est hors programme du lycée, mais son ordre $1$ y est présent sous le nom d'approximation affine.

- **Leçon 32 (nombre dérivé, fonction dérivée)** : en première, $f(a+h) = f(a) + f'(a)h + h\,\varepsilon(h)$ avec $\varepsilon(h) \to 0$ est la forme « approximation affine » de la dérivabilité. Montrer que la tangente est la meilleure approximation affine (c'est le thème d'un problème de la première épreuve 2025) est un bon développement.
- **Leçon 35 (fonctions convexes)** : la position de la courbe par rapport à ses tangentes, vue localement par l'ordre $2$.
- **Leçon 33 (exponentielle)** : l'approximation $e^h \approx 1 + h$ pour $h$ petit, et ses limites.
- **Oral 1 bac+3** : énoncé avec hypothèses précises, preuve par récurrence et accroissements finis, contre-exemple $x^3\sin\frac1x$, différence avec le reste intégral (local contre global).

## Pour aller plus loin

Pour une fonction de deux variables de classe $\mathcal{C}^2$, la formule de Taylor-Young à l'ordre $2$ fait intervenir la matrice hessienne et sert à classer les points critiques ([[points-critiques-deux-variables]]).
