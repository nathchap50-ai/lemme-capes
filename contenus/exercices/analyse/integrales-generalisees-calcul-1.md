---
id: integrales-generalisees-calcul-1
type: calcul
titre: "Une fraction rationnelle sur une demi-droite"
notions: [integrales-generalisees, primitives-fractions-rationnelles]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [integrale-convergente-coupee]
reponse: '\frac{\ln 3}{2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Montre que $J = \displaystyle\int_2^{+\infty}\frac{\mathrm{d}x}{x^2-1}$ converge et calcule sa valeur.

## Indices
1. Décompose $\frac{1}{x^2-1}$ en éléments simples.
2. Calcule $\int_2^A \frac{\mathrm{d}x}{x^2-1}$ pour $A > 2$, en regroupant les deux logarithmes en un seul.
3. Quelle est la limite de $\frac{A-1}{A+1}$ quand $A \to +\infty$ ?

## Étape clé
Regrouper $\ln(A-1) - \ln(A+1)$ en $\ln\frac{A-1}{A+1}$ **avant** de passer à la limite : séparément, chaque logarithme tend vers $+\infty$.

## Corrigé
La fonction $f : x \mapsto \frac{1}{x^2-1}$ est continue sur $[2,+\infty[$ (ses pôles $\pm1$ sont hors de cet intervalle) : l'intégrale n'est impropre qu'en $+\infty$.

Pour $x \neq \pm 1$, $\frac{1}{x^2-1} = \frac12\left(\frac{1}{x-1} - \frac{1}{x+1}\right)$ (au même dénominateur : $\frac{(x+1)-(x-1)}{2(x^2-1)} = \frac{1}{x^2-1}$). Pour $A > 2$, comme $x - 1 > 0$ et $x + 1 > 0$ sur $[2,A]$,

$$
\int_2^A \frac{\mathrm{d}x}{x^2-1} = \frac12\Bigl[\ln\frac{x-1}{x+1}\Bigr]_2^A = \frac12\ln\frac{A-1}{A+1} - \frac12\ln\frac13 .
$$

Quand $A \to +\infty$, $\frac{A-1}{A+1} \to 1$, donc $\ln\frac{A-1}{A+1} \to 0$ par continuité de $\ln$ en $1$. L'intégrale converge et

$$
J = -\frac12\ln\frac13 = \frac{\ln 3}{2} \approx 0{,}549 .
$$

## Erreurs fréquentes
- Écrire $J = \frac12\int_2^{+\infty}\frac{\mathrm{d}x}{x-1} - \frac12\int_2^{+\infty}\frac{\mathrm{d}x}{x+1}$ : ces deux intégrales divergent, la linéarité ne s'applique pas.
- Obtenir $-\frac{\ln 3}{2}$ par une erreur de signe : $f$ est positive sur $[2,+\infty[$, donc $J > 0$.
