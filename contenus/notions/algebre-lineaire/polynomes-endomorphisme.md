---
id: polynomes-endomorphisme
titre: "Polynômes d'endomorphismes et théorème de Cayley-Hamilton"
domaine: algebre-lineaire
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[polynome-caracteristique]]"]
ouvre_sur: []
voir_aussi: ["[[diagonalisation]]", "[[division-euclidienne-polynomes]]", "[[matrices-inversibles]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $f\in\mathcal{L}(E)$ et $P=\sum_{k=0}^{d}a_kX^k\in\mathbb{K}[X]$. On pose $P(f)=\sum_{k=0}^{d}a_kf^k$, avec $f^0=\mathrm{id}_E$ et $f^k=f\circ\dots\circ f$ ($k$ fois). De même, pour $A\in\mathcal{M}_n(\mathbb{K})$, $P(A)=\sum_{k=0}^{d}a_kA^k$ avec $A^0=I_n$. Un **polynôme annulateur** de $f$ est un polynôme $P$ tel que $P(f)=0$.

## Énoncé

- $P\mapsto P(f)$ est linéaire et $(PQ)(f)=P(f)\circ Q(f)$. En particulier deux polynômes en $f$ commutent.
- En dimension finie $n$, tout endomorphisme admet un polynôme annulateur non nul : la famille $(\mathrm{id}_E,f,\dots,f^{n^2})$ a $n^2+1$ éléments dans $\mathcal{L}(E)$, de dimension $n^2$, donc elle est liée.
- Si $P(f)=0$, toute valeur propre de $f$ est racine de $P$ (la réciproque est fausse).
- **Théorème de Cayley-Hamilton** (admis au programme) : en dimension finie, $\chi_f(f)=0$ ; pour une matrice, $\chi_A(A)=0$.

Applications :
- **inverse** : si $P(A)=0$ avec $P(0)\neq 0$, alors $A$ est inversible et $A^{-1}$ est un polynôme en $A$ ;
- **puissances** : la division euclidienne $X^k=Q_kP+R_k$ avec $\deg R_k<\deg P$ donne $A^k=R_k(A)$ ([[puissances-matrices]]).

Pour aller plus loin : $f$ est diagonalisable si et seulement s'il admet un polynôme annulateur scindé sur $\mathbb{K}$ à racines simples.

## Exemples et contre-exemples

- $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ : $\chi_A=X^2-4X+3$, donc $A^2=4A-3I_2$. Alors $A(4I_2-A)=3I_2$ et $A^{-1}=\frac{1}{3}(4I_2-A)=\frac{1}{3}\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$.
- $X(X-1)$ annule $\mathrm{id}_E$, mais $0$ n'est pas valeur propre de $\mathrm{id}_E$ : une racine d'un polynôme annulateur n'est pas forcément valeur propre.

## Erreurs classiques

- « Démontrer » Cayley-Hamilton en remplaçant $X$ par $A$ dans $\det(XI_n-A)$ pour obtenir $\det(A-A)=0$ : on obtient un scalaire, alors que $\chi_A(A)$ est une matrice.
- Écrire le terme constant de $P(f)$ comme le scalaire $a_0$ au lieu de l'endomorphisme $a_0\,\mathrm{id}_E$ (ou de la matrice $a_0I_n$).
- Confondre $P(f)(x)$, image de $x$ par l'endomorphisme $P(f)$, et $P\big(f(x)\big)$, qui n'a pas de sens en général.

## À l'oral

Notion mise en jeu à l'oral bac+3 (profil licence) ; elle relie l'algèbre linéaire à l'[[arithmetique-polynomes|arithmétique des polynômes]].
