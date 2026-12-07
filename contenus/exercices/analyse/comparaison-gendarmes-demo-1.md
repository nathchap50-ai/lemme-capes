---
id: comparaison-gendarmes-demo-1
type: demonstration
titre: "Démontrer le théorème des gendarmes et l'utiliser"
notions: [comparaison-gendarmes]
utilise: [propriete-archimede-partie-entiere, densite-dans-r]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
1. Soient $(u_n)$, $(v_n)$, $(w_n)$ trois suites réelles et $\ell \in \mathbb{R}$. On suppose qu'il existe $N_0$ tel que $u_n \leq w_n \leq v_n$ pour tout $n \geq N_0$, et que $u_n \to \ell$ et $v_n \to \ell$. Démontre, à partir de la définition de la limite, que $w_n \to \ell$.
2. Soit $x$ un réel. Montre que $\dfrac{\lfloor nx \rfloor}{n} \to x$, où $\lfloor \cdot \rfloor$ désigne la partie entière.
3. En déduire que tout réel est limite d'une suite de nombres rationnels.

## Indices
1. Fixe $\varepsilon > 0$ et cherche un rang à partir duquel $u_n \geq \ell - \varepsilon$ et $v_n \leq \ell + \varepsilon$.
2. La partie entière vérifie $\lfloor y \rfloor \leq y < \lfloor y \rfloor + 1$ pour tout réel $y$.
3. $\frac{\lfloor nx \rfloor}{n}$ est le quotient de deux entiers.

## Étape clé
Prendre le maximum des trois rangs (celui de l'encadrement et ceux des deux convergences).

## Corrigé
**1.** Soit $\varepsilon > 0$. Comme $u_n \to \ell$, il existe $N_1$ tel que pour $n \geq N_1$, $|u_n - \ell| \leq \varepsilon$, donc $u_n \geq \ell - \varepsilon$. Comme $v_n \to \ell$, il existe $N_2$ tel que pour $n \geq N_2$, $v_n \leq \ell + \varepsilon$. Posons $N = \max(N_0, N_1, N_2)$. Pour $n \geq N$,
$$
\ell - \varepsilon \leq u_n \leq w_n \leq v_n \leq \ell + \varepsilon,
$$
donc $|w_n - \ell| \leq \varepsilon$. Ceci valant pour tout $\varepsilon > 0$, $w_n \to \ell$.

**2.** Pour $n \geq 1$, appliquons $\lfloor y \rfloor \leq y < \lfloor y \rfloor + 1$ avec $y = nx$ : $nx - 1 < \lfloor nx \rfloor \leq nx$. En divisant par $n > 0$,
$$
x - \frac1n < \frac{\lfloor nx \rfloor}{n} \leq x.
$$
Les deux bornes tendent vers $x$ ; par le théorème des gendarmes, $\frac{\lfloor nx \rfloor}{n} \to x$.

**3.** Pour tout $n \geq 1$, $r_n = \frac{\lfloor nx \rfloor}{n}$ est un rationnel (quotient d'un entier relatif par un entier non nul), et $r_n \to x$ d'après 2. C'est une forme séquentielle de la densité de $\mathbb{Q}$ dans $\mathbb{R}$ ([[densite-dans-r]]).

## Erreurs fréquentes
- Oublier le rang $N_0$ de l'encadrement.
- Diviser l'encadrement par $n$ sans préciser que $n > 0$.
- Écrire $\lfloor nx \rfloor = n\lfloor x \rfloor$, qui est faux ($x = \frac12$, $n = 2$ : $1 \neq 0$).
