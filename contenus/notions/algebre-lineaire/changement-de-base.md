---
id: changement-de-base
titre: "Changement de base"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[matrice-application-lineaire]]", "[[matrices-inversibles]]"]
ouvre_sur: ["[[matrices-equivalentes-semblables]]", "[[determinant-endomorphisme]]"]
voir_aussi: ["[[diagonalisation]]", "[[reperage]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soient $\mathcal{B}$ et $\mathcal{B}'$ deux bases d'un espace $E$ de dimension $n$. La **matrice de passage** de $\mathcal{B}$ à $\mathcal{B}'$, notée $P_{\mathcal{B}\to\mathcal{B}'}$ ou $P_{\mathcal{B}}^{\mathcal{B}'}$, est la matrice dont la $j$-ième colonne contient les coordonnées du $j$-ième vecteur de $\mathcal{B}'$ (nouvelle base) dans $\mathcal{B}$ (ancienne base). Autrement dit, $P_{\mathcal{B}\to\mathcal{B}'}=\operatorname{Mat}_{\mathcal{B}',\mathcal{B}}(\mathrm{id}_E)$.

## Énoncé

Notons $P=P_{\mathcal{B}\to\mathcal{B}'}$.
- $P$ est inversible et $P^{-1}=P_{\mathcal{B}'\to\mathcal{B}}$.
- **Coordonnées** : si $X$ et $X'$ sont les colonnes de coordonnées d'un même vecteur dans $\mathcal{B}$ et $\mathcal{B}'$, alors $X=PX'$ (anciennes coordonnées en fonction des nouvelles).
- **Application linéaire** : si $f\in\mathcal{L}(E,F)$, $\mathcal{C}$ et $\mathcal{C}'$ sont deux bases de $F$ et $Q=P_{\mathcal{C}\to\mathcal{C}'}$, alors $\operatorname{Mat}_{\mathcal{B}',\mathcal{C}'}(f)=Q^{-1}\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(f)\,P$.
- **Endomorphisme** : si $A=\operatorname{Mat}_{\mathcal{B}}(f)$ et $A'=\operatorname{Mat}_{\mathcal{B}'}(f)$, alors $A'=P^{-1}AP$.

## Exemples et contre-exemples

Dans $\mathbb{R}^2$, $f(x,y)=(y,x)$ a pour matrice $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ dans la base canonique. Avec $u_1=(1,1)$, $u_2=(1,-1)$, on a $f(u_1)=u_1$ et $f(u_2)=-u_2$. La matrice de passage est $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, d'inverse $\frac{1}{2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, et l'on vérifie $P^{-1}AP=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ : $f$ est la symétrie par rapport à $\operatorname{Vect}(u_1)$ parallèlement à $\operatorname{Vect}(u_2)$.

## Erreurs classiques

- Écrire $X'=PX$ : la matrice de passage exprime les anciennes coordonnées en fonction des nouvelles.
- Ranger les vecteurs de la nouvelle base en lignes.
- Écrire $A'=PAP^{-1}$ au lieu de $A'=P^{-1}AP$ ; un contrôle : $A'$ appliquée à la première colonne $\begin{pmatrix}1\\0\end{pmatrix}$ doit donner les coordonnées de $f(u_1)$ dans la nouvelle base.

## À l'oral

Notion mise en jeu à l'oral bac+3, au cœur de la [[diagonalisation]] ; en bac+5, elle éclaire au niveau du professeur le changement de repère (leçon 12).
