---
id: suites-recurrentes-lineaires-ordre-2-vf-1
type: vrai-faux
titre: "Une relation qui rend toutes les suites périodiques"
notions: [suites-recurrentes-lineaires-ordre-2]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Toute suite réelle $(u_n)$ vérifiant $u_{n+2} = u_{n+1} - u_n$ pour tout $n \in \mathbb{N}$ est périodique.

## Indices
1. Calcule les premiers termes à partir de $u_0 = a$ et $u_1 = b$ quelconques.
2. Exprime $u_{n+3}$ en fonction de $u_n$.
3. Autre voie : les racines de l'équation caractéristique sont des racines sixièmes de l'unité.

## Étape clé
Obtenir $u_{n+3} = -u_n$ en appliquant deux fois la relation.

## Corrigé
**Vrai.** Pour tout $n$, en appliquant la relation aux rangs $n+1$ puis $n$ :
$$
u_{n+3} = u_{n+2} - u_{n+1} = (u_{n+1} - u_n) - u_{n+1} = -u_n .
$$
Donc $u_{n+6} = -u_{n+3} = u_n$ pour tout $n$ : la suite est $6$-périodique.

Avec $u_0 = a$ et $u_1 = b$, les termes sont $a, b, b - a, -a, -b, a - b$, puis on retrouve $a, b, \dots$

**Lien avec l'équation caractéristique.** $r^2 - r + 1 = 0$ a pour racines $e^{\pm i\pi/3}$, de module $1$, et $\left(e^{\pm i\pi/3}\right)^6 = 1$. Les suites réelles solutions s'écrivent $u_n = \lambda\cos\frac{n\pi}{3} + \mu\sin\frac{n\pi}{3}$, qui sont bien $6$-périodiques.

## Erreurs fréquentes
- Ne tester qu'un seul couple $(u_0, u_1)$ et conclure pour toutes les suites.
- Penser qu'une suite solution doit converger ou tendre vers l'infini : ici, dès que $(a, b) \neq (0, 0)$, la suite est périodique non constante et n'a pas de limite.
- Oublier que la période peut être plus petite pour certaines conditions initiales : $6$ est **une** période, pas forcément la plus petite (pour la suite nulle, toute période convient).
