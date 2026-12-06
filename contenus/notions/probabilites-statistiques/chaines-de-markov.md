---
id: chaines-de-markov
titre: "Marches aléatoires et chaînes de Markov"
domaine: probabilites-statistiques
programmes: [lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[probabilites-totales]]", "[[graphes-et-matrices]]"]
ouvre_sur: []
voir_aussi: ["[[puissances-matrices]]", "[[suites-arithmetico-geometriques]]", "[[elements-propres]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E=\{1,\dots,N\}$ un ensemble fini d'états. Une suite $(X_n)_{n\in\mathbb{N}}$ de variables aléatoires à valeurs dans $E$ est une **chaîne de Markov homogène** de matrice de transition $P=(p_{ij})\in\mathcal{M}_N(\mathbb{R})$ si, pour tout $n$ et tous états $i_0,\dots,i_{n-1},i,j$ tels que l'événement conditionnant soit de probabilité non nulle,
$$
P\big(X_{n+1}=j\mid X_n=i,\,X_{n-1}=i_{n-1},\dots,X_0=i_0\big)=P\big(X_{n+1}=j\mid X_n=i\big)=p_{ij}.
$$
Le futur ne dépend du passé qu'à travers l'état présent. La matrice $P$ est **stochastique** : coefficients positifs, somme de chaque **ligne** égale à $1$. On la représente par un graphe orienté pondéré (voir [[graphes-et-matrices]]). Une **marche aléatoire** sur un graphe est une chaîne de Markov dont les transitions suivent les arêtes.

## Énoncé

On note $\pi_n=\big(P(X_n=1),\dots,P(X_n=N)\big)$ la loi de $X_n$, vue comme **matrice ligne**.

1. $\pi_{n+1}=\pi_nP$ (formule des [[probabilites-totales|probabilités totales]] avec le système complet $(X_n=i)_i$), donc $\pi_n=\pi_0P^n$, et $P(X_n=j\mid X_0=i)$ est le coefficient $(i,j)$ de $P^n$.
2. Une **distribution invariante** (ou stationnaire) est une loi $\pi$ telle que $\pi=\pi P$. Sur un espace d'états fini, il en existe toujours au moins une ; elle n'est pas toujours unique.
3. **Chaîne à deux états.** Pour $P=\begin{pmatrix}1-a&a\\ b&1-b\end{pmatrix}$ avec $a,b\in[0,1]$ et $a+b>0$, la loi invariante est unique : $\pi=\left(\frac{b}{a+b},\frac{a}{a+b}\right)$. Si de plus $a+b<2$, alors $\pi_n\to\pi$ pour toute loi initiale, car $P(X_n=1)-\frac{b}{a+b}=(1-a-b)^n\left(P(X_0=1)-\frac{b}{a+b}\right)$ (suite arithmético-géométrique).

## Exemples et contre-exemples

- Météo : beau temps (1) ou pluie (2), $a=0{,}3$, $b=0{,}6$. Loi invariante $\left(\frac23,\frac13\right)$ ; à long terme, il fait beau deux jours sur trois.
- **Pas de convergence** : $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ ($a=b=1$). Partant de l'état 1, $\pi_n$ alterne entre $(1,0)$ et $(0,1)$, bien que $\left(\frac12,\frac12\right)$ soit invariante.
- **Pas d'unicité** : pour $P=I_2$, toute loi est invariante.

## Erreurs classiques

- Mélanger les conventions : avec des lignes de somme $1$, on écrit $\pi_{n+1}=\pi_nP$ (ligne à gauche), pas $P\pi_n$.
- Affirmer que $\pi_n$ converge toujours vers une loi invariante (contre-exemple périodique ci-dessus).
- Oublier de justifier que $\pi$ est une loi (coefficients positifs de somme $1$) en résolvant $\pi=\pi P$.

## À l'oral

Leçon 26 (modélisation par graphes et matrices) et leçon 40 (modèles d'évolution). Au lycée, marches aléatoires et chaînes de Markov à deux ou trois états figurent dans l'option Mathématiques expertes de terminale, avec la convention ligne $\pi_{n+1}=\pi_nP$.
