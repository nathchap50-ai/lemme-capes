---
id: indicatrice-euler-ce-1
type: contre-exemple
titre: "Les hypothèses de l'indicatrice"
notions: [indicatrice-euler]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [phi-multiplicative-sans-hypothese, exposant-donne-ordre]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne, en vérifiant chaque calcul :
1. deux entiers $m, n \geq 2$ tels que $\varphi(mn) \neq \varphi(m)\varphi(n)$ ;
2. un entier $a$ et un module $n \geq 2$ tels que $a^{\varphi(n)} \not\equiv 1 \pmod n$ ;
3. un entier $a$ premier avec $n = 15$ dont l'ordre modulo $15$ est strictement inférieur à $\varphi(15)$.

## Indices
1. Prends $m = n$.
2. L'hypothèse du théorème d'Euler est $\operatorname{pgcd}(a, n) = 1$ : fais-la tomber.
3. $\varphi(15) = 8$ ; calcule les puissances de $2$ modulo $15$.

## Étape clé
Pour chaque énoncé, repérer l'hypothèse oubliée : modules premiers entre eux, $a$ premier avec $n$, et « $\varphi(n)$ est un multiple de l'ordre, pas l'ordre ».

## Corrigé
1. $m = n = 2$ : $\varphi(4) = 2$ (les entiers $1$ et $3$), alors que $\varphi(2)\varphi(2) = 1$. Ici $\operatorname{pgcd}(2, 2) = 2 \neq 1$.
2. $a = 2$, $n = 4$ : $\varphi(4) = 2$ et $2^2 = 4 \equiv 0 \pmod 4$. Ici $\operatorname{pgcd}(2, 4) = 2$.
3. $\varphi(15) = \varphi(3)\varphi(5) = 2 \times 4 = 8$. Avec $a = 2$ : $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, $2^4 = 16 \equiv 1 \pmod{15}$. L'ordre de $2$ modulo $15$ est $4 < 8$ (il divise bien $8$). D'ailleurs aucun élément n'est d'ordre $8$ modulo $15$ : $(\mathbb{Z}/15\mathbb{Z})^\times$ n'est pas cyclique.
