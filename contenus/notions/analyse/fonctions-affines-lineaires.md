---
id: fonctions-affines-lineaires
titre: "Fonctions linéaires et fonctions affines"
domaine: analyse
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[proportionnalite]]"]
ouvre_sur: []
voir_aussi: ["[[equations-droites]]", "[[suites-arithmetiques-geometriques]]", "[[pourcentages-taux-evolution]]", "[[applications-lineaires]]", "[[tangente-approximation-affine]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $a$ et $b$ deux réels.
- La fonction $f : \mathbb{R} \to \mathbb{R}$, $x \mapsto ax$ est la **fonction linéaire** de coefficient $a$.
- La fonction $f : \mathbb{R} \to \mathbb{R}$, $x \mapsto ax + b$ est la **fonction affine** de coefficient directeur (ou pente) $a$ et d'ordonnée à l'origine $b$.

Une fonction linéaire est une fonction affine avec $b = 0$ ; une fonction constante est une fonction affine avec $a = 0$. Le couple $(a, b)$ est déterminé par $f$ : $b = f(0)$ et $a = f(1) - f(0)$.

## Énoncé

**1. Linéarité et proportionnalité.** Pour $f : \mathbb{R} \to \mathbb{R}$, les propriétés suivantes sont équivalentes :
- $f$ est linéaire ;
- pour tous réels $k$ et $x$, $f(kx) = k\,f(x)$ ;
- pour tous réels $x$ et $y$, $f(x + y) = f(x) + f(y)$, et $f(kx) = kf(x)$ pour tous $k, x$ (propriétés « additive » et « multiplicative » des tableaux de proportionnalité).

Pour $x \neq 0$, $\frac{f(x)}{x} = a$ : les valeurs $f(x)$ sont **proportionnelles** aux $x$, de coefficient $a$.

**2. Fonctions affines et accroissements.** $f : \mathbb{R} \to \mathbb{R}$ est affine si et seulement si ses accroissements sont proportionnels à ceux de la variable : il existe un réel $a$ tel que, pour tous $x_1, x_2$,
$$
f(x_2) - f(x_1) = a\,(x_2 - x_1).
$$
Le coefficient directeur se calcule par $a = \dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$ pour $x_1 \neq x_2$.

**3. Représentation graphique.** Dans un repère du plan, la courbe d'une fonction affine est une droite non parallèle à l'axe des ordonnées ; elle passe par l'origine si et seulement si la fonction est linéaire. Réciproquement, toute droite non parallèle à l'axe des ordonnées est la courbe d'une unique fonction affine (voir [[equations-droites]]).

**4. Détermination par deux points.** Si $x_1 \neq x_2$, il existe une unique fonction affine $f$ telle que $f(x_1) = y_1$ et $f(x_2) = y_2$. Une fonction linéaire est déterminée par une seule valeur $f(x_0)$ avec $x_0 \neq 0$.

**5. Variations et signe.** Si $a > 0$, $f$ est strictement croissante ; si $a < 0$, strictement décroissante ; si $a = 0$, constante. Pour $a \neq 0$, $ax + b$ s'annule en $-\frac{b}{a}$ et a le signe de $a$ à droite de ce point, le signe de $-a$ à gauche.

## Hypothèses à vérifier

- **$b = 0$ pour la proportionnalité.** $f(x) = 2x + 3$ : $f(2) = 7$ et $f(4) = 11 \neq 2 \times 7$. Une fonction affine non linéaire ne traduit pas une proportionnalité entre $x$ et $f(x)$, seulement entre leurs accroissements.
- **$f(0) = 0$ ne suffit pas** pour être linéaire : $x \mapsto x^2$ vérifie $f(0) = 0$, et $f(2) = 4 \neq 2f(1)$.
- **Quelques valeurs ne suffisent pas.** Trois points alignés de la courbe ne prouvent pas que $f$ est affine : $f(x) = 3x + (x-2)(x-4)(x-6)$ prend les valeurs $6$, $12$, $18$ en $2$, $4$, $6$, mais $f(0) = -48$.
- **L'additivité seule ne suffit pas.** Si $f(x + y) = f(x) + f(y)$ pour tous réels $x, y$, on montre que $f(r) = r\,f(1)$ pour tout rationnel $r$ (d'abord pour $r$ entier naturel par récurrence, puis $f(-x) = -f(x)$, puis $q\,f\left(\frac pq\right) = f(p)$). Si de plus $f$ est continue, ou monotone, la densité de $\mathbb{Q}$ dans $\mathbb{R}$ donne $f(x) = x\,f(1)$ pour tout réel $x$. Sans hypothèse de ce type, il existe des fonctions additives non linéaires (construites avec l'axiome du choix).
- **$x_1 \neq x_2$** pour calculer une pente et pour déterminer une fonction affine par deux points ; avec un seul point, une infinité de droites conviennent.

## Démonstration

**Point 1.** Si $f(x) = ax$, alors $f(kx) = akx = kf(x)$ et $f(x + y) = f(x) + f(y)$. Réciproquement, si $f(kx) = kf(x)$ pour tous $k, x$, alors avec $x = 1$ : $f(k) = k f(1)$ pour tout réel $k$, donc $f$ est linéaire de coefficient $a = f(1)$.

**Point 2.** Si $f(x) = ax + b$, alors $f(x_2) - f(x_1) = a(x_2 - x_1)$. Réciproquement, si les accroissements sont proportionnels avec le coefficient $a$, on prend $x_1 = 0$ : $f(x) = f(0) + ax$, donc $f$ est affine avec $b = f(0)$.

**Point 3.** Les points $M(x, ax + b)$ vérifient $\overrightarrow{BM} = x\,\vec u$ avec $B(0, b)$ et $\vec u(1, a)$ : ils sont sur la droite passant par $B$ et dirigée par $\vec u$, et tout point de cette droite est de cette forme. Le vecteur $\vec u$ n'est pas colinéaire à $\vec\jmath$ : la droite n'est pas parallèle à l'axe des ordonnées.

**Point 4.** On cherche $a$ et $b$ tels que $ax_1 + b = y_1$ et $ax_2 + b = y_2$. Par différence, $a(x_2 - x_1) = y_2 - y_1$, donc $a = \frac{y_2 - y_1}{x_2 - x_1}$ (possible car $x_1 \neq x_2$), puis $b = y_1 - ax_1$ : la solution existe et est unique.

**Point 5.** Si $a > 0$ et $x_1 < x_2$, alors $f(x_2) - f(x_1) = a(x_2 - x_1) > 0$ ; de même pour $a < 0$. Le signe s'en déduit, car $f\left(-\frac ba\right) = 0$.

## Exemples et contre-exemples

- **Taxi** : prise en charge de $2$ €, puis $1{,}50$ € par kilomètre. Le prix $p(d) = 1{,}5d + 2$ est affine, pas linéaire : $p(10) = 17$ et $p(20) = 32 \neq 34$. En revanche, le supplément entre $10$ et $20$ km ($15$ €) est proportionnel à la distance ajoutée.
- **Températures** : $F = 1{,}8\,C + 32$. Passer de $10\,°\text{C}$ à $20\,°\text{C}$ ne double pas la température en degrés Fahrenheit ($50$ puis $68$).
- **Évolution en pourcentage** : augmenter une quantité de $t\,\%$, c'est lui appliquer la fonction **linéaire** $x \mapsto \left(1 + \frac{t}{100}\right)x$ ([[pourcentages-taux-evolution]]).
- **Lien avec les suites** : une suite arithmétique de raison $r$ est la restriction à $\mathbb{N}$ de la fonction affine $x \mapsto u_0 + rx$ ([[suites-arithmetiques-geometriques]]).

## Erreurs classiques

- **« Affine, donc proportionnel »** : appliquer la règle de trois ou le coefficient multiplicateur à une situation $ax + b$ avec $b \neq 0$.
- **Inverser le calcul de la pente**, $\frac{x_2 - x_1}{y_2 - y_1}$, ou mélanger les points : $\frac{y_2 - y_1}{x_1 - x_2}$.
- **Conclure qu'une fonction est affine** à partir de quelques valeurs alignées (tableau ou graphique).
- **Lire l'ordonnée à l'origine** sur un graphique dont l'axe des ordonnées n'est pas tracé en $x = 0$.
- **Confondre fonction, expression et courbe** : la fonction $f$, le nombre $f(x) = ax + b$, la droite d'équation $y = ax + b$. Le rapport du jury 2025 relève encore des confusions entre $f$ et $f(x)$.

## À l'oral

- **Niveaux** : les fonctions linéaires et affines sont introduites au collège (cycle 4, classe de troisième), la fonction linéaire comme modèle de la proportionnalité ; en seconde, on étudie leurs variations et le signe de $ax + b$, et on fait le lien avec les équations de droites.
- **Leçon 20 (proportionnalité et géométrie)** et **leçon 24 (pourcentages)** : la fonction linéaire est l'aboutissement du travail sur la proportionnalité (tableaux, coefficient, graphique : points alignés avec l'origine).
- **Leçons 12 (repérage), 25 (modélisation par équations ou inéquations), 40 (modèles d'évolution)** : modèle affine contre modèle exponentiel (suites arithmétiques et géométriques) ; leçon 05 (statistique à deux variables) : ajustement affine.
- **Développement possible** : caractérisation des fonctions affines par la proportionnalité des accroissements, puis représentation graphique et détermination par deux points, illustrées sur un problème de tarifs.
- **Oral 1 bac+3** : un exercice de collège ou de seconde peut mettre en jeu cette notion ; on attend une distinction nette entre linéaire et affine, des contre-exemples ($x \mapsto x^2$, tarif avec part fixe) et le lien avec la proportionnalité.

## Pour aller plus loin

Les fonctions linéaires de $\mathbb{R}$ dans $\mathbb{R}$ sont exactement les applications linéaires de l'espace vectoriel $\mathbb{R}$ dans lui-même ([[applications-lineaires]]). La tangente en un point est la meilleure approximation affine d'une fonction dérivable ([[tangente-approximation-affine]]).
