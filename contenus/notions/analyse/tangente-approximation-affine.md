---
id: tangente-approximation-affine
titre: "Tangente et approximation affine"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[derivabilite]]"]
ouvre_sur: ["[[methode-de-newton]]", "[[methode-euler]]"]
voir_aussi: ["[[convexite]]", "[[developpements-limites]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $f$ définie sur un intervalle $I$, dérivable en $a \in I$, et $\mathcal{C}_f$ sa courbe représentative. La **tangente** à $\mathcal{C}_f$ au point $A(a, f(a))$ est la droite passant par $A$ de coefficient directeur $f'(a)$ :
$$
y = f'(a)(x - a) + f(a).
$$
C'est la position limite des sécantes $(AM)$, avec $M(x, f(x))$, quand $x \to a$ : leur coefficient directeur est le taux d'accroissement $\frac{f(x) - f(a)}{x - a}$, qui tend vers $f'(a)$.

La fonction affine $t : x \mapsto f(a) + f'(a)(x - a)$ est l'**approximation affine** de $f$ en $a$ :
$$
f(a + h) = f(a) + f'(a)h + h\,\varepsilon(h), \qquad \lim_{h \to 0} \varepsilon(h) = 0.
$$
Pour $h$ petit, $f(a+h) \approx f(a) + f'(a)h$, et l'erreur est négligeable devant $h$.

**Tangente verticale.** Si $f$ est continue en $a$ et si le taux d'accroissement tend vers $+\infty$ ou $-\infty$, la courbe admet en $A$ une tangente verticale, d'équation $x = a$ ; $f$ n'est alors pas dérivable en $a$.

## Énoncé

**L'approximation affine est la meilleure possible.** Soit $f$ dérivable en $a$ et $g : x \mapsto f(a) + k(x - a)$ une fonction affine qui coïncide avec $f$ en $a$, avec $k \neq f'(a)$. Il existe un intervalle ouvert $D$ contenant $a$ tel que, pour tout $x \in I \cap D$,
$$
|f(x) - t(x)| \leq |f(x) - g(x)|.
$$
De plus, $t$ est la seule fonction affine telle que $\dfrac{f(x) - t(x)}{x - a} \to 0$ quand $x \to a$ (on dira plus tard $f(x) - t(x) = o(x - a)$, voir [[relations-comparaison]]).

## Hypothèses à vérifier

- **Dérivabilité en $a$.** $x \mapsto |x|$ n'a pas de tangente en $0$ : seulement deux demi-tangentes, de pentes $-1$ et $1$.
- **Limite infinie du taux.** $\sqrt{\cdot}$ en $0$, ou $x \mapsto \sqrt[3]{x}$ en $0$ : tangente verticale, pas d'approximation affine de la forme $f(a) + kh$.
- **La tangente n'est pas « la droite qui touche la courbe en un seul point ».** La tangente à $y = x^3$ en $0$ est l'axe des abscisses : elle **traverse** la courbe. La tangente en $1$, d'équation $y = 3x - 2$, recoupe la courbe au point d'abscisse $-2$, car $x^3 - 3x + 2 = (x-1)^2(x+2)$. Inversement, la droite $x = 0$ ne coupe la parabole $y = x^2$ qu'en un point et n'est pas sa tangente.

## Démonstration

Posons, pour $x \in I \setminus \{a\}$,
$$
T(x) = \frac{f(x) - t(x)}{x - a} = \frac{f(x) - f(a)}{x - a} - f'(a), \qquad G(x) = \frac{f(x) - g(x)}{x - a} = \frac{f(x) - f(a)}{x - a} - k.
$$
Par définition de $f'(a)$, $T(x) \to 0$ et $G(x) \to f'(a) - k \neq 0$ quand $x \to a$. Posons $\delta = \frac{|f'(a) - k|}{2} > 0$. Il existe un intervalle ouvert $D$ contenant $a$ tel que, pour $x \in (I \cap D) \setminus \{a\}$, $|T(x)| \leq \delta$ et $|G(x)| \geq \delta$. En multipliant par $|x - a| > 0$, $|f(x) - t(x)| \leq |f(x) - g(x)|$ ; en $x = a$, les deux membres sont nuls.

Unicité : si $g(x) = \alpha + k(x - a)$ vérifie $\frac{f(x) - g(x)}{x - a} \to 0$, alors $f(x) - g(x) \to 0$, donc $\alpha = f(a)$ par continuité de $f$ en $a$ ; puis $G(x) \to 0$ impose $k = f'(a)$.

## Exemples et contre-exemples

- **Approximations usuelles en $0$** ($h \to 0$) : $e^h \approx 1 + h$ ; $\ln(1+h) \approx h$ ; $\sin h \approx h$ ; $(1+h)^\alpha \approx 1 + \alpha h$, en particulier $\sqrt{1+h} \approx 1 + \frac{h}{2}$ et $\frac{1}{1+h} \approx 1 - h$.
- **Calcul approché.** $\sqrt{4{,}1} \approx 2 + \frac{0{,}1}{4} = 2{,}025$ (tangente à $\sqrt{\cdot}$ en $4$) ; la valeur exacte est $2{,}02485\ldots$
- **Position par rapport à la tangente.** Si $f$ est [[convexite|convexe]] et dérivable, sa courbe est au-dessus de chacune de ses tangentes : $e^x \geq 1 + x$ et $\ln x \leq x - 1$ pour tous réels admissibles, avec égalité seulement en $0$ et en $1$ respectivement.
- **Méthode d'Euler.** Remplacer $f(a+h)$ par $f(a) + h f'(a)$ pas à pas donne des approximations de la solution d'une équation différentielle ([[methode-euler]]) ; par exemple, pour $y' = y$, $y(0) = 1$, on obtient $\left(1 + \frac1n\right)^n \approx e$.
- **Méthode de Newton.** On remplace $f$ par sa tangente et on prend l'abscisse où la tangente coupe l'axe : $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$ ([[methode-de-newton]]).

## Erreurs classiques

- **Mauvaise équation** : $y = f'(x)(x - a) + f(a)$, $y = f'(a)(x - a) + a$, ou $y = f(a)(x - a) + f'(a)$. Le rapport du jury 2025 relève, en analyse, des confusions entre une fonction et ses valeurs ($f$ et $f(x)$) : ici, $f'(a)$ est un nombre, $f'$ une fonction.
- **Croire que la tangente ne rencontre la courbe qu'en un point**, ou que la courbe est toujours d'un même côté de sa tangente (faux en un point d'inflexion).
- **Confondre la tangente à une courbe et la fonction tangente** : le rapport 2026 (bac+5) signale cette confusion de vocabulaire.
- **Utiliser l'approximation affine comme une égalité** sans contrôle de l'erreur, ou loin du point $a$.
- **Affirmer qu'il n'y a pas de tangente** là où le taux tend vers l'infini : la tangente existe, elle est verticale.

## À l'oral

**Bac+5.** Leçon 32 (nombre dérivé) : en première (spécialité), la tangente est définie comme la droite de coefficient directeur $f'(a)$, position limite des sécantes ; l'équation réduite est un attendu. Leçon 35 (fonctions convexes) : position de la courbe par rapport à ses tangentes, en terminale. Leçon 33 (fonctions exponentielles) : construction approchée de $\exp$ par la méthode d'Euler, inégalité $e^x \geq 1 + x$. Leçon 39 (résolution approchée d'équations) : méthode de Newton. Développement possible : la tangente comme meilleure approximation affine (démonstration ci-dessus), ou la méthode de Newton avec un algorithme en Python.

**Bac+3 (oral 1).** Attendus : définition par la limite des sécantes, équation, approximation affine et $o(x - a)$, caractère optimal, tangentes verticales, exemples de tangente qui traverse la courbe.

## Pour aller plus loin

L'approximation affine est le développement limité à l'ordre $1$ ([[developpements-limites]]). La position locale de la courbe par rapport à sa tangente se lit sur le premier terme non nul après l'ordre $1$ : $f(a+h) - t(a+h) \sim \frac{f''(a)}{2}h^2$ si $f''(a) \neq 0$.
