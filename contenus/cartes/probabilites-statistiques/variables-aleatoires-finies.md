---
notions: [variables-aleatoires-finies]
origine: lemme
relecture: a-relire
---

## Qu'est-ce qu'une variable aléatoire sur un univers fini ? {#definition}
Une application $X:\Omega\to\mathbb{R}$. Ce n'est ni un nombre ni un événement : $(X=x)=\{\omega\in\Omega : X(\omega)=x\}$ est un événement, et $P(X=x)$ est un nombre.

## Définition de la loi de $X$ {#loi}
La donnée des $P(X=x)$ pour $x\in X(\Omega)$ : des réels positifs de somme $1$, car les événements $(X=x)$, $x\in X(\Omega)$, forment un système complet.

## Loi de $f(X)$ à partir de celle de $X$ {#transfert}
$P(f(X)=y)=\sum_{x\in X(\Omega),\ f(x)=y}P(X=x)$. Exemple : si $-2\in X(\Omega)$, $P(X^2=4)=P(X=2)+P(X=-2)$.

## Propriétés de la fonction de répartition d'une variable finie {#repartition}
$F_X(x)=P(X\leq x)$ est croissante, continue à droite, en escalier, nulle avant $\min X(\Omega)$, égale à $1$ à partir de $\max X(\Omega)$. Le saut en $x$ vaut $P(X=x)$.

## Deux variables de même loi sont-elles égales ? {#meme-loi}
Non. Pour un lancer de pièce équilibrée, $X=\mathbf{1}_{\{\text{pile}\}}$ et $Y=1-X$ suivent la loi $\mathcal{B}\left(\frac12\right)$, mais $X(\omega)\neq Y(\omega)$ pour toute issue.
