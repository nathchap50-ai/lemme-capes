---
id: nombres-premiers-demo-1
type: demonstration
titre: "p² − 1 est divisible par 24"
notions: [nombres-premiers]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [critere-produit-non-premiers]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $p$ un nombre premier tel que $p \geq 5$. Montre que $24$ divise $p^2 - 1$.

## Indices
1. Factorise $p^2 - 1$.
2. $p$ est impair : que dire de $p - 1$ et $p + 1$ ? L'un des deux est-il multiple de $4$ ?
3. Parmi $p - 1$, $p$, $p + 1$, l'un est multiple de $3$ ; ce n'est pas $p$.
4. Pour conclure, écris $p^2 - 1 = 8k$ : $3$ divise $8k$ et $9k$.

## Étape clé
Montrer que $8$ (et pas seulement $4$) divise $(p - 1)(p + 1)$ : ce sont deux entiers pairs consécutifs, et l'un d'eux est multiple de $4$.

## Corrigé
On a $p^2 - 1 = (p - 1)(p + 1)$.

**Divisibilité par 8.** $p$ est premier et $p \geq 5$, donc $p$ est impair : $p - 1$ et $p + 1$ sont pairs. Ce sont deux entiers pairs consécutifs, $p - 1 = 2m$ et $p + 1 = 2(m + 1)$ ; l'un des entiers $m$, $m + 1$ est pair, donc l'un des facteurs est multiple de $4$ et l'autre de $2$. Ainsi $8 \mid (p - 1)(p + 1)$.

**Divisibilité par 3.** Parmi les trois entiers consécutifs $p - 1$, $p$, $p + 1$, l'un est multiple de $3$. Ce n'est pas $p$ : $p$ est premier et $p \neq 3$. Donc $3$ divise $p - 1$ ou $p + 1$, et $3 \mid p^2 - 1$.

**Conclusion.** Écrivons $p^2 - 1 = 8k$. Comme $3 \mid 8k$ et $3 \mid 9k$, $3$ divise la différence $k$ : $k = 3m$ et $p^2 - 1 = 24m$. (C'est un cas du [[lemme-de-gauss]], vu plus loin : $8$ et $3$ sont premiers entre eux.)

Contrôle : $5^2 - 1 = 24$, $7^2 - 1 = 48$, $11^2 - 1 = 120$.

## Erreurs fréquentes
- Ne trouver que $4 \mid p^2 - 1$ en disant « produit de deux nombres pairs ».
- Oublier que l'hypothèse $p \geq 5$ sert deux fois : $p$ impair et $p \neq 3$.
