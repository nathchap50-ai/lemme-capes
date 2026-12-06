---
id: bornes-atteintes-demo-1
type: demonstration
titre: "Maximum d'une fonction continue sur R qui tend vers 0 à l'infini"
notions: [bornes-atteintes]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [continue-bornee-donc-atteint]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ une fonction continue sur $\mathbb{R}$ telle que $\displaystyle\lim_{x \to -\infty} f(x) = \lim_{x \to +\infty} f(x) = 0$.

1. Montre que $f$ est bornée sur $\mathbb{R}$.
2. On suppose qu'il existe $x_0 \in \mathbb{R}$ tel que $f(x_0) > 0$. Montre que $f$ admet un maximum sur $\mathbb{R}$.
3. Donne un exemple de fonction vérifiant les hypothèses de départ qui n'admet pas de minimum sur $\mathbb{R}$.

## Indices
1. Traduis les limites avec $\varepsilon = 1$ pour la question 1, et avec $\varepsilon = f(x_0)$ pour la question 2.
2. Hors d'un segment $[-A,A]$, $f$ est petite ; sur ce segment, applique le théorème des bornes atteintes.
3. Choisis $A$ pour que $x_0 \in [-A,A]$.
4. Pour la question 3, cherche une fonction positive.

## Étape clé
Choisir $A$ de façon que, hors de $[-A,A]$, $f(x) < f(x_0)$, et que $x_0 \in [-A,A]$ : le maximum sur le segment est alors un maximum sur $\mathbb{R}$.

## Corrigé
**1.** Par définition des limites, il existe $A_1 > 0$ tel que $|f(x)| \leq 1$ pour $|x| \geq A_1$. Sur le segment $[-A_1, A_1]$, $f$ est continue, donc bornée : il existe $K \geq 0$ tel que $|f(x)| \leq K$ pour $|x| \leq A_1$. Alors $|f(x)| \leq \max(1, K)$ pour tout réel $x$.

**2.** Posons $\varepsilon = f(x_0) > 0$. Il existe $A > 0$ tel que $|f(x)| < \varepsilon$ pour $|x| \geq A$ ; quitte à augmenter $A$, on peut supposer $A > |x_0|$, donc $x_0 \in [-A,A]$.

$f$ est continue sur le segment $[-A,A]$ : il existe $d \in [-A,A]$ tel que $f(x) \leq f(d)$ pour tout $x \in [-A,A]$. En particulier $f(d) \geq f(x_0)$.

Pour $|x| > A$, $f(x) \leq |f(x)| < f(x_0) \leq f(d)$. Ainsi $f(x) \leq f(d)$ pour tout réel $x$ : $f$ admet un maximum sur $\mathbb{R}$, atteint en $d$.

**3.** $g(x) = e^{-x^2}$ est continue, tend vers $0$ en $\pm\infty$, et $g(x) > 0$ pour tout $x$. Sa borne inférieure est $0$ (car $g > 0$ et $g(x) \to 0$), et elle n'est pas atteinte. Donc $g$ n'a pas de minimum.

## Erreurs fréquentes
- Appliquer directement le théorème des bornes atteintes sur $\mathbb{R}$, qui n'est pas un segment.
- Oublier de s'assurer que $x_0 \in [-A,A]$ : sans cela, rien ne garantit que le maximum sur $[-A,A]$ dépasse les valeurs prises hors du segment.
- Choisir $\varepsilon$ quelconque au lieu de $\varepsilon = f(x_0)$.
