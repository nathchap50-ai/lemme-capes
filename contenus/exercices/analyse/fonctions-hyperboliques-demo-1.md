---
id: fonctions-hyperboliques-demo-1
type: demonstration
titre: "La fonction argsh : expression et dérivée"
notions: [fonctions-hyperboliques]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
1. Montre que $\operatorname{sh}$ est une bijection de $\mathbb{R}$ sur $\mathbb{R}$ et que, pour tout réel $y$, l'unique antécédent de $y$ est $\ln\left(y + \sqrt{y^2 + 1}\right)$.
2. Montre que $\operatorname{argsh}$ est dérivable sur $\mathbb{R}$ et calcule sa dérivée de deux façons : par la formule de dérivation d'une réciproque, puis directement à partir de l'expression logarithmique.

## Indices
1. Résous $\operatorname{sh} x = y$ en posant $X = e^x$ : tu obtiens une équation du second degré en $X$.
2. Le produit des racines de cette équation vaut $-1$ : combien sont strictement positives ?
3. Pour la dérivée par la réciproque, exprime $\operatorname{ch}(\operatorname{argsh} y)$ en fonction de $y$ grâce à $\operatorname{ch}^2 - \operatorname{sh}^2 = 1$.

## Étape clé
Montrer qu'une seule racine est admissible ($X > 0$), ce qui donne à la fois l'existence et l'unicité de l'antécédent.

## Corrigé
**1.** Soit $y \in \mathbb{R}$. Pour $x$ réel, posons $X = e^x > 0$. Alors
$$
\operatorname{sh} x = y \iff X - \frac1X = 2y \iff X^2 - 2yX - 1 = 0.
$$
Ce trinôme a un discriminant $4y^2 + 4 > 0$ et deux racines $y \pm \sqrt{y^2+1}$, de produit $-1$ : l'une est strictement positive, $y + \sqrt{y^2 + 1}$ (car $\sqrt{y^2+1} > |y|$), l'autre strictement négative. Comme $\exp$ est une bijection de $\mathbb{R}$ sur $]0, +\infty[$, l'équation $\operatorname{sh} x = y$ a **une unique** solution, $x = \ln\left(y + \sqrt{y^2 + 1}\right)$. Donc $\operatorname{sh}$ est bijective de $\mathbb{R}$ sur $\mathbb{R}$, et $\operatorname{argsh} y = \ln\left(y + \sqrt{y^2+1}\right)$.

**2. Par la réciproque.** $\operatorname{sh}$ est dérivable sur $\mathbb{R}$ et $\operatorname{sh}' = \operatorname{ch} > 0$ ne s'annule pas. Donc $\operatorname{argsh}$ est dérivable sur $\mathbb{R}$ et
$$
\operatorname{argsh}'(y) = \frac{1}{\operatorname{ch}(\operatorname{argsh} y)}.
$$
Or $\operatorname{ch}^2 = 1 + \operatorname{sh}^2$ et $\operatorname{ch} > 0$, donc $\operatorname{ch}(\operatorname{argsh} y) = \sqrt{1 + \operatorname{sh}^2(\operatorname{argsh} y)} = \sqrt{1 + y^2}$. Ainsi $\operatorname{argsh}'(y) = \frac{1}{\sqrt{1 + y^2}}$.

**Directement.** $u(y) = y + \sqrt{y^2+1}$ est dérivable et strictement positive sur $\mathbb{R}$, donc
$$
\operatorname{argsh}'(y) = \frac{u'(y)}{u(y)} = \frac{1 + \frac{y}{\sqrt{y^2+1}}}{y + \sqrt{y^2+1}} = \frac{1}{\sqrt{y^2+1}}.
$$

## Erreurs fréquentes
- Garder les deux racines, ou ne pas justifier que $y + \sqrt{y^2+1} > 0$ quand $y < 0$.
- Écrire $\operatorname{argsh}'(y) = \frac{1}{\operatorname{ch} y}$.
- Prendre $\operatorname{ch} = \pm\sqrt{1 + \operatorname{sh}^2}$ sans choisir le signe.
