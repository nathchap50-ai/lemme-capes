---
id: theoreme-du-rang-calcul-1
type: calcul
titre: "Valeur et dérivée en 1"
notions: [theoreme-du-rang]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '2'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\varphi:\mathbb{R}_3[X]\to\mathbb{R}^2$, $P\mapsto\big(P(1),P'(1)\big)$. Montre que $\varphi$ est linéaire et surjective, puis calcule $\dim\operatorname{Ker}\varphi$ et donne une base du noyau.

## Indices
1. Pour la surjectivité, cherche un antécédent de $(a,b)$ de degré au plus $1$.
2. Applique le théorème du rang.
3. $P(1)=P'(1)=0$ signifie que $1$ est racine au moins double de $P$.

## Étape clé
Trouver l'antécédent $a+b(X-1)$, puis traduire $\operatorname{Ker}\varphi$ par la divisibilité par $(X-1)^2$.

## Corrigé
**Linéarité.** $(\lambda P+Q)(1)=\lambda P(1)+Q(1)$ et $(\lambda P+Q)'(1)=\lambda P'(1)+Q'(1)$.

**Surjectivité.** Pour $(a,b)\in\mathbb{R}^2$, le polynôme $P=a+b(X-1)$ vérifie $P(1)=a$ et $P'(1)=b$.

**Dimension du noyau.** $\operatorname{rg}\varphi=2$ et $\dim\mathbb{R}_3[X]=4$, donc $\dim\operatorname{Ker}\varphi=4-2=2$.

**Base.** $P(1)=P'(1)=0$ équivaut à : $1$ est racine d'ordre au moins $2$ de $P$, soit $(X-1)^2\mid P$. Les polynômes $(X-1)^2$ et $X(X-1)^2$ sont dans le noyau, de degrés distincts, donc libres ; comme $\dim\operatorname{Ker}\varphi=2$, c'est une base :
$$
\operatorname{Ker}\varphi=\operatorname{Vect}\big((X-1)^2,\ X(X-1)^2\big).
$$

## Erreurs fréquentes
- Écrire $\dim\mathbb{R}_3[X]=3$, ce qui donne une dimension de noyau fausse.
- Donner deux polynômes du noyau sans vérifier qu'ils sont libres et en nombre égal à la dimension.
