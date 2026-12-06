---
id: taylor-reste-integral-annale-1
type: annale-question
titre: "Encadrements de l'exponentielle et du logarithme sur [0,1]"
notions: [taylor-reste-integral]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [taylor-young-global]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+3, première épreuve écrite, exercice 2, question 4"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19731/download
page: 3
---

## Énoncé
On cherche à établir, pour tout $t \in [0, 1]$, les inégalités suivantes, utiles ensuite pour encadrer un produit $\prod_{k=1}^{n}\left(1 + \frac{x}{k}\right)$ :

$$
\text{(a)}\ \ 1 + t \leq e^t, \qquad \text{(b)}\ \ t - t^2 \leq \ln(1+t), \qquad \text{(c)}\ \ e^{t - t^2} \leq 1 + t.
$$

1. Démontre (a) à l'aide de la formule de Taylor avec reste intégral à l'ordre $1$.
2. Démontre $t - \frac{t^2}{2} \leq \ln(1+t)$ pour $t \geq 0$ à l'aide de la formule à l'ordre $2$, puis en déduire (b).
3. En déduire (c).
4. Un candidat écrit : « $\ln(1+t) = t - \frac{t^2}{2} + o(t^2)$, donc $\ln(1+t) \geq t - t^2$. » Que penses-tu de cet argument ?

## Indices
1. À l'ordre $1$ en $0$, le reste est $\int_0^t (t - s)\,f''(s)\,\mathrm{d}s$.
2. Calcule la dérivée troisième de $s \mapsto \ln(1+s)$ et son signe sur $[0, t]$.
3. Pour (c), compose l'inégalité (b) par une fonction croissante.
4. Que dit un $o(t^2)$ en $t = 1$ ?

## Étape clé
Le reste intégral a un signe dès que $f^{(n+1)}$ garde un signe constant sur le segment : pour $t \geq 0$, $(t-s)^n \geq 0$ sur $[0, t]$ et l'on intègre dans le bon sens.

## Corrigé
**1.** $\exp$ est de classe $\mathcal{C}^2$ sur $\mathbb{R}$. Pour $t \in [0, 1]$, la formule à l'ordre $1$ en $0$ donne

$$
e^t = 1 + t + \int_0^t (t - s)\,e^s\,\mathrm{d}s.
$$

Pour $s \in [0, t]$, $(t-s)e^s \geq 0$ ; comme $0 \leq t$, l'intégrale est positive par croissance de l'intégrale. Donc $e^t \geq 1 + t$.

**2.** Soit $g(s) = \ln(1+s)$, de classe $\mathcal{C}^3$ sur $]-1, +\infty[$, avec $g(0) = 0$, $g'(s) = \frac{1}{1+s}$, $g''(s) = -\frac{1}{(1+s)^2}$, $g^{(3)}(s) = \frac{2}{(1+s)^3}$. Donc $g'(0) = 1$, $g''(0) = -1$ et, pour $t \geq 0$,

$$
\ln(1+t) = t - \frac{t^2}{2} + \int_0^t \frac{(t-s)^2}{2}\cdot\frac{2}{(1+s)^3}\,\mathrm{d}s.
$$

L'intégrande est positif sur $[0, t]$ et $0 \leq t$, donc l'intégrale est positive : $\ln(1+t) \geq t - \frac{t^2}{2}$. Enfin $-\frac{t^2}{2} \geq -t^2$, d'où (b) : $\ln(1+t) \geq t - \frac{t^2}{2} \geq t - t^2$.

**3.** La fonction $\exp$ est croissante sur $\mathbb{R}$ ; en l'appliquant à (b) : $e^{t - t^2} \leq e^{\ln(1+t)} = 1 + t$.

**4.** L'argument ne vaut rien en l'état. L'égalité $\ln(1+t) = t - \frac{t^2}{2} + o(t^2)$ est vraie quand $t \to 0$, mais elle ne dit rien pour un $t$ fixé, par exemple $t = 1$, ni même sur le signe du reste. Au mieux, elle donne l'inégalité au voisinage de $0$ : $\ln(1+t) - (t - t^2) = \frac{t^2}{2} + o(t^2) > 0$ pour $t \neq 0$ assez petit. Pour l'intervalle $[0, 1]$ entier, il faut une formule globale (reste intégral, comme ci-dessus) ou une étude de fonction.

## Erreurs fréquentes
- Vérifier les inégalités en $t = 0$ et $t = 1$ seulement : le rapport du jury 2026 rappelle que cela ne prouve rien entre les deux.
- Confondre développement limité et développement en série entière, erreur également signalée par le jury sur cette question.
- Oublier, en composant par $\exp$, d'invoquer sa croissance.
