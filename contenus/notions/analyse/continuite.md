---
id: continuite
titre: "Continuité"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[limite-fonction]]"]
ouvre_sur: ["[[suites-recurrentes]]", "[[theoreme-valeurs-intermediaires]]", "[[bornes-atteintes]]", "[[derivabilite]]", "[[integrale-segment]]", "[[regularite-limite-uniforme]]", "[[fonctions-deux-variables]]"]
voir_aussi: ["[[caracterisation-sequentielle]]", "[[continuite-uniforme]]", "[[limite-fonction]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $f : D \to \mathbb{R}$ et $a \in D$. La fonction $f$ est **continue en $a$** si
$$
\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x \in D,\quad |x - a| \leq \delta \Rightarrow |f(x) - f(a)| \leq \varepsilon ,
$$
c'est-à-dire si $f$ admet une limite en $a$ et si cette limite est $f(a)$ ([[limite-fonction]]). Elle est **continue à gauche** (resp. **à droite**) en $a$ si sa restriction à $D \cap\, ]-\infty, a]$ (resp. $D \cap [a, +\infty[$) est continue en $a$. Elle est **continue sur $D$** si elle est continue en tout point de $D$.

**Prolongement par continuité.** Si $a \notin D$, $a$ adhérent à $D$, et si $f$ admet une limite **finie** $\ell$ en $a$, la fonction $\tilde{f}$ définie sur $D \cup \{a\}$ par $\tilde{f} = f$ sur $D$ et $\tilde{f}(a) = \ell$ est continue en $a$ : c'est le prolongement par continuité de $f$ en $a$.

## Énoncé

1. **Opérations.** Si $f$ et $g$ sont continues en $a$, alors $f + g$, $\lambda f$, $fg$ le sont, ainsi que $\frac{f}{g}$ si $g(a) \neq 0$. Si $f$ est continue en $a$ et $g$ continue en $f(a)$, alors $g \circ f$ est continue en $a$.
2. **Fonctions usuelles.** Polynômes, fractions rationnelles, $\exp$, $\ln$, $\sin$, $\cos$, $\tan$, $\sqrt{\cdot}$, $|\cdot|$ et les fonctions puissances sont continues sur leur ensemble de définition.
3. **Dérivable implique continue.** Si $f$ est dérivable en $a$, elle est continue en $a$. La réciproque est fausse.
4. **Continue à gauche et à droite.** Si $a$ est intérieur à $D$, $f$ est continue en $a$ si et seulement si elle est continue à gauche et à droite en $a$.
5. **Conservation locale du signe.** Si $f$ est continue en $a$ et $f(a) > 0$, il existe $\delta > 0$ tel que $f(x) > 0$ pour tout $x \in D \cap [a - \delta, a + \delta]$.
6. **Caractérisation séquentielle.** $f$ est continue en $a$ si et seulement si, pour toute suite $(x_n)$ de $D$ convergeant vers $a$, $f(x_n) \to f(a)$ ([[caracterisation-sequentielle]]).

Les propriétés globales des fonctions continues sur un intervalle font l'objet d'autres fiches : [[theoreme-valeurs-intermediaires]], [[bornes-atteintes]], [[continuite-uniforme]].

## Hypothèses à vérifier

- **Réciproque du point 3.** $x \mapsto |x|$ est continue en $0$ mais pas dérivable : le taux d'accroissement $\frac{|x|}{x}$ vaut $1$ à droite et $-1$ à gauche. De même $\sqrt{\cdot}$ en $0$, où le taux $\frac{1}{\sqrt{x}}$ tend vers $+\infty$.
- **Les deux côtés dans le point 4.** La partie entière est continue à droite en $1$ ($\lfloor x \rfloor = 1$ sur $[1, 2[$) mais pas à gauche ($\lfloor x \rfloor = 0$ sur $[0, 1[$).
- **Limite finie pour prolonger.** $x \mapsto \frac{1}{x}$ (limite infinie) et $x \mapsto \sin\frac{1}{x}$ (pas de limite) ne se prolongent pas par continuité en $0$ ; $x \mapsto x\sin\frac{1}{x}$ se prolonge par $0$.
- **Continuité en un point et au voisinage.** $g(x) = x$ si $x \in \mathbb{Q}$, $g(x) = 0$ sinon, est continue en $0$ et en aucun autre point. La continuité en $a$ ne donne rien sur les points voisins.
- **Le domaine compte.** $x \mapsto \frac{1}{x}$ est continue sur $\mathbb{R}^*$ (en chaque point de son domaine) ; elle passe pourtant de $-1$ à $1$ sans s'annuler, parce que $\mathbb{R}^*$ n'est pas un intervalle.

## Démonstration

**Point 3.** Pour $x \in D \setminus \{a\}$, $f(x) - f(a) = (x - a) \cdot \frac{f(x) - f(a)}{x - a}$. Le second facteur tend vers $f'(a)$ et le premier vers $0$, donc $f(x) - f(a) \to 0$ quand $x \to a$, $x \neq a$ ; comme $f(a) - f(a) = 0$, on a bien $f(x) \to f(a)$.

**Point 5.** On applique la définition avec $\varepsilon = \frac{f(a)}{2} > 0$ : pour $x \in D$ avec $|x - a| \leq \delta$, $f(x) \geq f(a) - \frac{f(a)}{2} = \frac{f(a)}{2} > 0$.

**Composition (point 1).** Soit $\varepsilon > 0$. Par continuité de $g$ en $f(a)$, il existe $\eta > 0$ tel que $|y - f(a)| \leq \eta \Rightarrow |g(y) - g(f(a))| \leq \varepsilon$. Par continuité de $f$ en $a$, il existe $\delta > 0$ tel que $|x - a| \leq \delta \Rightarrow |f(x) - f(a)| \leq \eta$. Pour un tel $x$, $|g(f(x)) - g(f(a))| \leq \varepsilon$.

**Produit (point 1).** $f(x)g(x) - f(a)g(a) = f(x)\big(g(x) - g(a)\big) + g(a)\big(f(x) - f(a)\big)$, et $f$ est bornée au voisinage de $a$ car elle y a une limite finie.

## Exemples et contre-exemples

- $x \mapsto \frac{\sin x}{x}$ se prolonge par continuité en $0$ par la valeur $1$.
- $x \mapsto x\sin\frac{1}{x}$, prolongée par $0$, est continue en $0$ (car $|x\sin\frac{1}{x}| \leq |x|$) mais pas dérivable en $0$ : son taux d'accroissement est $\sin\frac{1}{x}$, sans limite.
- La partie entière est continue sur $\mathbb{R} \setminus \mathbb{Z}$ et discontinue en chaque entier.
- L'indicatrice de $\mathbb{Q}$ n'est continue en aucun point.
- Si $f : \mathbb{R} \to \mathbb{R}$ est continue et $f(x)^2 = 1$ pour tout $x$, alors $f$ est constante : sinon elle prendrait les valeurs $1$ et $-1$, donc la valeur $0$ par le [[theoreme-valeurs-intermediaires]]. Sans continuité, $f = 2\cdot\mathbf{1}_{\mathbb{Q}} - 1$ vérifie $f^2 = 1$ et n'est pas constante.

## Erreurs classiques

- Croire qu'une fonction continue est dérivable (vrai-faux 2025, question 14 ; le rapport du jury cite cette erreur parmi les « énoncés de propriétés classiques faux »).
- Invoquer la continuité comme un argument magique sans dire où elle sert (rapport du jury bac+3 2026, écrit 2, exercice 2).
- Pour une fonction définie par morceaux, oublier d'étudier le point de raccord, ou n'étudier qu'un côté.
- Confondre « continue sur $\mathbb{R}^*$ » et « continue sur $\mathbb{R}$ », puis appliquer le théorème des valeurs intermédiaires sur un domaine qui n'est pas un intervalle.
- Définir la continuité par « on trace la courbe sans lever le crayon » : c'est une image utile au lycée, pas une définition (la fonction $x \mapsto x\sin\frac{1}{x}$ prolongée par $0$ est continue, mais sa courbe oscille une infinité de fois près de $0$ et y est de longueur infinie).
- Écrire « $f$ continue en $a$ donc $f(a)$ continue ».

## À l'oral

En terminale spécialité, la continuité en un point est définie par une limite, on admet la continuité des fonctions usuelles, on montre (ou on admet) que toute fonction dérivable est continue, et le théorème des valeurs intermédiaires est énoncé pour une fonction continue sur un intervalle.

- **Leçon 31** (théorème des valeurs intermédiaires) : la continuité est l'hypothèse centrale ; les contre-exemples (partie entière, $\frac{1}{x}$ sur $\mathbb{R}^*$) montrent son rôle et celui de l'intervalle. Application parlante : $f$ continue avec $f^2 = 1$ est constante.
- **Leçon 32** (nombre dérivé) : dérivable implique continue, et $|x|$, $\sqrt{x}$ montrent que la réciproque est fausse.
- **Leçon 30** (limites de fonctions) : prolongement par continuité, exemple de $\frac{\sin x}{x}$.
- **Leçon 29** (suites $u_{n+1} = f(u_n)$) : la continuité de $f$ en la limite permet d'identifier cette limite.
- **Développement possible** : « dérivable implique continue » avec les contre-exemples à la réciproque, puis $x\sin\frac{1}{x}$ ; ou l'étude complète d'une fonction définie par morceaux (continuité et dérivabilité au raccord).

À l'oral 1 bac+3, le jury attend la définition en $\varepsilon$-$\delta$, le lien avec la limite, la caractérisation séquentielle et des contre-exemples précis.

## Pour aller plus loin

- Il existe des fonctions continues sur $\mathbb{R}$ dérivables en aucun point (exemple de Weierstrass) : la continuité est beaucoup plus faible que la dérivabilité.
- La continuité uniforme ([[continuite-uniforme]]) demande un $\delta$ indépendant du point ; le théorème de Heine l'assure pour une fonction continue sur un segment.
