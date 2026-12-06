---
id: matrices-equivalentes-semblables
titre: "Matrices équivalentes et matrices semblables"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[changement-de-base]]", "[[rang-matrice]]"]
ouvre_sur: ["[[trace]]"]
voir_aussi: ["[[rang-matrice]]", "[[diagonalisation]]"]
origine: lemme
relecture: a-relire
---

## Définition

- $A,B\in\mathcal{M}_{n,p}(\mathbb{K})$ sont **équivalentes** s'il existe $Q\in GL_n(\mathbb{K})$ et $P\in GL_p(\mathbb{K})$ telles que $B=QAP$. Cela revient à dire qu'elles représentent la même application linéaire de $E$ ($\dim E=p$) dans $F$ ($\dim F=n$), dans des couples de bases éventuellement différents.
- $A,B\in\mathcal{M}_n(\mathbb{K})$ sont **semblables** s'il existe $P\in GL_n(\mathbb{K})$ telle que $B=P^{-1}AP$. Cela revient à dire qu'elles représentent le même endomorphisme dans deux bases ([[changement-de-base]]).

Ce sont deux relations d'équivalence ; deux matrices semblables sont équivalentes.

## Énoncé

- **Classification par le rang.** Une matrice $A\in\mathcal{M}_{n,p}(\mathbb{K})$ de rang $r$ est équivalente à $J_r=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}$. Deux matrices de même format sont équivalentes si et seulement si elles ont le même rang.
- **Invariants de similitude.** Deux matrices semblables ont même rang, même [[trace]], même déterminant, même [[polynome-caracteristique]] (donc mêmes valeurs propres avec multiplicités) et des sous-espaces propres de mêmes dimensions. Ces conditions sont **nécessaires**, pas suffisantes.

## Exemples et contre-exemples

- $\begin{pmatrix}1&0\\0&0\end{pmatrix}$ et $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ sont équivalentes (rang $1$) mais pas semblables (traces $1$ et $0$).
- $I_2$ et $T=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ont même rang, même trace, même déterminant et même polynôme caractéristique $(X-1)^2$, mais ne sont pas semblables : $P^{-1}I_2P=I_2\neq T$ pour tout $P$. On les distingue par $\dim\operatorname{Ker}(T-I_2)=1\neq 2$.

## Erreurs classiques

- Confondre les deux notions : « même rang » caractérise l'équivalence, pas la similitude.
- Conclure que deux matrices sont semblables parce qu'elles ont même trace, même déterminant et même polynôme caractéristique.
- Écrire $B=PAP$ ou $B=P^{-1}AQ$ avec deux matrices différentes pour la similitude.

## À l'oral

Notion mise en jeu à l'oral bac+3 ; la question « ces deux matrices sont-elles semblables ? » est un classique de l'échange avec le jury.
