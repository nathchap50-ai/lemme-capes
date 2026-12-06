---
id: series-de-fonctions
titre: "Séries de fonctions et convergence normale"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[convergence-simple-uniforme]]", "[[series-absolument-convergentes]]"]
ouvre_sur: ["[[series-entieres-regularite]]"]
voir_aussi: ["[[regularite-limite-uniforme]]", "[[derivation-suites-fonctions]]", "[[series-alternees]]"]
origine: lemme
relecture: a-relire
---

# Séries de fonctions et convergence normale

## Définition

Soit $I$ un intervalle de $\mathbb{R}$, $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$ et $(f_n)_{n \in \mathbb{N}}$ une suite de fonctions de $I$ dans $\mathbb{K}$. La **série de fonctions** $\sum f_n$ est la suite des sommes partielles $S_n = \sum_{k=0}^{n} f_k$.

- $\sum f_n$ **converge simplement** sur $I$ si, pour tout $x \in I$, la série numérique $\sum f_n(x)$ converge. On note alors $S(x) = \sum_{n=0}^{+\infty} f_n(x)$ sa somme et $R_n(x) = \sum_{k=n+1}^{+\infty} f_k(x)$ le reste d'ordre $n$.
- $\sum f_n$ **converge uniformément** sur $I$ si la suite $(S_n)$ converge uniformément sur $I$. De façon équivalente : elle converge simplement et la suite des restes $(R_n)$ converge uniformément vers $0$ sur $I$, c'est-à-dire $\sup_{x \in I} |R_n(x)| \to 0$.
- $\sum f_n$ **converge normalement** sur $I$ si chaque $f_n$ est bornée sur $I$ et si la série numérique $\sum \|f_n\|_{\infty, I}$ converge. En pratique : on trouve une suite $(\alpha_n)$ **indépendante de $x$** telle que $|f_n(x)| \leq \alpha_n$ pour tout $x \in I$ et tout $n$, et $\sum \alpha_n$ converge.

## Énoncé

1. **Normale entraîne uniforme.** Si $\sum f_n$ converge normalement sur $I$, alors elle converge absolument en tout point de $I$ et uniformément sur $I$. Les réciproques sont fausses.
2. **Condition nécessaire.** Si $\sum f_n$ converge uniformément sur $I$, alors $(f_n)$ converge uniformément vers $0$ sur $I$.
3. **Continuité.** Si les $f_n$ sont continues sur $I$ et si $\sum f_n$ converge uniformément sur tout segment de $I$, la somme $S$ est continue sur $I$.
4. **Intégration terme à terme.** Si $a < b$, si les $f_n$ sont continues sur $[a,b]$ et si $\sum f_n$ converge uniformément sur $[a,b]$, alors la série $\sum \int_a^b f_n$ converge et
$$
\int_a^b \sum_{n=0}^{+\infty} f_n(t)\,\mathrm{d}t = \sum_{n=0}^{+\infty} \int_a^b f_n(t)\,\mathrm{d}t.
$$
5. **Dérivation terme à terme.** Si les $f_n$ sont de classe $C^1$ sur $I$, si $\sum f_n$ converge simplement sur $I$ (un point suffit) et si $\sum f_n'$ converge uniformément sur tout segment de $I$, alors $S$ est de classe $C^1$ sur $I$ et $S' = \sum_{n=0}^{+\infty} f_n'$.

## Hypothèses à vérifier

