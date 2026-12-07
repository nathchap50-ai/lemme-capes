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
On note $\mathcal{P}_3$ l'espace des fonctions polynomiales réelles de degré au plus $3$ (de dimension $4$). Soit $\varphi:\mathcal{P}_3\to\mathbb{R}^2$, $p\mapsto\big(p(1),p'(1)\big)$. Montre que $\varphi$ est linéaire et surjective, puis calcule $\dim\operatorname{Ker}\varphi$ et donne une base du noyau.

## Indices
1. Pour la surjectivité, cherche un antécédent de $(a,b)$ de degré au plus $1$.
2. Applique le théorème du rang.
3. Cherche dans le noyau deux fonctions de degrés distincts, par exemple de la forme $x\mapsto(x-1)^2q(x)$.

## Étape clé
Trouver l'antécédent $x\mapsto a+b(x-1)$, puis deux éléments libres du noyau, qui suffisent une fois sa dimension connue.

## Corrigé
**Linéarité.** $(\lambda p+q)(1)=\lambda p(1)+q(1)$ et $(\lambda p+q)'(1)=\lambda p'(1)+q'(1)$.

**Surjectivité.** Pour $(a,b)\in\mathbb{R}^2$, la fonction $p:x\mapsto a+b(x-1)$ vérifie $p(1)=a$ et $p'(1)=b$.

**Dimension du noyau.** $\operatorname{rg}\varphi=2$ et $\dim\mathcal{P}_3=4$, donc $\dim\operatorname{Ker}\varphi=4-2=2$.

**Base.** Soient $q_1:x\mapsto(x-1)^2$ et $q_2:x\mapsto x(x-1)^2$. On a $q_1(1)=q_2(1)=0$, $q_1'(x)=2(x-1)$ et $q_2'(x)=(x-1)^2+2x(x-1)$, donc $q_1'(1)=q_2'(1)=0$ : $q_1,q_2\in\operatorname{Ker}\varphi$. Elles sont de degrés distincts ($2$ et $3$), donc libres ; comme $\dim\operatorname{Ker}\varphi=2$, c'est une base :
$$
\operatorname{Ker}\varphi=\operatorname{Vect}(q_1,q_2).
$$
(Avec l'étape « Polynômes », on reconnaîtra les polynômes dont $1$ est racine au moins double.)

## Erreurs fréquentes
- Écrire $\dim\mathcal{P}_3=3$, ce qui donne une dimension de noyau fausse.
- Donner deux polynômes du noyau sans vérifier qu'ils sont libres et en nombre égal à la dimension.
