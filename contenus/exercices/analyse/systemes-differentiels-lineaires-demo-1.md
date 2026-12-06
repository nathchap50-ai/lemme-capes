---
id: systemes-differentiels-lineaires-demo-1
type: demonstration
titre: "Système à matrice non diagonalisable"
notions: [systemes-differentiels-lineaires, trigonalisation]
geste: rediger-preuve
difficulte: 3
duree: 30
profils: [capes-ext-bac3-2027]
confusions: [systeme-toujours-diagonalisable]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $B = \begin{pmatrix}3&1\\-1&1\end{pmatrix}$ et le système $X' = BX$ sur $\mathbb{R}$.

1. Montre que $B$ a une unique valeur propre $\lambda$ et que $B$ n'est pas diagonalisable.
2. Trouve un vecteur propre $V_1$ et un vecteur $V_2$ tels que $BV_2 = V_1 + \lambda V_2$. Avec $P = (V_1 \mid V_2)$, vérifie que $P^{-1}BP = J = \begin{pmatrix}\lambda & 1\\ 0 & \lambda\end{pmatrix}$.
3. Résous $Y' = JY$, puis donne toutes les solutions de $X' = BX$.

## Indices
1. Calcule la trace et le déterminant de $B$ : le polynôme caractéristique a une racine double.
2. Si $B$ était diagonalisable avec une seule valeur propre $\lambda$, elle serait égale à $\lambda I_2$.
3. Pour $V_2$, résous $(B - \lambda I_2)V_2 = V_1$.
4. Dans $Y' = JY$, commence par la seconde équation, puis traite la première comme une équation linéaire du premier ordre avec second membre.

## Étape clé
Résoudre $y_1' = \lambda y_1 + c_2e^{\lambda t}$ : la variation de la constante fait apparaître le terme $c_2te^{\lambda t}$.

## Corrigé
**1.** $\mathrm{tr}\,B = 4$, $\det B = 3 + 1 = 4$, donc $\chi_B(x) = x^2 - 4x + 4 = (x-2)^2$ : unique valeur propre $\lambda = 2$. Si $B$ était diagonalisable, on aurait $B = P(2I_2)P^{-1} = 2I_2$, ce qui est faux. Donc $B$ n'est pas diagonalisable.

**2.** $B - 2I_2 = \begin{pmatrix}1&1\\-1&-1\end{pmatrix}$, de noyau engendré par $V_1 = \begin{pmatrix}1\\-1\end{pmatrix}$. On cherche $V_2 = \begin{pmatrix}a\\b\end{pmatrix}$ avec $(B - 2I_2)V_2 = V_1$, soit $a + b = 1$ : $V_2 = \begin{pmatrix}1\\0\end{pmatrix}$ convient. La matrice $P = \begin{pmatrix}1&1\\-1&0\end{pmatrix}$ a pour déterminant $1 \neq 0$, donc est inversible. Comme $BV_1 = 2V_1$ et $BV_2 = V_1 + 2V_2$, on a $BP = PJ$ avec $J = \begin{pmatrix}2&1\\0&2\end{pmatrix}$, soit $P^{-1}BP = J$.

**3.** *Résolution de $Y' = JY$*, avec $Y = \begin{pmatrix}y_1\\y_2\end{pmatrix}$ : la seconde équation $y_2' = 2y_2$ donne $y_2 = c_2e^{2t}$. La première devient $y_1' - 2y_1 = c_2e^{2t}$. En posant $y_1 = z\,e^{2t}$, on obtient $z' = c_2$, donc $z = c_2t + c_1$ et $y_1 = (c_1 + c_2t)e^{2t}$.

*Retour à $X$.* Soit $X$ dérivable et $Y = P^{-1}X$. Comme $P$ est constante, $Y' = P^{-1}X'$, et $X' = BX \iff Y' = P^{-1}BPY = JY$. Les solutions sont donc les $X = PY$ :

$$
X(t) = (c_1 + c_2t)e^{2t}\begin{pmatrix}1\\-1\end{pmatrix} + c_2e^{2t}\begin{pmatrix}1\\0\end{pmatrix}, \qquad (c_1,c_2) \in \mathbb{R}^2,
$$

c'est-à-dire $x(t) = (c_1 + c_2 + c_2t)e^{2t}$ et $y(t) = -(c_1 + c_2t)e^{2t}$.

**Vérification** (première équation) : $x' = (2c_1 + 3c_2 + 2c_2t)e^{2t}$ et $3x + y = (3c_1 + 3c_2 + 3c_2t - c_1 - c_2t)e^{2t} = (2c_1 + 3c_2 + 2c_2t)e^{2t}$. La seconde se vérifie de même.

## Erreurs fréquentes
- Affirmer que $B$ est diagonalisable parce que son polynôme caractéristique est scindé : il faut aussi que l'espace propre soit de dimension $2$.
- Ne garder que les solutions $c\,e^{2t}V_1$ : elles ne forment qu'une droite, alors que l'espace des solutions est de dimension $2$.
- Oublier le second membre $c_2e^{2t}$ dans l'équation en $y_1$.
