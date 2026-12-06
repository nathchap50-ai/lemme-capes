---
id: equivalents-usuels-calcul-1
type: calcul
titre: "Une forme indéterminée de type un puissance infini"
notions: [equivalents-usuels]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [o-un-egal-zero, composer-un-equivalent]
reponse: 'e^{-1/2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine $\displaystyle\lim_{n \to +\infty} \left(\cos\frac1n\right)^{n^2}$.

## Indices
1. Pour $n \geq 1$, $\cos\frac1n > 0$ : écris la puissance sous forme exponentielle.
2. Écris $\ln\cos\frac1n = \ln\left(1 + \left(\cos\frac1n - 1\right)\right)$ et vérifie que $\cos\frac1n - 1$ tend vers $0$.
3. Utilise $\ln(1+u) \sim u$ et $\cos u - 1 \sim -\frac{u^2}{2}$ quand $u \to 0$.

## Étape clé
On cherche un **équivalent de l'exposant** $n^2 \ln\cos\frac1n$, puis on passe à la limite dans l'exponentielle, qui est continue. On ne compose jamais un équivalent par $\exp$.

## Corrigé
Pour $n \geq 1$, $\frac1n \in \,]0, 1]$, donc $\cos\frac1n > 0$ et

$$
\left(\cos\frac1n\right)^{n^2} = \exp\left(n^2 \ln\cos\frac1n\right).
$$

Posons $w_n = \cos\frac1n - 1$. On a $w_n \to 0$ et $w_n \neq 0$ (car $0 < \frac1n < 2\pi$). Par substitution dans $\ln(1+u) \sim u$ :

$$
\ln\cos\frac1n = \ln(1 + w_n) \sim w_n.
$$

Par substitution de $\frac1n$ dans $\cos u - 1 \sim -\frac{u^2}{2}$ : $w_n \sim -\frac{1}{2n^2}$. Par transitivité puis produit d'équivalents :

$$
n^2 \ln\cos\frac1n \sim n^2 \cdot \left(-\frac{1}{2n^2}\right) = -\frac12.
$$

Une suite équivalente à la constante non nulle $-\frac12$ tend vers $-\frac12$. Par continuité de $\exp$ en $-\frac12$ :

$$
\lim_{n \to +\infty}\left(\cos\frac1n\right)^{n^2} = e^{-1/2} = \frac{1}{\sqrt e}.
$$

## Erreurs fréquentes
- Conclure à $1$ parce que $\cos\frac1n \to 1$ : c'est confondre $1 + o(1)$ avec $1$, alors que l'exposant $n^2$ amplifie l'écart.
- Écrire $\cos\frac1n \sim 1$ puis $\left(\cos\frac1n\right)^{n^2} \sim 1^{n^2}$ : on n'élève pas un équivalent à une puissance qui dépend de $n$.
- Oublier de justifier $\cos\frac1n > 0$ avant d'en prendre le logarithme.
