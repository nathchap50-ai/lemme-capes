---
id: inegalites-integrales-valeur-moyenne-demo-1
type: demonstration
titre: "Intégrales de tⁿf(t) sur [0,1]"
notions: [inegalites-integrales-valeur-moyenne]
geste: rediger-preuve
difficulte: 3
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ continue sur $[0,1]$. Pour $n\in\mathbb{N}$, on pose $u_n=\displaystyle\int_0^1t^nf(t)\,\mathrm{d}t$.

1. Montre que $u_n\to0$.
2. Application : montre que la suite de terme général $J_n=\displaystyle\int_0^1\frac{t^n}{1+t^2}\,\mathrm{d}t$ converge.
3. Montre que $(n+1)u_n\to f(1)$.

## Indices
1. $f$ est bornée sur le segment : note $M=\max_{[0,1]}|f|$.
2. Pour 3, écris $(n+1)u_n-f(1)=(n+1)\int_0^1t^n\big(f(t)-f(1)\big)\,\mathrm{d}t$.
3. Coupe l'intégrale en $1-\delta$, où $\delta$ est donné par la continuité de $f$ en $1$.
4. Sur $[0,1-\delta]$, $t^n\leq(1-\delta)^n$, qui tend vers $0$ beaucoup plus vite que $\frac1{n+1}$.

## Étape clé
Pour la question 3, le découpage en deux morceaux : près de $1$, $|f(t)-f(1)|\leq\varepsilon$ ; loin de $1$, $t^n$ est géométriquement petit.

## Corrigé
**1.** $f$ est continue sur le segment $[0,1]$, donc bornée : soit $M=\max_{[0,1]}|f|$. Pour $t\in[0,1]$, $|t^nf(t)|\leq Mt^n$. Par l'inégalité triangulaire et la croissance de l'intégrale ($0\leq1$),

$$
|u_n|\leq\int_0^1Mt^n\,\mathrm{d}t=\frac{M}{n+1}\longrightarrow0 .
$$

**2.** $f:t\mapsto\frac1{1+t^2}$ est continue sur $[0,1]$, donc $J_n\to0$ par 1 ; en particulier $(J_n)$ converge.

**3.** Comme $(n+1)\int_0^1t^n\,\mathrm{d}t=1$, on a $(n+1)u_n-f(1)=(n+1)\int_0^1t^n\big(f(t)-f(1)\big)\,\mathrm{d}t$.

Soit $\varepsilon>0$. Par continuité de $f$ en $1$, il existe $\delta\in\,]0,1[$ tel que $|f(t)-f(1)|\leq\varepsilon$ pour $t\in[1-\delta,1]$. Par la relation de Chasles et l'inégalité triangulaire,

$$
|(n+1)u_n-f(1)|\leq(n+1)\int_0^{1-\delta}t^n\cdot2M\,\mathrm{d}t+(n+1)\int_{1-\delta}^1t^n\varepsilon\,\mathrm{d}t .
$$

Le second terme est au plus $(n+1)\varepsilon\int_0^1t^n\,\mathrm{d}t=\varepsilon$. Le premier vaut $2M(1-\delta)^{n+1}$, qui tend vers $0$ car $0<1-\delta<1$ : il existe $N$ tel que, pour $n\geq N$, il soit au plus $\varepsilon$. Donc $|(n+1)u_n-f(1)|\leq2\varepsilon$ pour $n\geq N$, ce qui prouve $(n+1)u_n\to f(1)$.

Pour $J_n$, avec $f(t)=\frac1{1+t^2}$ et $f(1)=\frac12$ : $(n+1)J_n\to\frac12$, donc aussi $2n\,J_n=\frac{2n}{n+1}\,(n+1)J_n\to1$.

## Erreurs fréquentes
- Écrire « $t^n\to0$, donc $u_n\to0$ » : la convergence de $t^n$ n'a pas lieu en $t=1$ et l'échange limite-intégrale n'est pas justifié.
- Pour la question 2, confondre la convergence de la suite $(J_n)$ avec celle d'une intégrale généralisée (erreur relevée par le jury bac+5 2026 sur une question voisine).
- Dans la question 3, majorer brutalement $|f(t)-f(1)|$ par $2M$ partout : on obtient seulement une borne $2M$, pas la convergence.
