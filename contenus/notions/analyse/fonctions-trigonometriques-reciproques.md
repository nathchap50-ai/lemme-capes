---
id: fonctions-trigonometriques-reciproques
titre: "Fonctions trigonométriques réciproques"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[fonctions-trigonometriques]]", "[[derivee-reciproque]]"]
ouvre_sur: ["[[primitives-fractions-rationnelles]]"]
voir_aussi: ["[[theoreme-bijection]]", "[[primitives-usuelles]]", "[[fonctions-hyperboliques]]"]
origine: lemme
relecture: a-relire
---

## Définition

Les fonctions $\sin$, $\cos$, $\tan$ ne sont pas injectives ; on les **restreint** à un intervalle où elles sont continues et strictement monotones, puis on applique le [[theoreme-bijection]].

- $\sin$ est continue et strictement croissante sur $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, à valeurs dans $[-1, 1]$. Sa réciproque est $\arcsin : [-1, 1] \to \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. Pour $y \in [-1,1]$, $\arcsin y$ est **l'unique** $x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ tel que $\sin x = y$.
- $\cos$ est continue et strictement décroissante sur $[0, \pi]$, à valeurs dans $[-1, 1]$. Sa réciproque est $\arccos : [-1, 1] \to [0, \pi]$.
- $\tan$ est continue et strictement croissante sur $\left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$, de limites $\mp\infty$ aux bornes. Sa réciproque est $\arctan : \mathbb{R} \to \left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$.

## Énoncé

**Compositions.** $\sin(\arcsin y) = y$ pour tout $y \in [-1,1]$, mais $\arcsin(\sin x) = x$ **seulement** pour $x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. De même $\arccos(\cos x) = x$ seulement pour $x \in [0, \pi]$, et $\arctan(\tan x) = x$ seulement pour $x \in \left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$.

**Valeurs croisées.** Pour $y \in [-1, 1]$ : $\cos(\arcsin y) = \sin(\arccos y) = \sqrt{1 - y^2}$.

**Relations.** $\arcsin$ et $\arctan$ sont impaires ; $\arccos(-y) = \pi - \arccos y$ ; $\arcsin y + \arccos y = \frac{\pi}{2}$ pour $y \in [-1, 1]$ ; pour $x \neq 0$, $\arctan x + \arctan\frac1x = \frac{\pi}{2}$ si $x > 0$ et $-\frac{\pi}{2}$ si $x < 0$.

**Dérivées.**
$$
\arcsin'(y) = \frac{1}{\sqrt{1 - y^2}}, \quad \arccos'(y) = -\frac{1}{\sqrt{1 - y^2}} \quad (y \in \,]-1, 1[), \qquad \arctan'(y) = \frac{1}{1 + y^2} \quad (y \in \mathbb{R}).
$$
$\arcsin$ et $\arccos$ ne sont **pas** dérivables en $\pm 1$ (tangentes verticales). $\lim_{\pm\infty} \arctan = \pm\frac{\pi}{2}$.

## Hypothèses à vérifier

- **L'intervalle de restriction.** $\arcsin\left(\sin\frac{3\pi}{4}\right) = \arcsin\frac{\sqrt2}{2} = \frac{\pi}{4} \neq \frac{3\pi}{4}$.
- **Dérivabilité aux bornes.** Le théorème de dérivation d'une réciproque exige $\sin'(x) = \cos x \neq 0$ ; en $x = \pm\frac{\pi}{2}$, $\cos x = 0$. Effectivement, $\frac{\arcsin y - \frac{\pi}{2}}{y - 1} \to +\infty$ quand $y \to 1^-$ : avec $y = \sin x$, ce quotient vaut $\frac{x - \frac{\pi}{2}}{\sin x - 1}$, qui est l'inverse d'un taux d'accroissement de $\sin$ tendant vers $\cos\frac{\pi}{2} = 0$ par valeurs positives.
- **Formule d'addition de $\arctan$.** $\arctan a + \arctan b = \arctan\frac{a+b}{1-ab}$ n'est vraie que si $ab < 1$. Pour $a = b = 2$, le membre de gauche vaut $2\arctan 2 > 2\arctan 1 = \frac{\pi}{2}$, alors qu'un arctangente est dans $\left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$.
- **Réunion d'intervalles.** $x \mapsto \arctan x + \arctan\frac1x$ a une dérivée nulle sur $\mathbb{R}^*$ sans être constante.

## Démonstration

**Existence.** Théorème de la bijection appliqué aux restrictions ci-dessus.

