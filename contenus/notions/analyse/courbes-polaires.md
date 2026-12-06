---
id: courbes-polaires
titre: "Courbes en coordonnées polaires"
domaine: analyse
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[courbes-parametrees]]"]
ouvre_sur: []
voir_aussi: ["[[complexes-argument]]", "[[reperage]]", "[[fonctions-trigonometriques]]"]
origine: lemme
relecture: a-relire
---

## Définition

Le plan est rapporté à un repère orthonormé direct $(O, \vec\imath, \vec\jmath)$. Pour $\theta \in \mathbb{R}$, on pose
$$
\vec u(\theta) = \cos\theta\,\vec\imath + \sin\theta\,\vec\jmath, \qquad \vec v(\theta) = \vec u\left(\theta + \tfrac\pi2\right) = -\sin\theta\,\vec\imath + \cos\theta\,\vec\jmath.
$$
$(\vec u(\theta), \vec v(\theta))$ est une base orthonormée directe (le **repère mobile**), et $\vec u\,' = \vec v$, $\vec v\,' = -\vec u$.

Soit $I$ un intervalle et $\rho : I \to \mathbb{R}$. La **courbe d'équation polaire** $\rho = \rho(\theta)$ est la courbe paramétrée
$$
M(\theta) = O + \rho(\theta)\,\vec u(\theta), \quad \text{soit} \quad x(\theta) = \rho(\theta)\cos\theta, \ \ y(\theta) = \rho(\theta)\sin\theta, \qquad \theta \in I.
$$
Le réel $\rho(\theta)$ peut être **négatif** : $M(\theta)$ est alors sur la demi-droite d'origine $O$ dirigée par $\vec u(\theta + \pi) = -\vec u(\theta)$. Dans tous les cas, $OM(\theta) = |\rho(\theta)|$. Un même point a une infinité de couples $(\rho,\theta)$ : $(\rho, \theta)$, $(\rho, \theta + 2k\pi)$ et $(-\rho, \theta + \pi)$ donnent le même point.

## Énoncé

Soit $\rho$ de classe $C^1$ sur $I$.

**1. Vecteur vitesse.** $\dfrac{d\overrightarrow{OM}}{d\theta} = \rho'(\theta)\,\vec u(\theta) + \rho(\theta)\,\vec v(\theta)$ et $\left\|\dfrac{d\overrightarrow{OM}}{d\theta}\right\|^2 = \rho(\theta)^2 + \rho'(\theta)^2$. Le point $M(\theta)$ est régulier si et seulement si $(\rho(\theta), \rho'(\theta)) \neq (0,0)$ ; en particulier tout point distinct de $O$ est régulier.

**2. Tangente en un point distinct de $O$.** Si $\rho(\theta) \neq 0$, l'angle $V$ de $\vec u(\theta)$ au vecteur tangent vérifie $\tan V = \dfrac{\rho(\theta)}{\rho'(\theta)}$ si $\rho'(\theta) \neq 0$, et $V = \frac\pi2$ si $\rho'(\theta) = 0$ (tangente perpendiculaire à $(OM)$).

**3. Passage par l'origine.** Si $\rho(\theta_0) = 0$ et $\rho(\theta) \neq 0$ pour $\theta \neq \theta_0$ voisin de $\theta_0$, la courbe admet en $M(\theta_0) = O$ la tangente d'angle polaire $\theta_0$, c'est-à-dire la droite passant par $O$ dirigée par $\vec u(\theta_0)$.

**4. Réduction du domaine d'étude.**

- $\rho(\theta + \pi) = -\rho(\theta)$ : $M(\theta+\pi) = M(\theta)$, un intervalle de longueur $\pi$ suffit à tracer toute la courbe (si $\rho$ est définie sur $\mathbb{R}$).
- $\rho(\theta + \pi) = \rho(\theta)$ : $M(\theta + \pi)$ est le symétrique de $M(\theta)$ par rapport à $O$.
- $\rho(-\theta) = \rho(\theta)$ : symétrie par rapport à l'axe $(Ox)$ ; $\rho(-\theta) = -\rho(\theta)$ : symétrie par rapport à l'axe $(Oy)$.
- $\rho(\theta + T) = \rho(\theta)$ : $M(\theta+T)$ est l'image de $M(\theta)$ par la rotation de centre $O$ et d'angle $T$.

**5. Branche infinie quand $\theta \to \theta_0$ (réel).** Si $|\rho(\theta)| \to +\infty$ quand $\theta \to \theta_0$, la direction asymptotique est celle de $\vec u(\theta_0)$. Dans le repère $(O, \vec u(\theta_0), \vec v(\theta_0))$, $M(\theta)$ a pour ordonnée $Y(\theta) = \rho(\theta)\sin(\theta - \theta_0)$. Si $Y(\theta) \to \ell \in \mathbb{R}$, la droite d'équation $Y = \ell$ dans ce repère est asymptote.

