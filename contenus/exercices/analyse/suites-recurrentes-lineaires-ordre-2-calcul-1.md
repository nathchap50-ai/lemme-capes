---
id: suites-recurrentes-lineaires-ordre-2-calcul-1
type: calcul
titre: "Terme général avec une racine double"
notions: [suites-recurrentes-lineaires-ordre-2]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [racine-double-sans-facteur-n]
reponse: '(n+1)2^n'
origine: lemme
relecture: a-relire
---

## Énoncé
On définit $(u_n)$ par $u_0 = 1$, $u_1 = 4$ et $u_{n+2} = 4u_{n+1} - 4u_n$ pour tout $n \in \mathbb{N}$. Exprime $u_n$ en fonction de $n$.

## Indices
1. Écris l'équation caractéristique et calcule son discriminant.
2. La racine est double : la forme générale contient un facteur $n$.
3. Détermine les deux constantes avec $u_0$ et $u_1$.

## Étape clé
Reconnaître la racine double $2$ et utiliser la forme $(\lambda + \mu n)2^n$.

## Corrigé
L'équation caractéristique est $r^2 - 4r + 4 = 0$, soit $(r - 2)^2 = 0$ : $2$ est racine double. Les suites réelles vérifiant la relation sont exactement les suites $u_n = (\lambda + \mu n)2^n$ avec $\lambda, \mu \in \mathbb{R}$.

- Rang $0$ : $u_0 = \lambda = 1$.
- Rang $1$ : $u_1 = 2(\lambda + \mu) = 4$, donc $\lambda + \mu = 2$ et $\mu = 1$.

Ainsi, pour tout $n \in \mathbb{N}$,
$$
u_n = (n + 1)\,2^n .
$$

**Contrôle.** La relation donne $u_2 = 4 \cdot 4 - 4 \cdot 1 = 12$ et $u_3 = 4 \cdot 12 - 4 \cdot 4 = 32$ ; la formule donne $3 \cdot 4 = 12$ et $4 \cdot 8 = 32$.

## Erreurs fréquentes
- Écrire $u_n = \lambda 2^n$ : impossible de satisfaire à la fois $u_0 = 1$ et $u_1 = 4$.
- Écrire l'équation $r^2 + 4r - 4 = 0$ en se trompant de signes.
- Utiliser $u_1$ comme s'il correspondait à $n = 0$.
