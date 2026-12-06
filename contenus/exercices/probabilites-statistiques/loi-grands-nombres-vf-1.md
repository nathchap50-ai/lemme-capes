---
id: loi-grands-nombres-vf-1
type: vrai-faux
titre: "Loi des grands nombres sans indépendance"
notions: [loi-grands-nombres]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $(X_n)_{n\geq 1}$ est une suite de variables aléatoires de même loi $\mathcal{B}\left(\frac12\right)$, alors pour tout $\varepsilon>0$, $P\left(\left|\frac{X_1+\dots+X_n}{n}-\frac12\right|\geq\varepsilon\right)\to 0$.

## Indices
1. Aucune hypothèse d'indépendance n'est faite. Que se passe-t-il si toutes les variables sont égales ?
2. Prends $X_n=X_1$ pour tout $n$ et calcule la moyenne.

## Étape clé
Identifier l'hypothèse manquante (l'indépendance) et construire le cas extrême où elle échoue complètement.

## Corrigé
**Faux.** Soit $X_1\sim\mathcal{B}\left(\frac12\right)$ et $X_n=X_1$ pour tout $n$ : toutes les $X_n$ ont la même loi. Alors $\frac{X_1+\dots+X_n}{n}=X_1$, qui vaut $0$ ou $1$, donc $\left|X_1-\frac12\right|=\frac12$. Pour $\varepsilon=\frac14$,
$$
P\left(\left|\frac{X_1+\dots+X_n}{n}-\frac12\right|\geq\frac14\right)=1\quad\text{pour tout }n.
$$
La loi faible des grands nombres demande l'indépendance (l'indépendance deux à deux suffit pour la preuve par Bienaymé-Tchebychev), ou au moins une variance de la moyenne qui tend vers $0$.

## Erreurs fréquentes
- Répondre « vrai » en récitant la loi des grands nombres sans contrôler ses hypothèses.
