---
id: rang-matrice
titre: "Rang d'une matrice"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[theoreme-du-rang]]", "[[matrice-application-lineaire]]"]
ouvre_sur: ["[[matrices-equivalentes-semblables]]"]
voir_aussi: ["[[pivot-de-gauss]]", "[[systemes-lineaires]]"]
origine: lemme
relecture: a-relire
---

## Définition

Le **rang** de $A\in\mathcal{M}_{n,p}(\mathbb{K})$ est le rang de la famille de ses colonnes, c'est-à-dire $\dim\operatorname{Im} A$, où $\operatorname{Im} A=\{AX,\ X\in\mathcal{M}_{p,1}(\mathbb{K})\}$. C'est aussi le rang de toute application linéaire représentée par $A$ dans des bases quelconques.

## Énoncé

- $\operatorname{rg} A\leq\min(n,p)$, et $\dim\operatorname{Ker} A=p-\operatorname{rg} A$ ([[theoreme-du-rang]]).
- $\operatorname{rg}(A^{\top})=\operatorname{rg} A$ : rang des lignes et rang des colonnes coïncident.
- Si $P\in GL_p(\mathbb{K})$ et $Q\in GL_n(\mathbb{K})$, alors $\operatorname{rg}(QAP)=\operatorname{rg} A$. En particulier les opérations élémentaires sur les lignes **ou** sur les colonnes conservent le rang ; après échelonnement par le [[pivot-de-gauss]], le rang est le nombre de pivots.
- $\operatorname{rg} A=r$ si et seulement si $A$ est équivalente à $J_r=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$ ([[matrices-equivalentes-semblables]]).
- Pour $A\in\mathcal{M}_n(\mathbb{K})$ : $A$ inversible $\iff\operatorname{rg} A=n$.
- $\operatorname{rg}(AB)\leq\min(\operatorname{rg} A,\operatorname{rg} B)$ et $\operatorname{rg}(A+B)\leq\operatorname{rg} A+\operatorname{rg} B$.

## Exemples et contre-exemples

$A=\begin{pmatrix}1&2&3\\2&4&6\\1&0&1\end{pmatrix}$ : $L_2=2L_1$ et $L_1$, $L_3$ ne sont pas colinéaires, donc $\operatorname{rg} A=2$. Sur les colonnes, $C_3=C_1+C_2$, ce qui confirme le résultat, et $\operatorname{Ker} A=\operatorname{Vect}\big((1,1,-1)\big)$, de dimension $3-2=1$.

## Erreurs classiques

- Compter les lignes non nulles d'une matrice qui n'est pas échelonnée.
- Croire $\operatorname{rg}(A+B)=\operatorname{rg} A+\operatorname{rg} B$ ou $\operatorname{rg}(AB)=\min(\operatorname{rg} A,\operatorname{rg} B)$ : ce ne sont que des inégalités ; $B=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ est de rang $1$ et $B^2=0$.
- Mélanger opérations sur les lignes et sur les colonnes pour **résoudre un système** : c'est permis pour calculer un rang, pas pour résoudre.

## À l'oral

Notion mise en jeu à l'oral bac+3 ; en bac+5, l'outil intervient dans les leçons 25 et 26 (systèmes, matrices).
