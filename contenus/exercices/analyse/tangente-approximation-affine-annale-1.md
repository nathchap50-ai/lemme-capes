---
id: tangente-approximation-affine-annale-1
type: annale-question
titre: "La tangente, meilleure approximation affine"
notions: [tangente-approximation-affine]
geste: rediger-preuve
difficulte: 2
duree: 30
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, première épreuve écrite, problème 2 (meilleure approximation affine), questions 4 et 7 à 9"
session: 2025
url: https://www.devenirenseignant.gouv.fr/media/16306/download
page: 5
---

## Énoncé
Soit $f$ une fonction définie et dérivable sur $\mathbb{R}$ et $a \in \mathbb{R}$. On appelle **approximation affine de $f$ en $a$** toute fonction affine $g$ définie sur $\mathbb{R}$ telle que $g(a) = f(a)$. Si $g_1$ et $g_2$ sont deux approximations affines de $f$ en $a$, on dit que $g_1$ est **meilleure** que $g_2$ s'il existe un intervalle ouvert $D$ contenant $a$ tel que $|f(x) - g_1(x)| \leq |f(x) - g_2(x)|$ pour tout $x \in D$. On note $t : x \mapsto f(a) + f'(a)(x - a)$.

1. *Un exemple.* Ici $f(x) = x^2 - x$, $a = 0$ et $h(x) = -\frac{x}{2}$. Détermine $t$, vérifie que $h$ est une approximation affine de $f$ en $0$, puis détermine l'ensemble des réels $x$ tels que $|f(x) - t(x)| \leq |f(x) - h(x)|$. Conclus.
2. *Cas général.* Montre que $g$ est une approximation affine de $f$ en $a$ si et seulement s'il existe un réel $k$ tel que $g(x) = f(a) + k(x - a)$ pour tout réel $x$.
3. Soit $g : x \mapsto f(a) + k(x - a)$ avec $k \neq f'(a)$. Pour $x \neq a$, on pose $T(x) = \dfrac{f(x) - t(x)}{x - a}$ et $G(x) = \dfrac{f(x) - g(x)}{x - a}$. Détermine les limites de $T$ et de $G$ en $a$.
4. En déduire que $t$ est meilleure que toute autre approximation affine de $f$ en $a$.

## Indices
1. Question 1 : $f(x) - t(x)$ et $f(x) - h(x)$ se factorisent par $x$.
2. Question 2 : une fonction affine s'écrit $x \mapsto \alpha + k(x - a)$ ; que vaut $\alpha$ ?
3. Question 3 : fais apparaître le taux d'accroissement de $f$ en $a$.
4. Question 4 : $G$ a une limite non nulle ; prends $\delta = \frac{|f'(a) - k|}{2}$ et utilise la définition de la limite pour $T$ et pour $G$.

## Étape clé
Passer des limites de $T$ et $G$ à une inégalité **sur un voisinage** : $|T| \leq \delta \leq |G|$ près de $a$, puis multiplier par $|x - a|$.

## Corrigé
**1.** $f'(x) = 2x - 1$, donc $f(0) = 0$, $f'(0) = -1$ et $t(x) = -x$. On a $h(0) = 0 = f(0)$ et $h$ est affine : c'est une approximation affine de $f$ en $0$. Ensuite $f(x) - t(x) = x^2$ et $f(x) - h(x) = x^2 - \frac{x}{2} = x\left(x - \frac12\right)$. Donc
$$
|f(x) - t(x)| \leq |f(x) - h(x)| \iff x^2 \leq |x|\left|x - \tfrac12\right| \iff x = 0 \ \text{ou} \ |x| \leq \left|x - \tfrac12\right| \iff x \leq \tfrac14,
$$
car $|x| \leq |x - \frac12|$ signifie que $x$ est plus proche de $0$ que de $\frac12$. L'intervalle ouvert $D = \left]-1, \frac14\right[$ contient $0$ et convient : $t$ est meilleure que $h$.

**2.** Si $g(x) = f(a) + k(x - a)$, $g$ est affine et $g(a) = f(a)$. Réciproquement, si $g$ est affine, $g(x) = \alpha + kx$ ; la condition $g(a) = f(a)$ donne $\alpha = f(a) - ka$, d'où $g(x) = f(a) + k(x - a)$.

**3.** Pour $x \neq a$ :
$$
T(x) = \frac{f(x) - f(a)}{x - a} - f'(a) \xrightarrow[x \to a]{} 0, \qquad G(x) = \frac{f(x) - f(a)}{x - a} - k \xrightarrow[x \to a]{} f'(a) - k,
$$
par définition du nombre dérivé.

**4.** Soit $g$ une approximation affine de $f$ en $a$ différente de $t$ : par la question 2, $g(x) = f(a) + k(x-a)$ avec $k \neq f'(a)$. Posons $\delta = \frac{|f'(a) - k|}{2} > 0$. Comme $T(x) \to 0$, il existe $r_1 > 0$ tel que $|T(x)| \leq \delta$ pour $0 < |x - a| < r_1$ ; comme $|G(x)| \to 2\delta$, il existe $r_2 > 0$ tel que $|G(x)| \geq \delta$ pour $0 < |x - a| < r_2$. Avec $D = \,]a - r, a + r[$, $r = \min(r_1, r_2)$ : pour $x \in D \setminus \{a\}$, $|T(x)| \leq |G(x)|$, et en multipliant par $|x - a| > 0$, $|f(x) - t(x)| \leq |f(x) - g(x)|$. En $x = a$, les deux membres sont nuls. Donc $t$ est meilleure que $g$.

## Erreurs fréquentes
- Dans la question 1, diviser par $x$ sans traiter $x = 0$, ou résoudre $|x| \leq |x - \frac12|$ par une disjonction de cas incomplète.
- Dans la question 4, passer à la limite dans l'inégalité au lieu de raisonner sur un voisinage : une inégalité entre limites ne donne pas une inégalité entre les fonctions.
- Écrire $f'(a)$ là où il faut $f'(x)$ dans $T$, ou l'inverse : $T$ fait intervenir le nombre $f'(a)$.
