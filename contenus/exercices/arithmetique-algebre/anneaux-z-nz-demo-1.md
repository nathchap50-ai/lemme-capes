---
id: anneaux-z-nz-demo-1
type: demonstration
titre: "Z/nZ est un corps si et seulement si n est premier"
notions: [anneaux-z-nz, anneaux-corps]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [znz-corps-si-impair]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \geq 2$. Montre l'équivalence des trois propriétés : (i) $\mathbb{Z}/n\mathbb{Z}$ est un corps ; (ii) $\mathbb{Z}/n\mathbb{Z}$ est intègre ; (iii) $n$ est premier.

## Indices
1. (i) ⇒ (ii) : un corps est intègre ; rappelle pourquoi.
2. (ii) ⇒ (iii) : si $n = ab$ avec $1 < a, b < n$, que vaut $\bar a \bar b$ ?
3. (iii) ⇒ (i) : utilise la caractérisation des inversibles par le PGCD.

## Étape clé
Pour (ii) ⇒ (iii), raisonner par contraposée : une factorisation non triviale de $n$ fournit des diviseurs de zéro.

## Corrigé
Pour $n \geq 2$, $\bar 1 \neq \bar 0$ et $\mathbb{Z}/n\mathbb{Z}$ est un anneau commutatif.

**(i) ⇒ (ii).** Si $\bar a \bar b = \bar 0$ avec $\bar a \neq \bar 0$, en multipliant par $\bar a^{-1}$ on obtient $\bar b = \bar 0$.

**(ii) ⇒ (iii)**, par contraposée. Si $n$ n'est pas premier, comme $n \geq 2$, on peut écrire $n = ab$ avec $1 < a < n$ et $1 < b < n$. Alors $\bar a \neq \bar 0$, $\bar b \neq \bar 0$ (car $0 < a, b < n$) et $\bar a \bar b = \bar n = \bar 0$ : l'anneau n'est pas intègre.

**(iii) ⇒ (i).** Soit $n = p$ premier et $\bar a \neq \bar 0$, avec $a \in \llbracket 1, p - 1 \rrbracket$. Les seuls diviseurs positifs de $p$ sont $1$ et $p$, et $p \nmid a$, donc $\operatorname{pgcd}(a, p) = 1$. Par Bézout, $au + pv = 1$, d'où $\bar a \bar u = \bar 1$ : $\bar a$ est inversible. Tout élément non nul est inversible : c'est un corps.

## Erreurs fréquentes
- Oublier de justifier $\bar a \neq \bar 0$ dans (ii) ⇒ (iii) : il faut $0 < a < n$.
- Démontrer seulement (iii) ⇒ (i) et annoncer l'équivalence.
