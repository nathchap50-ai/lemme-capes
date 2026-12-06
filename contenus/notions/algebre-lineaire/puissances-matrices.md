---
id: puissances-matrices
titre: "Puissances de matrices et suites récurrentes"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[diagonalisation]]"]
ouvre_sur: []
voir_aussi: ["[[calcul-matriciel]]", "[[chaines-de-markov]]", "[[suites-arithmetico-geometriques]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Méthodes pour calculer $A^k$, $A\in\mathcal{M}_n(\mathbb{K})$, $k\in\mathbb{N}$.

- **Diagonalisation** : si $A=PDP^{-1}$ avec $D=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$, alors $A^k=PD^kP^{-1}$ et $D^k=\operatorname{diag}(\lambda_1^k,\dots,\lambda_n^k)$ ([[diagonalisation]]).
- **Binôme de Newton** : si $A=\lambda I_n+N$ avec $N$ nilpotente ($N^p=0$), comme $\lambda I_n$ et $N$ commutent, $A^k=\sum_{j=0}^{p-1}\binom{k}{j}\lambda^{k-j}N^j$ pour $k\geq p-1$.
- **Polynôme annulateur** : si $P(A)=0$ et $X^k=Q_kP+R_k$ (division euclidienne), alors $A^k=R_k(A)$ ([[polynomes-endomorphisme]]).

**Suites récurrentes.**
- Si $U_{m+1}=AU_m$ pour tout $m\in\mathbb{N}$, alors $U_m=A^mU_0$.
- Si $U_{m+1}=AU_m+B$ et si $I_n-A$ est inversible, la colonne $C=(I_n-A)^{-1}B$ vérifie $C=AC+B$, et $U_m-C=A^m(U_0-C)$.
- Une suite récurrente linéaire d'ordre $2$, $u_{m+2}=au_{m+1}+bu_m$, s'écrit $\begin{pmatrix}u_{m+1}\\u_{m+2}\end{pmatrix}=\begin{pmatrix}0&1\\b&a\end{pmatrix}\begin{pmatrix}u_m\\u_{m+1}\end{pmatrix}$ ([[suites-recurrentes-lineaires-ordre-2]]).

## Exemples et contre-exemples

- $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}=I_2+N$ avec $N^2=0$ : $A^k=I_2+kN=\begin{pmatrix}1&k\\0&1\end{pmatrix}$.
- $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}=PDP^{-1}$ avec $P=\begin{pmatrix}1&1\\-1&1\end{pmatrix}$, $D=\operatorname{diag}(1,3)$ : on obtient $A^k=\frac{1}{2}\begin{pmatrix}3^k+1&3^k-1\\3^k-1&3^k+1\end{pmatrix}$ (contrôle : $k=0$ donne $I_2$, $k=1$ donne $A$).

## Erreurs classiques

- Écrire $(PDP^{-1})^k=P^kD^kP^{-k}$ : les facteurs $P^{-1}P$ se simplifient, il reste $PD^kP^{-1}$.
- Appliquer le binôme de Newton à deux matrices qui ne commutent pas.
- Élever chaque coefficient à la puissance $k$ : cela ne vaut que pour une matrice diagonale.
- Ne pas vérifier la formule obtenue pour $k=0$ et $k=1$.

## À l'oral

En terminale (mathématiques expertes), les suites de matrices $U_{m+1}=AU_m+B$ modélisent des évolutions (populations, marches aléatoires). Leçons bac+5 : 26 (matrices), 29 et 40 (suites, modèles d'évolution).