- **Uniforme sans normale.** Sur $[0, +\infty[$, $f_n(x) = \frac{(-1)^n}{n + x}$ ($n \geq 1$). Pour chaque $x$, la suite $\left(\frac{1}{n+x}\right)$ décroît vers $0$ : par le critère des [[series-alternees]], la série converge et $|R_n(x)| \leq \frac{1}{n + 1 + x} \leq \frac{1}{n+1}$. La convergence est donc uniforme. Mais $\|f_n\|_\infty = \frac1n$ et $\sum \frac1n$ diverge : pas de convergence normale.
- **Continuité : la convergence simple ne suffit pas.** $f_n(x) = \frac{x^2}{(1 + x^2)^n}$ sur $\mathbb{R}$. Pour $x \neq 0$, série géométrique de raison $\frac{1}{1+x^2} \in \,]0,1[$ : $S(x) = x^2 \cdot \frac{1}{1 - \frac{1}{1+x^2}} = 1 + x^2$. En $0$, tous les termes sont nuls : $S(0) = 0$. Les $f_n$ sont continues, $S$ ne l'est pas en $0$.
- **Dérivation : la série dérivée peut diverger.** $\sum_{n \geq 1} \frac{\sin(nx)}{n^2}$ converge normalement sur $\mathbb{R}$ (terme majoré par $\frac{1}{n^2}$), sa somme est continue ; mais la série dérivée $\sum \frac{\cos(nx)}{n}$ diverge en $x = 0$.
- **Ne pas confondre normale et « absolue + uniforme ».** Avec des bosses à supports disjoints, $f_n(x) = \frac1n \max(0, 1 - 2|x - n|)$ sur $\mathbb{R}$ ($n \geq 1$), nulle hors de $\left]n - \frac12, n + \frac12\right[$ : en chaque $x$ au plus un terme est non nul, et $0 \leq R_n(x) \leq \frac{1}{n+1}$ : $\sum |f_n| = \sum f_n$ converge uniformément. Pourtant $\|f_n\|_\infty = \frac1n$ : pas de convergence normale.

## Démonstration

**Point 1.** Pour $x \in I$, $|f_n(x)| \leq \|f_n\|_\infty$ : par comparaison de séries à termes positifs, $\sum f_n(x)$ converge absolument, donc converge ([[series-absolument-convergentes]]). Pour le reste :
$$
|R_n(x)| \leq \sum_{k=n+1}^{+\infty} |f_k(x)| \leq \sum_{k=n+1}^{+\infty} \|f_k\|_\infty,
$$
reste d'une série numérique convergente, indépendant de $x$, qui tend vers $0$.

**Point 2.** $f_n = S_n - S_{n-1}$ et $\|f_n\|_\infty \leq \|S_n - S\|_\infty + \|S - S_{n-1}\|_\infty \to 0$.

**Points 3 à 5.** On applique à la suite des sommes partielles $(S_n)$ les théorèmes sur les suites de fonctions ([[regularite-limite-uniforme]], [[derivation-suites-fonctions]]) : les $S_n$ sont des sommes finies de fonctions continues (resp. $C^1$), on intègre ou on dérive terme à terme une somme finie, puis on passe à la limite.

## Exemples et contre-exemples

- **Série géométrique.** $\sum x^n$ converge simplement sur $]-1,1[$ vers $\frac{1}{1-x}$. Elle converge normalement sur $[-a,a]$ pour tout $a \in [0,1[$ ($\|x^n\|_{\infty,[-a,a]} = a^n$). Elle ne converge pas uniformément sur $]-1,1[$ : $\sup_{]-1,1[} |x^n| = 1$ ne tend pas vers $0$ (point 2).
- **Fonction zêta.** $\zeta(x) = \sum_{n \geq 1} \frac{1}{n^x}$ converge simplement sur $]1, +\infty[$. Pour $a > 1$ et $x \geq a$, $\frac{1}{n^x} \leq \frac{1}{n^a}$ : convergence normale sur $[a, +\infty[$, donc $\zeta$ est continue sur $]1, +\infty[$ (tout point $x > 1$ est dans un $]a, +\infty[$ avec $a > 1$). La convergence n'est pas uniforme sur $]1, +\infty[$ : $R_n(x) \geq \int_{n+1}^{+\infty} \frac{\mathrm{d}t}{t^x} = \frac{(n+1)^{1-x}}{x - 1} \to +\infty$ quand $x \to 1^+$.
- **Intégration terme à terme.** Pour $x \in [0,1[$, $\sum (-1)^n t^n$ converge normalement sur $[0,x]$ vers $\frac{1}{1+t}$, d'où $\ln(1+x) = \sum_{n=0}^{+\infty} \frac{(-1)^n x^{n+1}}{n+1}$ (voir [[developpements-serie-entiere]]).

## Erreurs classiques

- **Confondre convergence uniforme et convergence normale**, ou croire que « pas normale » entraîne « pas uniforme ».
- **Majorer $|f_n(x)|$ par une quantité qui dépend de $x$** et parler de convergence normale.
- **Calculer $\|f_n\|_\infty$ sur le mauvais ensemble** : la convergence normale sur $[a, +\infty[$ ne dit rien sur $]0, +\infty[$.
- **Dériver terme à terme sans contrôler la série des dérivées** ($\sum \frac{\sin(nx)}{n^2}$).
- **Affirmer que la somme d'une série de fonctions continues est continue** avec la seule convergence simple ($\sum \frac{x^2}{(1+x^2)^n}$).

## À l'oral

La notion n'est pas au programme du lycée. Elle sert de recul pour :

- **Leçon 33 (fonctions exponentielles)** : l'exponentielle comme somme de la série $\sum \frac{x^n}{n!}$, normalement convergente sur tout segment.
- **Leçon 38 (calculs d'intégrales approchés)** : intégrer terme à terme pour obtenir des valeurs approchées, par exemple $\int_0^1 e^{-t^2}\,\mathrm{d}t = \sum_{n \geq 0} \frac{(-1)^n}{n!(2n+1)}$, avec un contrôle de l'erreur par le critère des séries alternées.
- **Leçon 43 (approche historique)** : Weierstrass (1872) a construit une fonction continue partout et dérivable nulle part comme somme d'une série normalement convergente $\sum a^n \cos(b^n \pi x)$.

**Oral 1 bac+3.** Définir les trois modes de convergence, démontrer « normale entraîne uniforme », donner un exemple de convergence uniforme non normale et énoncer les théorèmes de régularité avec leurs hypothèses exactes.

## Pour aller plus loin

Pour une série alternée dont les termes vérifient le critère spécial uniformément en $x$, la majoration $|R_n(x)| \leq |f_{n+1}(x)|$ donne souvent la convergence uniforme là où la convergence normale échoue. Le théorème de la double limite s'applique aussi terme à terme : si $\sum f_n$ converge uniformément et si chaque $f_n$ a une limite $\ell_n$ en $a$, alors $\sum \ell_n$ converge et $\lim_{x \to a} S(x) = \sum \ell_n$.
