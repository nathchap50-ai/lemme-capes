---
id: regularite-limite-uniforme
titre: "Limite uniforme : continuité et intégration"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[convergence-simple-uniforme]]", "[[continuite]]", "[[integrale-segment]]"]
ouvre_sur: ["[[derivation-suites-fonctions]]"]
voir_aussi: ["[[series-de-fonctions]]", "[[inegalites-integrales-valeur-moyenne]]"]
origine: lemme
relecture: a-relire
---

# Limite uniforme : continuité et intégration

## Énoncé

Dans toute la fiche, $I$ est un intervalle de $\mathbb{R}$, $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, et $(f_n)$ est une suite de fonctions de $I$ dans $\mathbb{K}$.

**Continuité.** Soit $a \in I$. Si chaque $f_n$ est continue en $a$ et si $(f_n)$ converge uniformément vers $f$ sur $I$, alors $f$ est continue en $a$. En particulier, une limite uniforme sur $I$ de fonctions continues sur $I$ est continue sur $I$.

Comme la continuité est une propriété locale, il suffit que la convergence soit uniforme **sur tout segment inclus dans $I$** pour conclure que $f$ est continue sur $I$.

**Double limite.** Soit $a$ un point de $I$ ou une extrémité de $I$ (éventuellement $\pm\infty$). Si $(f_n)$ converge uniformément vers $f$ sur $I$ et si, pour tout $n$, $f_n(x)$ a une limite finie $\ell_n$ quand $x$ tend vers $a$, alors la suite $(\ell_n)$ converge vers un réel (ou complexe) $\ell$ et $f(x) \to \ell$ quand $x \to a$ :
$$
\lim_{x \to a} \lim_{n \to +\infty} f_n(x) = \lim_{n \to +\infty} \lim_{x \to a} f_n(x).
$$

**Intégration sur un segment.** Soit $a < b$ deux réels. Si les $f_n$ sont continues sur $[a,b]$ et si $(f_n)$ converge uniformément vers $f$ sur $[a,b]$, alors $f$ est continue sur $[a,b]$ et
$$
\int_a^b f_n(t)\,\mathrm{d}t \xrightarrow[n \to +\infty]{} \int_a^b f(t)\,\mathrm{d}t.
$$

**Primitives.** Soit $x_0 \in I$. Si les $f_n$ sont continues sur $I$ et si $(f_n)$ converge uniformément vers $f$ sur tout segment de $I$, alors les primitives $F_n : x \mapsto \int_{x_0}^x f_n(t)\,\mathrm{d}t$ convergent, uniformément sur tout segment de $I$, vers $F : x \mapsto \int_{x_0}^x f(t)\,\mathrm{d}t$.

## Hypothèses à vérifier

