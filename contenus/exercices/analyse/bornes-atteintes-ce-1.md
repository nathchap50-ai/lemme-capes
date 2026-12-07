---
id: bornes-atteintes-ce-1
type: contre-exemple
titre: "Des bornes qui ne sont pas atteintes"
notions: [bornes-atteintes]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: [continue-bornee-donc-atteint]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne, en justifiant :
1. une fonction continue et bornée sur $]0,1[$ qui n'atteint ni sa borne inférieure ni sa borne supérieure ;
2. une fonction continue et bornée sur $\mathbb{R}$ qui n'atteint ni sa borne inférieure ni sa borne supérieure ;
3. une fonction continue et bornée sur $[0,1[$ qui n'atteint ni sa borne inférieure ni sa borne supérieure.

## Indices
1. Pour la première, une fonction affine suffit.
2. Pour la deuxième, pense à une fonction strictement croissante avec deux asymptotes horizontales, par exemple un quotient faisant intervenir $|x|$.
3. Pour la troisième, la valeur en $0$ est atteinte : il faut que les deux bornes soient approchées quand $x \to 1$. Fais osciller la fonction près de $1$.
4. Essaie $x \mapsto x \sin \frac{1}{1-x}$.

## Étape clé
Pour la question 3, faire approcher **les deux** bornes au voisinage de la seule extrémité ouverte, $1$, tout en gardant des valeurs strictement comprises entre elles.

## Corrigé
**1.** $f(x) = x$ sur $]0,1[$ : continue, $f(\,]0,1[\,) = \,]0,1[$, donc $\inf f = 0$ et $\sup f = 1$, et aucune n'est atteinte.

**2.** $g(x) = \dfrac{x}{1+|x|}$ sur $\mathbb{R}$ : continue (quotient de fonctions continues, dénominateur $\geq 1$). Pour tout $x$, $|g(x)| = \frac{|x|}{1+|x|} < 1$, donc $g$ est bornée et ne prend ni la valeur $1$ ni la valeur $-1$. Pour $x > 0$, $g(x) = 1 - \frac{1}{1+x} \to 1$ quand $x \to +\infty$, et $g$ est impaire, donc $g(x) \to -1$ en $-\infty$ : $\sup g = 1$ et $\inf g = -1$, non atteintes. (La fonction $\arctan$, avec $\pm\frac{\pi}{2}$, convient aussi.)

**3.** $h(x) = x \sin \dfrac{1}{1-x}$ sur $[0,1[$.
- $h$ est continue (produit et composée de fonctions continues, $1 - x \neq 0$).
- Pour tout $x \in [0,1[$, $|h(x)| \leq x < 1$ : $h$ est bornée et ne prend jamais les valeurs $1$ ni $-1$.
- Pour $n \geq 1$, posons $x_n = 1 - \dfrac{1}{\pi/2 + 2n\pi}$ et $x'_n = 1 - \dfrac{1}{3\pi/2 + 2n\pi}$, qui sont dans $[0,1[$. Alors $h(x_n) = x_n \sin\left(\frac{\pi}{2} + 2n\pi\right) = x_n \to 1$ et $h(x'_n) = -x'_n \to -1$.

Donc $\sup h = 1$ et $\inf h = -1$ : $1$ majore $h$ et pour tout $\varepsilon > 0$, $h(x_n) > 1 - \varepsilon$ pour $n$ assez grand (de même pour $-1$). Aucune des deux bornes n'est atteinte.

Ces trois exemples montrent que les deux hypothèses « fermé » et « borné » du théorème sont indispensables.

## Erreurs fréquentes
- Proposer $x \mapsto \frac1x$ sur $]0,1[$ : elle n'est pas bornée, ce qui ne répond pas à la question.
- Pour la question 3, proposer $x \mapsto x$ : sa borne inférieure $0$ est atteinte en $0$.
- Affirmer $\sup h = 1$ sans exhiber de suite dont l'image tend vers $1$.
