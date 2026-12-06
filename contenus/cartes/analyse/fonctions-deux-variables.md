---
notions: [fonctions-deux-variables]
profils: [capes-ext-bac3-2027]
origine: lemme
relecture: a-relire
---

## Définis « $f$ tend vers $\ell$ en $a$ » pour $f : D \subset \mathbb{R}^2 \to \mathbb{R}$ {#limite}
Pour tout $\varepsilon > 0$, il existe $\eta > 0$ tel que pour tout $(x,y) \in D$, $\|(x,y) - a\| < \eta \Rightarrow |f(x,y) - \ell| < \varepsilon$, avec $\|(x,y)\| = \sqrt{x^2+y^2}$.

## Des fonctions partielles continues en $a$ donnent-elles $f$ continue en $a$ ? {#partielles}
Non. $f(x,y) = \frac{xy}{x^2+y^2}$, $f(0,0) = 0$ : $f(x,0) = f(0,y) = 0$, mais $f(t,t) = \frac12$ pour $t \neq 0$.

## La même limite le long de toutes les droites suffit-elle ? {#droites}
Non. $f(x,y) = \frac{x^2y}{x^4+y^2}$ tend vers $0$ le long de toute droite passant par l'origine, mais $f(x,x^2) = \frac12$.

## Énonce la méthode des coordonnées polaires en $(0,0)$ {#polaires}
S'il existe $g$ avec $g(r) \to 0$ quand $r \to 0^+$ et $|f(r\cos\theta, r\sin\theta) - \ell| \leq g(r)$ pour tout $r$ petit et **tout** $\theta$, alors $f$ tend vers $\ell$ en $(0,0)$. La majoration ne doit pas dépendre de $\theta$.

## Comment montrer qu'une fonction n'a pas de limite en $a$ ? {#non-limite}
Trouver deux suites (ou deux chemins) tendant vers $a$ le long desquels $f$ a deux limites différentes, ou une suite le long de laquelle $f$ n'a pas de limite.

## Trois inégalités utiles pour majorer en $(0,0)$ {#inegalites}
$|x| \leq \|(x,y)\|$, $|y| \leq \|(x,y)\|$ et $|xy| \leq \frac12(x^2+y^2)$.

## Les limites itérées $\lim_{x\to0}\lim_{y\to0} f$ et $\lim_{y\to0}\lim_{x\to0} f$ décident-elles de la limite ? {#iterees}
Non. Pour $\frac{x^2-y^2}{x^2+y^2}$ elles valent $1$ et $-1$ ; pour $\frac{xy}{x^2+y^2}$ elles valent toutes deux $0$ et $f$ n'a pourtant pas de limite en $(0,0)$.

## Énonce le théorème des bornes atteintes dans $\mathbb{R}^2$ {#bornes}
Une fonction continue sur une partie fermée, bornée et non vide de $\mathbb{R}^2$ est bornée et atteint ses bornes.

## Lignes de niveau de $(x,y) \mapsto x^2+y^2$ {#niveau}
Pour $k>0$ : le cercle de centre $O$ et de rayon $\sqrt{k}$ ; pour $k=0$ : le point $O$ ; pour $k<0$ : l'ensemble vide.