## Hypothèses à vérifier

- **$\rho$ peut être négatif.** Pour $\rho = \cos\theta$ sur $[0,\pi]$, les valeurs $\theta \in \,]\frac\pi2, \pi[$ donnent $\rho < 0$ et tracent la moitié inférieure du cercle : en $\theta = \frac{3\pi}4$, $M = (\frac12, -\frac12)$. Les écarter ferait perdre la moitié de la courbe.
- **La formule $\tan V = \rho/\rho'$ exige $\rho(\theta) \neq 0$.** En $O$, le repère mobile ne dit rien de l'angle avec $(OM)$ ; c'est l'énoncé 3 qui donne la tangente.
- **Énoncé 3 : $\rho$ ne doit pas s'annuler identiquement près de $\theta_0$.** Si $\rho$ est nulle sur tout un intervalle, la courbe reste en $O$ et il n'y a pas de tangente.
- **Symétries et intervalle de définition.** Les réductions supposent que le domaine de $\rho$ est stable par la transformation utilisée ($\theta \mapsto -\theta$, $\theta \mapsto \theta + \pi$…).

## Démonstration

**Énoncé 1.** On dérive le produit $\rho\,\vec u$ : $(\rho\vec u)' = \rho'\vec u + \rho\vec u\,' = \rho'\vec u + \rho\vec v$. Comme $(\vec u, \vec v)$ est orthonormée, la norme au carré vaut $\rho'^2 + \rho^2$.

**Énoncé 2.** Dans la base orthonormée directe $(\vec u(\theta), \vec v(\theta))$, le vecteur tangent a pour coordonnées $(\rho', \rho)$, non nul puisque $\rho \neq 0$. Son angle $V$ avec $\vec u(\theta)$ vérifie $\cos V = \frac{\rho'}{\sqrt{\rho^2+\rho'^2}}$ et $\sin V = \frac{\rho}{\sqrt{\rho^2+\rho'^2}}$, d'où $\tan V = \rho/\rho'$ si $\rho' \neq 0$, et $\cos V = 0$ sinon.

**Énoncé 3.** Pour $\theta \neq \theta_0$ voisin, $M(\theta) \neq O$ et la sécante $(M(\theta_0)M(\theta)) = (OM(\theta))$ est la droite dirigée par $\vec u(\theta)$. Quand $\theta \to \theta_0$, sa direction tend vers celle de $\vec u(\theta_0)$ : c'est la tangente, définie comme limite des sécantes. Si de plus $\rho'(\theta_0) \neq 0$, on le retrouve avec l'énoncé 1 : le vecteur vitesse vaut $\rho'(\theta_0)\vec u(\theta_0) \neq \vec 0$.

**Énoncé 4.** Comme $\vec u(\theta + \pi) = -\vec u(\theta)$, $\rho(\theta+\pi)\vec u(\theta+\pi) = \rho(\theta)\vec u(\theta)$ dans le premier cas, et $= -\rho(\theta)\vec u(\theta)$ dans le deuxième. Si $\rho(-\theta) = \rho(\theta)$ : $x(-\theta) = x(\theta)$ et $y(-\theta) = -y(\theta)$. Si $\rho(-\theta) = -\rho(\theta)$ : $x(-\theta) = -x(\theta)$ et $y(-\theta) = y(\theta)$. Enfin $\vec u(\theta + T)$ est l'image de $\vec u(\theta)$ par la rotation vectorielle d'angle $T$.

**Énoncé 5.** $\vec u(\theta) = \cos(\theta - \theta_0)\vec u(\theta_0) + \sin(\theta - \theta_0)\vec v(\theta_0)$, donc $M(\theta)$ a pour coordonnées $X = \rho\cos(\theta - \theta_0)$, $Y = \rho\sin(\theta-\theta_0)$ dans le repère tourné ; $|X| \to +\infty$ et $Y \to \ell$.

## Exemples et contre-exemples

- **Cercle passant par $O$.** $\rho = \cos\theta$ : $x^2 + y^2 = \rho^2 = \rho\cos\theta = x$, c'est le cercle de centre $(\frac12, 0)$ et de rayon $\frac12$. Comme $\rho(\theta+\pi) = -\rho(\theta)$, il est parcouru une fois pour $\theta \in [0,\pi]$, deux fois pour $\theta \in [0, 2\pi]$. En $\theta = \frac\pi2$, $\rho = 0$ : tangente en $O$ dirigée par $\vec u(\frac\pi2) = \vec\jmath$, c'est l'axe $(Oy)$.
- **Cardioïde.** $\rho = a(1+\cos\theta)$, $a > 0$. $\rho$ est $2\pi$-périodique et paire : on étudie $[0,\pi]$ puis on symétrise par rapport à $(Ox)$. Avec $1 + \cos\theta = 2\cos^2\frac\theta2$ et $\sin\theta = 2\sin\frac\theta2\cos\frac\theta2$, pour $\theta \in \,]0,\pi[$, $\tan V = \dfrac{\rho}{\rho'} = -\dfrac{\cos(\theta/2)}{\sin(\theta/2)} = \tan\left(\dfrac\theta2 + \dfrac\pi2\right)$, donc $V \equiv \frac\theta2 + \frac\pi2 \pmod \pi$. En $\theta = \pi$, $\rho = 0$ : tangente en $O$ dirigée par $\vec u(\pi)$, l'axe $(Ox)$. Pour $\theta$ voisin de $\pi$, $x(\theta) = \rho(\theta)\cos\theta < 0$ et $y(\theta)$ change de signe avec $\theta - \pi$ : les deux arcs arrivent en $O$ du même côté, c'est un point de rebroussement.
- **Asymptote.** Spirale hyperbolique $\rho = \frac1\theta$ sur $]0,+\infty[$. Quand $\theta \to 0^+$, $\rho \to +\infty$, $\theta_0 = 0$ et $Y = \frac{\sin\theta}{\theta} \to 1$ : la droite $y = 1$ est asymptote. Quand $\theta \to +\infty$, $\rho \to 0$ : la courbe s'enroule autour de $O$.
- **Droites et cercles.** $\rho = R$ : cercle de centre $O$ et de rayon $R$. $\rho = \dfrac{d}{\cos(\theta - \varphi)}$ ($d \neq 0$, $\theta - \varphi \in \,]-\frac\pi2,\frac\pi2[$) : droite à distance $|d|$ de $O$, perpendiculaire à $\vec u(\varphi)$, d'équation $x\cos\varphi + y\sin\varphi = d$.

## Erreurs classiques

- **Écarter les $\theta$ pour lesquels $\rho(\theta) < 0$**, en pensant que $\rho$ est une distance : $OM = |\rho|$, et le point existe bel et bien.
- **Inverser la formule** : écrire $\tan V = \rho'/\rho$. Contrôle sur le cercle $\rho = R$ : $\rho' = 0$, la tangente est perpendiculaire au rayon, $V = \frac\pi2$.
- **Se tromper de symétrie** : $\rho(-\theta) = -\rho(\theta)$ donne une symétrie par rapport à $(Oy)$, pas par rapport à $O$.
- **Chercher les points d'intersection de deux courbes polaires en résolvant seulement $\rho_1(\theta) = \rho_2(\theta)$** : on oublie les points obtenus avec $(\rho, \theta)$ pour l'une et $(-\rho, \theta + \pi)$ pour l'autre, et le point $O$, atteint pour des valeurs de $\theta$ différentes.
- **Parcourir deux fois la courbe** (sur $[0,2\pi]$ quand $\rho(\theta+\pi) = -\rho(\theta)$), ce qui fausse ensuite un calcul de longueur ou d'aire.

## À l'oral

- **Bac+5.** Les coordonnées polaires relèvent de la **leçon 12** (repérage) et rejoignent la forme trigonométrique $z = r\mathrm{e}^{\mathrm{i}\theta}$ des **leçons 09 et 10** (nombres complexes) ; attention, au lycée le module $r$ est positif, contrairement à $\rho$ ici. La **leçon 43** (approche historique) peut évoquer la spirale d'Archimède $\rho = a\theta$ ou la spirale logarithmique étudiée par Jacques Bernoulli ; la **leçon 44**, les orbites des planètes, qui sont des coniques d'équation polaire $\rho = \frac{p}{1 + e\cos\theta}$ avec le Soleil au foyer.
- **Oral 1 bac+3** : sur une courbe comme la cardioïde, on attend la réduction du domaine par symétries, la tangente en un point courant (repère mobile) et en $O$, et un tracé soigné.

## Pour aller plus loin

Si $\rho \geq 0$, l'aire du domaine balayé par le segment $[OM(\theta)]$ pour $\theta \in [\alpha, \beta]$ (avec $\beta - \alpha \leq 2\pi$) vaut $\frac12\int_\alpha^\beta \rho(\theta)^2\,d\theta$ ; pour la cardioïde, on trouve $\frac{3\pi a^2}{2}$. La longueur d'un arc en polaires est traitée dans [[longueur-arc]].
