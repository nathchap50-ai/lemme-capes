---
id: comparaison-serie-integrale-calcul-1
type: calcul
titre: "Équivalent de la somme des inverses des racines"
notions: [comparaison-serie-integrale]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '2\sqrt{n}'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n\geq1$, on pose $S_n=\sum_{k=1}^{n}\dfrac{1}{\sqrt k}$. Encadre $S_n$ à l'aide d'intégrales et donne un équivalent simple de $S_n$ quand $n\to+\infty$.

## Indices
1. La fonction $f:t\mapsto\frac1{\sqrt t}$ vérifie-t-elle les hypothèses de la comparaison série-intégrale sur $[1,+\infty[$ ?
2. Pour $k\geq1$, encadre $\frac1{\sqrt k}$ par $\int_k^{k+1}f$ et, pour $k\geq2$, par $\int_{k-1}^kf$.
3. Une primitive de $f$ est $t\mapsto2\sqrt t$.

## Étape clé
Traiter à part le terme $k=1$ dans la majoration, car $\int_{0}^{1}f$ n'est pas dans le cadre de $[1,+\infty[$.

## Corrigé
La fonction $f:t\mapsto\frac1{\sqrt t}$ est continue, positive et décroissante sur $[1,+\infty[$. Pour $k\geq1$ et $t\in[k,k+1]$, $f(k+1)\leq f(t)\leq f(k)$, d'où par croissance de l'intégrale

$$
\int_k^{k+1}\frac{dt}{\sqrt t}\leq\frac1{\sqrt k}\quad(k\geq1),\qquad\frac1{\sqrt k}\leq\int_{k-1}^{k}\frac{dt}{\sqrt t}\quad(k\geq2).
$$

En sommant :

$$
\int_1^{n+1}\frac{dt}{\sqrt t}\leq S_n\leq1+\int_1^n\frac{dt}{\sqrt t},\quad\text{soit}\quad2\sqrt{n+1}-2\leq S_n\leq2\sqrt n-1 .
$$

En divisant par $2\sqrt n>0$ : $\sqrt{1+\frac1n}-\frac{1}{\sqrt n}\leq\frac{S_n}{2\sqrt n}\leq1-\frac{1}{2\sqrt n}$. Les deux bornes tendent vers $1$, donc par encadrement $\frac{S_n}{2\sqrt n}\to1$ :

$$
S_n\sim2\sqrt n .
$$

## Erreurs fréquentes
- Oublier de vérifier la décroissance de $f$.
- Majorer par $\int_0^n\frac{dt}{\sqrt t}=2\sqrt n$ : c'est correct ici (intégrale convergente en $0$), mais ce n'est pas le cadre du théorème ; il faut le justifier.
- Conclure « $S_n\sim\sqrt n$ » en oubliant le facteur $2$ de la primitive.
