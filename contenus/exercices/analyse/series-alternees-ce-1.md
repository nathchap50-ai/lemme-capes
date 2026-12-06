---
id: series-alternees-ce-1
type: contre-exemple
titre: "Deux termes équivalents, deux natures différentes"
notions: [series-alternees]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: [capes-ext-bac3-2027]
confusions: [equivalents-signe-non-constant]
origine: lemme
relecture: a-relire
---

## Énoncé
Trouve deux suites réelles $(u_n)_{n\geq2}$ et $(v_n)_{n\geq2}$, ne s'annulant pas, telles que $u_n\sim v_n$, que la série $\sum v_n$ converge et que la série $\sum u_n$ diverge. Vérifie chaque propriété. Quelle hypothèse du théorème de comparaison par équivalents est absente ?

## Indices
1. Il faut des termes de signe variable : pars d'une série alternée convergente.
2. Ajoute à $v_n$ un terme positif négligeable devant $v_n$ mais dont la série diverge.
3. Essaie $v_n=\frac{(-1)^n}{\sqrt n}$ et $u_n=v_n+\frac1n$.

## Étape clé
Trouver une perturbation $\frac1n$ négligeable devant $|v_n|=\frac1{\sqrt n}$, mais dont la série diverge : elle ne change pas l'équivalent et change la nature.

## Corrigé
Pour $n\geq2$, posons $v_n=\frac{(-1)^n}{\sqrt n}$ et $u_n=\frac{(-1)^n}{\sqrt n}+\frac1n$.

- **Non-annulation.** $v_n\neq0$ ; et $u_n=\frac{(-1)^n\sqrt n+1}{n}$ ne s'annule pas, car $\sqrt n>1$ pour $n\geq2$. (Pour $n=1$, on aurait $u_1=0$ : c'est pourquoi on part de $n=2$.)
- **Équivalence.** $\frac{u_n}{v_n}=1+\frac{(-1)^n}{\sqrt n}\to1$, donc $u_n\sim v_n$.
- **$\sum v_n$ converge** par le critère spécial des séries alternées : $\left(\frac1{\sqrt n}\right)$ est décroissante et tend vers $0$.
- **$\sum u_n$ diverge** : si elle convergeait, $\sum\frac1n=\sum(u_n-v_n)$ convergerait par linéarité, ce qui est faux.

L'hypothèse absente est le **signe constant** de $(v_n)$ à partir d'un certain rang : le théorème de comparaison par équivalents ne vaut que pour des séries de signe constant. Remarque : $\sum v_n$ n'est pas absolument convergente ; si elle l'était, $\sum u_n$ le serait aussi, car $|u_n|\sim|v_n|$.

## Erreurs fréquentes
- Choisir $v_n=\frac{(-1)^n}{n}$ et $u_n=v_n+\frac1n$ : alors $\frac{u_n}{v_n}=1+(-1)^n$ ne tend pas vers $1$, les suites ne sont pas équivalentes.
- Oublier de démontrer la convergence de $\sum v_n$.
