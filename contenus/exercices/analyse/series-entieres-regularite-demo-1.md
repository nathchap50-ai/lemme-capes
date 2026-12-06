---
id: series-entieres-regularite-demo-1
type: demonstration
titre: "Unicité des coefficients et équation différentielle"
notions: [series-entieres-regularite]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
1. Soit $\sum a_n x^n$ une série entière réelle de rayon $R > 0$ et $S$ sa somme. Démontre que $a_n = \dfrac{S^{(n)}(0)}{n!}$ pour tout $n \in \mathbb{N}$. En déduire que si deux séries entières de rayons strictement positifs ont la même somme sur un intervalle $]-r, r[$ ($r > 0$), elles ont les mêmes coefficients.
2. On cherche les fonctions $y$, sommes d'une série entière $\sum a_n x^n$ de rayon $R > 0$, telles que $y'(x) = 2x\,y(x)$ pour tout $x \in \,]-R, R[$ et $y(0) = 1$. Détermine les coefficients $a_n$, puis la fonction $y$ et le rayon.

## Indices
1. Question 1 : écris $S^{(k)}(x) = \sum_{n \geq k} \frac{n!}{(n-k)!} a_n x^{n-k}$ et évalue en $0$.
2. Question 2 : écris $y'(x)$ et $2x\,y(x)$ comme des séries entières en $x^n$ (attention aux décalages d'indice), puis identifie.
3. Tu dois trouver $a_{n+1} = 0$ pour $n$ pair et une relation entre $a_{2k+2}$ et $a_{2k}$.
4. Reconnais la série de $e^{u}$ avec $u = x^2$.

## Étape clé
Justifier l'identification des coefficients par l'unicité (question 1), après avoir écrit les deux membres comme sommes de séries entières de rayons strictement positifs.

## Corrigé
**1.** $S$ est de classe $C^\infty$ sur $]-R, R[$ et, pour $k \in \mathbb{N}$, $S^{(k)}(x) = \sum_{n=k}^{+\infty} \frac{n!}{(n-k)!} a_n x^{n-k}$. En $x = 0$, seul le terme $n = k$ ne contient pas de puissance strictement positive de $x$ : $S^{(k)}(0) = k!\,a_k$.

Si $S(x) = \sum a_n x^n$ et $T(x) = \sum b_n x^n$ coïncident sur $]-r, r[$, leurs dérivées successives coïncident sur cet intervalle ouvert, en particulier en $0$ : $k!\,a_k = S^{(k)}(0) = T^{(k)}(0) = k!\,b_k$ pour tout $k$.

**2.** *Analyse.* Supposons $y(x) = \sum_{n \geq 0} a_n x^n$ sur $]-R, R[$ avec $R > 0$. Alors
$$
y'(x) = \sum_{n=0}^{+\infty} (n+1) a_{n+1} x^n, \qquad 2x\,y(x) = \sum_{n=0}^{+\infty} 2a_n x^{n+1} = \sum_{n=1}^{+\infty} 2a_{n-1} x^n.
$$
Ce sont deux séries entières de rayon $R$, égales sur $]-R, R[$ : par unicité,
$$
a_1 = 0 \quad \text{et} \quad (n+1) a_{n+1} = 2 a_{n-1} \text{ pour } n \geq 1.
$$
Avec $a_0 = y(0) = 1$ : $a_1 = 0$ entraîne, de proche en proche, $a_{2k+1} = 0$ pour tout $k$. Pour les indices pairs ($n = 2k+1$) : $(2k+2) a_{2k+2} = 2 a_{2k}$, soit $a_{2k+2} = \frac{a_{2k}}{k+1}$, d'où $a_{2k} = \frac{1}{k!}$ par récurrence.

*Synthèse.* La série $\sum_{k \geq 0} \frac{x^{2k}}{k!}$ converge pour tout réel $x$ : c'est la série exponentielle évaluée en $x^2$. Son rayon est $+\infty$ et sa somme est $y(x) = e^{x^2}$. On vérifie : $y'(x) = 2x\,e^{x^2} = 2x\,y(x)$ et $y(0) = 1$.

Conclusion : $a_{2k} = \frac{1}{k!}$, $a_{2k+1} = 0$, $R = +\infty$, $y(x) = e^{x^2}$.

## Erreurs fréquentes
- Identifier les coefficients sans avoir aligné les puissances de $x$ (décalage d'indice oublié dans $2x\,y(x)$).
- Oublier la condition $a_1 = 0$, qui vient du terme constant.
- S'arrêter à l'analyse sans vérifier que la série trouvée a un rayon strictement positif.
