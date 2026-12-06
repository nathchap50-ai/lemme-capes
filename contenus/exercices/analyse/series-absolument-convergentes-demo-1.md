---
id: series-absolument-convergentes-demo-1
type: demonstration
titre: "La convergence absolue entraîne la convergence"
notions: [series-absolument-convergentes]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [convergence-donc-absolue]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Soit $(u_n)$ une suite réelle telle que $\sum|u_n|$ converge. En posant $u_n^+=\max(u_n,0)$ et $u_n^-=\max(-u_n,0)$, montre que $\sum u_n$ converge.
2. Étends le résultat à une suite complexe.
3. Montre que, sous ces hypothèses, $\left|\sum_{n=0}^{+\infty}u_n\right|\leq\sum_{n=0}^{+\infty}|u_n|$.
4. La réciproque est-elle vraie ? Justifie.

## Indices
1. Exprime $u_n$ et $|u_n|$ à l'aide de $u_n^+$ et $u_n^-$, et encadre $u_n^\pm$.
2. Pour un complexe $z$, compare $|\operatorname{Re}z|$ et $|\operatorname{Im}z|$ à $|z|$.
3. Écris l'inégalité triangulaire pour une somme finie et passe à la limite.
4. Pense à la série $\sum\frac{(-1)^n}{n}$ et aux suites $(S_{2n})$ et $(S_{2n+1})$.

## Étape clé
Se ramener à des séries **à termes positifs** pour pouvoir utiliser la comparaison : c'est le rôle de $u_n^+$ et $u_n^-$.

## Corrigé
1. Pour tout $n$, $u_n=u_n^+-u_n^-$ et $|u_n|=u_n^++u_n^-$ ; en particulier $0\leq u_n^+\leq|u_n|$ et $0\leq u_n^-\leq|u_n|$. Comme $\sum|u_n|$ converge, le théorème de comparaison des séries à termes positifs montre que $\sum u_n^+$ et $\sum u_n^-$ convergent. Par linéarité, $\sum(u_n^+-u_n^-)=\sum u_n$ converge.

2. Soit $(u_n)$ complexe avec $\sum|u_n|$ convergente. Pour tout $n$, $|\operatorname{Re}(u_n)|\leq|u_n|$ et $|\operatorname{Im}(u_n)|\leq|u_n|$. Par comparaison, $\sum|\operatorname{Re}(u_n)|$ et $\sum|\operatorname{Im}(u_n)|$ convergent ; par la question 1, $\sum\operatorname{Re}(u_n)$ et $\sum\operatorname{Im}(u_n)$ convergent. Une série complexe converge si et seulement si ses parties réelle et imaginaire convergent : $\sum u_n$ converge.

3. Pour tout $n$, par l'inégalité triangulaire et la positivité des $|u_k|$,

$$
\left|\sum_{k=0}^{n}u_k\right|\leq\sum_{k=0}^{n}|u_k|\leq\sum_{k=0}^{+\infty}|u_k| .
$$

Le module est continu et $\sum_{k=0}^{n}u_k\to\sum_{k=0}^{+\infty}u_k$ ; par passage à la limite dans l'inégalité large, $\left|\sum_{k=0}^{+\infty}u_k\right|\leq\sum_{k=0}^{+\infty}|u_k|$.

4. **Non.** Soit $S_n=\sum_{k=1}^{n}\frac{(-1)^k}{k}$. Pour $n\geq1$ :
$S_{2n+2}-S_{2n}=\frac{1}{2n+2}-\frac{1}{2n+1}<0$, $S_{2n+1}-S_{2n-1}=\frac{1}{2n}-\frac{1}{2n+1}>0$ et $S_{2n}-S_{2n+1}=\frac{1}{2n+1}\to0$. Les suites $(S_{2n})$ et $(S_{2n+1})$ sont adjacentes, donc convergent vers une même limite, et $(S_n)$ converge. Pourtant $\sum\left|\frac{(-1)^n}{n}\right|=\sum\frac1n$ diverge.

## Erreurs fréquentes
- Écrire « $-|u_n|\leq u_n\leq|u_n|$ donc $\sum u_n$ converge par encadrement » : il n'y a pas de théorème d'encadrement pour les séries de signe quelconque. On peut s'en sortir en comparant la série à termes positifs $\sum(u_n+|u_n|)$ à $\sum2|u_n|$.
- Écrire l'inégalité de la question 3 directement avec des sommes infinies sans justifier leur existence.
- Pour la réciproque, citer un exemple sans démontrer qu'il converge.
