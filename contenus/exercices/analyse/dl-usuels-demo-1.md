---
id: dl-usuels-demo-1
type: demonstration
titre: "Le DL de ln(1+x) avec un reste explicite"
notions: [dl-usuels]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \geq 1$.

1. Montre que, pour tout $t \neq -1$, $\displaystyle\frac{1}{1+t} = \sum_{k=0}^{n-1}(-t)^k + \frac{(-t)^n}{1+t}$.
2. En déduire que, pour tout $x > -1$,

$$
\ln(1+x) = \sum_{k=1}^{n} (-1)^{k-1}\frac{x^k}{k} + R_n(x), \qquad R_n(x) = (-1)^n \int_0^x \frac{t^n}{1+t}\,\mathrm{d}t.
$$

3. Montre que $|R_n(x)| \leq \dfrac{2|x|^{n+1}}{n+1}$ pour $|x| \leq \dfrac12$, et en déduire le DL d'ordre $n$ de $\ln(1+x)$ en $0$.
4. Montre que $|R_n(x)| \leq \dfrac{x^{n+1}}{n+1}$ pour $x \in [0, 1]$, et en déduire que $\displaystyle\sum_{k=1}^{n} \frac{(-1)^{k-1}}{k} \to \ln 2$.

## Indices
1. Somme géométrique de raison $-t$.
2. $\ln(1+x) = \int_0^x \frac{\mathrm{d}t}{1+t}$ pour $x > -1$.
3. Pour $t$ entre $0$ et $x$ avec $|x| \leq \frac12$, minore $1 + t$.
4. Attention au sens de l'intégrale quand $x < 0$ : majore $\left|\int_0^x\right|$ par $\left|\int_0^x |\cdot|\right|$.

## Étape clé
Majorer le reste intégral : la minoration $1 + t \geq \frac12$ (ou $\geq 1$ pour $t \geq 0$) transforme $R_n(x)$ en une intégrale de $|t|^n$, que l'on calcule.

## Corrigé
**1.** Pour $t \neq -1$, la raison $-t$ est différente de $1$ et $\sum_{k=0}^{n-1}(-t)^k = \frac{1 - (-t)^n}{1 + t}$. En ajoutant $\frac{(-t)^n}{1+t}$, on obtient $\frac{1}{1+t}$.

**2.** Soit $x > -1$. La fonction $t \mapsto \frac1{1+t}$ est continue sur le segment d'extrémités $0$ et $x$, inclus dans $]-1, +\infty[$, et $\ln(1+x) = \int_0^x \frac{\mathrm{d}t}{1+t}$. On intègre l'égalité de la question 1 par linéarité :

$$
\ln(1+x) = \sum_{k=0}^{n-1} (-1)^k \frac{x^{k+1}}{k+1} + (-1)^n\int_0^x \frac{t^n}{1+t}\,\mathrm{d}t,
$$

et le changement d'indice $j = k+1$ donne $\sum_{j=1}^{n} (-1)^{j-1}\frac{x^j}{j}$.

**3.** Soit $|x| \leq \frac12$ et $t$ entre $0$ et $x$. Alors $|t| \leq \frac12$, donc $1 + t \geq \frac12$ et $\frac{|t|^n}{1+t} \leq 2|t|^n$. Par l'inégalité triangulaire pour les intégrales (en orientant le segment) :

$$
|R_n(x)| \leq \left|\int_0^x \frac{|t|^n}{1+t}\,\mathrm{d}t\right| \leq 2\left|\int_0^x |t|^n\,\mathrm{d}t\right| = \frac{2|x|^{n+1}}{n+1}.
$$

Ainsi $\left|\frac{R_n(x)}{x^n}\right| \leq \frac{2|x|}{n+1} \to 0$ quand $x \to 0$ : $R_n(x) = o(x^n)$, ce qui donne le DL d'ordre $n$ de $\ln(1+x)$ en $0$.

**4.** Pour $x \in [0, 1]$ et $t \in [0, x]$, $1 + t \geq 1$, donc $0 \leq \frac{t^n}{1+t} \leq t^n$ et, par croissance de l'intégrale ($0 \leq x$), $|R_n(x)| \leq \int_0^x t^n\,\mathrm{d}t = \frac{x^{n+1}}{n+1}$. Pour $x = 1$ : $\left|\ln 2 - \sum_{k=1}^{n} \frac{(-1)^{k-1}}{k}\right| \leq \frac{1}{n+1} \to 0$.

Cette question va plus loin que le DL : elle donne une majoration **en un point fixé** ($x = 1$), ce que le DL ne fait pas.

## Erreurs fréquentes
- Majorer $\left|\int_0^x f\right|$ par $\int_0^x |f|$ quand $x < 0$ : cette dernière intégrale est négative ; il faut des valeurs absolues autour.
- Conclure à la question 4 « par le DL » : le DL ne dit rien en $x = 1$.
- Oublier de vérifier que le segment d'intégration évite $-1$.
