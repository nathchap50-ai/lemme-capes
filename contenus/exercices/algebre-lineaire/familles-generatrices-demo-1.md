---
id: familles-generatrices-demo-1
type: demonstration
titre: "Les puissances de X − a engendrent les polynômes de degré au plus n"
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
Soit $a\in\mathbb{K}$ et $n\in\mathbb{N}$. Montre que la famille $\big(1,\,X-a,\,(X-a)^2,\dots,(X-a)^n\big)$ engendre $\mathbb{K}_n[X]$.

## Indices
1. Il suffit d'écrire chaque $X^k$, pour $0\leq k\leq n$, comme combinaison des $(X-a)^j$.
2. Écris $X=(X-a)+a$ et utilise la formule du binôme.

## Étape clé
L'astuce $X^k=\big((X-a)+a\big)^k$, qui fait apparaître directement les puissances de $X-a$.

## Corrigé
Notons $G=\operatorname{Vect}\big((X-a)^j,\ 0\leq j\leq n\big)$. Chaque $(X-a)^j$ est de degré $j\leq n$, donc $G\subset\mathbb{K}_n[X]$.

Réciproquement, pour $0\leq k\leq n$, la formule du binôme (valable car les polynômes commutent) donne
$$
X^k=\big((X-a)+a\big)^k=\sum_{j=0}^{k}\binom{k}{j}a^{k-j}(X-a)^j\in G.
$$
Ainsi $G$ contient $1,X,\dots,X^n$, qui engendrent $\mathbb{K}_n[X]$ ; comme $G$ est un sous-espace, $\mathbb{K}_n[X]\subset G$. D'où $G=\mathbb{K}_n[X]$.

**Remarque.** La famille a $n+1$ éléments et $\dim\mathbb{K}_n[X]=n+1$ : c'est donc une base. Les coordonnées de $P$ dans cette base sont $\frac{P^{(j)}(a)}{j!}$ (formule de Taylor).

## Erreurs fréquentes
- Se contenter de remarquer que les $(X-a)^j$ sont dans $\mathbb{K}_n[X]$.
- Oublier le cas $k=0$ ou oublier les coefficients binomiaux.
