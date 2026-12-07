---
id: trigonalisation-demo-1
type: demonstration
titre: "Polynôme caractéristique d'une matrice nilpotente"
notions: [trigonalisation]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $N\in\mathcal{M}_n(\mathbb{C})$ nilpotente : $N^p=0$ pour un $p\geq 1$. Montre que $\chi_N=X^n$, puis que $\operatorname{tr}N=0$ et $\det N=0$.

## Indices
1. Quelles sont les valeurs propres possibles de $N$ ?
2. Trigonalise $N$ sur $\mathbb{C}$ : que trouve-t-on sur la diagonale ?

## Étape clé
Si $NX=\lambda X$ avec $X\neq 0$, alors $0=N^pX=\lambda^pX$, donc $\lambda=0$.

## Corrigé
**Valeurs propres.** Si $\lambda\in\mathbb{C}$ et $X\neq 0$ vérifient $NX=\lambda X$, alors $N^pX=\lambda^pX$, et $N^p=0$ donne $\lambda^p=0$, donc $\lambda=0$.

**Trigonalisation.** Sur $\mathbb{C}$, $N=PTP^{-1}$ avec $T$ triangulaire supérieure, dont la diagonale contient les valeurs propres de $N$ : elle est nulle. Donc $\chi_N=\chi_T=\prod_{i=1}^{n}(X-0)=X^n$.

**Trace et déterminant.** Le coefficient de $X^{n-1}$ de $\chi_N$ est $-\operatorname{tr}N=0$ et son terme constant $(-1)^n\det N=0$.

**Remarque** (pour aller plus loin). Comme $\chi_N(N)=N^n$, le théorème de Cayley-Hamilton ([[polynomes-endomorphisme]]) donne même $N^n=0$ : l'indice de nilpotence est au plus $n$.

## Erreurs fréquentes
- Affirmer « $N$ a pour seule valeur propre $0$, donc $N=0$ » : c'est faux sans diagonalisabilité.
