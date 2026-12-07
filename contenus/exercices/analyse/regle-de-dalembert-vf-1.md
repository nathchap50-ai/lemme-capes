---
id: regle-de-dalembert-vf-1
type: vrai-faux
titre: "Un rapport qui tend vers 1, mais assez vite par en dessous"
notions: [regle-de-dalembert]
geste: rediger-preuve
difficulte: 3
duree: 15
profils: []
confusions: [rapport-inferieur-a-un-donc-converge]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(u_n)_{n\geq3}$ une suite de réels strictement positifs telle que, pour tout $n\geq3$,

$$
\frac{u_{n+1}}{u_n}\leq1-\frac2n .
$$

Vrai ou faux : la série $\sum u_n$ converge. Que se passe-t-il si l'on remplace $1-\frac2n$ par $1-\frac1n$ ?

## Indices
1. La règle de d'Alembert ne s'applique pas : le majorant tend vers $1$.
2. Compare $1-\frac2n$ à $\left(1-\frac1n\right)^2$.
3. Pose $v_n=\frac{1}{(n-1)^2}$ et calcule $\frac{v_{n+1}}{v_n}$ : que peux-tu dire de la suite $\left(\frac{u_n}{v_n}\right)$ ?

## Étape clé
Comparer les **rapports** : si $\frac{u_{n+1}}{u_n}\leq\frac{v_{n+1}}{v_n}$ avec des termes positifs, alors $\frac{u_n}{v_n}$ décroît, donc $u_n\leq Cv_n$. On choisit $v_n$ dans une série de Riemann convergente dont le rapport est exactement $\left(1-\frac1n\right)^2$.

## Corrigé
**L'affirmation est vraie.** Pour $n\geq2$, $v_n=\frac{1}{(n-1)^2}>0$ vérifie

$$
\frac{v_{n+1}}{v_n}=\frac{(n-1)^2}{n^2}=\left(1-\frac1n\right)^2=1-\frac2n+\frac1{n^2}\geq1-\frac2n .
$$

Donc, pour $n\geq3$, $\frac{u_{n+1}}{u_n}\leq\frac{v_{n+1}}{v_n}$, et comme tous les termes sont strictement positifs, $\frac{u_{n+1}}{v_{n+1}}\leq\frac{u_n}{v_n}$. La suite $\left(\frac{u_n}{v_n}\right)_{n\geq3}$ est décroissante, d'où, pour $n\geq3$,

$$
0<u_n\leq\frac{u_3}{v_3}\,v_n=\frac{4u_3}{(n-1)^2} .
$$

La série $\sum_{n\geq3}\frac{1}{(n-1)^2}=\sum_{m\geq2}\frac1{m^2}$ converge (Riemann, exposant $2$) ; par comparaison de séries à termes positifs, $\sum u_n$ converge.

**Avec $1-\frac1n$, on ne peut pas conclure.**
- $u_n=\frac{1}{n-1}$ ($n\geq2$) vérifie $\frac{u_{n+1}}{u_n}=\frac{n-1}{n}=1-\frac1n$, et $\sum u_n$ diverge (série harmonique décalée).
- $u_n=\frac{1}{n^2}$ vérifie aussi l'inégalité pour $n\geq2$ : $\frac{u_{n+1}}{u_n}=1-\frac{2n+1}{(n+1)^2}$ et $\frac{2n+1}{(n+1)^2}\geq\frac1n\iff n^2-n-1\geq0$, vrai pour $n\geq2$. Ici la série converge.

**À retenir.** Quand le rapport tend vers $1$, c'est la **vitesse** à laquelle il s'approche de $1$ qui décide : $1-\frac{2}{n}$ suffit, $1-\frac1n$ non. (C'est l'idée de la règle de Raabe-Duhamel, hors programme.)

## Erreurs fréquentes
- Conclure « faux » parce que le rapport tend vers $1$ : le cas douteux de d'Alembert dit qu'on ne peut pas conclure **par cette règle**, pas que la série diverge.
- Comparer les termes $u_n$ et $v_n$ directement, au lieu de comparer leurs rapports.
- Démarrer à $n=2$ : $1-\frac22=0$ forcerait $u_3\leq0$, ce qui contredit la stricte positivité.
