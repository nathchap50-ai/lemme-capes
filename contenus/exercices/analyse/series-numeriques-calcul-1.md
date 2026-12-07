---
id: series-numeriques-calcul-1
type: calcul
titre: "Une somme télescopique d'arc tangentes"
notions: [series-numeriques]
utilise: [fonctions-trigonometriques-reciproques]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [suite-confondue-avec-serie]
reponse: '\frac{\pi}{2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n\in\mathbb{N}$, on pose $u_n=\arctan\dfrac{1}{n^2+n+1}$.

1. Montre que pour tous réels $a>b\geq0$, $\arctan a-\arctan b=\arctan\dfrac{a-b}{1+ab}$.
2. En déduire que la série $\sum_{n\geq0}u_n$ converge et calcule $\sum_{n=0}^{+\infty}u_n$.

## Indices
1. Pour $a > b \geq 0$, situe $\theta = \arctan a - \arctan b$ dans un intervalle où $\tan$ est bijective, puis calcule $\tan\theta$.
2. Remarque que $n^2+n+1 = 1 + n(n+1)$.
3. Écris $u_n = \arctan(n+1) - \arctan n$ et calcule la somme partielle $S_N=\sum_{n=0}^{N}u_n$.

## Étape clé
Reconnaître une différence $a_{n+1} - a_n$ avec $a_n = \arctan n$ : la somme partielle se télescope en $\arctan(N+1) - \arctan 0$, dont la limite se lit sur $\arctan$.

## Corrigé
1. Soit $a>b\geq0$ et $\theta=\arctan a-\arctan b$. Comme $\arctan$ est strictement croissante et à valeurs dans $\left[0,\frac\pi2\right[$ sur $[0,+\infty[$, on a $0<\theta<\frac\pi2$. La formule d'addition donne

$$
\tan\theta=\frac{\tan(\arctan a)-\tan(\arctan b)}{1+\tan(\arctan a)\tan(\arctan b)}=\frac{a-b}{1+ab} .
$$

Comme $\theta\in\left]-\frac\pi2,\frac\pi2\right[$, $\theta=\arctan(\tan\theta)=\arctan\frac{a-b}{1+ab}$.

2. Pour $n\in\mathbb{N}$, avec $a=n+1>b=n\geq0$ : $\frac{a-b}{1+ab}=\frac{1}{1+n(n+1)}=\frac{1}{n^2+n+1}$, donc

$$
u_n=\arctan(n+1)-\arctan n .
$$

Pour $N\in\mathbb{N}$, la somme partielle se télescope :

$$
S_N=\sum_{n=0}^{N}\bigl(\arctan(n+1)-\arctan n\bigr)=\arctan(N+1)-\arctan 0=\arctan(N+1) .
$$

Comme $\arctan x\to\frac\pi2$ quand $x\to+\infty$, la suite $(S_N)$ converge vers $\frac\pi2$. La série converge et

$$
\sum_{n=0}^{+\infty}\arctan\frac{1}{n^2+n+1}=\frac\pi2 .
$$

**Contrôle.** $u_0=\arctan 1=\frac\pi4$ et $u_1=\arctan\frac13\approx0{,}32$ : $S_1\approx1{,}11=\arctan 2$.

## Erreurs fréquentes
- Appliquer « $\arctan a-\arctan b=\arctan\frac{a-b}{1+ab}$ » sans vérifier que la différence est dans $\left]-\frac\pi2,\frac\pi2\right[$ : c'est ce qui autorise à composer par $\arctan$.
- Écrire directement $\sum_{n=0}^{+\infty}\arctan(n+1)-\sum_{n=0}^{+\infty}\arctan n$ : ces deux séries divergent grossièrement.
- Oublier le terme $n = 0$ et trouver $\frac\pi4$.
