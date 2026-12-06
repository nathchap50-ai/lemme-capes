---
id: theoreme-fondamental-analyse-critique-1
type: critique
titre: "Une dérivée nulle sur R privé de 0"
notions: [theoreme-fondamental-analyse]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [primitive-hors-intervalle-continuite]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
On pose $f(x)=\arctan x+\arctan\frac1x$ pour $x\in\mathbb{R}^*$. Repère la ligne fausse du raisonnement suivant, puis donne l'expression correcte de $f$.

## Raisonnement
1. $f$ est dérivable sur $\mathbb{R}^*$ comme somme et composée de fonctions dérivables.
2. Pour $x\neq0$, $f'(x)=\frac1{1+x^2}-\frac1{x^2}\cdot\frac1{1+\frac1{x^2}}=\frac1{1+x^2}-\frac1{x^2+1}=0$.
3. Une fonction de dérivée nulle est constante, donc $f$ est constante sur $\mathbb{R}^*$.
4. Comme $f(1)=\frac\pi4+\frac\pi4=\frac\pi2$, on a $f(x)=\frac\pi2$ pour tout $x\neq0$.

## Indices
1. Calcule $f(-1)$.
2. Quelle hypothèse sur l'ensemble de définition le résultat « dérivée nulle donc constante » demande-t-il ?
3. $\mathbb{R}^*$ est la réunion de deux intervalles disjoints.

## Étape clé
Le résultat « $f'=0$ entraîne $f$ constante » repose sur l'inégalité des accroissements finis appliquée entre deux points quelconques : il faut que le segment qui les joint soit inclus dans le domaine, c'est-à-dire que le domaine soit un intervalle.

## Corrigé
Les lignes 1 et 2 sont justes. La **ligne 3** est fausse : une fonction de dérivée nulle est constante sur un **intervalle**, et $\mathbb{R}^*=]-\infty,0[\cup]0,+\infty[$ n'en est pas un. On peut seulement dire que $f$ est constante sur chacun des deux intervalles. La ligne 4 est donc fausse elle aussi, par conséquence.

Correction : sur $]0,+\infty[$, $f$ est constante égale à $f(1)=\frac\pi2$. Sur $]-\infty,0[$, $f$ est constante égale à $f(-1)=-\frac\pi4-\frac\pi4=-\frac\pi2$ (la fonction $\arctan$ est impaire). Ainsi

$$
\arctan x+\arctan\frac1x=\begin{cases}\dfrac\pi2&\text{si }x>0,\\[2mm]-\dfrac\pi2&\text{si }x<0.\end{cases}
$$

C'est le même phénomène que pour les primitives : deux primitives d'une même fonction sur $\mathbb{R}^*$ peuvent différer de constantes différentes sur chaque intervalle.

## Erreurs fréquentes
- Chercher une erreur de calcul à la ligne 2 : le calcul est juste.
- Corriger en écrivant $f(x)=\frac\pi2$ pour $x>0$ sans traiter $x<0$.
