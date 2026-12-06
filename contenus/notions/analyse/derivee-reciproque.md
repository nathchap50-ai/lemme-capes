---
id: derivee-reciproque
titre: "Dérivée d'une fonction réciproque"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[operations-derivees]]", "[[theoreme-bijection]]"]
ouvre_sur: ["[[fonctions-trigonometriques-reciproques]]"]
voir_aussi: ["[[fonction-logarithme]]", "[[tangente-approximation-affine]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $I$ un intervalle non réduit à un point et $f : I \to \mathbb{R}$ continue et strictement monotone. Notons $J = f(I)$ et $f^{-1} : J \to I$ la bijection réciproque ([[theoreme-bijection]]). Soit $b \in J$ et $a = f^{-1}(b)$.

- Si $f$ est dérivable en $a$ et $f'(a) \neq 0$, alors $f^{-1}$ est dérivable en $b$ et
  $$
  (f^{-1})'(b) = \frac{1}{f'(a)} = \frac{1}{f'\big(f^{-1}(b)\big)}.
  $$
- Si $f$ est dérivable en $a$ et $f'(a) = 0$, alors $f^{-1}$ n'est pas dérivable en $b$ : sa courbe y a une tangente verticale.

**Corollaire.** Si $f$ est dérivable sur $I$ et si $f'$ ne s'annule pas sur $I$, alors $f^{-1}$ est dérivable sur $J$ et $(f^{-1})' = \dfrac{1}{f' \circ f^{-1}}$.

Géométriquement : la courbe de $f^{-1}$ est symétrique de celle de $f$ par rapport à la droite $y = x$ ; la tangente de pente $f'(a)$ au point $(a, b)$ devient une tangente de pente $\frac{1}{f'(a)}$ au point $(b, a)$, et une tangente horizontale devient verticale.

## Hypothèses à vérifier

- **$f'(a) \neq 0$.** $f(x) = x^3$ est une bijection dérivable de $\mathbb{R}$ sur $\mathbb{R}$, avec $f'(0) = 0$. Sa réciproque $y \mapsto \sqrt[3]{y}$ n'est pas dérivable en $0$ : $\frac{\sqrt[3]{y}}{y} = \frac{1}{\sqrt[3]{y^2}} \to +\infty$.
- **Évaluer $f'$ au bon point.** La formule fait intervenir $f'(a) = f'\big(f^{-1}(b)\big)$, pas $f'(b)$.
- **Continuité de $f^{-1}$.** La preuve utilise que $f^{-1}(y) \to f^{-1}(b)$ quand $y \to b$, ce qu'assure le théorème de la bijection parce que $I$ est un intervalle.
- **Dérivabilité de $f$ en $a$ (condition suffisante seulement).** $f = \sqrt[3]{\cdot}$ n'est pas dérivable en $0$, et pourtant sa réciproque $y \mapsto y^3$ est dérivable en $0$, de dérivée nulle.

## Démonstration

Supposons $f$ dérivable en $a$. Soit $y \in J \setminus \{b\}$ et $x = f^{-1}(y)$. Comme $f^{-1}$ est injective, $x \neq a$, et $f(x) = y$, $f(a) = b$. Donc
$$
\frac{f^{-1}(y) - f^{-1}(b)}{y - b} = \frac{x - a}{f(x) - f(a)} = \frac{1}{\tau_a(x)}, \qquad \tau_a(x) = \frac{f(x) - f(a)}{x - a}.
$$
Quand $y \to b$, $x = f^{-1}(y) \to a$ par **continuité de $f^{-1}$** en $b$, avec $x \neq a$ ; donc $\tau_a(x) \to f'(a)$ (composition de limites).

- Si $f'(a) \neq 0$, le quotient tend vers $\frac{1}{f'(a)}$ : $f^{-1}$ est dérivable en $b$.
- Si $f'(a) = 0$ : par exemple pour $f$ strictement croissante, $\tau_a(x) > 0$ pour tout $x \neq a$, donc $\frac{1}{\tau_a(x)} \to +\infty$ ; $f^{-1}$ n'est pas dérivable en $b$ (de même avec $-\infty$ si $f$ est décroissante).

