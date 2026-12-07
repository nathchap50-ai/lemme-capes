---
id: ordre-element-lagrange-calcul-1
type: calcul
titre: "Ordre de 2 modulo 11"
notions: [anneaux-z-nz, ordre-element-lagrange]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [exposant-donne-ordre]
reponse: '10'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine l'ordre de $\bar 2$ dans le groupe $(\mathbb{Z}/11\mathbb{Z})^\times$ en calculant le moins de puissances possible.

## Indices
1. Quel est le cardinal du groupe ? Quels ordres sont possibles ?
2. Il suffit de tester les diviseurs stricts de $10$ : $1$, $2$, $5$.

## Étape clé
Utiliser Lagrange pour réduire la recherche aux diviseurs de $10$.

## Corrigé
$11$ est premier, donc $(\mathbb{Z}/11\mathbb{Z})^\times$ a $10$ éléments et l'ordre $d$ de $\bar 2$ divise $10$ : $d \in \{1, 2, 5, 10\}$.

$2^1 = 2 \neq 1$, $2^2 = 4 \neq 1$, $2^5 = 32 = 2 \times 11 + 10 \equiv 10 \pmod{11}$, donc $2^5 \not\equiv 1$. Il reste $d = 10$ (et l'on vérifie $2^{10} = (2^5)^2 \equiv 100 = 9 \times 11 + 1 \equiv 1$).

L'ordre de $\bar 2$ est $10$ : $\bar 2$ engendre $(\mathbb{Z}/11\mathbb{Z})^\times$, qui est donc cyclique.

## Erreurs fréquentes
- Ne tester que $2^{10}$ et conclure que l'ordre est $10$ : Fermat donne $2^{10} \equiv 1$ pour l'ordre $10$ comme pour l'ordre $5$.
