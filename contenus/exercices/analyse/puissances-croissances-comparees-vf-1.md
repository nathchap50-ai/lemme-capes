---
id: puissances-croissances-comparees-vf-1
type: vrai-faux
titre: "Logarithme et racine carrée"
notions: [puissances-croissances-comparees]
geste: rediger-preuve
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Justifie.

« Pour tout réel $x > 0$, $\ln x < \sqrt{x}$. »

## Indices
1. Les croissances comparées donnent l'inégalité pour $x$ assez grand seulement : il faut un argument valable pour **tout** $x > 0$.
2. Étudie $g : x \mapsto \sqrt x - \ln x$ sur $]0, +\infty[$.
3. $g'(x) = \frac{\sqrt x - 2}{2x}$ : où $g$ atteint-elle son minimum ?

## Étape clé
Calculer le minimum de $g$, $g(4) = 2 - \ln 4$, et prouver qu'il est strictement positif sans calculatrice : $\ln 4 < 2 \iff 4 < e^2$.

## Corrigé
**Vrai.** Soit $g(x) = \sqrt x - \ln x$ pour $x > 0$. $g$ est dérivable et
$$
g'(x) = \frac{1}{2\sqrt x} - \frac1x = \frac{\sqrt x - 2}{2x}.
$$
Donc $g' < 0$ sur $]0, 4[$ et $g' > 0$ sur $]4, +\infty[$ : $g$ est décroissante sur $]0, 4]$, croissante sur $[4, +\infty[$, et admet un minimum en $4$ :
$$
g(4) = 2 - \ln 4 .
$$
Or $e > 2$, donc $e^2 > 4$, et par stricte croissance de $\ln$, $2 > \ln 4$. Ainsi $g(x) \geq g(4) > 0$ pour tout $x > 0$, c'est-à-dire $\ln x < \sqrt x$.

Remarque : la croissance comparée $\frac{\ln x}{\sqrt x} \to 0$ ne suffit pas, elle ne donne l'inégalité que pour $x$ assez grand.

## Erreurs fréquentes
- Se contenter de « par croissances comparées » : la limite ne dit rien sur les petites valeurs de $x$.
- Écrire $g'(x) = \frac{1}{\sqrt x} - \frac1x$ (dérivée de $\sqrt x$ fausse).
- Affirmer $g(4) > 0$ avec une valeur décimale de $\ln 4$ non justifiée : on compare plutôt $4$ et $e^2$.
