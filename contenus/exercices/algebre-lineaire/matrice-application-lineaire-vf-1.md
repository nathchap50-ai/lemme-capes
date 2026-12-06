---
id: matrice-application-lineaire-vf-1
type: vrai-faux
titre: "Lignes ou colonnes"
notions: [matrice-application-lineaire]
geste: rappeler
difficulte: 1
duree: 5
profils: []
confusions: [lignes-colonnes-matrice]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ un endomorphisme de $E$, $\mathcal{B}=(e_1,\dots,e_n)$ une base et $A=\operatorname{Mat}_{\mathcal{B}}(f)$. Vrai ou faux : la $i$-ième **ligne** de $A$ contient les coordonnées de $f(e_i)$ dans $\mathcal{B}$.

## Indices
1. Calcule $AE_i$, où $E_i$ est la colonne dont seul le $i$-ième coefficient vaut $1$.
2. Teste sur $f(x,y)=(y,0)$.

## Étape clé
$AE_i$ est la $i$-ième colonne de $A$, et c'est la colonne des coordonnées de $f(e_i)$.

## Corrigé
**Faux** : c'est la $i$-ième **colonne**. En effet $E_i$ est la colonne des coordonnées de $e_i$, et $AE_i$, qui est la $i$-ième colonne de $A$, est celle de $f(e_i)$.

Exemple : $f(x,y)=(y,0)$ sur $\mathbb{R}^2$. $f(e_1)=0$ et $f(e_2)=e_1$, donc $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$. La première ligne $(0,1)$ n'est pas $f(e_1)=(0,0)$.

## Erreurs fréquentes
- Écrire la matrice ligne par ligne à partir des images : on obtient $A^{\top}$.
