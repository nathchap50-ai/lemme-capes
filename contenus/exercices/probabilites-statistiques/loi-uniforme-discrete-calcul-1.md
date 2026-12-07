---
id: loi-uniforme-discrete-calcul-1
type: calcul
titre: "Loi uniforme sur un intervalle d'entiers et reste modulo 3"
notions: [loi-uniforme-discrete]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [intervalle-entiers-mal-compte, uniforme-discrete-formule-continue]
reponse: 'E(X)=\frac{17}{2},\ V(X)=\frac{21}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
$X$ suit la loi uniforme sur $\llbracket 5,12\rrbracket$. Calcule $E(X)$ et $V(X)$.

Soit maintenant $n\in\mathbb{N}^*$, $X\sim\mathcal{U}(\llbracket 1,n\rrbracket)$ et $Y$ le reste de la division euclidienne de $X$ par $3$. Donne la loi de $Y$ et montre que $Y$ suit la loi uniforme sur $\{0,1,2\}$ si et seulement si $3$ divise $n$.

## Indices
1. Combien d'entiers compte $\llbracket 5,12\rrbracket$ ?
2. $Y=X-4$ suit la loi uniforme sur $\llbracket 1,n\rrbracket$ pour un $n$ à préciser.
3. Pour la seconde partie, écris $n=3q+s$ avec $s\in\{0,1,2\}$ et compte les entiers de $\llbracket 1,n\rrbracket$ de chaque reste.

## Étape clé
Se ramener à $\llbracket 1,n\rrbracket$ par translation, qui ne change pas la variance.

## Corrigé
$\llbracket 5,12\rrbracket$ compte $12-5+1=8$ entiers. La variable $Y=X-4$ suit la loi uniforme sur $\llbracket 1,8\rrbracket$, donc $E(Y)=\frac92$ et $V(Y)=\frac{8^2-1}{12}=\frac{63}{12}=\frac{21}{4}$. Par suite
$$
E(X)=E(Y)+4=\frac{17}{2}=\frac{5+12}{2},\qquad V(X)=V(Y)=\frac{21}{4}.
$$

**Reste modulo 3.** Écrivons $n=3q+s$ avec $q\in\mathbb{N}$ et $s\in\{0,1,2\}$. Les entiers $1,\dots,3q$ se répartissent en $q$ blocs $\{3j+1,3j+2,3j+3\}$, qui contiennent chacun un entier de chaque reste ; les $s$ entiers restants $3q+1,\dots,3q+s$ ont pour restes $1,\dots,s$. Donc
$$
P(Y=r)=\begin{cases}\dfrac{q+1}{n}&\text{si }1\leq r\leq s,\\[2mm] \dfrac{q}{n}&\text{sinon.}\end{cases}
$$
Si $s=0$, les trois probabilités valent $\frac qn=\frac13$ : $Y$ est uniforme. Si $s\geq 1$, $P(Y=1)=\frac{q+1}{n}\neq\frac qn=P(Y=0)$ : $Y$ n'est pas uniforme. Par exemple, pour un dé ($n=6$) le reste modulo $3$ est uniforme, pour $n=10$ on obtient $P(Y=1)=\frac{4}{10}$ et $P(Y=0)=P(Y=2)=\frac{3}{10}$.

## Erreurs fréquentes
- Prendre $n=12-5=7$ et trouver $V(X)=4$.
- Appliquer $\frac{(12-5)^2}{12}=\frac{49}{12}$, variance de la loi uniforme continue sur $[5,12]$.
