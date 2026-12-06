---
id: comparaison-serie-integrale-annale-1
type: annale-question
titre: "Convergence de H_n − ln n"
notions: [comparaison-serie-integrale]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques bac+3, session 2026, première épreuve écrite, exercice 2, questions 5c et 7a à 7c"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19731/download
page: 4
---

## Énoncé
Pour $n\geq1$, on note $H_n=\sum_{k=1}^{n}\frac1k$ et $u_n=H_n-\ln n$.

1. Montre que pour tout $n\geq2$, $u_n=\dfrac1n+\sum_{k=1}^{n-1}\left(\dfrac1k-\int_k^{k+1}\dfrac{dt}{t}\right)$.
2. En déduire que $(u_n)_{n\geq1}$ est décroissante et à valeurs positives.
3. Conclus que $(u_n)$ converge, puis que $H_n\sim\ln n$. Que dire de la limite de $(H_n)$ ?

## Indices
1. Calcule $\sum_{k=1}^{n-1}\int_k^{k+1}\frac{dt}{t}$ par la relation de Chasles.
2. Pour $t\in[k,k+1]$, compare $\frac1t$ à $\frac1k$ et à $\frac1{k+1}$.
3. Étudie le signe de $u_{n+1}-u_n$ en l'écrivant comme $\frac{1}{n+1}-\int_n^{n+1}\frac{dt}t$.
4. Pour l'équivalent, écris $\frac{H_n}{\ln n}=1+\frac{u_n}{\ln n}$.

## Étape clé
Reconnaître dans $u_{n+1}-u_n$ et dans chaque terme de la somme la comparaison entre la valeur de $t\mapsto\frac1t$ en un entier et son intégrale sur un intervalle de longueur $1$ : la décroissance de $t\mapsto\frac1t$ donne le signe.

## Corrigé
1. Soit $n\geq2$. Par la relation de Chasles, $\sum_{k=1}^{n-1}\int_k^{k+1}\frac{dt}{t}=\int_1^n\frac{dt}{t}=\ln n$. Donc

$$
\frac1n+\sum_{k=1}^{n-1}\left(\frac1k-\int_k^{k+1}\frac{dt}{t}\right)=\frac1n+H_{n-1}-\ln n=H_n-\ln n=u_n .
$$

2. **Signe.** Pour $k\geq1$ et $t\in[k,k+1]$, $\frac1t\leq\frac1k$ (décroissance de $t\mapsto\frac1t$ sur $]0,+\infty[$), donc par croissance de l'intégrale $\int_k^{k+1}\frac{dt}{t}\leq\frac1k$. Chaque terme de la somme est positif, et $\frac1n>0$ : $u_n>0$ pour $n\geq2$. De plus $u_1=1>0$.

**Monotonie.** Pour $n\geq1$,

$$
u_{n+1}-u_n=\frac{1}{n+1}-\big(\ln(n+1)-\ln n\big)=\frac{1}{n+1}-\int_n^{n+1}\frac{dt}{t}\leq0,
$$

car $\frac1t\geq\frac{1}{n+1}$ pour $t\in[n,n+1]$. La suite $(u_n)$ est décroissante.

3. $(u_n)$ est décroissante et minorée par $0$ : elle converge, vers un réel $\gamma\geq0$ (la constante d'Euler, $\gamma\approx0{,}577$). Pour $n\geq2$, $\ln n>0$ et $\frac{H_n}{\ln n}=1+\frac{u_n}{\ln n}$. Comme $(u_n)$ est bornée et $\ln n\to+\infty$, $\frac{u_n}{\ln n}\to0$, donc $H_n\sim\ln n$. En particulier $H_n\to+\infty$ : on retrouve la divergence de la série harmonique.

## Erreurs fréquentes
- Écrire $u_{n+1}-u_n=\frac{1}{n+1}-\ln\left(\frac{n+1}{n}\right)$ puis affirmer le signe sans argument : il faut l'encadrement intégral, ou l'inégalité $\ln(1+x)\geq\frac{x}{1+x}$ démontrée.
- Conclure $H_n\sim\ln n$ à partir de « $u_n$ converge » sans écrire le quotient.
- Le rapport du jury bac+3 2026 demande d'expliciter les arguments de passage à la limite (somme, produit, comparaison).
