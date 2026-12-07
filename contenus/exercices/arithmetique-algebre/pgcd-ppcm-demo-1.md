---
id: pgcd-ppcm-demo-1
type: demonstration
titre: "Produit du PGCD et du PPCM"
notions: [lemme-de-gauss, pgcd-ppcm]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [gauss-sans-premiers-entre-eux]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $a, b \in \mathbb{N}^*$, $d = \operatorname{pgcd}(a, b)$, et $a = da'$, $b = db'$. Montre que $m = da'b'$ est le PPCM de $a$ et $b$, puis que $\operatorname{pgcd}(a, b) \times \operatorname{ppcm}(a, b) = ab$. Tu peux utiliser le lemme de Gauss.

## Indices
1. Vérifie d'abord que $m$ est un multiple commun strictement positif.
2. Soit $M$ un multiple commun de $a$ et $b$ : écris $M = ak$, puis traduis $b \mid M$.
3. $\operatorname{pgcd}(a', b') = 1$ permet d'appliquer Gauss.

## Étape clé
Simplifier $db' \mid da'k$ en $b' \mid a'k$, puis utiliser Gauss pour obtenir $b' \mid k$.

## Corrigé
On a $a', b' \in \mathbb{N}^*$ et $\operatorname{pgcd}(a', b') = 1$ (car $d = \operatorname{pgcd}(da', db') = d \operatorname{pgcd}(a', b')$ et $d \neq 0$).

**$m$ est un multiple commun.** $m = a \times b' = b \times a'$, et $m > 0$.

**Tout multiple commun est multiple de $m$.** Soit $M \in \mathbb{Z}$ multiple de $a$ et de $b$. On écrit $M = ak = da'k$ avec $k \in \mathbb{Z}$. Comme $b = db'$ divise $M$, il existe $\ell$ avec $da'k = db'\ell$, d'où $a'k = b'\ell$ car $d \neq 0$. Donc $b' \mid a'k$, et comme $\operatorname{pgcd}(a', b') = 1$, le lemme de Gauss donne $b' \mid k$ : $k = b'j$. Alors $M = da'b'j = mj$.

En particulier, tout multiple commun strictement positif est un multiple strictement positif de $m$, donc supérieur ou égal à $m$ : $m = \operatorname{ppcm}(a, b)$.

**Produit.** $d \times m = d \times da'b' = (da')(db') = ab$.

## Erreurs fréquentes
- Montrer seulement que $m$ est un multiple commun : il faut aussi qu'il soit le plus petit.
- Appliquer Gauss à $b' \mid a'k$ sans avoir établi que $a'$ et $b'$ sont premiers entre eux.
