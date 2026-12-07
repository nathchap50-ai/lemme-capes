---
id: bases-dimension-calcul-1
type: calcul
titre: "Polynômes qui s'annulent en 1 et en −1"
notions: [bases-dimension]
geste: appliquer
difficulte: 1
duree: 12
profils: []
confusions: []
reponse: '2'
origine: lemme
relecture: a-relire
---

## Énoncé
On note $\mathcal{P}_3$ l'espace des fonctions polynomiales réelles de degré au plus $3$, et $F=\{P\in\mathcal{P}_3,\ P(1)=P(-1)=0\}$. Montre que $F$ est un sous-espace de $\mathcal{P}_3$, donnes-en une base et sa dimension.

## Indices
1. Vérifie que $F$ contient la fonction nulle et est stable par combinaison linéaire.
2. Écris $P(x)=a+bx+cx^2+dx^3$ et traduis les deux conditions en un système.
3. Exprime deux des coefficients en fonction des deux autres.

## Étape clé
Traduire $P(1)=P(-1)=0$ en un système linéaire sur les coefficients : $a+b+c+d=0$ et $a-b+c-d=0$.

## Corrigé
**Sous-espace.** La fonction nulle est dans $F$ ; si $P,Q\in F$ et $\lambda\in\mathbb{R}$, alors $(\lambda P+Q)(\pm1)=\lambda P(\pm1)+Q(\pm1)=0$.

**Base.** Pour $P(x)=a+bx+cx^2+dx^3$ :
$$
P\in F\iff\begin{cases}a+b+c+d=0\\a-b+c-d=0\end{cases}\iff\begin{cases}a+c=0\\b+d=0\end{cases}
$$
(somme et différence des deux équations). Donc $P\in F$ si et seulement si $P(x)=a(1-x^2)+b(x-x^3)$ avec $a,b$ réels :
$$
F=\operatorname{Vect}\big(x\mapsto 1-x^2,\ x\mapsto x-x^3\big).
$$
Ces deux fonctions sont non nulles et de degrés distincts ($2$ et $3$), donc libres. C'est une base de $F$, et $\dim F=2$.

**Contrôle.** $1-x^2=-(x-1)(x+1)$ et $x-x^3=-x(x-1)(x+1)$ s'annulent bien en $1$ et $-1$. On retrouvera à l'étape « Polynômes » que $F$ est l'ensemble des $(X^2-1)Q$ avec $\deg Q\leq 1$.

## Erreurs fréquentes
- Donner la base $(x\mapsto x-1,\ x\mapsto x+1)$ : ces fonctions ne sont pas dans $F$.
- Oublier de justifier la liberté de la famille trouvée.
