---
id: systemes-differentiels-lineaires
titre: "Systèmes différentiels linéaires en dimension 2 ou 3"
domaine: analyse
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[edo-lineaire-ordre-1]]", "[[diagonalisation]]"]
ouvre_sur: []
voir_aussi: ["[[edo-ordre-2-coefficients-constants]]", "[[trigonalisation]]", "[[elements-propres]]", "[[puissances-matrices]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $n \in \{2, 3\}$, $A \in \mathcal{M}_n(\mathbb{R})$ une matrice **constante** et $I$ un intervalle. Un **système différentiel linéaire homogène à coefficients constants** s'écrit

$$
X'(t) = AX(t), \qquad t \in I,
$$

où l'inconnue $X : I \to \mathbb{R}^n$ (identifié aux colonnes $\mathcal{M}_{n,1}(\mathbb{R})$) est dérivable, et $X'$ est le vecteur des dérivées des composantes. Par exemple, pour $n = 2$, $X = \begin{pmatrix} x \\ y\end{pmatrix}$ et $A = \begin{pmatrix} a & b \\ c & d\end{pmatrix}$, le système est $x' = ax + by$, $y' = cx + dy$.

## Énoncé

1. **Vecteur propre.** Si $AV = \lambda V$ avec $V \neq 0$, la fonction $t \mapsto e^{\lambda t}V$ est solution.
2. **Cas diagonalisable.** Si $A = PDP^{-1}$ avec $D = \mathrm{diag}(\lambda_1, \dots, \lambda_n)$ et $P$ inversible de colonnes $V_1, \dots, V_n$ (vecteurs propres associés, dans le même ordre), les solutions sur $I$ sont les fonctions

$$
X(t) = c_1e^{\lambda_1t}V_1 + \dots + c_ne^{\lambda_nt}V_n, \qquad (c_1,\dots,c_n) \in \mathbb{R}^n .
$$

3. **Structure et Cauchy.** Les solutions forment un espace vectoriel de dimension $n$, et pour tout $t_0 \in I$ et tout $X_0 \in \mathbb{R}^n$, il existe une unique solution telle que $X(t_0) = X_0$ (démontré ci-dessous dans le cas diagonalisable ; admis dans le cas général).
4. **Cas trigonalisable.** Si $A = PTP^{-1}$ avec $T$ triangulaire supérieure, le changement d'inconnue $Y = P^{-1}X$ donne $Y' = TY$, que l'on résout en commençant par la **dernière** équation : chacune est une équation linéaire du premier ordre ([[edo-lineaire-ordre-1]]) dont le second membre est connu.

Si $A$ a des valeurs propres complexes non réelles, on diagonalise dans $\mathcal{M}_n(\mathbb{C})$ ; les solutions réelles sont les parties réelles des solutions complexes.

## Hypothèses à vérifier

- **$A$ constante.** La preuve utilise $(P^{-1}X)' = P^{-1}X'$, vrai parce que $P$ ne dépend pas de $t$ (chaque composante de $P^{-1}X$ est une combinaison linéaire à coefficients constants de celles de $X$).
- **Diagonalisabilité.** $A = \begin{pmatrix} 1 & 1 \\ 0 & 1\end{pmatrix}$ n'est pas diagonalisable : la seule valeur propre est $1$ et l'espace propre est la droite engendrée par $\begin{pmatrix}1\\0\end{pmatrix}$. Les solutions $c\,e^t\begin{pmatrix}1\\0\end{pmatrix}$ ne forment qu'une droite ; les autres font apparaître $te^t$ : $y = c_2e^t$, puis $x' = x + c_2e^t$ donne $x = (c_1 + c_2t)e^t$.
- **Le sens du changement d'inconnue.** Avec $A = PDP^{-1}$, on pose $Y = P^{-1}X$ (donc $X = PY$), et non $Y = PX$ : sinon on obtient $Y' = PAP^{-1}Y$, qui n'est pas diagonal en général.
- **Vecteurs propres et non seulement valeurs propres.** Écrire « $x(t) = c_1e^{\lambda_1t}$, $y(t) = c_2e^{\lambda_2t}$ » n'est juste que si $A$ est déjà diagonale.

## Démonstration

**1.** $\left(e^{\lambda t}V\right)' = \lambda e^{\lambda t}V = e^{\lambda t}AV = A\left(e^{\lambda t}V\right)$.

**2 et 3 (cas diagonalisable).** Soit $X$ dérivable sur $I$ et $Y = P^{-1}X$. Comme $P^{-1}$ est constante, $Y$ est dérivable et $Y' = P^{-1}X'$. Ainsi

$$
X' = AX \iff P^{-1}X' = P^{-1}APP^{-1}X \iff Y' = DY \iff y_i' = \lambda_iy_i \text{ pour } i = 1, \dots, n .
$$

Le système est **découplé** : chaque $y_i$ vaut $c_ie^{\lambda_it}$ ([[edo-lineaire-ordre-1]]). Donc $X = PY = \sum_i c_ie^{\lambda_it}V_i$. L'application $(c_1,\dots,c_n) \mapsto X$ est linéaire et injective (évaluer en $t_0$ : $X(t_0) = P\bigl(c_ie^{\lambda_it_0}\bigr)_i$ et $P$ est inversible), d'où la dimension $n$. Enfin $X(t_0) = X_0$ équivaut à $c_i = e^{-\lambda_it_0}(P^{-1}X_0)_i$ : existence et unicité.

**4.** Avec $T$ triangulaire supérieure, la dernière équation est $y_n' = t_{nn}y_n$ ; une fois $y_n$ connue, l'avant-dernière est $y_{n-1}' = t_{n-1,n-1}y_{n-1} + t_{n-1,n}y_n$, linéaire du premier ordre avec second membre continu, etc. ([[trigonalisation]]).

## Exemples et contre-exemples

- **Diagonalisable.** $A = \begin{pmatrix} 1 & 2 \\ 2 & 1\end{pmatrix}$ : valeurs propres $3$ et $-1$, vecteurs propres $\begin{pmatrix}1\\1\end{pmatrix}$ et $\begin{pmatrix}1\\-1\end{pmatrix}$ ([[diagonalisation]]). Solutions : $X(t) = c_1e^{3t}\begin{pmatrix}1\\1\end{pmatrix} + c_2e^{-t}\begin{pmatrix}1\\-1\end{pmatrix}$. Avec $X(0) = \begin{pmatrix}1\\0\end{pmatrix}$ : $c_1 = c_2 = \frac12$, $x(t) = \frac{e^{3t} + e^{-t}}{2}$, $y(t) = \frac{e^{3t} - e^{-t}}{2}$.
- **Valeurs propres complexes.** $x' = -y$, $y' = x$ : $A = \begin{pmatrix} 0 & -1 \\ 1 & 0\end{pmatrix}$, valeurs propres $\pm i$. En dérivant, $x'' = -y' = -x$, donc $x = \lambda\cos t + \mu\sin t$ et $y = -x' = \lambda\sin t - \mu\cos t$. Les trajectoires sont des cercles : $(x^2 + y^2)' = 2xx' + 2yy' = 0$.
- **Non diagonalisable.** $A = \begin{pmatrix} 1 & 1 \\ 0 & 1\end{pmatrix}$ : $x = (c_1 + c_2t)e^t$, $y = c_2e^t$ (ci-dessus).
- **Lien avec l'ordre 2.** $y'' + by' + cy = 0$ équivaut au système $\begin{pmatrix} y \\ y'\end{pmatrix}' = \begin{pmatrix} 0 & 1 \\ -c & -b\end{pmatrix}\begin{pmatrix} y \\ y'\end{pmatrix}$, dont le polynôme caractéristique $r^2 + br + c$ est l'équation caractéristique ([[edo-ordre-2-coefficients-constants]]).

## Erreurs classiques

- **Poser $Y = PX$** au lieu de $Y = P^{-1}X$.
- **Ranger les vecteurs propres dans un ordre différent** de celui des valeurs propres dans $D$.
- **Supposer $A$ diagonalisable sans le vérifier** ; une valeur propre double demande de calculer la dimension de l'espace propre.
- **Oublier de revenir à $X$** : donner $Y$ comme réponse.
- **Déterminer les constantes avant de repasser en $X$**, avec les conditions initiales de $X$ appliquées à $Y$.

## À l'oral

- Notion du **programme bac+3 uniquement**, hors programme du lycée. À l'oral 1, en notion mise en jeu, on attend la méthode par diagonalisation avec sa justification (le rôle de $P$ constante), un exemple $2\times2$ complet et le cas non diagonalisable.
- **Recul utile** : en mathématiques expertes, les suites de matrices colonnes $U_{n+1} = AU_n$ (modèles de populations, marches aléatoires) relèvent de la même idée ; la diagonalisation donne $U_n = PD^nP^{-1}U_0$ ([[puissances-matrices]]), comme elle donne ici $e^{\lambda_it}$ au lieu de $\lambda_i^n$.
- Modèles : compartiments en pharmacocinétique, circuits électriques couplés, linéarisation d'un modèle proie-prédateur au voisinage d'un équilibre.

## Pour aller plus loin

Les solutions s'écrivent $X(t) = e^{(t-t_0)A}X_0$, avec l'exponentielle de matrice $e^{tA} = \sum_{k\geq0}\frac{t^kA^k}{k!}$ ; dans le cas diagonalisable, $e^{tA} = P\,\mathrm{diag}(e^{\lambda_1t},\dots,e^{\lambda_nt})\,P^{-1}$.
