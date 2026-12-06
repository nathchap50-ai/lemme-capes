---
id: propriete-archimede-partie-entiere-demo-1
type: demonstration
titre: "Encadrer la partie entière d'une somme"
notions: [propriete-archimede-partie-entiere]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [partie-entiere-additive]
origine: lemme
relecture: a-relire
---

## Énoncé
Montre que pour tous réels $x$ et $y$ :
$$
\lfloor x \rfloor + \lfloor y \rfloor \leq \lfloor x + y \rfloor \leq \lfloor x \rfloor + \lfloor y \rfloor + 1 .
$$
Donne un exemple pour chacun des deux cas d'égalité.

## Indices
1. Écris $x = \lfloor x \rfloor + \alpha$ et $y = \lfloor y \rfloor + \beta$ avec $\alpha, \beta \in [0, 1[$.
2. Que vaut $\lfloor x + y \rfloor$ en fonction de $\lfloor \alpha + \beta \rfloor$ ?
3. $\alpha + \beta \in [0, 2[$.

## Étape clé
Utiliser $\lfloor z + k \rfloor = \lfloor z \rfloor + k$ pour $k$ entier, afin de se ramener à $\lfloor \alpha + \beta \rfloor$.

## Corrigé
Posons $\alpha = x - \lfloor x \rfloor$ et $\beta = y - \lfloor y \rfloor$ : $\alpha, \beta \in [0, 1[$. Comme $\lfloor x \rfloor + \lfloor y \rfloor$ est un entier,
$$
\lfloor x + y \rfloor = \lfloor \lfloor x \rfloor + \lfloor y \rfloor + \alpha + \beta \rfloor = \lfloor x \rfloor + \lfloor y \rfloor + \lfloor \alpha + \beta \rfloor .
$$
Or $0 \leq \alpha + \beta < 2$, donc $\lfloor \alpha + \beta \rfloor \in \{0, 1\}$, ce qui donne l'encadrement.

**Cas d'égalité.** Gauche : $x = y = 0{,}2$ ($\alpha + \beta < 1$, $\lfloor 0{,}4 \rfloor = 0$). Droite : $x = y = 0{,}7$ ($\lfloor 1{,}4 \rfloor = 1 = 0 + 0 + 1$).

## Erreurs fréquentes
- Écrire $\lfloor x + y \rfloor = \lfloor x \rfloor + \lfloor y \rfloor$ comme évident.
- Utiliser $\lfloor z + k \rfloor = \lfloor z \rfloor + k$ avec $k$ non entier.
