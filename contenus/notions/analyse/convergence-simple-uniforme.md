---
id: convergence-simple-uniforme
titre: "Convergence simple et convergence uniforme"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[limite-suite]]", "[[fonctions-generalites]]"]
ouvre_sur: ["[[regularite-limite-uniforme]]", "[[series-de-fonctions]]"]
voir_aussi: ["[[continuite-uniforme]]", "[[suites-extraites]]"]
origine: lemme
relecture: a-relire
---

# Convergence simple et convergence uniforme

## Définition

Soit $I$ une partie non vide de $\mathbb{R}$ (en pratique un intervalle), $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, $(f_n)_{n \in \mathbb{N}}$ une suite de fonctions de $I$ dans $\mathbb{K}$ et $f : I \to \mathbb{K}$.

**Convergence simple.** $(f_n)$ converge simplement vers $f$ sur $I$ si, pour tout $x \in I$, la suite numérique $(f_n(x))$ converge vers $f(x)$ :
$$
\forall x \in I,\ \forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \geq N,\ |f_n(x) - f(x)| \leq \varepsilon.
$$
Le rang $N$ dépend de $\varepsilon$ **et de $x$**. La limite simple, si elle existe, est unique : c'est $x \mapsto \lim f_n(x)$.

**Convergence uniforme.** $(f_n)$ converge uniformément vers $f$ sur $I$ si
$$
\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \geq N,\ \forall x \in I,\ |f_n(x) - f(x)| \leq \varepsilon.
$$
Le même rang $N$ sert pour tous les $x$ de $I$ : seule la place du « $\forall x$ » change.

