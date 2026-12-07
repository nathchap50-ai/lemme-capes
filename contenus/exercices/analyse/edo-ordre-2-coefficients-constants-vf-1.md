---
id: edo-ordre-2-coefficients-constants-vf-1
type: vrai-faux
titre: "Quand toutes les solutions tendent-elles vers 0 ?"
notions: [edo-ordre-2-coefficients-constants]
utilise: [puissances-croissances-comparees]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: []
confusions: [oubli-facteur-x-ordre-2]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $b$ et $c$ deux réels. On considère l'équation $(H) : y'' + by' + cy = 0$ sur $\mathbb{R}$.

Assertion : « toutes les solutions réelles de $(H)$ tendent vers $0$ en $+\infty$ si et seulement si $b > 0$ et $c > 0$ ». Vrai ou faux ? Justifie.

## Indices
1. Distingue les trois cas selon le signe de $\Delta = b^2 - 4c$.
2. Dans chaque cas, à quelle condition sur les racines les deux solutions de base tendent-elles vers $0$ ?
3. Relie le signe des racines à leur somme $-b$ et à leur produit $c$.
4. Pour la racine double, n'oublie pas la solution $xe^{rx}$.

## Étape clé
Toutes les solutions tendent vers $0$ si et seulement si les racines de $r^2 + br + c$ sont de partie réelle strictement négative ; on traduit ensuite cette condition sur la somme $-b$ et le produit $c$ des racines.

## Corrigé
L'assertion est **vraie**. Notons $r_1, r_2$ les racines (dans $\mathbb{C}$) de $r^2 + br + c$ : $r_1 + r_2 = -b$ et $r_1r_2 = c$.

**Cas $\Delta > 0$** : $r_1 \neq r_2$ réels, solutions $\lambda e^{r_1x} + \mu e^{r_2x}$.

- Si $r_1 < 0$ et $r_2 < 0$, toutes les solutions tendent vers $0$.
- Si l'une des racines, disons $r_1$, est $\geq 0$, la solution $e^{r_1x}$ ne tend pas vers $0$ (elle vaut au moins $1$ pour $x \geq 0$).

Or deux réels sont strictement négatifs si et seulement si leur somme est $< 0$ et leur produit $> 0$ : la condition équivaut à $b > 0$ et $c > 0$.

**Cas $\Delta = 0$** : racine double $r = -\frac b2$, solutions $(\lambda x + \mu)e^{rx}$.

- Si $r < 0$, $e^{rx} \to 0$ et $xe^{rx} \to 0$ (croissances comparées), donc toutes les solutions tendent vers $0$.
- Si $r \geq 0$, la solution $e^{rx}$ ne tend pas vers $0$.

La condition est $r < 0$, soit $b > 0$ ; alors $c = \frac{b^2}{4} > 0$. Réciproquement $b > 0$ donne $r < 0$.

**Cas $\Delta < 0$** : racines $\alpha \pm i\beta$ avec $\alpha = -\frac b2$, $\beta > 0$, solutions $e^{\alpha x}(\lambda\cos\beta x + \mu\sin\beta x)$.

- Si $\alpha < 0$, $\lvert y(x)\rvert \leq (\lvert\lambda\rvert + \lvert\mu\rvert)e^{\alpha x} \to 0$.
- Si $\alpha \geq 0$, la solution $e^{\alpha x}\cos\beta x$ vaut $e^{\alpha x_k} \geq 1$ aux points $x_k = \frac{2k\pi}{\beta}$, $k \in \mathbb{N}$, qui tendent vers $+\infty$ : elle ne tend pas vers $0$.

La condition est $\alpha < 0$, soit $b > 0$ ; et $c > 0$ est automatique, car $\Delta < 0$ donne $4c > b^2 \geq 0$.

Dans les trois cas, toutes les solutions tendent vers $0$ en $+\infty$ si et seulement si $b > 0$ et $c > 0$.

**Interprétation.** Pour un oscillateur $y'' + by' + cy = 0$, $b > 0$ est un frottement et $c > 0$ une force de rappel : il faut les deux pour que tout mouvement s'amortisse.

## Erreurs fréquentes
- Oublier la solution $xe^{rx}$ dans le cas de la racine double, et conclure trop vite.
- Ne traiter que le sens « $b > 0$ et $c > 0$ $\Rightarrow$ convergence », sans exhiber, dans l'autre sens, une solution qui ne tend pas vers $0$.
- Dans le cas $\Delta < 0$, dire que $e^{\alpha x}\cos\beta x$ « tend vers l'infini » si $\alpha > 0$ : elle oscille sans limite, et pour $\alpha = 0$ elle reste bornée. Il suffit qu'elle ne tende pas vers $0$.
