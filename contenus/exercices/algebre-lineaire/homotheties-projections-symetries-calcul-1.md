---
id: homotheties-projections-symetries-calcul-1
type: calcul
titre: "Matrice d'une projection non orthogonale"
notions: [homotheties-projections-symetries]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [projection-orthogonale-par-defaut]
reponse: '\begin{pmatrix}0&-1&-1\\0&1&0\\0&0&1\end{pmatrix}'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans $\mathbb{R}^3$, soient $P=\{(x,y,z),\ x+y+z=0\}$ et $D=\operatorname{Vect}\big((1,0,0)\big)$.
1. Montre que $\mathbb{R}^3=P\oplus D$.
2. Soit $p$ la projection sur $P$ parallèlement à $D$, et $s$ la symétrie par rapport à $P$ parallèlement à $D$. Donne les matrices $A$ et $B$ telles que $p(v)=Av$ et $s(v)=Bv$ pour tout $v\in\mathbb{R}^3$ (vecteurs écrits en colonnes).

## Indices
1. Pour $v=(x,y,z)$, cherche $t$ tel que $v-t(1,0,0)\in P$.
2. Alors $p(v)=v-t(1,0,0)$, et $s=2p-\mathrm{id}$.

## Étape clé
La condition $(x-t)+y+z=0$ donne $t=x+y+z$.

## Corrigé
**1.** $(1,0,0)\notin P$ car $1\neq 0$, donc $P\cap D=\{0\}$ ; et $\dim P+\dim D=2+1=3$. D'où $\mathbb{R}^3=P\oplus D$.

**2.** Pour $v=(x,y,z)$, on écrit $v=w+t(1,0,0)$ avec $w\in P$ : $(x-t)+y+z=0$, donc $t=x+y+z$ et
$$
p(v)=w=(x-t,\ y,\ z)=(-y-z,\ y,\ z).
$$
Les colonnes de $A$ sont les images des vecteurs de la base canonique, $p(e_1)=(0,0,0)$, $p(e_2)=(-1,1,0)$, $p(e_3)=(-1,0,1)$ :
$$
\begin{pmatrix}0&-1&-1\\0&1&0\\0&0&1\end{pmatrix}.
$$
**Vérifications.** $p(-y-z,y,z)=(-y-z,y,z)$, donc $p\circ p=p$ ; $p(1,0,0)=0$.

**Symétrie.** $s=2p-\mathrm{id}$, donc $B=2A-I_3$ :
$$
\begin{pmatrix}-1&-2&-2\\0&1&0\\0&0&1\end{pmatrix},
$$
et l'on vérifie $s(1,0,0)=(-1,0,0)$ et $s(-1,1,0)=(-1,1,0)$.

## Erreurs fréquentes
- Calculer la projection orthogonale sur $P$, $v\mapsto v-\frac{x+y+z}{3}(1,1,1)$ : elle correspond à la direction $(1,1,1)$, pas à $D$.
- Placer les images en lignes au lieu de colonnes.
