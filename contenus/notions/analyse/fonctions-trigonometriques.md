---
id: fonctions-trigonometriques
titre: "Fonctions trigonométriques"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[derivabilite]]"]
ouvre_sur: ["[[fonctions-trigonometriques-reciproques]]", "[[dl-usuels]]"]
voir_aussi: ["[[trigonometrie-par-les-complexes]]", "[[exponentielle-complexe]]", "[[inegalites-convexite]]", "[[fonctions-hyperboliques]]"]
origine: lemme
relecture: a-relire
---

## Définition

**Au lycée.** On enroule la droite réelle sur le cercle trigonométrique (centre $O$, rayon $1$, sens direct) à partir du point $I(1, 0)$ : au réel $x$ correspond un point $M(x)$, tel que l'arc orienté $\overset{\frown}{IM}$ mesure $x$ (en radians). On pose $\cos x$ et $\sin x$ égaux à l'abscisse et à l'ordonnée de $M(x)$.

**Tangente.** Pour $x \notin \frac{\pi}{2} + \pi\mathbb{Z}$, $\tan x = \dfrac{\sin x}{\cos x}$.

**En licence**, on peut définir $\cos$ et $\sin$ sans géométrie : par les séries entières $\cos x = \sum_{n \geq 0} \frac{(-1)^n x^{2n}}{(2n)!}$, $\sin x = \sum_{n \geq 0} \frac{(-1)^n x^{2n+1}}{(2n+1)!}$, c'est-à-dire $\cos x = \mathrm{Re}(e^{ix})$, $\sin x = \mathrm{Im}(e^{ix})$ ; ou comme solutions de $y'' = -y$ avec conditions initiales ($\cos$ : $y(0) = 1$, $y'(0) = 0$ ; $\sin$ : $y(0) = 0$, $y'(0) = 1$). Le nombre $\pi$ est alors défini comme le double du plus petit zéro strictement positif de $\cos$.

## Énoncé

- $\cos$ et $\sin$ sont définies sur $\mathbb{R}$, $2\pi$-périodiques ; $\cos$ est paire, $\sin$ impaire ; $\cos^2 x + \sin^2 x = 1$.
- $\tan$ est définie sur $D = \mathbb{R} \setminus \left(\frac{\pi}{2} + \pi\mathbb{Z}\right)$, impaire, $\pi$-périodique.
- **Dérivées** (variable en radians) : $\sin' = \cos$, $\cos' = -\sin$, et sur $D$ : $\tan' = 1 + \tan^2 = \dfrac{1}{\cos^2}$.
- **Limite fondamentale** : $\displaystyle \lim_{x \to 0} \frac{\sin x}{x} = 1$ ; et $\displaystyle \lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac12$.
- **Équations** : pour $a, b$ réels,
  $$
  \cos a = \cos b \iff a \equiv b \ [2\pi] \text{ ou } a \equiv -b \ [2\pi], \qquad \sin a = \sin b \iff a \equiv b \ [2\pi] \text{ ou } a \equiv \pi - b \ [2\pi],
  $$
  et, pour $a, b \in D$, $\tan a = \tan b \iff a \equiv b \ [\pi]$.

## Hypothèses à vérifier

