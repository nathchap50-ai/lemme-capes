---
notions: [probabilites-totales]
origine: lemme
relecture: a-relire
---

## Énonce la formule des probabilités totales {#enonce}
Si $(A_1,\dots,A_n)$ est un système complet d'événements et $P(A_i)>0$ pour tout $i$ : $P(B)=\sum_{i=1}^{n}P(A_i)\,P_{A_i}(B)$. Sans l'hypothèse $P(A_i)>0$ : $P(B)=\sum_iP(A_i\cap B)$.

## Cas de deux événements contraires {#deux}
Si $0<P(A)<1$ : $P(B)=P(A)P_A(B)+P(\overline{A})P_{\overline{A}}(B)$.

## Idée de la preuve {#preuve}
$B$ est la réunion des $A_i\cap B$, deux à deux incompatibles : on applique l'additivité, puis les probabilités composées $P(A_i\cap B)=P(A_i)P_{A_i}(B)$.

## Pourquoi $\sum_iP_{A_i}(B)$ est-elle fausse ? {#sans-poids}
Il manque les poids $P(A_i)$. Avec deux urnes contenant chacune $80\,\%$ de boules rouges, on obtiendrait $1{,}6$ au lieu de $0{,}8$.

## Version dénombrable {#denombrable}
Pour une suite $(A_i)_{i\in\mathbb{N}}$ d'événements deux à deux incompatibles de réunion $\Omega$ : $P(B)=\sum_{i=0}^{+\infty}P(A_i\cap B)$, la série étant convergente (par $\sigma$-additivité).
