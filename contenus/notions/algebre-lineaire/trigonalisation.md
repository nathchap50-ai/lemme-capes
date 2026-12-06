---
id: trigonalisation
titre: "Trigonalisation"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[diagonalisation]]", "[[theoreme-dalembert-gauss]]"]
ouvre_sur: []
voir_aussi: ["[[polynome-caracteristique]]", "[[systemes-differentiels-lineaires]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie $n\geq 1$. Un endomorphisme $f$ de $E$ est **trigonalisable** s'il existe une base de $E$ dans laquelle sa matrice est triangulaire supérieure. Une matrice $A\in\mathcal{M}_n(\mathbb{K})$ est trigonalisable (sur $\mathbb{K}$) s'il existe $P\in GL_n(\mathbb{K})$ et $T\in\mathcal{M}_n(\mathbb{K})$ triangulaire supérieure telles que $A=PTP^{-1}$.

## Énoncé

**Théorème.** $f$ est trigonalisable sur $\mathbb{K}$ si et seulement si son polynôme caractéristique $\chi_f$ est scindé sur $\mathbb{K}$.

Conséquences :
- toute matrice de $\mathcal{M}_n(\mathbb{C})$ est trigonalisable sur $\mathbb{C}$ ([[theoreme-dalembert-gauss]]) ;
- si $A=PTP^{-1}$ avec $T$ triangulaire, les coefficients diagonaux de $T$ sont les valeurs propres de $A$, chacune répétée autant de fois que sa multiplicité dans $\chi_A$ ; d'où $\operatorname{tr} A=\sum$ et $\det A=\prod$ des valeurs propres comptées avec multiplicité ;
- une matrice diagonalisable est trigonalisable ; la réciproque est fausse.

## Exemples et contre-exemples

- $A=\begin{pmatrix}3&1\\-1&1\end{pmatrix}$ : $\chi_A=X^2-4X+4=(X-2)^2$ est scindé. $u=(1,-1)$ est vecteur propre pour $2$ et $\dim E_2=1$, donc $A$ n'est pas diagonalisable. En complétant par $v=(1,0)$, on a $Av=(3,-1)=u+2v$, donc dans la base $(u,v)$ la matrice est $\begin{pmatrix}2&1\\0&2\end{pmatrix}$.
- $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ n'est pas trigonalisable sur $\mathbb{R}$ ($\chi=X^2+1$), mais l'est (et même diagonalisable) sur $\mathbb{C}$.

## Erreurs classiques

- Croire que toute matrice réelle est trigonalisable sur $\mathbb{R}$.
- Confondre trigonalisable et diagonalisable, ou croire qu'une matrice triangulaire est diagonalisable.
- Croire que la matrice triangulaire obtenue est unique : seuls ses coefficients diagonaux sont déterminés (à l'ordre près).

## À l'oral

Notion mise en jeu à l'oral bac+3 : le jury attend le critère exact (polynôme caractéristique scindé) et un exemple où l'on trigonalise sans pouvoir diagonaliser. Voir aussi [[diagonalisation]].
