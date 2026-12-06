---
id: operations-limites-suites-calcul-1
type: calcul
titre: "Lever trois formes indéterminées"
notions: [operations-limites-suites]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [forme-indeterminee-tranchee]
reponse: '\lim a_n = \frac{2}{5},\ \lim b_n = \frac{3}{2},\ \lim c_n = e^2'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine les limites des suites définies pour $n \geq 1$ par
$$
a_n = \frac{2n^3 - n + 4}{5n^3 + n^2}, \qquad b_n = \sqrt{n^2 + 3n} - n, \qquad c_n = \left(1 + \frac2n\right)^n.
$$

## Indices
1. Pour $a_n$, mets en facteur le terme de plus haut degré au numérateur et au dénominateur.
2. Pour $b_n$, multiplie et divise par la quantité conjuguée $\sqrt{n^2 + 3n} + n$.
3. Pour $c_n$, écris $c_n = \exp\!\left(n\ln\!\left(1 + \frac2n\right)\right)$ et utilise $\frac{\ln(1+x)}{x} \to 1$ quand $x \to 0$.

## Étape clé
Identifier chaque forme indéterminée ($\frac\infty\infty$, $+\infty - \infty$, $1^\infty$) et choisir la transformation adaptée.

## Corrigé
**$a_n$** (forme $\frac\infty\infty$). Pour $n \geq 1$,
$$
a_n = \frac{n^3\left(2 - \frac{1}{n^2} + \frac{4}{n^3}\right)}{n^3\left(5 + \frac1n\right)} = \frac{2 - \frac{1}{n^2} + \frac{4}{n^3}}{5 + \frac1n}.
$$
Le numérateur tend vers $2$, le dénominateur vers $5 \neq 0$ : $a_n \to \frac25$.

**$b_n$** (forme $+\infty - \infty$). Pour $n \geq 1$, $\sqrt{n^2 + 3n} + n > 0$ et
$$
b_n = \frac{(n^2 + 3n) - n^2}{\sqrt{n^2 + 3n} + n} = \frac{3n}{n\left(\sqrt{1 + \frac3n} + 1\right)} = \frac{3}{\sqrt{1 + \frac3n} + 1}.
$$
Par continuité de la racine carrée en $1$, $\sqrt{1 + \frac3n} \to 1$, donc $b_n \to \frac32$.

**$c_n$** (forme $1^\infty$). Comme $1 + \frac2n > 0$, $c_n = \exp\!\left(n\ln\!\left(1 + \frac2n\right)\right)$. Posons $x_n = \frac2n \to 0$ : $n\ln\!\left(1 + \frac2n\right) = 2\,\dfrac{\ln(1 + x_n)}{x_n} \to 2 \times 1 = 2$. Par continuité de $\exp$ en $2$, $c_n \to e^2$.

## Erreurs fréquentes
- $a_n$ : ne garder que « $\frac{2n^3}{5n^3}$ » sans justification.
- $b_n$ : écrire $\sqrt{n^2 + 3n} \approx n$ et conclure que $b_n \to 0$.
- $c_n$ : conclure $c_n \to 1$ car la base tend vers $1$.
