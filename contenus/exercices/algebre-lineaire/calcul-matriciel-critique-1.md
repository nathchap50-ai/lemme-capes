---
id: calcul-matriciel-critique-1
type: critique
titre: "Les racines carrées de l'identité"
notions: [calcul-matriciel]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [produit-nul-facteur-nul]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat cherche les matrices $A\in\mathcal{M}_2(\mathbb{R})$ telles que $A^2=I_2$. Trouve la ligne fausse et donne deux solutions qu'il a manquées.

## Raisonnement
1. L'équation s'écrit $A^2-I_2=0$.
2. Comme $A$ et $I_2$ commutent, $A^2-I_2=(A-I_2)(A+I_2)$.
3. Donc $(A-I_2)(A+I_2)=0$.
4. Un produit est nul si et seulement si l'un des facteurs est nul, donc $A=I_2$ ou $A=-I_2$.

## Indices
1. La règle du produit nul vaut dans $\mathbb{R}$ ; vaut-elle dans $\mathcal{M}_2(\mathbb{R})$ ?
2. Pense aux symétries de $\mathbb{R}^2$ : quelles sont leurs matrices ?

## Étape clé
$\mathcal{M}_2(\mathbb{R})$ n'est pas intègre : deux matrices non nulles peuvent avoir un produit nul.

## Corrigé
**La ligne 4 est fausse.** Les lignes 1 à 3 sont justes (la factorisation demande seulement que $A$ et $I_2$ commutent). Mais dans $\mathcal{M}_2(\mathbb{R})$, un produit peut être nul sans qu'aucun facteur le soit.

**Solutions manquées.** $A=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ et $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ vérifient $A^2=I_2$. Pour la première, $A-I_2=\begin{pmatrix}0&0\\0&-2\end{pmatrix}$ et $A+I_2=\begin{pmatrix}2&0\\0&0\end{pmatrix}$ sont non nulles et de produit nul.

Plus généralement, les solutions sont $I_2$, $-I_2$ et les matrices de toutes les symétries de $\mathbb{R}^2$ par rapport à une droite parallèlement à une autre : il y en a une infinité.

## Erreurs fréquentes
- Placer l'erreur à la ligne 2 : la factorisation est juste ici, car $A$ commute avec $I_2$.
