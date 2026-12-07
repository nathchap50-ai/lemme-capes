---
id: loi-uniforme-continue-calcul-1
type: calcul
titre: "Carré d'une variable uniforme sur [-1, 2] : probabilité, loi, espérance"
notions: [loi-uniforme-continue]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '\frac{2}{3}\text{ ; }E(X^2)=1\text{ ; }f_Y(y)=\frac{1}{3\sqrt y}\text{ sur }]0,1[,\ \frac{1}{6\sqrt y}\text{ sur }]1,4['
origine: lemme
relecture: a-relire
---

## Énoncé
$X$ suit la loi uniforme sur $[-1,2]$. 
1. Calcule $P(X^2\leq 1)$, puis $E(X^2)$.
2. Détermine la fonction de répartition de $Y=X^2$, puis une densité de $Y$. Retrouve $E(Y)$ à partir de cette densité.

## Indices
1. $X^2\leq 1$ équivaut à $-1\leq X\leq 1$.
2. La probabilité est proportionnelle à la longueur.
3. $E(X^2)=V(X)+E(X)^2$.
4. Pour la question 2, distingue $y\in[0,1]$, où $(Y\leq y)=(-\sqrt y\leq X\leq\sqrt y)$, et $y\in[1,4]$, où la borne $-\sqrt y$ sort de $[-1,2]$.

## Étape clé
Traduire $(X^2\leq 1)$ en un intervalle pour $X$.

## Corrigé
**1.** $(X^2\leq 1)=(-1\leq X\leq 1)$ et $[-1,1]\subset[-1,2]$, donc
$$
P(X^2\leq 1)=\frac{1-(-1)}{2-(-1)}=\frac23.
$$
Par ailleurs $E(X)=\frac{-1+2}{2}=\frac12$ et $V(X)=\frac{3^2}{12}=\frac34$, donc $E(X^2)=\frac34+\frac14=1$. Vérification directe : $\frac13\int_{-1}^2t^2\,\mathrm{d}t=\frac13\cdot\frac{8+1}{3}=1$.

**2.** $Y$ prend ses valeurs dans $[0,4]$. Pour $y\in[0,1]$, $[-\sqrt y,\sqrt y]\subset[-1,2]$ et
$$
P(Y\leq y)=P(-\sqrt y\leq X\leq\sqrt y)=\frac{2\sqrt y}{3}.
$$
Pour $y\in[1,4]$, $-\sqrt y\leq -1$, donc $P(Y\leq y)=P(-1\leq X\leq\sqrt y)=\frac{\sqrt y+1}{3}$. Enfin $F_Y(y)=0$ pour $y<0$ et $1$ pour $y>4$. Les deux expressions valent $\frac23$ en $1$ : $F_Y$ est continue, et de classe $\mathcal{C}^1$ sauf en $0$, $1$ et $4$. Une densité de $Y$ est
$$
f_Y(y)=\frac{1}{3\sqrt y}\ \text{si }0<y<1,\qquad f_Y(y)=\frac{1}{6\sqrt y}\ \text{si }1<y<4,\qquad f_Y(y)=0\ \text{sinon}.
$$
Elle n'est pas bornée au voisinage de $0$, mais reste intégrable. On retrouve
$$
E(Y)=\int_0^1\frac{\sqrt y}{3}\,\mathrm{d}y+\int_1^4\frac{\sqrt y}{6}\,\mathrm{d}y=\frac29+\frac{1}{6}\cdot\frac23\,(8-1)=\frac29+\frac79=1.
$$

## Erreurs fréquentes
- Écrire $P(X^2\leq 1)=P(X\leq 1)=\frac23$ : le résultat est ici le même parce que $X\geq -1$, mais l'argument est faux en général.
