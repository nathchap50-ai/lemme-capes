---
id: edo-ordre-2-coefficients-constants
titre: "Équations différentielles linéaires du second ordre à coefficients constants"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[edo-lineaire-ordre-1]]", "[[second-degre-complexe]]"]
ouvre_sur: []
voir_aussi: ["[[suites-recurrentes-lineaires-ordre-2]]", "[[fonctions-valeurs-complexes]]", "[[exponentielle-complexe]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $a, b, c$ des réels avec $a \neq 0$, $I$ un intervalle et $f : I \to \mathbb{R}$ continue. On considère

$$
(E) \quad ay'' + by' + cy = f(x), \qquad (H) \quad ay'' + by' + cy = 0 .
$$

Une solution de $(E)$ sur $I$ est une fonction deux fois dérivable sur $I$ qui vérifie l'égalité en tout point de $I$. L'**équation caractéristique** de $(H)$ est $ar^2 + br + c = 0$ ; on note $\Delta = b^2 - 4ac$.

## Énoncé

**Équation homogène (solutions réelles).**

- Si $\Delta > 0$, de racines réelles $r_1 \neq r_2$ : $y(x) = \lambda e^{r_1x} + \mu e^{r_2x}$.
- Si $\Delta = 0$, de racine double $r$ : $y(x) = (\lambda x + \mu)e^{rx}$.
- Si $\Delta < 0$, de racines $\alpha \pm i\beta$ ($\beta > 0$) : $y(x) = e^{\alpha x}\bigl(\lambda\cos(\beta x) + \mu\sin(\beta x)\bigr)$.

avec $(\lambda,\mu) \in \mathbb{R}^2$. Les solutions de $(H)$ forment un **plan vectoriel**. (Pour des solutions à valeurs complexes, si $r_1 \neq r_2$ dans $\mathbb{C}$, ce sont les $\lambda e^{r_1x} + \mu e^{r_2x}$ avec $\lambda, \mu$ complexes.)

**Structure.** Les solutions de $(E)$ sont les $y_p + y_H$, $y_p$ solution particulière, $y_H$ solution de $(H)$.

**Problème de Cauchy.** Pour tout $x_0 \in I$ et tous réels $y_0, y_1$, il existe une **unique** solution de $(E)$ sur $I$ telle que $y(x_0) = y_0$ et $y'(x_0) = y_1$. Il faut **deux** conditions.

**Second membre $f(x) = P(x)e^{mx}$** ($P$ polynôme, $m \in \mathbb{C}$). Il existe une solution particulière $x \mapsto x^k Q(x)e^{mx}$ avec $\deg Q = \deg P$, où $k = 0$ si $m$ n'est pas racine de l'équation caractéristique, $k = 1$ si $m$ est racine simple, $k = 2$ si $m$ est racine double. Pour $f(x) = \cos(\omega x)$ ou $\sin(\omega x)$, on traite $e^{i\omega x}$ et on prend la partie réelle ou imaginaire. Pour une somme de seconds membres, on additionne les solutions particulières (**principe de superposition**).

## Hypothèses à vérifier

- **Racine double : le facteur $x$.** Pour $y'' - 2y' + y = 0$ ($r = 1$ double), les fonctions $\lambda e^x$ ne forment qu'une droite ; $xe^x$ est aussi solution : $(xe^x)'' - 2(xe^x)' + xe^x = (x+2)e^x - 2(x+1)e^x + xe^x = 0$.
- **Résonance.** Pour $y'' + y = \cos x$, chercher $A\cos x + B\sin x$ donne $0 = \cos x$ : impossible, car $\pm i$ sont racines. Il faut $k = 1$ : $y_p(x) = \frac{x}{2}\sin x$.
- **Solutions réelles.** Si $\Delta < 0$, les fonctions $\lambda e^{(\alpha+i\beta)x} + \mu e^{(\alpha-i\beta)x}$ avec $\lambda, \mu$ **réels** ne sont en général pas réelles : elles le sont si et seulement si $\lambda = \mu$.
- **Conditions initiales sur la solution complète.** Elles se traitent sur $y_p + y_H$, jamais sur $y_H$ seule.
- **$a \neq 0$.** Sinon l'équation est du premier ordre (ou n'est plus différentielle).

## Démonstration

Soit $r \in \mathbb{C}$ une racine de l'équation caractéristique et $y$ deux fois dérivable. On pose $z(x) = y(x)e^{-rx}$ ([[fonctions-valeurs-complexes]]). Alors $y = ze^{rx}$, $y' = (z' + rz)e^{rx}$, $y'' = (z'' + 2rz' + r^2z)e^{rx}$, et

