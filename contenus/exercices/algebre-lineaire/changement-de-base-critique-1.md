---
id: changement-de-base-critique-1
type: critique
titre: "Dans quel sens appliquer P ?"
notions: [changement-de-base]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [formule-changement-base-inversee]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ l'endomorphisme de $\mathbb{R}^2$ de matrice $A=\begin{pmatrix}3&1\\0&2\end{pmatrix}$ dans la base canonique $\mathcal{B}$. Un candidat calcule la matrice de $f$ dans $\mathcal{B}'=\big((1,0),(-1,1)\big)$. Trouve la ligne fausse et donne la bonne matrice.

## Raisonnement
1. La matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$ est $P=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$.
2. Son inverse est $P^{-1}=\begin{pmatrix}1&1\\0&1\end{pmatrix}$.
3. La matrice de $f$ dans $\mathcal{B}'$ est $A'=PAP^{-1}$.
4. Le calcul donne $A'=\begin{pmatrix}3&2\\0&2\end{pmatrix}$.

## Indices
1. Calcule directement $f(1,0)$ et $f(-1,1)$.
2. Chacun est-il un multiple du vecteur de départ ? Que devrait-on alors trouver ?

## Étape clé
Avec $P=P_{\mathcal{B}\to\mathcal{B}'}$, la formule est $A'=P^{-1}AP$.

## Corrigé
**La ligne 3 est fausse.** Les lignes 1 et 2 sont justes, et le calcul de la ligne 4 est exact pour $PAP^{-1}$. Mais la bonne formule est $A'=P^{-1}AP$ :
$$
AP=\begin{pmatrix}3&-2\\0&2\end{pmatrix},\qquad P^{-1}AP=\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}3&-2\\0&2\end{pmatrix}=\begin{pmatrix}3&0\\0&2\end{pmatrix}.
$$
**Contrôle direct.** $f(1,0)=(3,0)=3\cdot(1,0)$ et $f(-1,1)=(-3+1,\ 2)=(-2,2)=2\cdot(-1,1)$ : chaque vecteur de $\mathcal{B}'$ est envoyé sur un multiple de lui-même, la matrice dans $\mathcal{B}'$ est bien $\operatorname{diag}(3,2)$.

## Erreurs fréquentes
- Mémoriser la formule sans le sens de $P$ ; le contrôle direct sur les images des nouveaux vecteurs évite l'erreur.
