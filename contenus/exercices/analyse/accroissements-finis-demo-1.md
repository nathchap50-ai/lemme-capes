---
id: accroissements-finis-demo-1
type: demonstration
titre: "Logarithme et série harmonique"
notions: [accroissements-finis]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
1. Montre que pour tout entier $k \geq 1$,
   $$
   \frac{1}{k+1} < \ln(k+1) - \ln k < \frac{1}{k}.
   $$
2. Pour $n \geq 1$, on pose $H_n = \sum_{k=1}^{n} \frac{1}{k}$. Déduis-en que $\ln(n+1) < H_n \leq 1 + \ln n$, puis la limite de $(H_n)$ et celle de $\frac{H_n}{\ln n}$.

## Indices
1. Applique l'égalité des accroissements finis à $\ln$ sur $[k, k+1]$.
2. Le point $c$ obtenu vérifie $k < c < k+1$ : encadre $\frac1c$.
3. Pour la question 2, somme les inégalités de la question 1 ; la somme des $\ln(k+1) - \ln k$ est télescopique.
4. Pour la majoration, somme l'inégalité de gauche pour $k$ de $1$ à $n-1$.

## Étape clé
Choisir les bons indices de sommation pour chacune des deux inégalités, afin que les sommes télescopiques donnent exactement $\ln(n+1)$ et $\ln n$.

## Corrigé
**1.** Soit $k \geq 1$. La fonction $\ln$ est continue sur $[k,k+1]$ et dérivable sur $]k,k+1[$, de dérivée $x \mapsto \frac1x$. Par l'égalité des accroissements finis, il existe $c \in \,]k, k+1[$ tel que
$$
\ln(k+1) - \ln k = \frac{1}{c}.
$$
Comme $0 < k < c < k+1$, on a $\frac{1}{k+1} < \frac1c < \frac1k$, d'où l'encadrement.

**2.** *Minoration.* En sommant l'inégalité de droite pour $k \in \llbracket 1, n \rrbracket$ :
$$
\sum_{k=1}^{n} \big(\ln(k+1) - \ln k\big) = \ln(n+1) - \ln 1 = \ln(n+1) < \sum_{k=1}^{n} \frac1k = H_n.
$$
*Majoration.* Pour $n = 1$, $H_1 = 1 = 1 + \ln 1$ : c'est une égalité. Pour $n \geq 2$, en sommant l'inégalité de gauche pour $k \in \llbracket 1, n-1 \rrbracket$ :
$$
\sum_{k=1}^{n-1} \frac{1}{k+1} = H_n - 1 < \sum_{k=1}^{n-1} \big(\ln(k+1) - \ln k\big) = \ln n,
$$
donc $H_n < 1 + \ln n$. On a donc $\ln(n+1) < H_n \leq 1 + \ln n$ pour tout $n \geq 1$, avec inégalité stricte à droite dès que $n \geq 2$.

*Limite.* $\ln(n+1) \to +\infty$, donc $H_n \to +\infty$ par comparaison.

*Limite de $\frac{H_n}{\ln n}$.* Pour $n \geq 2$, en divisant par $\ln n > 0$ :
$$
\frac{\ln(n+1)}{\ln n} < \frac{H_n}{\ln n} \leq \frac{1}{\ln n} + 1.
$$
Or $\ln(n+1) = \ln n + \ln\left(1 + \frac1n\right)$, donc $\frac{\ln(n+1)}{\ln n} = 1 + \frac{\ln(1 + 1/n)}{\ln n} \to 1$. Par encadrement, $\frac{H_n}{\ln n} \to 1$ : $H_n$ croît comme $\ln n$ (on dira plus tard que $H_n$ est équivalent à $\ln n$).

## Erreurs fréquentes
- Écrire l'encadrement de l'énoncé avec $c$ « égal à $k$ » : le point $c$ est strictement entre $k$ et $k+1$, on ne le connaît pas.
- Sommer les deux inégalités sur le même ensemble d'indices et obtenir un encadrement inutilisable.
- Oublier le cas $n = 1$ dans la majoration : la somme sur $\llbracket 1, n-1 \rrbracket$ est alors vide, et l'inégalité large est une égalité.
