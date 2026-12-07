---
id: elements-propres-calcul-1
type: calcul
titre: "Valeurs propres de la dérivation"
notions: [elements-propres]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '\operatorname{Sp}(D)=\mathbb{R}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $E=\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$ et $D:f\mapsto f'$. Détermine les valeurs propres de $D$ et les sous-espaces propres associés. Compare avec la dérivation sur l'espace $\mathcal{P}_n$ des fonctions polynomiales de degré au plus $n$.

## Indices
1. $\lambda$ est valeur propre s'il existe $f$ non nulle avec $f'=\lambda f$.
2. Résous l'équation différentielle $y'=\lambda y$.

## Étape clé
Les solutions de $y'=\lambda y$ sont les $x\mapsto Ce^{\lambda x}$ : il y en a de non nulles pour **tout** réel $\lambda$.

## Corrigé
$D$ est un endomorphisme de $E$ (la dérivée d'une fonction $\mathcal{C}^\infty$ est $\mathcal{C}^\infty$). Pour $\lambda\in\mathbb{R}$, l'équation $f'=\lambda f$ a pour solutions les fonctions $x\mapsto Ce^{\lambda x}$, $C\in\mathbb{R}$. Elle a des solutions non nulles, donc $\lambda$ est valeur propre et
$$
E_\lambda(D)=\operatorname{Vect}\big(x\mapsto e^{\lambda x}\big).
$$
Ainsi $\operatorname{Sp}(D)=\mathbb{R}$ : $D$ a une infinité de valeurs propres, ce qui n'est possible qu'en dimension infinie.

**Sur $\mathcal{P}_n$** ($n\geq 1$), la dérivation est nilpotente ($D^{n+1}=0$) : sa seule valeur propre est $0$, de sous-espace propre les constantes.

En corollaire, la famille $(x\mapsto e^{a_kx})_{1\leq k\leq p}$ est libre dès que les $a_k$ sont deux à deux distincts (vecteurs propres de valeurs propres distinctes).

## Erreurs fréquentes
- Oublier $\lambda=0$, associée aux fonctions constantes.
