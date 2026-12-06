---
id: sommes-de-riemann-critique-1
type: critique
titre: "Une somme de termes qui tendent vers 0"
notions: [sommes-de-riemann]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [somme-de-n-termes-tendant-vers-zero]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un étudiant étudie, pour $n\in\mathbb{N}^*$, la suite $S_n=\displaystyle\sum_{k=1}^n\frac1{n+k}$. Repère la ligne fausse de son raisonnement, explique l'erreur et donne la bonne limite.

## Raisonnement
1. Pour tout $k\in\llbracket 1,n\rrbracket$, on a $0<\frac1{n+k}\leq\frac1{n+1}$.
2. Pour tout $k$ fixé, $\frac1{n+k}\to0$ quand $n\to+\infty$.
3. Une somme de termes qui tendent tous vers $0$ tend vers $0$, donc $S_n\to0$.

## Indices
1. Combien de termes compte $S_n$ ?
2. Utilise la ligne 1 pour minorer $S_n$ : $\frac1{n+k}\geq\frac1{2n}$.
3. Écris $S_n$ comme une somme de Riemann.

## Étape clé
La règle « la limite d'une somme est la somme des limites » vaut pour un nombre **fixé** de termes, pas pour une somme de $n$ termes.

## Corrigé
Les lignes 1 et 2 sont justes. La **ligne 3** est fausse : la somme comporte $n$ termes, nombre qui tend vers $+\infty$ ; le théorème sur la limite d'une somme ne s'applique qu'à un nombre fixé de termes.

L'erreur se voit aussi par un encadrement : pour $k\in\llbracket1,n\rrbracket$, $\frac1{n+k}\geq\frac1{2n}$, donc $S_n\geq n\cdot\frac1{2n}=\frac12$. La suite ne peut pas tendre vers $0$.

Bonne méthode : $S_n=\frac1n\sum_{k=1}^n\frac1{1+k/n}$ est une somme de Riemann de $f:x\mapsto\frac1{1+x}$, continue sur $[0,1]$. Donc

$$
\lim_{n\to+\infty}S_n=\int_0^1\frac{\mathrm{d}x}{1+x}=\ln2 .
$$

## Erreurs fréquentes
- Désigner la ligne 1 comme fausse : l'inégalité est vraie, car $n+k\geq n+1$.
- Corriger en affirmant que $S_n\to+\infty$ « car on somme $n$ termes » : la ligne 1 donne aussi $S_n\leq\frac n{n+1}<1$.
