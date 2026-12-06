---
id: changement-de-variable-critique-1
type: critique
titre: "Une intégrale positive qui serait nulle"
notions: [changement-de-variable]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [changement-variable-mal-pose]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Repère la ligne fausse du raisonnement suivant, explique pourquoi, et donne la valeur exacte de $I$.

## Raisonnement
1. On pose $I=\int_{-1}^1\frac{\mathrm{d}x}{1+x^2}$.
2. On fait le changement de variable $x=\frac1t$, $\mathrm{d}x=-\frac{\mathrm{d}t}{t^2}$ ; pour $x=-1$, $t=-1$ et pour $x=1$, $t=1$.
3. Donc $I=\int_{-1}^1\frac1{1+\frac1{t^2}}\cdot\left(-\frac1{t^2}\right)\mathrm{d}t=-\int_{-1}^1\frac{\mathrm{d}t}{t^2+1}=-I$.
4. Donc $2I=0$ et $I=0$.

## Indices
1. Le résultat est-il plausible pour une fonction strictement positive ?
2. Quelles hypothèses la fonction $\varphi$ doit-elle vérifier sur le segment $[-1,1]$ ?
3. Quelle est la valeur de $t$ qui pose problème ?

## Étape clé
Vérifier que $\varphi:t\mapsto\frac1t$ est définie et de classe $C^1$ sur tout le segment des nouvelles bornes, et pas seulement aux bornes.

## Corrigé
La **ligne 2** est fausse. Le théorème de changement de variable demande une fonction $\varphi$ de classe $C^1$ sur **tout** le segment $[-1,1]$ ; or $\varphi:t\mapsto\frac1t$ n'est pas définie en $0$. Vérifier que $\varphi(-1)=-1$ et $\varphi(1)=1$ ne suffit pas : quand $t$ parcourt $[-1,0[$, $x=\frac1t$ parcourt $]-\infty,-1]$, et non $[-1,1]$. Le calcul de la ligne 3 est algébriquement juste, mais il repose sur une formule qui ne s'applique pas.

L'absurdité se voit aussi directement : l'intégrande est continu et strictement positif sur $[-1,1]$, donc $I>0$.

Valeur exacte : $I=\big[\arctan x\big]_{-1}^1=\frac\pi4-\left(-\frac\pi4\right)=\frac\pi2$.

## Erreurs fréquentes
- Accuser la ligne 3 : le calcul est correct, c'est son point de départ qui ne l'est pas.
- Croire qu'il suffit de vérifier les bornes ; il faut une fonction $\varphi$ de classe $C^1$ sur tout le segment.
