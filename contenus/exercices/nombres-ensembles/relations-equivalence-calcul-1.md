---
id: relations-equivalence-calcul-1
type: calcul
titre: "Les classes de a² ≡ b² modulo 5"
notions: [relations-equivalence]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '3 \text{ classes} : \{a \equiv 0\},\ \{a \equiv \pm 1\},\ \{a \equiv \pm 2\} \pmod 5'
origine: lemme
relecture: a-relire
---

## Énoncé
Sur $\mathbb{Z}$, on pose $a \sim b \iff 5 \mid a^2 - b^2$.

1. Montre que $\sim$ est une relation d'équivalence.
2. Détermine ses classes d'équivalence. Combien y en a-t-il ?

## Indices
1. $a \sim b$ signifie $a^2 \equiv b^2 \pmod 5$.
2. Le carré d'un entier modulo $5$ ne dépend que de son reste modulo $5$.
3. Calcule les carrés de $0, 1, 2, 3, 4$ modulo $5$.

## Étape clé
Écrire $a \sim b \iff f(a) = f(b)$, où $f(a)$ est le reste de $a^2$ dans la division par $5$, puis dresser le tableau des carrés modulo $5$.

## Corrigé
1. Notons $f(a)$ le reste de la division euclidienne de $a^2$ par $5$. Alors $a \sim b \iff f(a) = f(b)$. Une relation de la forme « $f(a) = f(b)$ » est réflexive, symétrique et transitive, puisque l'égalité l'est.
2. Le reste de $a^2$ modulo $5$ ne dépend que du reste $r$ de $a$ modulo $5$ : si $a = 5q + r$, alors $a^2 = 5(5q^2 + 2qr) + r^2$, donc $a^2 \equiv r^2 \pmod 5$.

| $r$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $r^2 \bmod 5$ | $0$ | $1$ | $4$ | $4$ | $1$ |

Il y a donc **trois classes** :
- les multiples de $5$ (carré $\equiv 0$) ;
- les entiers $a \equiv 1$ ou $a \equiv 4 \pmod 5$, c'est-à-dire $a \equiv \pm 1$ (carré $\equiv 1$) ;
- les entiers $a \equiv 2$ ou $a \equiv 3 \pmod 5$, c'est-à-dire $a \equiv \pm 2$ (carré $\equiv 4$).

## Erreurs fréquentes
- Répondre « cinq classes », en confondant avec la congruence modulo $5$.
- Vérifier la transitivité sur des exemples au lieu de la démontrer.