$$
ay'' + by' + cy = \bigl(az'' + (2ar + b)z' + (ar^2 + br + c)z\bigr)e^{rx} = \bigl(az'' + (2ar+b)z'\bigr)e^{rx}.
$$

Donc $y$ est solution de $(H)$ si et seulement si $z'$ est solution de l'équation du premier ordre $az'' + (2ar + b)z' = 0$ ([[edo-lineaire-ordre-1]]).

- **Racine double** : $2ar + b = 0$, donc $z'' = 0$, $z = \lambda x + \mu$, et $y = (\lambda x + \mu)e^{rx}$.
- **Racines distinctes $r_1 = r$ et $r_2$** : comme $r_1 + r_2 = -\frac ba$, $2ar_1 + b = a(r_1 - r_2)$, donc $z' = Ke^{(r_2 - r_1)x}$, $z = \frac{K}{r_2 - r_1}e^{(r_2-r_1)x} + \lambda$, et $y = \lambda e^{r_1x} + \mu e^{r_2x}$.
- **Cas réel, $\Delta < 0$.** Une solution réelle $y$ s'écrit $\lambda e^{r_1x} + \mu e^{r_2x}$ avec $\lambda, \mu$ complexes et $r_2 = \overline{r_1}$. Comme $y = \overline{y}$, en identifiant (la famille $(e^{r_1x}, e^{r_2x})$ est libre), $\mu = \overline\lambda$, d'où $y = 2\,\mathrm{Re}\bigl(\lambda e^{(\alpha+i\beta)x}\bigr) = e^{\alpha x}(A\cos\beta x + B\sin\beta x)$ avec $A, B$ réels.

**Cauchy.** Dans chaque cas, les conditions $y(x_0) = y_0$, $y'(x_0) = y_1$ forment un système linéaire $2\times2$ en $(\lambda,\mu)$ de déterminant non nul (par exemple $(r_2 - r_1)e^{(r_1+r_2)x_0}$ si $r_1 \neq r_2$).

## Exemples et contre-exemples

- $y'' - 3y' + 2y = 0$ : $r \in \{1,2\}$, $y = \lambda e^x + \mu e^{2x}$.
- $y'' + 2y' + 5y = 0$ : $r = -1 \pm 2i$, $y = e^{-x}(\lambda\cos 2x + \mu\sin 2x)$.
- **Oscillateur.** $y'' + \omega^2y = 0$ ($\omega > 0$) : $y = \lambda\cos\omega x + \mu\sin\omega x$ ; avec $y(0) = 1$, $y'(0) = 0$, on trouve $\cos\omega x$.
- **Second membre résonant.** $y'' - 3y' + 2y = e^x$ : $1$ est racine simple, on cherche $Axe^x$ ; $(Axe^x)'' - 3(Axe^x)' + 2Axe^x = A\bigl((x+2) - 3(x+1) + 2x\bigr)e^x = -Ae^x$, donc $A = -1$ et $y = \lambda e^x + \mu e^{2x} - xe^x$.
- **Résonance pure.** $y'' + y = \cos x$ : $y = \lambda\cos x + \mu\sin x + \frac x2\sin x$. Aucune solution n'est bornée sur $\mathbb{R}$.

## Erreurs classiques

- **Oublier le facteur $x$** en cas de racine double, ou dans la solution particulière en cas de résonance.
- **Appliquer les conditions initiales avant d'ajouter la solution particulière.**
- **Écrire $e^{\beta x}$ au lieu de $e^{\alpha x}$**, ou $\cos(\alpha x)$ : c'est la partie réelle des racines qui donne l'exponentielle, la partie imaginaire qui donne la pulsation.
- **Une seule condition initiale** pour une équation d'ordre 2.
- **Erreurs de calcul dans $y''$** : vérifier systématiquement la solution particulière en la reportant.

## À l'oral

- Notion **hors programme de mathématiques du lycée**, mais présente en physique (oscillateur harmonique, circuit $RLC$). **Leçon 44 (applications à d'autres disciplines)** : la loi de Hooke conduit à $x'' + \frac km x = 0$. **Leçon 36** : en ouverture, montrer comment une équation d'ordre 2 se ramène à des équations d'ordre 1.
- **Recul** : la même équation caractéristique gouverne les suites $u_{n+2} = pu_{n+1} + qu_n$ ([[suites-recurrentes-lineaires-ordre-2]]) ; la résolution utilise le [[second-degre-complexe]].
- **Oral 1 bac+3** : prépare la preuve par $z = ye^{-rx}$, qui traite tous les cas d'un coup, et un exemple de résonance.

## Pour aller plus loin

L'équation $(E)$ équivaut au système $Y' = AY$ avec $Y = \begin{pmatrix} y \\ y'\end{pmatrix}$ et $A = \begin{pmatrix} 0 & 1 \\ -\frac ca & -\frac ba\end{pmatrix}$, dont le polynôme caractéristique est $r^2 + \frac bar + \frac ca$ ([[systemes-differentiels-lineaires]]).
