---
id: integrale-segment-ce-1
type: contre-exemple
titre: "Positive, d'intégrale nulle, mais pas nulle"
notions: [integrale-segment]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [integrale-nulle-donc-fonction-nulle]
origine: lemme
relecture: a-relire
---

## Énoncé
On rappelle le résultat : si $f$ est continue et positive sur $[a,b]$ ($a<b$) et si $\int_a^b f=0$, alors $f$ est nulle sur $[a,b]$.

1. Donne une fonction $f$ continue sur $[0,1]$, non nulle, telle que $\int_0^1 f=0$. Quelle hypothèse du résultat n'est pas satisfaite ?
2. Donne une fonction $g$ positive et continue par morceaux sur $[0,1]$, non nulle, telle que $\int_0^1 g=0$. Quelle hypothèse manque ?

## Indices
1. Pour la question 1, une fonction qui prend des valeurs des deux signes peut voir ses contributions se compenser.
2. Pense à une fonction affine qui change de signe au milieu de $[0,1]$.
3. Pour la question 2, l'intégrale ne voit pas la valeur d'une fonction en un point isolé.

## Étape clé
Vérifier explicitement toutes les propriétés de l'objet proposé : continuité (ou continuité par morceaux), signe, non-nullité et valeur de l'intégrale.

## Corrigé
**1.** Soit $f:x\mapsto 2x-1$. Elle est continue sur $[0,1]$, non nulle ($f(1)=1$), et

$$
\int_0^1(2x-1)\,\mathrm{d}x=\left[x^2-x\right]_0^1=0 .
$$

L'hypothèse manquante est la **positivité** : $f(0)=-1<0$.

**2.** Soit $g$ définie par $g(0)=1$ et $g(x)=0$ pour $x\in\,]0,1]$. Elle est positive et non nulle. Elle est continue par morceaux (subdivision $(0,1)$ : $g$ est constante sur $]0,1[$, avec des limites finies aux bornes). Elle est en escalier, d'intégrale $(1-0)\times 0=0$. L'hypothèse manquante est la **continuité** : $g$ n'est pas continue en $0$, car $\lim_{x\to0^+}g(x)=0\neq g(0)$.

C'est précisément la continuité qui permet, dans la démonstration, de trouver un segment de longueur non nulle autour d'un point où $g>0$ sur lequel $g$ reste minorée par un réel strictement positif.

## Erreurs fréquentes
- Proposer $\sin$ sur $[0,\pi]$ : son intégrale vaut $2$, pas $0$. Sur $[0,2\pi]$ en revanche, elle convient pour la question 1.
- Proposer une fonction qui n'est nulle qu'en un point mais strictement positive ailleurs : son intégrale est strictement positive.
- Oublier de vérifier la non-nullité de la fonction proposée.
