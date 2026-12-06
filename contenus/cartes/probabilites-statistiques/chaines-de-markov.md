---
notions: [chaines-de-markov]
origine: lemme
relecture: a-relire
---

## Que signifie la propriété de Markov ? {#propriete}
La loi de $X_{n+1}$ sachant tout le passé ne dépend que de l'état présent $X_n$ : $P(X_{n+1}=j\mid X_n=i,\dots,X_0=i_0)=p_{ij}$.

## Qu'est-ce qu'une matrice stochastique ? {#stochastique}
Une matrice à coefficients positifs dont chaque **ligne** a pour somme $1$ : la ligne $i$ donne la loi de l'état suivant sachant qu'on est en $i$.

## Comment évolue la loi $\pi_n$ de $X_n$ ? {#evolution}
$\pi_n$ est une matrice **ligne** et $\pi_{n+1}=\pi_nP$ (probabilités totales), donc $\pi_n=\pi_0P^n$.

## Définition d'une loi invariante {#invariante}
Une loi $\pi$ (coefficients positifs de somme $1$) telle que $\pi=\pi P$. Sur un espace d'états fini, il en existe toujours au moins une.

## Loi invariante de la chaîne à deux états de paramètres $a$ et $b$ {#deux-etats}
Pour $P=\begin{pmatrix}1-a&a\\b&1-b\end{pmatrix}$ avec $a+b>0$ : $\pi=\left(\frac{b}{a+b},\frac{a}{a+b}\right)$, unique. Si de plus $a+b<2$, $\pi_n\to\pi$ quelle que soit la loi initiale.

## La loi de $X_n$ converge-t-elle toujours vers la loi invariante ? {#convergence}
Non : pour $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ et $X_0=1$, $\pi_n$ alterne entre $(1,0)$ et $(0,1)$, alors que $\left(\frac12,\frac12\right)$ est invariante.
