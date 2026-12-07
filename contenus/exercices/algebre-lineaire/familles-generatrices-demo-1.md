---
id: familles-generatrices-demo-1
type: demonstration
titre: "Les puissances de x − a engendrent les fonctions polynomiales de degré au plus n"
notions: [familles-generatrices]
geste: rediger-preuve
difficulte: 2
duree: 12
profils: []
confusions: [appartenance-donc-generatrice]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $a\in\mathbb{R}$, $n\in\mathbb{N}$, et $\mathcal{P}_n$ le sous-espace de $\mathcal{F}(\mathbb{R},\mathbb{R})$ formé des fonctions polynomiales de degré au plus $n$. Pour $j\in\llbracket 0,n\rrbracket$, on note $g_j:x\mapsto(x-a)^j$. Montre que la famille $(g_0,g_1,\dots,g_n)$ engendre $\mathcal{P}_n$.

## Indices
1. Il suffit d'écrire chaque fonction $x\mapsto x^k$, pour $0\leq k\leq n$, comme combinaison des $g_j$.
2. Écris $x=(x-a)+a$ et utilise la formule du binôme.

## Étape clé
L'astuce $x^k=\big((x-a)+a\big)^k$, qui fait apparaître directement les puissances de $x-a$.

## Corrigé
Notons $G=\operatorname{Vect}(g_0,\dots,g_n)$. En développant, chaque $g_j$ est polynomiale de degré $j\leq n$, donc $G\subset\mathcal{P}_n$.

Réciproquement, pour $0\leq k\leq n$ et tout réel $x$, la formule du binôme donne
$$
x^k=\big((x-a)+a\big)^k=\sum_{j=0}^{k}\binom{k}{j}a^{k-j}(x-a)^j,
$$
donc la fonction $x\mapsto x^k$ est égale à $\sum_{j=0}^{k}\binom{k}{j}a^{k-j}g_j\in G$. Ainsi $G$ contient les fonctions $x\mapsto x^k$, $0\leq k\leq n$, qui engendrent $\mathcal{P}_n$ ; comme $G$ est un sous-espace, $\mathcal{P}_n\subset G$. D'où $G=\mathcal{P}_n$.

**Remarque.** On verra que la famille est même une base ([[bases-dimension]]), et à l'étape « Polynômes » que les coordonnées d'un polynôme $P$ dans la base $\big((X-a)^j\big)$ sont les $\frac{P^{(j)}(a)}{j!}$ (formule de Taylor).

## Erreurs fréquentes
- Se contenter de remarquer que les $g_j$ sont dans $\mathcal{P}_n$.
- Oublier le cas $k=0$ ou oublier les coefficients binomiaux.
