---
id: methode-euler-demo-1
type: demonstration
titre: "Les approximations d'Euler de e"
notions: [methode-euler]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [un-puissance-infini]
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n \geq 1$, on pose $e_n = \left(1 + \frac{1}{n}\right)^n$, valeur approchée de $e$ obtenue par la méthode d'Euler pour $y' = y$, $y(0) = 1$, avec le pas $\frac{1}{n}$.

1. Démontre que $e_n \leq e$ pour tout $n \geq 1$.
2. Démontre que $(e_n)$ converge vers $e$.

## Indices
1. Étudie $x \mapsto \ln(1 + x) - x$ sur $]-1, +\infty[$, ou utilise la convexité de l'exponentielle.
2. Écris $e_n = \exp\left(n \ln\left(1 + \frac{1}{n}\right)\right)$.
3. Reconnais un taux d'accroissement de $\ln$ en $1$.

## Étape clé
$n \ln\left(1 + \frac{1}{n}\right) = \frac{\ln(1 + h) - \ln 1}{h}$ avec $h = \frac{1}{n}$, qui tend vers $\ln'(1) = 1$.

## Corrigé
1. Pour $x > -1$, $\ln(1 + x) \leq x$ : la fonction $g(x) = \ln(1 + x) - x$ a pour dérivée $\frac{1}{1+x} - 1 = \frac{-x}{1+x}$, positive sur $]-1, 0]$ et négative sur $[0, +\infty[$, donc $g \leq g(0) = 0$. Ainsi $n \ln\left(1 + \frac{1}{n}\right) \leq n \cdot \frac{1}{n} = 1$, et par croissance de l'exponentielle, $e_n \leq e$.

2. Avec $h = \frac{1}{n}$,
$$
n \ln\left(1 + \frac{1}{n}\right) = \frac{\ln(1 + h) - \ln(1)}{h} \xrightarrow[h \to 0]{} \ln'(1) = 1 .
$$
Comme $h = \frac{1}{n} \to 0$ quand $n \to +\infty$, et par continuité de l'exponentielle en $1$, $e_n \to e^1 = e$.

## Erreurs fréquentes
- Conclure que $e_n \to 1$ parce que $1 + \frac{1}{n} \to 1$ : la forme « $1^\infty$ » est indéterminée.
- Utiliser $e_n \to e$ pour définir $e$ sans dire ce qui est démontré et ce qui est admis.
