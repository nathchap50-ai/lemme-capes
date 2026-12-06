---
id: caracterisation-sequentielle-vf-1
type: vrai-faux
titre: "Suites décroissantes et limite à droite"
notions: [caracterisation-sequentielle]
geste: verifier-hypotheses
difficulte: 3
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Soit $f : ]0, 1] \to \mathbb{R}$ et $\ell \in \mathbb{R}$. Si, pour toute suite $(x_n)$ d'éléments de $]0, 1]$ **strictement décroissante** et de limite $0$, la suite $(f(x_n))$ tend vers $\ell$, alors $f(x) \to \ell$ quand $x \to 0$.

## Indices
1. Raisonne par contraposée, comme dans la preuve de la caractérisation séquentielle.
2. La négation de « $f(x) \to \ell$ » fournit, pour tout $\delta > 0$, un point $x \in\, ]0, \delta]$ « mauvais ».
3. Choisis les points un par un en imposant $x_{n+1} < x_n$.

## Étape clé
Construire la suite de « mauvais points » en choisissant à chaque étape $\delta$ plus petit que le point précédent.

## Corrigé
**Vrai.** Raisonnons par contraposée. Supposons que $f$ ne tende pas vers $\ell$ en $0$ :
$$
\exists \varepsilon > 0,\ \forall \delta > 0,\ \exists x \in\, ]0, 1],\quad x \leq \delta \ \text{et}\ |f(x) - \ell| > \varepsilon .
$$
On construit $(x_n)$ par récurrence. Avec $\delta = 1$, on obtient $x_0 \in\, ]0, 1]$ tel que $|f(x_0) - \ell| > \varepsilon$. Si $x_n$ est construit, on applique la propriété avec $\delta = \min\left(\frac{x_n}{2}, \frac{1}{n+2}\right) > 0$ : on obtient $x_{n+1} \in\, ]0, 1]$ avec $x_{n+1} \leq \frac{x_n}{2} < x_n$, $x_{n+1} \leq \frac{1}{n+2}$ et $|f(x_{n+1}) - \ell| > \varepsilon$.

La suite $(x_n)$ est strictement décroissante, à valeurs dans $]0, 1]$, et $0 < x_n \leq \frac{1}{n+1}$, donc $x_n \to 0$. Mais $|f(x_n) - \ell| > \varepsilon$ pour tout $n$, donc $(f(x_n))$ ne tend pas vers $\ell$. L'hypothèse de l'énoncé est donc fausse, ce qui prouve la contraposée.

Remarque : le résultat dit qu'on peut se restreindre à des suites monotones dans la caractérisation séquentielle. En revanche, se restreindre à **une** suite, ou aux suites à valeurs dans $\left\{\frac{1}{k} : k \geq 1\right\}$, ne suffit pas : $x \mapsto \sin\frac{\pi}{x}$ est nulle en chaque $\frac{1}{k}$, vaut $1$ en chaque $\frac{2}{4k+1}$, et n'a pas de limite en $0$.

## Erreurs fréquentes
- Répondre « faux » en pensant que toute restriction de la famille de suites fait perdre l'équivalence.
- Construire les $x_n$ avec $\delta = \frac{1}{n+1}$ seulement : la suite obtenue tend vers $0$ mais n'est pas forcément décroissante.
- Écrire la négation de la limite avec « $\forall \varepsilon$ » au lieu de « $\exists \varepsilon$ ».
