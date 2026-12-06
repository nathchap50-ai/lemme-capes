---
id: relations-comparaison-vf-1
type: vrai-faux
titre: "Équivalence et différence de limite nulle"
notions: [relations-comparaison]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [equivalent-difference-nulle]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(u_n)$ et $(v_n)$ deux suites de réels strictement positifs. On considère l'assertion :

« Si $u_n - v_n \to 0$, alors $u_n \sim v_n$. »

Est-elle vraie ou fausse ? Justifie, puis examine la réciproque.

## Indices
1. Revois ce que mesure l'équivalence : un quotient ou une différence ?
2. Cherche deux suites qui tendent toutes deux vers $0$ à des vitesses différentes.
3. Pour la réciproque, prends deux suites qui tendent vers $+\infty$.

## Étape clé
L'équivalence compare $u_n$ et $v_n$ **relativement** à la taille de $v_n$ : il faut $\frac{u_n - v_n}{v_n} \to 0$, pas $u_n - v_n \to 0$.

## Corrigé
**L'assertion est fausse.** Pour $n \geq 1$, posons $u_n = \frac1n$ et $v_n = \frac1{n^2}$. Ce sont des réels strictement positifs, et $u_n - v_n = \frac1n - \frac1{n^2} \to 0$. Pourtant $\frac{u_n}{v_n} = n \to +\infty$, donc $u_n \not\sim v_n$.

**La réciproque est fausse aussi.** Avec $u_n = n^2 + n$ et $v_n = n^2$ ($n \geq 1$), on a $\frac{u_n}{v_n} = 1 + \frac1n \to 1$, donc $u_n \sim v_n$, alors que $u_n - v_n = n \to +\infty$.

**Ce qui est vrai.** Si $(v_n)$ est **bornée** (à partir d'un certain rang), alors $u_n \sim v_n$ entraîne $u_n - v_n \to 0$, puisque $u_n - v_n = \varepsilon_n v_n$ avec $\varepsilon_n \to 0$. Et si $(v_n)$ converge vers un réel $\ell \neq 0$, les deux propriétés sont équivalentes, car elles signifient toutes deux $u_n \to \ell$.

## Erreurs fréquentes
- Donner un exemple où les deux suites ont la même limite finie non nulle : dans ce cas l'assertion est vraie, l'exemple ne réfute rien.
- Choisir $v_n = 0$ : la suite doit être strictement positive, et $u_n \sim 0$ n'a pas le sens voulu.
