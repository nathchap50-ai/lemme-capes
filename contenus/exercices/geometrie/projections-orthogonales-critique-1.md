---
id: projections-orthogonales-critique-1
type: critique
titre: "Une projection avec une base non normée"
notions: [projections-orthogonales]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [projection-base-non-normee]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Dans $\mathbb{R}^3$ usuel, $F=\mathrm{Vect}(u_1,u_2)$ avec $u_1=(1,1,0)$ et $u_2=(0,0,2)$. Un élève projette $x=(1,0,1)$ sur $F$. Trouve la ligne fautive, puis calcule correctement $p_F(x)$.

## Raisonnement
1. $\langle u_1,u_2\rangle=0$ : $(u_1,u_2)$ est une base orthogonale de $F$.
2. Donc $p_F(x)=\langle x,u_1\rangle u_1+\langle x,u_2\rangle u_2$.
3. Avec $\langle x,u_1\rangle=1$ et $\langle x,u_2\rangle=2$ : $p_F(x)=(1,1,0)+(0,0,4)=(1,1,4)$.

## Indices
1. Compare $\|p_F(x)\|$ et $\|x\|$.
2. Les vecteurs $u_1$ et $u_2$ sont-ils unitaires ?

## Étape clé
Avec une base orthogonale, $p_F(x)=\sum\frac{\langle x,u_i\rangle}{\|u_i\|^2}u_i$.

## Corrigé
La ligne 1 est juste. **La ligne 2 est fausse** : la formule $\sum\langle x,e_i\rangle e_i$ exige une base orthonormée ; ici $\|u_1\|^2=2$ et $\|u_2\|^2=4$. Le résultat obtenu est d'ailleurs absurde : $\|(1,1,4)\|=\sqrt{18}>\sqrt2=\|x\|$, alors qu'une projection orthogonale diminue la norme.

Correctement :
$$
p_F(x)=\frac{1}{2}(1,1,0)+\frac{2}{4}(0,0,2)=\left(\frac12,\frac12,1\right).
$$
Vérification : $x-p_F(x)=\left(\frac12,-\frac12,0\right)$ est orthogonal à $u_1$ et à $u_2$.

## Erreurs fréquentes
- Accuser la ligne 3 : les produits scalaires sont justes.
- Normaliser $u_1$ mais oublier $u_2$.