**Formulation avec la norme infinie.** On note $\|g\|_{\infty, I} = \sup_{x \in I} |g(x)|$, élément de $[0, +\infty]$. Alors $(f_n)$ converge uniformément vers $f$ sur $I$ si et seulement si $\|f_n - f\|_{\infty, I} \to 0$ (en particulier, $f_n - f$ est bornée sur $I$ à partir d'un certain rang).

## Énoncé

Soit $(f_n)$ une suite de fonctions de $I$ dans $\mathbb{K}$ et $f : I \to \mathbb{K}$.

1. **Uniforme entraîne simple.** Si $(f_n)$ converge uniformément vers $f$ sur $I$, elle converge simplement vers $f$ sur $I$. La réciproque est fausse.
2. **Méthode pour prouver la convergence uniforme.** S'il existe une suite réelle $(\alpha_n)$, **indépendante de $x$**, telle que $|f_n(x) - f(x)| \leq \alpha_n$ pour tout $x \in I$ et tout $n$ assez grand, et $\alpha_n \to 0$, alors la convergence est uniforme.
3. **Critère séquentiel de non-convergence uniforme.** S'il existe une suite $(x_n)$ d'éléments de $I$ telle que $f_n(x_n) - f(x_n)$ ne tende pas vers $0$, alors $(f_n)$ ne converge pas uniformément vers $f$ sur $I$.
4. **Restriction et réunion finie.** La convergence uniforme sur $I$ entraîne la convergence uniforme sur toute partie $J \subset I$. Si elle a lieu sur $J_1$ et sur $J_2$, elle a lieu sur $J_1 \cup J_2$. Ce n'est plus vrai pour une réunion infinie.
5. **Critère de Cauchy uniforme.** $(f_n)$ converge uniformément sur $I$ (vers une certaine fonction) si et seulement si : pour tout $\varepsilon > 0$, il existe $N$ tel que $|f_p(x) - f_q(x)| \leq \varepsilon$ pour tous $p, q \geq N$ et tout $x \in I$.

## Hypothèses à vérifier

- **L'ordre des quantificateurs.** Sur $[0,1[$, $f_n(x) = x^n$ tend vers $0$ pour chaque $x$, mais, pour $x \in \,]0,1[$, l'inégalité $x^n \leq \frac12$ équivaut à $n \geq \frac{\ln 2}{-\ln x}$, et ce seuil tend vers $+\infty$ quand $x \to 1^-$. Aucun rang ne convient pour tous les $x$ : $\sup_{[0,1[} x^n = 1$ pour tout $n$.
- **L'ensemble $I$ compte.** La même suite converge uniformément sur $[0,a]$ pour tout $a \in [0,1[$, puisque $\sup_{[0,a]} x^n = a^n \to 0$. La convergence uniforme est une propriété d'une suite **sur un ensemble donné**.
- **Réunion infinie.** $[0,1[ = \bigcup_{k \geq 1} [0, 1 - \frac1k]$ : la convergence de $(x^n)$ est uniforme sur chaque morceau, pas sur la réunion. « Uniforme sur tout segment de $I$ » est donc strictement plus faible que « uniforme sur $I$ ».
- **Le majorant doit être indépendant de $x$.** Sur $]0, +\infty[$, $|f_n(x)| \leq \frac{1}{nx}$ prouve la convergence simple vers $0$, et la convergence uniforme sur tout $[a, +\infty[$ avec $a > 0$ (majorant $\frac{1}{na}$), mais ne dit rien sur $]0, +\infty[$ entier.

## Démonstration

**Point 1.** Pour $x \in I$ fixé et $n$ assez grand, $|f_n(x) - f(x)| \leq \|f_n - f\|_{\infty, I}$, qui tend vers $0$ ; on conclut par le théorème des gendarmes ([[comparaison-gendarmes]]).

**Point 2.** Pour $n$ assez grand, $\alpha_n$ majore $|f_n(x) - f(x)|$ pour tout $x$, donc $0 \leq \|f_n - f\|_{\infty, I} \leq \alpha_n \to 0$.

**Point 3.** C'est la contraposée de : si la convergence est uniforme, alors $|f_n(x_n) - f(x_n)| \leq \|f_n - f\|_{\infty, I} \to 0$ pour **toute** suite $(x_n)$ de $I$.

**Point 4.** $\|g\|_{\infty, J} \leq \|g\|_{\infty, I}$ si $J \subset I$, et $\|g\|_{\infty, J_1 \cup J_2} = \max\left(\|g\|_{\infty, J_1}, \|g\|_{\infty, J_2}\right)$.

**Point 5.** Le sens direct vient de $|f_p(x) - f_q(x)| \leq |f_p(x) - f(x)| + |f(x) - f_q(x)|$. Réciproquement, pour chaque $x$, la suite $(f_n(x))$ est de Cauchy dans $\mathbb{K}$, donc converge ([[corps-des-reels]]) ; on note $f(x)$ sa limite. Dans l'inégalité $|f_p(x) - f_q(x)| \leq \varepsilon$, valable pour $p, q \geq N$ et tout $x$, on fait tendre $q$ vers $+\infty$ à $p$ et $x$ fixés : $|f_p(x) - f(x)| \leq \varepsilon$ pour tout $p \geq N$ et tout $x \in I$. C'est la convergence uniforme.

## Exemples et contre-exemples

- **$f_n(x) = x^n$ sur $[0,1]$.** Limite simple : $f(x) = 0$ si $x \in [0,1[$, $f(1) = 1$. Pas de convergence uniforme sur $[0,1]$ : avec $x_n = 1 - \frac1n$ ($n \geq 1$), $f_n(x_n) - f(x_n) = \left(1 - \frac1n\right)^n \to e^{-1} \neq 0$. Convergence uniforme sur $[0,a]$ pour $0 \leq a < 1$.
- **$f_n(x) = \frac{x}{n}$ sur $\mathbb{R}$.** Limite simple nulle ; $f_n(n) = 1$, donc pas de convergence uniforme sur $\mathbb{R}$ ; sur $[-A, A]$, $\|f_n\|_\infty = \frac{A}{n} \to 0$.
- **Une bosse qui se déplace.** $f_n(x) = nx\,e^{-nx}$ sur $[0, +\infty[$ : $f_n(0) = 0$ et, pour $x > 0$, $f_n(x) \to 0$ par croissances comparées. Comme $u \mapsto u e^{-u}$ atteint son maximum $e^{-1}$ en $u = 1$, $\|f_n\|_\infty = f_n\!\left(\frac1n\right) = e^{-1}$ : pas de convergence uniforme sur $[0, +\infty[$. Sur $[a, +\infty[$ avec $a > 0$, pour $n \geq \frac1a$, $f_n$ est décroissante sur $[a, +\infty[ \subset [\frac1n, +\infty[$, donc $\|f_n\|_{\infty,[a,+\infty[} = na\,e^{-na} \to 0$.
- **Une approximation lisse de la valeur absolue.** $f_n(x) = \sqrt{x^2 + \frac{1}{n^2}}$ ($n \geq 1$) converge uniformément vers $|x|$ sur $\mathbb{R}$, car $0 \leq \sqrt{x^2 + \frac{1}{n^2}} - |x| = \dfrac{1/n^2}{\sqrt{x^2 + 1/n^2} + |x|} \leq \dfrac{1/n^2}{1/n} = \dfrac1n$.
  Les $f_n$ sont de classe $C^\infty$, la limite n'est pas dérivable en $0$ (voir [[derivation-suites-fonctions]]).

## Erreurs classiques

- **Échanger les quantificateurs.** « Pour chaque $x$, il existe $N$ tel que $|f_n(x)| \leq \varepsilon$ pour $n \geq N$ ; donc pour $n \geq N$ et tout $x$… » : le $N$ dépend de $x$. C'est la confusion entre convergence simple et convergence uniforme.
- **Majorer par une quantité qui dépend de $x$.** $|f_n(x)| \leq \frac{1}{nx}$ ne donne pas la convergence uniforme sur $]0, +\infty[$.
- **Calculer le sup sans étudier la fonction.** Pour $\|f_n - f\|_\infty$, on étudie les variations de $f_n - f$ à $n$ fixé (dérivée, valeurs aux bornes), ou on exhibe une suite $(x_n)$. Prendre la limite en $n$ à $x$ fixé ne renseigne que sur la convergence simple.
- **Chercher une limite uniforme autre que la limite simple.** La seule limite uniforme possible est la limite simple : on la calcule d'abord.
- **Conclure de « uniforme sur tout $[0,a]$, $a < 1$ » à « uniforme sur $[0,1[$ ».**

## À l'oral

La notion n'est pas au programme du lycée. Elle donne du recul sur plusieurs leçons bac+5 :

- **Leçon 33 (fonctions exponentielles)** : $\left(1 + \frac{x}{n}\right)^n \to e^x$ pour tout réel $x$ (convergence simple, uniforme sur tout segment) ; c'est la limite qui apparaît dans la méthode d'Euler appliquée à $y' = y$.
- **Leçon 38 (calculs d'intégrales approchés) et leçon 36 (équations différentielles, méthode d'Euler)** : quand on dit qu'une approximation « converge », il faut savoir si l'erreur est contrôlée en chaque point ou sur tout l'intervalle.
- **Leçon 43 (approche historique)** : la distinction entre convergence simple et uniforme s'est dégagée dans les années 1840, après une erreur de Cauchy sur la continuité de la somme d'une série de fonctions continues (voir [[regularite-limite-uniforme]]).

**Oral 1 bac+3.** Comme notion mise en jeu, prépare : les deux définitions avec quantificateurs, l'interprétation par la norme infinie, l'exemple $x^n$ (sur $[0,1]$, sur $[0,a]$), le critère séquentiel et un exemple de bosse $nx\,e^{-nx}$. Le jury demande souvent de dessiner : la convergence uniforme signifie que, pour $n \geq N$, le graphe de $f_n$ reste dans la bande de largeur $2\varepsilon$ autour du graphe de $f$.

## Pour aller plus loin

La convergence uniforme est la convergence pour la norme $\|\cdot\|_\infty$ sur l'espace des fonctions bornées. Le critère de Cauchy uniforme traduit la complétude de cet espace. Le théorème de Weierstrass affirme que toute fonction continue sur un segment est limite uniforme de fonctions polynomiales.