- **Radians.** Toutes les formules de dérivation et la limite $\frac{\sin x}{x} \to 1$ supposent $x$ en radians. La fonction « sinus en degrés » $s(x) = \sin\left(\frac{\pi x}{180}\right)$ a pour dérivée $\frac{\pi}{180}\cos\left(\frac{\pi x}{180}\right)$.
- **Domaine de $\tan$** : $\tan$ est croissante sur chaque intervalle $\left]-\frac{\pi}{2} + k\pi, \frac{\pi}{2} + k\pi\right[$, mais pas sur $D$ : $\tan\frac{\pi}{4} = 1 > \tan\frac{3\pi}{4} = -1$.
- **Limite en $0$ seulement.** $\frac{\sin x}{x} \to 0$ en $+\infty$ (numérateur borné), pas $1$.
- **Périodicité d'une somme ou d'une composée.** $x \mapsto \sin(x^2)$ n'est pas périodique ; $f : x \mapsto \cos x + \cos(\sqrt2 x)$ non plus : $f(x) = 2$ impose $x \in 2\pi\mathbb{Z}$ et $\sqrt2 x \in 2\pi\mathbb{Z}$, donc $x = 0$ ($\sqrt2$ irrationnel) ; une période $T > 0$ donnerait $f(T) = f(0) = 2$.

## Démonstration

**Encadrement géométrique.** Pour $0 < x < \frac{\pi}{2}$, on compare trois aires dans le quart de disque : triangle $OIM$ ($\frac{\sin x}{2}$), secteur angulaire $OIM$ ($\frac{x}{2}$), triangle $OIT$ où $T$ est le point de la tangente en $I$ sur la demi-droite $[OM)$ ($\frac{\tan x}{2}$). D'où
$$
\sin x < x < \tan x \qquad \left(0 < x < \tfrac{\pi}{2}\right).
$$
(L'aire du secteur est admise au lycée ; en licence, l'inégalité se démontre par l'analyse.)

**Limite.** On en déduit $\cos x < \frac{\sin x}{x} < 1$ sur $\left]0, \frac{\pi}{2}\right[$, puis sur $\left]-\frac{\pi}{2}, 0\right[$ par parité. Comme $\cos$ est continue en $0$ avec $\cos 0 = 1$, le théorème des gendarmes ([[comparaison-gendarmes]]) donne $\frac{\sin x}{x} \to 1$.

**Dérivée de $\sin$.** Pour $a$ réel et $h \neq 0$, la formule d'addition donne
$$
\frac{\sin(a+h) - \sin a}{h} = \cos a \cdot \frac{\sin h}{h} + \sin a \cdot \frac{\cos h - 1}{h},
$$
et $\frac{\cos h - 1}{h} = -\frac{2\sin^2(h/2)}{h} = -\frac{\sin(h/2)}{h/2} \cdot \sin\frac h2 \to -1 \times 0 = 0$. Donc $\sin'(a) = \cos a$. Puis $\cos x = \sin\left(x + \frac{\pi}{2}\right)$ donne $\cos' = -\sin$, et la dérivée d'un quotient donne $\tan' = \frac{\cos^2 + \sin^2}{\cos^2}$.

## Exemples et contre-exemples

- **Équation $\cos(2x) = \cos x$** sur $\mathbb{R}$ : $2x = x + 2k\pi$ ou $2x = -x + 2k\pi$, soit $x \in 2\pi\mathbb{Z}$ ou $x \in \frac{2\pi}{3}\mathbb{Z}$. Le second ensemble contient le premier : l'ensemble des solutions est $\frac{2\pi}{3}\mathbb{Z}$.
- **Période de $x \mapsto \sin(\omega x)$** ($\omega > 0$) : $\frac{2\pi}{\omega}$.
- **Inégalité $|\sin x| \leq |x|$** pour tout réel $x$ (encadrement ci-dessus, parité, et $|\sin x| \leq 1 < |x|$ pour $|x| > 1$).
- **Nombre de solutions.** Pour $n \in \mathbb{N}^*$, l'équation $\cos(nx) = 1$ a exactement $n$ solutions dans $]-\pi, \pi]$ : les $\frac{2k\pi}{n}$ avec $-\frac n2 < k \leq \frac n2$.

## Erreurs classiques

- **Oublier la seconde famille** dans $\cos a = \cos b$ (le « $-b$ ») ou dans $\sin a = \sin b$ (le « $\pi - b$ »).
- **Compter mal les solutions dans un intervalle semi-ouvert** : c'est l'item 4 du vrai-faux de l'épreuve 1 de 2025 ($\cos(2025x) = 1$ sur $]-\pi, \pi]$).
- **Confondre $\sin^2 x$, $\sin(x^2)$ et $\sin(2x)$.**
- **Dériver en mélangeant degrés et radians**, ou écrire $\tan' = \frac{1}{\sin^2}$.
- **Écrire $\lim_{x \to +\infty} \frac{\sin x}{x} = 1$.**

## À l'oral

- **Leçon 11 (trigonométrie)** : cercle trigonométrique, formules, équations ; les fonctions $\sin$ et $\cos$ (terminale spécialité : parité, périodicité, dérivées, limite de $\frac{\sin x}{x}$). Un développement possible : encadrement géométrique, limite de $\frac{\sin x}{x}$, dérivée de $\sin$.
- **Leçons 32 (dérivée) et 30 (limites)** : $\frac{\sin x}{x} \to 1$ est le nombre dérivé de $\sin$ en $0$ ; attention au cercle vicieux si on l'obtient par la dérivée elle-même.
- **Leçons 9-10 (complexes), 44 (autres disciplines)** : formules d'Euler, oscillations, signaux périodiques.
- **Oral 1 bac+3** : sache dire comment $\cos$ et $\sin$ sont définies dans ton exposé, et comment tu obtiens leurs dérivées sans tourner en rond.

## Pour aller plus loin

L'encadrement $\sin x < x < \tan x$ repose sur une notion d'aire (ou de longueur d'arc) ; c'est pourquoi les cours de licence préfèrent la définition par l'exponentielle complexe ([[exponentielle-complexe]]) puis définissent $\pi$ analytiquement.
