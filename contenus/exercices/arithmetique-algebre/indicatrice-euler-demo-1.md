---
id: indicatrice-euler-demo-1
type: demonstration
titre: "L'indicatrice d'Euler est paire"
notions: [indicatrice-euler]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Montre que pour tout entier $n \geq 3$, $\varphi(n)$ est pair.

## Indices
1. Soit $E$ l'ensemble des $k \in \llbracket 1, n \rrbracket$ premiers avec $n$. Montre que $k \in E \Rightarrow n - k \in E$.
2. L'application $k \mapsto n - k$ est une involution de $E$. A-t-elle un point fixe ?
3. Si $k = n - k$, que vaut $\operatorname{pgcd}(k, n)$ ?

## Étape clé
Montrer que l'involution $k \mapsto n - k$ n'a pas de point fixe dans $E$, de sorte que $E$ se partage en paires.

## Corrigé
Soit $n \geq 3$ et $E = \{k \in \llbracket 1, n \rrbracket,\ \operatorname{pgcd}(k, n) = 1\}$, de cardinal $\varphi(n)$. Comme $\operatorname{pgcd}(n, n) = n \neq 1$, on a $E \subset \llbracket 1, n - 1 \rrbracket$.

**Stabilité.** Si $k \in E$, alors $n - k \in \llbracket 1, n - 1 \rrbracket$ et $\operatorname{pgcd}(n - k, n) = \operatorname{pgcd}(-k, n) = \operatorname{pgcd}(k, n) = 1$, donc $n - k \in E$.

**Pas de point fixe.** Si $k = n - k$, alors $n = 2k$ et $\operatorname{pgcd}(k, n) = k$. Pour que $k \in E$, il faudrait $k = 1$, soit $n = 2$, exclu.

L'application $\sigma : k \mapsto n - k$ vérifie $\sigma \circ \sigma = \operatorname{id}_E$ et n'a pas de point fixe : $E$ est réunion disjointe de paires $\{k, n - k\}$. Son cardinal $\varphi(n)$ est donc pair.

## Erreurs fréquentes
- Oublier le cas $k = n/2$, qui est la seule raison d'exclure $n = 2$ ($\varphi(2) = 1$).
