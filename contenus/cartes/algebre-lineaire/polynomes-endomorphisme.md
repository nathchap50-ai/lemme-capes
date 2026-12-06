---
notions: [polynomes-endomorphisme]
profils: [capes-ext-bac3-2027]
origine: lemme
relecture: a-relire
---

## Définition de $P(f)$ pour $P=\sum a_kX^k$ {#definition}
$P(f)=\sum_k a_kf^k$ avec $f^0=\mathrm{id}_E$ : le terme constant devient $a_0\,\mathrm{id}_E$ (ou $a_0I_n$ pour une matrice).

## Produit de polynômes {#produit}
$(PQ)(f)=P(f)\circ Q(f)=Q(f)\circ P(f)$ : deux polynômes en $f$ commutent.

## Valeurs propres et polynôme annulateur {#valeurs-propres}
Si $P(f)=0$ et $f(x)=\lambda x$ avec $x\neq 0$, alors $P(f)(x)=P(\lambda)x=0$, donc $P(\lambda)=0$. La réciproque est fausse.

## Théorème de Cayley-Hamilton {#cayley-hamilton}
En dimension finie, $\chi_f(f)=0$. En taille $2$ : $A^2-(\operatorname{tr}A)A+(\det A)I_2=0$.

## Inverse par un polynôme annulateur {#inverse}
Si $P(A)=0$ avec $P(0)=a_0\neq 0$, alors $A\big(\sum_{k\geq 1}a_kA^{k-1}\big)=-a_0I_n$ : $A$ est inversible et $A^{-1}$ est un polynôme en $A$.

## Puissances par division euclidienne {#puissances}
Si $P(A)=0$ et $X^k=Q_kP+R_k$ avec $\deg R_k<\deg P$, alors $A^k=R_k(A)$.
