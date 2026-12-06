---
id: espaces-probabilises-generaux-demo-1
type: demonstration
titre: "Continuité croissante à partir de la sigma-additivité"
notions: [espaces-probabilises-generaux]
geste: rediger-preuve
difficulte: 3
duree: 25
profils: [capes-ext-bac3-2027]
confusions: [limite-sans-monotonie-evenements]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(\Omega,\mathcal{A},P)$ un espace probabilisé et $(A_n)_{n\in\mathbb{N}}$ une suite d'événements telle que $A_n\subset A_{n+1}$ pour tout $n$.

1. Montre que $P\big(\bigcup_{n\in\mathbb{N}}A_n\big)=\lim_{n\to+\infty}P(A_n)$.
2. En déduis que si $(B_n)$ est une suite décroissante d'événements, $P\big(\bigcap_nB_n\big)=\lim_{n\to+\infty}P(B_n)$.

## Indices
1. Pose $C_0=A_0$ et $C_n=A_n\setminus A_{n-1}$ pour $n\geq 1$.
2. Vérifie que les $C_n$ sont des événements deux à deux incompatibles, que $\bigcup_{k=0}^nC_k=A_n$ et que $\bigcup_kC_k=\bigcup_kA_k$.
3. Pour la question 2, applique la question 1 aux complémentaires $\overline{B_n}$.

## Étape clé
Transformer la réunion croissante en réunion disjointe, pour pouvoir appliquer la $\sigma$-additivité, puis reconnaître la somme partielle d'une série.

## Corrigé
**1.** Posons $C_0=A_0$ et $C_n=A_n\setminus A_{n-1}=A_n\cap\overline{A_{n-1}}$ pour $n\geq 1$. Ce sont des événements, car une tribu est stable par complémentaire et intersection.

*Incompatibilité.* Soient $k<n$. On a $C_k\subset A_k\subset A_{n-1}$ et $C_n\cap A_{n-1}=\varnothing$, donc $C_k\cap C_n=\varnothing$.

*Réunions.* Par récurrence, $\bigcup_{k=0}^nC_k=A_n$ : c'est vrai pour $n=0$, et si c'est vrai au rang $n-1$, alors $\bigcup_{k=0}^{n}C_k=A_{n-1}\cup(A_n\setminus A_{n-1})=A_n$ puisque $A_{n-1}\subset A_n$. Il en résulte $\bigcup_{k\in\mathbb{N}}C_k=\bigcup_{n\in\mathbb{N}}A_n$.

Par $\sigma$-additivité,
$$
P\Big(\bigcup_{n}A_n\Big)=\sum_{k=0}^{+\infty}P(C_k)=\lim_{n\to+\infty}\sum_{k=0}^{n}P(C_k)=\lim_{n\to+\infty}P(A_n),
$$
la dernière égalité venant de l'additivité finie appliquée à la réunion disjointe $A_n=\bigcup_{k=0}^nC_k$.

**2.** Si $B_{n+1}\subset B_n$, alors $\overline{B_n}\subset\overline{B_{n+1}}$ : la suite $(\overline{B_n})$ est croissante. Par la question 1 et la loi de De Morgan,
$$
1-P\Big(\bigcap_nB_n\Big)=P\Big(\bigcup_n\overline{B_n}\Big)=\lim_{n\to+\infty}P(\overline{B_n})=\lim_{n\to+\infty}\big(1-P(B_n)\big),
$$
d'où le résultat.

## Erreurs fréquentes
- Appliquer la $\sigma$-additivité directement aux $A_n$, qui ne sont pas deux à deux incompatibles.
- Oublier de justifier que les $C_n$ sont dans la tribu.