**Valeurs croisées.** Pour $y \in [-1, 1]$, $x = \arcsin y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, donc $\cos x \geq 0$ et $\cos x = \sqrt{1 - \sin^2 x} = \sqrt{1 - y^2}$.

**Dérivée de $\arcsin$.** $\sin$ est dérivable sur $\left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$ et sa dérivée $\cos$ ne s'y annule pas. D'après [[derivee-reciproque]], $\arcsin$ est dérivable sur $]-1, 1[$ et
$$
\arcsin'(y) = \frac{1}{\cos(\arcsin y)} = \frac{1}{\sqrt{1 - y^2}}.
$$

**Dérivée de $\arctan$.** $\tan' = 1 + \tan^2$ ne s'annule pas, donc $\arctan'(y) = \frac{1}{1 + \tan^2(\arctan y)} = \frac{1}{1 + y^2}$.

**$\arcsin + \arccos = \frac{\pi}{2}$.** La somme a une dérivée nulle sur l'intervalle $]-1, 1[$, donc y est constante, égale à sa valeur en $0$ : $0 + \frac{\pi}{2}$. Par continuité, l'égalité s'étend à $[-1, 1]$. (Autre preuve : $\frac{\pi}{2} - \arccos y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ et son sinus vaut $\cos(\arccos y) = y$.)

## Exemples et contre-exemples

- $\arctan 1 = \frac{\pi}{4}$, $\arcsin\frac12 = \frac{\pi}{6}$, $\arccos\left(-\frac12\right) = \frac{2\pi}{3}$, $\arcsin(-1) = -\frac{\pi}{2}$.
- $\arccos\left(\cos\frac{7\pi}{5}\right) = \frac{3\pi}{5}$, car $\cos\frac{7\pi}{5} = \cos\left(2\pi - \frac{7\pi}{5}\right)$ et $\frac{3\pi}{5} \in [0, \pi]$.
- **Primitives** : $\int_0^1 \frac{\mathrm{d}x}{1 + x^2} = \frac{\pi}{4}$ ; pour $a > 0$, une primitive de $\frac{1}{a^2 + x^2}$ sur $\mathbb{R}$ est $\frac1a \arctan\frac xa$.
- **Graphe de $x \mapsto \arcsin(\sin x)$** : fonction $2\pi$-périodique, impaire, « en dents de scie », égale à $x$ sur $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ et à $\pi - x$ sur $\left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$.

## Erreurs classiques

- **« $\arcsin(\sin x) = x$ pour tout $x$ »**, de même pour $\arccos$ et $\arctan$.
- **Confondre $\arcsin$ et $\frac{1}{\sin}$**, d'autant que les calculatrices notent la touche $\sin^{-1}$.
- **Donner à $\arccos$ des valeurs dans $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$** : $\arccos$ est à valeurs dans $[0, \pi]$.
- **Affirmer que $\arcsin$ est dérivable sur $[-1, 1]$.**
- **Utiliser la formule d'addition de $\arctan$ sans vérifier $ab < 1$.**

## À l'oral

Les trois fonctions $\arcsin$, $\arccos$, $\arctan$ sont **hors programme du lycée** : elles ne font pas l'objet d'une leçon. Elles restent utiles pour le recul.

- **Leçon 11 (trigonométrie)** : la touche $\sin^{-1}$ de la calculatrice renvoie $\arcsin$, donc **une seule** mesure, dans $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ ; c'est l'occasion d'expliquer pourquoi l'équation $\sin x = 0{,}3$ a deux familles de solutions.
- **Leçons 37-38 (intégrales, calculs approchés)** : $\pi = 4\int_0^1 \frac{\mathrm{d}x}{1+x^2}$, méthodes des rectangles ou des trapèzes pour approcher $\pi$ ; leçon 43 (histoire du calcul de $\pi$ : série de Leibniz-Gregory, formule de Machin).
- **Oral 1 bac+3** : comme notion mise en jeu, on attend la construction par restriction, la dérivée avec la condition $y \neq \pm 1$, et le contre-exemple $\arcsin(\sin x) \neq x$.

## Pour aller plus loin

Formule de Machin : $\frac{\pi}{4} = 4\arctan\frac15 - \arctan\frac{1}{239}$ ; avec le développement $\arctan x = \sum_{n \geq 0} \frac{(-1)^n x^{2n+1}}{2n+1}$ pour $|x| \leq 1$, elle a longtemps servi au calcul des décimales de $\pi$.