- **Uniforme, pas seulement simple (continuité).** $f_n(x) = x^n$ est continue sur $[0,1]$ ; la limite simple vaut $0$ sur $[0,1[$ et $1$ en $1$ : elle n'est pas continue en $1$.
- **Uniforme, pas seulement simple (intégrale).** $f_n(x) = n^2 x (1-x)^n$ sur $[0,1]$ tend simplement vers $0$ ($f_n(0) = f_n(1) = 0$ et, pour $0 < x < 1$, $n^2 (1-x)^n \to 0$ par croissances comparées), mais, avec $u = 1 - x$, $\int_0^1 f_n(x)\,\mathrm{d}x = n^2 \int_0^1 (1-u)\,u^n\,\mathrm{d}u = n^2\left(\frac{1}{n+1} - \frac{1}{n+2}\right) = \frac{n^2}{(n+1)(n+2)}$, qui tend vers $1$.
- **Un segment, pas un intervalle quelconque.** Sur $[0, +\infty[$, $f_n(x) = \frac1n e^{-x/n}$ converge uniformément vers $0$ ($\|f_n\|_\infty = \frac1n$), et pourtant $\int_0^{+\infty} f_n(x)\,\mathrm{d}x = 1$ pour tout $n \geq 1$. L'inégalité $\left|\int_a^b (f_n - f)\right| \leq (b-a)\|f_n - f\|_\infty$ demande une longueur finie.
- **Condition suffisante, pas nécessaire.** $\int_0^1 x^n\,\mathrm{d}x = \frac{1}{n+1} \to 0 = \int_0^1 f$, sans convergence uniforme sur $[0,1]$.

## Démonstration

**Continuité (argument des trois epsilons).** Soit $\varepsilon > 0$. Par convergence uniforme, on fixe $n$ tel que $\|f_n - f\|_{\infty, I} \leq \varepsilon$. Comme $f_n$ est continue en $a$, il existe $\eta > 0$ tel que $|f_n(x) - f_n(a)| \leq \varepsilon$ pour $x \in I$, $|x - a| \leq \eta$. Pour ces $x$ :
$$
|f(x) - f(a)| \leq |f(x) - f_n(x)| + |f_n(x) - f_n(a)| + |f_n(a) - f(a)| \leq 3\varepsilon.
$$
Le point décisif est le choix d'**un seul** $n$ qui contrôle $f - f_n$ en $x$ et en $a$ simultanément : la convergence simple ne le permet pas, le rang dépendant du point.

**Double limite (esquisse).** Soit $\varepsilon > 0$ et $N$ tel que $|f_p(x) - f_q(x)| \leq \varepsilon$ pour $p, q \geq N$ et $x \in I$ (critère de Cauchy uniforme, voir [[convergence-simple-uniforme]]). En faisant tendre $x$ vers $a$ : $|\ell_p - \ell_q| \leq \varepsilon$, donc $(\ell_n)$ est de Cauchy et converge vers un $\ell$. On conclut par un argument des trois epsilons sur $|f(x) - \ell| \leq |f(x) - f_n(x)| + |f_n(x) - \ell_n| + |\ell_n - \ell|$.

**Intégration.** $f$ est continue par le premier point, donc intégrable sur $[a,b]$, et par l'inégalité triangulaire intégrale ([[inegalites-integrales-valeur-moyenne]]) :
$$
\left| \int_a^b f_n - \int_a^b f \right| \leq \int_a^b |f_n - f| \leq (b - a)\,\|f_n - f\|_{\infty, [a,b]} \to 0.
$$

**Primitives.** Si $[c,d]$ est un segment de $I$ contenant $x_0$, pour $x \in [c,d]$ : $|F_n(x) - F(x)| \leq |x - x_0|\,\|f_n - f\|_{\infty,[c,d]} \leq (d - c)\,\|f_n - f\|_{\infty,[c,d]}$, majorant indépendant de $x$. Tout segment de $I$ est contenu dans un segment de $I$ contenant $x_0$.

## Exemples et contre-exemples

- **Prouver qu'une convergence n'est pas uniforme.** Les $f_n : x \mapsto x^n$ sont continues sur $[0,1]$ et leur limite simple ne l'est pas : la convergence ne peut pas être uniforme sur $[0,1]$. C'est la contraposée du théorème de continuité, souvent l'argument le plus rapide.
- **Une limite d'intégrales.** $f_n(x) = n \sin\frac{x}{n}$ converge uniformément vers $x \mapsto x$ sur $[0,1]$ : par l'inégalité $|\sin u - u| \leq \frac{|u|^3}{6}$, $|f_n(x) - x| \leq \frac{x^3}{6n^2} \leq \frac{1}{6n^2}$. Donc $\int_0^1 n \sin\frac{x}{n}\,\mathrm{d}x \to \frac12$, ce que confirme le calcul direct $n^2\left(1 - \cos\frac1n\right) \to \frac12$.
- **Limite continue sans convergence uniforme.** $f_n(x) = nx\,e^{-nx}$ sur $[0, +\infty[$ a une limite simple nulle, donc continue, mais $f_n\!\left(\frac1n\right) = e^{-1}$. La continuité de la limite ne prouve pas l'uniformité.
- **Un exemple d'Abel (1826).** La série $\sum_{n \geq 1} (-1)^{n+1} \frac{\sin(nx)}{n}$ converge pour tout réel $x$, ses termes sont continus, et sa somme vaut $\frac{x}{2}$ sur $]-\pi, \pi[$ et $0$ en $\pi$ : elle est discontinue en $\pi$. La convergence n'est donc pas uniforme au voisinage de $\pi$.

## Erreurs classiques

- **« Les $f_n$ sont continues, donc la limite aussi. »** C'est l'énoncé que Cauchy croyait démontré en 1821 ; il faut la convergence uniforme (au moins sur tout segment).
- **Échanger limite et intégrale avec la seule convergence simple.** L'exemple $n^2 x(1-x)^n$ montre que la limite des intégrales peut différer de l'intégrale de la limite.
- **Appliquer le théorème d'intégration sur un intervalle non borné.** Il est énoncé sur un segment.
- **Croire la convergence uniforme nécessaire.** Pour $\int_0^1 \frac{t^n}{1+t^2}\,\mathrm{d}t$, un simple encadrement par $\frac{1}{n+1}$ suffit, sans aucune convergence uniforme.
- **Conclure « limite continue, donc convergence uniforme ».** Le théorème ne se renverse pas.

## À l'oral

La notion n'est pas au programme du lycée, mais elle éclaire plusieurs leçons bac+5 :

- **Leçons 37 et 38 (intégrales, calculs approchés)** : les suites d'intégrales $I_n = \int_0^1 f_n$ sont fréquentes en terminale. On y calcule la limite par encadrement, ce qui évite le théorème ; savoir pourquoi « passer à la limite sous l'intégrale » n'est pas automatique permet de répondre au jury.
- **Leçon 30 (limites de fonctions)** : l'interversion de deux limites n'est pas toujours légitime ; $\lim_{x \to 1^-} \lim_n x^n = 0$ alors que $\lim_n \lim_{x \to 1^-} x^n = 1$.
- **Leçon 43 (approche historique)** : l'erreur de Cauchy et le contre-exemple d'Abel sont un bon support pour parler de l'évolution de la rigueur en analyse.

**Oral 1 bac+3.** Énoncer les théorèmes avec leurs hypothèses exactes (fonctions continues, convergence uniforme, segment), démontrer la continuité par les trois epsilons, donner $x^n$ et $n^2x(1-x)^n$ comme contre-exemples.

## Pour aller plus loin

Le théorème de Dini donne une réciproque partielle : sur un segment, une suite **croissante** (ou décroissante) de fonctions continues qui converge simplement vers une fonction **continue** converge uniformément. Le théorème de convergence dominée (intégrale de Lebesgue) remplace la convergence uniforme par une domination, ce qui traite aussi les intervalles non bornés.
