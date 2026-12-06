---
id: systemes-lineaires
titre: "Systèmes linéaires"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[equations-inequations]]"]
ouvre_sur: ["[[pivot-de-gauss]]", "[[espaces-vectoriels]]", "[[calcul-matriciel]]"]
voir_aussi: ["[[pivot-de-gauss]]", "[[rang-matrice]]", "[[matrices-inversibles]]", "[[equations-droites]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un **système linéaire** de $n$ équations à $p$ inconnues sur $\mathbb{K}$ s'écrit
$$
\sum_{j=1}^{p} a_{ij}\,x_j = b_i \qquad (i\in\llbracket 1,n\rrbracket),
$$
avec $a_{ij}, b_i \in \mathbb{K}$. Matriciellement : $AX=B$, avec $A=(a_{ij})\in\mathcal{M}_{n,p}(\mathbb{K})$, $B\in\mathcal{M}_{n,1}(\mathbb{K})$ et l'inconnue $X\in\mathcal{M}_{p,1}(\mathbb{K})$. Le système est **homogène** si $B=0$, **compatible** s'il admet au moins une solution.

## Énoncé

- **Structure des solutions.** L'ensemble $S_0$ des solutions du système homogène $AX=0$ est un sous-espace vectoriel de $\mathbb{K}^p$ (c'est le noyau de $A$), de dimension $p-\operatorname{rg}(A)$. Si le système $AX=B$ est compatible et si $X_0$ en est une solution, l'ensemble de ses solutions est $X_0+S_0=\{X_0+Y,\ Y\in S_0\}$.
- **Nombre de solutions.** Comme $\mathbb{K}$ est infini, un système linéaire a soit aucune solution, soit une seule, soit une infinité.
- **Compatibilité.** $AX=B$ est compatible si et seulement si $B$ est combinaison linéaire des colonnes de $A$, c'est-à-dire si et seulement si $\operatorname{rg}(A\mid B)=\operatorname{rg}(A)$.
- **Système de Cramer.** Si $n=p$ et $A$ est inversible, le système admet une unique solution, $X=A^{-1}B$.

La méthode générale de résolution est le [[pivot-de-gauss]].

## Exemples et contre-exemples

- $\begin{cases} x+y=1\\ x+y=2\end{cases}$ n'a aucune solution : deux droites parallèles distinctes.
- $\begin{cases} x+2y=3\\ 2x+4y=6\end{cases}$ a une infinité de solutions : $\{(3-2t,\,t),\ t\in\mathbb{R}\}$, une droite.
- Trois équations à deux inconnues peuvent avoir une solution unique : $x=1$, $y=2$, $x+y=3$.

## Erreurs classiques

- Croire qu'un système « carré » ($n=p$) a toujours une unique solution : c'est vrai seulement si $A$ est inversible.
- Faire des opérations qui ne sont pas des équivalences : remplacer simultanément $L_1$ par $L_1-L_2$ et $L_2$ par $L_2-L_1$ fait perdre une équation.
- Diviser par une expression qui dépend d'un paramètre sans traiter à part le cas où elle s'annule.
- Conclure sans vérifier : écrire la solution trouvée dans le système de départ est un contrôle rapide.

## À l'oral

Au lycée, les systèmes de deux équations à deux inconnues apparaissent en seconde, interprétés comme l'intersection de deux droites. Leçons bac+5 : 25 (modélisation par équations), 13 et 23 (droites et plans, intersection), 39 (résolution d'équations).
