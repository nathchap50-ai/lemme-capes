---
id: series-de-fonctions-vf-1
type: vrai-faux
titre: "Uniforme, donc normale ?"
notions: [series-de-fonctions]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [convergence-uniforme-donc-normale]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
L'assertion suivante est-elle vraie ou fausse ? Justifie.

« Si une série de fonctions $\sum f_n$ converge uniformément sur un intervalle $I$, alors elle converge normalement sur $I$. »

## Indices
1. La convergence normale impose la convergence de $\sum \|f_n\|_\infty$ : cherche des termes de taille $\frac1n$.
2. Pour que la série converge quand même uniformément, pense aux séries alternées.
3. Essaie $f_n(x) = \dfrac{(-1)^n}{n + x}$ sur $[0, +\infty[$.

## Étape clé
Majorer le reste $R_n(x)$ **uniformément en $x$** grâce au critère des séries alternées.

## Corrigé
**Faux.** Soit $f_n(x) = \dfrac{(-1)^n}{n + x}$ pour $n \geq 1$ et $x \in [0, +\infty[$.

*Convergence uniforme.* Pour $x \geq 0$ fixé, la suite $\left(\frac{1}{n+x}\right)_{n \geq 1}$ est positive, décroissante et tend vers $0$. Par le critère des séries alternées, $\sum f_n(x)$ converge et son reste vérifie
$$
|R_n(x)| \leq \frac{1}{n + 1 + x} \leq \frac{1}{n+1}.
$$
Le majorant est indépendant de $x$ et tend vers $0 $ : la convergence est uniforme sur $[0, +\infty[$.

*Pas de convergence normale.* $\|f_n\|_\infty = \sup_{x \geq 0} \frac{1}{n + x} = \frac1n$, et la série harmonique $\sum \frac1n$ diverge.

La convergence normale est une condition suffisante de convergence uniforme, pas une condition nécessaire.

## Erreurs fréquentes
- Conclure « pas de convergence uniforme » de l'absence de convergence normale.
- Utiliser le critère des séries alternées sans vérifier la décroissance de $\left(\frac{1}{n+x}\right)$, ou sans en tirer la majoration du reste.
