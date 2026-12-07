---
id: limite-monotone-suites-demo-1
type: demonstration
titre: "Somme des inverses des carrés et série harmonique"
notions: [limite-monotone-suites]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n \in \mathbb{N}^*$, on pose $S_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k^2}$ et $H_n = \displaystyle\sum_{k=1}^{n} \frac1k$.

1. Montre que pour tout entier $k \geq 2$, $\dfrac{1}{k^2} \leq \dfrac{1}{k-1} - \dfrac1k$.
2. En déduire que $(S_n)$ converge et que sa limite $S$ vérifie $1 \leq S \leq 2$.
3. Montre que pour tout $n \geq 1$, $H_{2n} - H_n \geq \frac12$.
4. En déduire que $(H_n)$ tend vers $+\infty$.

## Indices
1. Réduis $\frac{1}{k-1} - \frac1k$ au même dénominateur.
2. Somme l'inégalité de la question 1 pour $k$ de $2$ à $n$ : la somme est télescopique.
3. $H_{2n} - H_n$ compte $n$ termes ; minore chacun par le plus petit.
4. Raisonne par l'absurde avec le théorème de la limite monotone, ou minore $H_{2^m}$.

## Étape clé
Question 4 : montrer que $(H_n)$ n'est pas majorée ; la croissance fait alors le reste.

## Corrigé
**1.** Pour $k \geq 2$, $\dfrac{1}{k-1} - \dfrac1k = \dfrac{1}{k(k-1)}$, et $k(k-1) \leq k^2$ avec $k(k-1) > 0$, donc $\dfrac{1}{k^2} \leq \dfrac{1}{k(k-1)}$.

**2.** $S_{n+1} - S_n = \frac{1}{(n+1)^2} > 0$ : $(S_n)$ est croissante. Pour $n \geq 2$, en sommant l'inégalité de la question 1 pour $k$ de $2$ à $n$,
$$
S_n \leq 1 + \sum_{k=2}^{n}\left(\frac{1}{k-1} - \frac1k\right) = 1 + 1 - \frac1n < 2,
$$
et $S_1 = 1 < 2$. La suite est croissante et majorée par $2$ : d'après le théorème de la limite monotone, elle converge vers un réel $S$. Comme $1 = S_1 \leq S_n \leq 2$ pour tout $n$, le passage à la limite donne $1 \leq S \leq 2$.

**3.** $H_{2n} - H_n = \displaystyle\sum_{k=n+1}^{2n} \frac1k$ compte $n$ termes, chacun supérieur ou égal à $\frac{1}{2n}$. Donc $H_{2n} - H_n \geq n \times \frac{1}{2n} = \frac12$.

**4.** $(H_n)$ est croissante. Si elle était majorée, elle convergerait vers un réel $L$ ; alors $(H_{2n})$ convergerait aussi vers $L$ (si $|H_n - L| \leq \varepsilon$ pour $n \geq N$, c'est vrai en particulier pour l'indice $2n \geq N$), et $H_{2n} - H_n \to 0$, ce qui contredit $H_{2n} - H_n \geq \frac12$. Donc $(H_n)$ n'est pas majorée et, étant croissante, elle tend vers $+\infty$.

*Variante sans suite extraite* : par récurrence, $H_{2^m} \geq 1 + \frac m2$ pour tout $m \in \mathbb{N}$, donc $(H_n)$ n'est pas majorée.

## Erreurs fréquentes
- Affirmer « $\frac{1}{k^2} \to 0$ donc $(S_n)$ converge » : le même argument « prouverait » la convergence de $(H_n)$.
- Conclure que $S = 2$ parce que $2$ est un majorant (la limite vaut $\frac{\pi^2}{6} \approx 1{,}645$).
- Oublier que la question 4 utilise la croissance : une suite non majorée ne tend pas toujours vers $+\infty$.
