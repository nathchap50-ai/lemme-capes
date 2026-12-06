---
id: chaines-de-markov-demo-1
type: demonstration
titre: "Convergence de la chaîne à deux états"
notions: [chaines-de-markov]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [invariante-donc-limite]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $a,b\in[0,1]$ avec $a+b>0$, et $(X_n)$ une chaîne de Markov sur $\{1,2\}$ de matrice de transition $P=\begin{pmatrix}1-a&a\\b&1-b\end{pmatrix}$. On note $p_n=P(X_n=1)$.

1. Montre que $p_{n+1}=(1-a-b)p_n+b$.
2. Montre que $\pi=\left(\frac{b}{a+b},\frac{a}{a+b}\right)$ est l'unique loi invariante.
3. Montre que si $a+b<2$, $p_n\to\frac{b}{a+b}$ pour toute loi initiale. Que se passe-t-il si $a=b=1$ ?

## Indices
1. Écris $\pi_{n+1}=\pi_nP$ avec $\pi_n=(p_n,1-p_n)$.
2. Une loi $(x,1-x)$ est invariante si et seulement si $x=(1-a-b)x+b$.
3. Pose $u_n=p_n-\frac{b}{a+b}$ ; c'est une suite géométrique de raison $1-a-b$.

## Étape clé
Vérifier que $|1-a-b|<1$ sous les hypothèses $a+b>0$ et $a+b<2$.

## Corrigé
**1.** $\pi_{n+1}=\pi_nP$ donne $p_{n+1}=(1-a)p_n+b(1-p_n)=(1-a-b)p_n+b$.

**2.** Une loi sur $\{1,2\}$ s'écrit $(x,1-x)$ avec $x\in[0,1]$. Elle est invariante si et seulement si $x=(1-a)x+b(1-x)$ (la seconde coordonnée s'en déduit, les deux sommant à $1$), soit $(a+b)x=b$, d'où $x=\frac{b}{a+b}\in[0,1]$ car $a+b>0$. La loi invariante existe et est unique.

**3.** Posons $u_n=p_n-\frac{b}{a+b}$. Comme $\frac{b}{a+b}=(1-a-b)\frac{b}{a+b}+b$, on obtient $u_{n+1}=(1-a-b)u_n$, donc $u_n=(1-a-b)^nu_0$. Puisque $0<a+b<2$, on a $-1<1-a-b<1$, donc $u_n\to 0$ : $p_n\to\frac{b}{a+b}$, quel que soit $p_0$.

Si $a=b=1$, $1-a-b=-1$ et $u_n=(-1)^nu_0$. Pour $p_0=1$, $p_n$ alterne entre $1$ et $0$ et ne converge pas, bien que $\left(\frac12,\frac12\right)$ soit invariante.

## Erreurs fréquentes
- Oublier le cas $1-a-b=-1$, où la suite géométrique ne tend pas vers $0$.
- Affirmer l'unicité sans résoudre l'équation $\pi=\pi P$.
