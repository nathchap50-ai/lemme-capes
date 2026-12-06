---
id: theoreme-du-rang-vf-1
type: vrai-faux
titre: "Injectivité de R³ dans R²"
notions: [theoreme-du-rang]
geste: appliquer
difficulte: 1
duree: 5
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : aucune application linéaire de $\mathbb{R}^3$ dans $\mathbb{R}^2$ n'est injective.

## Indices
1. Majore le rang d'une telle application.
2. Que donne alors le théorème du rang pour le noyau ?

## Étape clé
$\operatorname{rg} f\leq\dim\mathbb{R}^2=2$, donc $\dim\operatorname{Ker} f\geq 1$.

## Corrigé
**Vrai.** Soit $f\in\mathcal{L}(\mathbb{R}^3,\mathbb{R}^2)$. Comme $\operatorname{Im} f\subset\mathbb{R}^2$, $\operatorname{rg} f\leq 2$, et le théorème du rang donne $\dim\operatorname{Ker} f=3-\operatorname{rg} f\geq 1$. Le noyau n'est pas réduit à $\{0\}$ : $f$ n'est pas injective.

Interprétation : un système linéaire homogène de $2$ équations à $3$ inconnues a toujours une solution non nulle.

## Erreurs fréquentes
- Justifier par « il y a plus d'inconnues que d'équations » sans le relier au noyau.
