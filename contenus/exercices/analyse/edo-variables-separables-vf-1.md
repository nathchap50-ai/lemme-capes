---
id: edo-variables-separables-vf-1
type: vrai-faux
titre: "Une solution de y' = y² qui s'annule"
notions: [edo-variables-separables]
geste: rediger-preuve
difficulte: 3
duree: 15
profils: []
confusions: [separation-sans-solutions-constantes]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $K$ un intervalle et $y : K \to \mathbb{R}$ une solution de $y' = y^2$ sur $K$. On suppose qu'il existe $x_0 \in K$ tel que $y(x_0) = 0$.

Assertion : « $y$ est la fonction nulle sur $K$ ». Vrai ou faux ? Justifie **sans** invoquer le théorème de Cauchy-Lipschitz.

## Indices
1. Raisonne par l'absurde : suppose $y(x_1) \neq 0$ pour un $x_1 \in K$, par exemple $x_1 > x_0$.
2. Considère le plus petit intervalle $]x^*, x_1]$ sur lequel $y$ ne s'annule pas : pose $x^* = \sup\{x \in [x_0,x_1] \mid y(x) = 0\}$.
3. Sur $]x^*, x_1]$, résous l'équation par séparation : $y(x) = \frac{1}{c - x}$.
4. Fais tendre $x$ vers $x^*$ : que vaut la limite de $\frac{1}{c-x}$ ? Est-ce compatible avec $y(x^*) = 0$ ?

## Étape clé
La formule $y = \frac{1}{c - x}$ obtenue là où $y \neq 0$ ne peut **jamais** tendre vers $0$ en un point fini : c'est ce qui interdit le raccord avec un zéro.

## Corrigé
L'assertion est **vraie**.

Supposons par l'absurde qu'il existe $x_1 \in K$ avec $y(x_1) \neq 0$ ; traitons le cas $x_1 > x_0$ (l'autre est symétrique). L'ensemble $Z = \{x \in [x_0,x_1] \mid y(x) = 0\}$ contient $x_0$ et est majoré par $x_1$ ; notons $x^* = \sup Z$. Par continuité de $y$, $y(x^*) = 0$, donc $x^* < x_1$, et $y$ ne s'annule pas sur $]x^*, x_1]$.

Sur cet intervalle, $\left(-\frac1y\right)' = \frac{y'}{y^2} = 1$, donc il existe $c \in \mathbb{R}$ tel que $-\frac{1}{y(x)} = x - c$, soit $y(x) = \frac{1}{c-x}$, pour tout $x \in \,]x^*, x_1]$.

Quand $x \to x^{*+}$ :

- si $c \neq x^*$, $y(x) \to \frac{1}{c - x^*} \neq 0$ ;
- si $c = x^*$, $\lvert y(x)\rvert = \frac{1}{\lvert x^* - x\rvert} \to +\infty$.

Dans les deux cas, cela contredit la continuité de $y$ en $x^*$, où $y(x^*) = 0$. Donc $y$ est nulle sur $K$.

**Conséquence.** Les solutions non nulles de $y' = y^2$ ne s'annulent jamais ; ce sont, sur des intervalles où elles sont définies, les fonctions $x \mapsto \frac{1}{c-x}$. C'est un cas particulier du théorème de Cauchy-Lipschitz, ici démontré à la main.

## Erreurs fréquentes
- Diviser par $y^2$ sur tout $K$ sans traiter les zéros de $y$ : c'est précisément ce que l'exercice demande de justifier.
- Oublier le cas $c = x^*$, où la fonction explose au lieu d'avoir une limite finie.
- Croire que l'assertion est fausse en pensant à $y' = 2\sqrt{\lvert y\rvert}$ : pour cette équation, la conclusion échoue, mais la fonction $y \mapsto y^2$ est dérivable, ce qui change tout.
