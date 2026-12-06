---
id: derivabilite
titre: "Nombre dérivé et dérivabilité"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[continuite]]"]
ouvre_sur: ["[[tangente-approximation-affine]]", "[[operations-derivees]]", "[[extremum-local]]", "[[fonctions-valeurs-complexes]]", "[[fonctions-trigonometriques]]", "[[theoreme-fondamental-analyse]]", "[[derivees-partielles-gradient]]", "[[courbes-parametrees]]"]
voir_aussi: ["[[limite-fonction]]", "[[limite-de-la-derivee]]", "[[sens-de-variation-derivee]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $I$ un intervalle de $\mathbb{R}$ non réduit à un point, $f : I \to \mathbb{R}$ et $a \in I$. Le **taux d'accroissement** de $f$ en $a$ est la fonction
$$
\tau_a : x \mapsto \frac{f(x) - f(a)}{x - a}, \qquad x \in I \setminus \{a\}.
$$
On dit que $f$ est **dérivable en $a$** si $\tau_a$ admet une **limite finie** en $a$ ; cette limite est le **nombre dérivé** de $f$ en $a$, noté $f'(a)$ :
$$
f'(a) = \lim_{\substack{x \to a \\ x \neq a}} \frac{f(x) - f(a)}{x - a} = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}.
$$
Forme équivalente (développement limité à l'ordre 1) : $f$ est dérivable en $a$ si et seulement s'il existe un réel $\ell$ et une fonction $\varepsilon$ de limite nulle en $0$ tels que $f(a+h) = f(a) + \ell h + h\,\varepsilon(h)$ ; alors $\ell = f'(a)$.

**Dérivées à gauche et à droite.** $f$ est dérivable à droite en $a$ si $\tau_a$ a une limite finie en $a^+$, notée $f'_d(a)$ (de même à gauche). Si $a$ est intérieur à $I$, $f$ est dérivable en $a$ si et seulement si elle y est dérivable à gauche et à droite avec $f'_g(a) = f'_d(a)$.

$f$ est **dérivable sur $I$** si elle l'est en tout point de $I$ ; la **fonction dérivée** est alors $f' : x \mapsto f'(x)$. On distingue le nombre $f'(a)$ de la fonction $f'$.

## Énoncé

**Dérivable implique continue.** Si $f$ est dérivable en $a$, alors $f$ est continue en $a$. La réciproque est fausse.

## Hypothèses à vérifier

- **Une limite finie.** Pour $f = \sqrt{\cdot}$ en $0$ : $\tau_0(x) = \frac{\sqrt x}{x} = \frac{1}{\sqrt x} \to +\infty$. La racine carrée n'est pas dérivable en $0$ ; sa courbe y a une tangente verticale.
- **La même limite des deux côtés.** Pour $f = |\cdot|$ en $0$ : $\tau_0(x) = \frac{|x|}{x}$ vaut $1$ pour $x > 0$ et $-1$ pour $x < 0$. Dérivable à gauche et à droite, pas dérivable en $0$.
- **Une limite tout court.** Pour $f(x) = x \sin\frac1x$ ($x \neq 0$), $f(0) = 0$ : $f$ est continue en $0$ (car $|f(x)| \leq |x|$), mais $\tau_0(x) = \sin\frac1x$ n'a pas de limite en $0$.
- **La continuité est nécessaire, pas suffisante.** Les trois exemples précédents sont continus en $0$ et non dérivables en $0$.

## Démonstration

Pour $x \in I \setminus \{a\}$ :
$$
f(x) - f(a) = \frac{f(x) - f(a)}{x - a} \times (x - a) = \tau_a(x)(x - a).
$$
Si $f$ est dérivable en $a$, $\tau_a(x) \to f'(a)$, qui est **fini**, et $x - a \to 0$ : par produit de limites, $f(x) - f(a) \to f'(a) \times 0 = 0$. Donc $f(x) \to f(a)$ : $f$ est continue en $a$.

Le caractère fini de $f'(a)$ est indispensable : pour $\sqrt{\cdot}$ en $0$, on a une forme $+\infty \times 0$ (qui tend ici vers $0$, car $\sqrt{\cdot}$ est continue, mais l'argument ne s'applique plus).

**Exemple de calcul par la définition.** Pour $f(x) = x^2$ et $a \in \mathbb{R}$ : $\tau_a(x) = \frac{x^2 - a^2}{x - a} = x + a \to 2a$, donc $f'(a) = 2a$.

## Exemples et contre-exemples

- **$x \mapsto x|x|$ est dérivable en $0$.** $\tau_0(x) = \frac{x|x|}{x} = |x| \to 0$, donc $f'(0) = 0$, alors que $|\cdot|$ n'est pas dérivable en $0$. Sur $\mathbb{R}$, $f'(x) = 2|x|$.
- **$x \mapsto x^2 \sin\frac1x$, prolongée par $0$ en $0$.** $|\tau_0(x)| = \left|x \sin\frac1x\right| \leq |x|$, donc $f'(0) = 0$. Pour $x \neq 0$, $f'(x) = 2x\sin\frac1x - \cos\frac1x$ n'a pas de limite en $0$ : $f$ est dérivable sur $\mathbb{R}$ mais $f'$ n'est pas continue en $0$.
- **$x \mapsto \sqrt{x}$** est dérivable sur $]0,+\infty[$, de dérivée $\frac{1}{2\sqrt x}$, et pas en $0$.
- **Une fonction dérivable en un seul point.** $f(x) = x^2$ si $x \in \mathbb{Q}$, $f(x) = 0$ sinon : $|\tau_0(x)| \leq |x|$ donne $f'(0) = 0$, et $f$ n'est continue en aucun autre point, donc n'y est pas dérivable.

## Erreurs classiques

- **« Toute fonction continue est dérivable »** : le rapport du jury de la session 2025 relève cette affirmation fausse ; c'était l'objet d'un vrai-faux (continue en $a$ entraîne-t-il dérivable en $a$ ?).
- **Calculer $f'(a)$ avec la formule de $f'$** là où elle ne s'applique pas : dériver $\sqrt{u}$ ou $|u|$ en un point où $u$ s'annule. Il faut revenir au taux d'accroissement. Le rapport de la session 2026 (bac+5) note que les difficultés de la partie analyse du vrai-faux portaient sur la valeur absolue et la définition du nombre dérivé.
- **Conclure qu'une fonction n'est pas dérivable en $a$ parce que $f'(x)$ n'a pas de limite en $a$** : contre-exemple $x^2 \sin\frac1x$. Le théorème de la [[limite-de-la-derivee]] ne marche que dans un sens.
- **Confondre $f'$ et $f'(a)$**, ou écrire « $f'(x) = 2x$ donc $f'(3) = 2x$ ».
- **Oublier de préciser l'ensemble de dérivabilité** avant d'étudier le signe de $f'$ : le rapport 2026 (bac+5) le signale dans les problèmes d'optimisation.

## À l'oral

**Bac+5.** Leçon 32 (nombre dérivé, fonction dérivée) en premier lieu. En première (spécialité), le nombre dérivé est introduit comme limite du taux de variation, avec une approche intuitive de la limite, et interprété comme coefficient directeur de la tangente. Leçon 44 (applications à d'autres disciplines) : vitesse instantanée comme limite de vitesses moyennes. Leçons 35 (convexité) et 39 (méthode de Newton) l'utilisent. Plan possible : I. Taux de variation et sécantes ; II. Nombre dérivé, tangente ; III. Fonction dérivée et lien avec les variations. Développement possible : « dérivable implique continue », réciproque fausse, avec $|\cdot|$, $\sqrt{\cdot}$ et $x\sin\frac1x$ ; ou les dérivées de $x \mapsto x^n$ et de $x \mapsto \frac1x$ par le taux d'accroissement.

**Bac+3 (oral 1).** Attendus : définition par la limite du taux d'accroissement, forme « développement limité », dérivées à gauche et à droite, preuve de « dérivable implique continue » et contre-exemples à la réciproque, exemple de dérivée non continue.

## Pour aller plus loin

Il existe des fonctions continues sur $\mathbb{R}$ dérivables en aucun point (Weierstrass, 1872), par exemple $x \mapsto \sum_{n \geq 0} \frac{\cos(15^n \pi x)}{2^n}$. Une fonction dérivée, même discontinue, vérifie toujours la propriété des valeurs intermédiaires (théorème de Darboux).
