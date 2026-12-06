---
id: matrices-inversibles-calcul-1
type: calcul
titre: "Inverse d'une matrice 3 × 3"
notions: [matrices-inversibles]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\frac12\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}'
origine: lemme
relecture: a-relire
---

## Énoncé
Montre que $A=\begin{pmatrix}1&1&0\\0&1&1\\1&0&1\end{pmatrix}$ est inversible et calcule $A^{-1}$.

## Indices
1. Calcule $\det A$, ou résous $AX=Y$ pour un second membre $Y=(a,b,c)^{\top}$ quelconque.
2. Le système est $x+y=a$, $y+z=b$, $x+z=c$ : additionne les trois équations.
3. Vérifie ton résultat en calculant $AA^{-1}$.

## Étape clé
Résoudre $AX=Y$ en exprimant $x,y,z$ en fonction de $a,b,c$ : les coefficients obtenus forment $A^{-1}$.

## Corrigé
On résout $AX=Y$ :
$$
\begin{cases}x+y=a\\y+z=b\\x+z=c.\end{cases}
$$
En additionnant, $x+y+z=\frac{a+b+c}{2}$. On en déduit
$$
x=\frac{a-b+c}{2},\qquad y=\frac{a+b-c}{2},\qquad z=\frac{-a+b+c}{2}.
$$
Le système a une unique solution pour tout $Y$ : $A$ est inversible, et $X=A^{-1}Y$ avec
$$
A^{-1}=\frac12\begin{pmatrix}1&-1&1\\1&1&-1\\-1&1&1\end{pmatrix}.
$$
**Vérification.** La première ligne de $A$, $(1,1,0)$, multipliée par les colonnes de $2A^{-1}$ donne $1+1=2$, $-1+1=0$, $1-1=0$ ; de même pour les autres lignes : $A\cdot(2A^{-1})=2I_3$. Par ailleurs $\det A=1\cdot(1-0)-1\cdot(0-1)+0=2$.

## Erreurs fréquentes
- Oublier le facteur $\frac12$.
- Lire $A^{-1}$ en lignes au lieu de colonnes à partir du système : la $i$-ième ligne de $A^{-1}$ donne la $i$-ième inconnue en fonction de $(a,b,c)$.