**Moyen mnémotechnique, pas une preuve.** Si l'on **sait déjà** que $f^{-1}$ est dérivable en $b$, dériver $f\big(f^{-1}(y)\big) = y$ par la formule de la composée ([[operations-derivees]]) donne $(f^{-1})'(b)\, f'\big(f^{-1}(b)\big) = 1$. Ce calcul retrouve la formule, mais ne démontre pas la dérivabilité, et il montre au passage que $f'(a) = 0$ est incompatible avec la dérivabilité de $f^{-1}$ en $b$.

## Exemples et contre-exemples

- **Logarithme.** $\exp$ est dérivable sur $\mathbb{R}$ et $\exp' = \exp > 0$ ; donc $\ln$ est dérivable sur $]0,+\infty[$ et $\ln'(y) = \frac{1}{\exp(\ln y)} = \frac1y$ ([[fonction-logarithme]]).
- **Racine carrée.** $x \mapsto x^2$ sur $[0,+\infty[$, de dérivée $2x$, nulle seulement en $0$ : $\sqrt{\cdot}$ est dérivable sur $]0,+\infty[$, $(\sqrt{\cdot})'(y) = \frac{1}{2\sqrt y}$, et pas en $0$.
- **Arc tangente.** $\tan$ est une bijection de $\left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$ sur $\mathbb{R}$, de dérivée $1 + \tan^2 > 0$ ; donc $\arctan'(y) = \frac{1}{1 + \tan^2(\arctan y)} = \frac{1}{1 + y^2}$ pour tout réel $y$.
- **Arc sinus.** $\sin$ est une bijection de $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ sur $[-1,1]$, de dérivée $\cos$, qui ne s'annule qu'en $\pm\frac{\pi}{2}$. Pour $y \in \,]-1,1[$, $\arcsin'(y) = \frac{1}{\cos(\arcsin y)} = \frac{1}{\sqrt{1 - y^2}}$, car $\cos(\arcsin y) \geq 0$ et $\cos^2 + \sin^2 = 1$. $\arcsin$ n'est pas dérivable en $\pm 1$ ([[fonctions-trigonometriques-reciproques]]).
- **Valeur ponctuelle sans formule explicite.** $f(x) = x^3 + x$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$, $f(1) = 2$, $f'(1) = 4$ : $(f^{-1})'(2) = \frac14$, sans connaître $f^{-1}$.

## Erreurs classiques

- **Écrire $(f^{-1})'(b) = \frac{1}{f'(b)}$** au lieu de $\frac{1}{f'(f^{-1}(b))}$.
- **Confondre $(f^{-1})'$ et $\left(\frac1f\right)'$**, ou $f^{-1}$ et $\frac1f$.
- **« Démontrer » la dérivabilité de $f^{-1}$ en dérivant $f \circ f^{-1} = \mathrm{id}$** : ce calcul suppose ce qu'on veut montrer.
- **Oublier la condition $f'(a) \neq 0$**, et affirmer par exemple que $\arcsin$ est dérivable sur $[-1,1]$.
- **Mal simplifier $\cos(\arcsin y)$** en oubliant que $\arcsin y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, ce qui fixe le signe du cosinus.

## À l'oral

**Bac+5.** Le théorème n'est pas au programme du lycée. En terminale (spécialité), on obtient la dérivée de $\ln$ en dérivant $\exp(\ln x) = x$, la dérivabilité de $\ln$ étant admise : c'est exactement le moyen mnémotechnique ci-dessus, et le jury peut demander ce qui manque pour en faire une preuve. Le théorème trouve sa place en recul dans la leçon 34 (fonctions logarithmes) et dans la leçon 32 (nombre dérivé) à propos de $\sqrt{\cdot}$ et de sa tangente verticale en $0$. Développement possible : énoncé et preuve, puis dérivées de $\ln$ et de $\arctan$.

**Bac+3 (oral 1).** Attendus : énoncé complet (continuité, stricte monotonie, intervalle, $f'(a) \neq 0$), preuve par le taux d'accroissement en citant la continuité de $f^{-1}$, contre-exemple $x^3$, dérivées de $\ln$, $\arcsin$, $\arctan$, interprétation par symétrie des tangentes.

## Pour aller plus loin

Si $f$ est de classe $\mathcal{C}^k$ ($k \geq 1$) sur $I$ et si $f'$ ne s'annule pas, alors $f^{-1}$ est de classe $\mathcal{C}^k$ sur $J$ : c'est le cas de dimension $1$ du théorème d'inversion locale.
