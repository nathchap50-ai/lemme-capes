---
id: systemes-differentiels-lineaires-vf-1
type: vrai-faux
titre: "Valeurs propres de partie réelle nulle et solutions bornées"
notions: [systemes-differentiels-lineaires]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: [systeme-sans-vecteurs-propres]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A \in \mathcal{M}_2(\mathbb{R})$ dont toutes les valeurs propres complexes sont de partie réelle nulle.

Assertion : « toutes les solutions sur $\mathbb{R}$ du système $X' = AX$ sont bornées ». Vrai ou faux ? Justifie, puis précise pour quelles matrices $A$ de ce type l'assertion est vraie.

## Indices
1. Les valeurs propres possibles sont soit $\pm i\beta$ avec $\beta > 0$, soit $0$ (double).
2. Pense au cas d'une matrice non diagonalisable, comme dans la fiche avec $\begin{pmatrix}1&1\\0&1\end{pmatrix}$.
3. Dans le cas $\pm i\beta$, les deux valeurs propres sont distinctes : $A$ est diagonalisable dans $\mathcal{M}_2(\mathbb{C})$.

## Étape clé
Le cas d'une valeur propre double $0$ avec $A$ non diagonalisable fait apparaître une solution en $t$, non bornée ; dans tous les autres cas, les solutions sont des combinaisons de $\cos\beta t$ et $\sin\beta t$, ou des constantes.

## Corrigé
**Faux.** Soit $A = \begin{pmatrix}0&1\\0&0\end{pmatrix}$. Son polynôme caractéristique est $\lambda^2$ : sa seule valeur propre est $0$, de partie réelle nulle. Le système s'écrit $x' = y$, $y' = 0$ : $y = c_2$, puis $x = c_1 + c_2t$. Pour $c_2 \neq 0$, $x$ n'est pas bornée sur $\mathbb{R}$.

**Quand l'assertion est-elle vraie ?** Les valeurs propres de $A$ sont les racines de $\lambda^2 - (\mathrm{tr}\,A)\lambda + \det A$, réelles ou conjuguées. Si elles sont de partie réelle nulle, deux cas seulement :

- *$\pm i\beta$ avec $\beta > 0$.* Deux valeurs propres distinctes : $A$ est diagonalisable dans $\mathcal{M}_2(\mathbb{C})$, de vecteurs propres $V$ et $\overline V$. Les solutions réelles sont les parties réelles de $c\,e^{i\beta t}V$, $c \in \mathbb{C}$ : chaque composante est une combinaison de $\cos\beta t$ et $\sin\beta t$, donc bornée.
- *$0$ double.* Si $A$ est diagonalisable, $A = P\,0\,P^{-1} = 0$ et les solutions sont constantes. Sinon, $A \neq 0$ et $A^2 = 0$ (Cayley-Hamilton) ; alors $X(t) = X(0) + tAX(0)$ est solution (sa dérivée $AX(0)$ est égale à $AX(t) = AX(0) + tA^2X(0)$), et elle n'est pas bornée dès que $AX(0) \neq 0$.

L'assertion est donc vraie exactement quand $A$ n'est pas une matrice nilpotente non nulle.

## Erreurs fréquentes
- Raisonner uniquement sur les valeurs propres sans vérifier la diagonalisabilité : c'est elle qui exclut les termes en $t\,e^{\lambda t}$.
- Croire que $0$ comme valeur propre donne des solutions constantes : c'est vrai pour les vecteurs propres, pas pour toutes les solutions.
- Prendre $A = 0$ comme contre-exemple : toutes les solutions sont constantes, donc bornées.
