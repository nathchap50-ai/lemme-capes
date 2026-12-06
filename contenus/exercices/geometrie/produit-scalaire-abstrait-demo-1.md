---
id: produit-scalaire-abstrait-demo-1
type: demonstration
titre: "Le produit scalaire de la trace"
notions: [produit-scalaire-abstrait]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [produit-scalaire-caractere-defini-oublie]
origine: lemme
relecture: a-relire
---

## Énoncé
Démontre que $\langle A,B\rangle=\mathrm{tr}({}^tAB)$ définit un produit scalaire sur $\mathcal{M}_n(\mathbb{R})$.

## Indices
1. Calcule le coefficient diagonal $({}^tAB)_{jj}$.
2. Pour la symétrie, utilise $\mathrm{tr}({}^tM)=\mathrm{tr}(M)$.

## Étape clé
$\mathrm{tr}({}^tAB)=\sum_{i,j}a_{ij}b_{ij}$.

## Corrigé
Pour $A=(a_{ij})$ et $B=(b_{ij})$, $({}^tAB)_{jj}=\sum_ia_{ij}b_{ij}$, donc
$$
\langle A,B\rangle=\sum_{j=1}^n\sum_{i=1}^na_{ij}b_{ij}.
$$

- **Bilinéarité** : la transposition, le produit matriciel et la trace sont linéaires, donc $A\mapsto\mathrm{tr}({}^tAB)$ et $B\mapsto\mathrm{tr}({}^tAB)$ sont linéaires.
- **Symétrie** : $\langle B,A\rangle=\mathrm{tr}({}^tBA)=\mathrm{tr}\big({}^t({}^tBA)\big)=\mathrm{tr}({}^tAB)=\langle A,B\rangle$ (ou directement sur la double somme).
- **Positivité** : $\langle A,A\rangle=\sum_{i,j}a_{ij}^2\geq 0$.
- **Caractère défini** : si $\sum_{i,j}a_{ij}^2=0$, une somme de carrés réels est nulle, donc chaque $a_{ij}$ est nul et $A=0$.

C'est le produit scalaire canonique de $\mathbb{R}^{n^2}$, transporté par l'identification des coefficients.

## Erreurs fréquentes
- Écrire $\mathrm{tr}(AB)$ au lieu de $\mathrm{tr}({}^tAB)$ : $\mathrm{tr}(A^2)$ peut être négatif, par exemple pour une matrice de rotation d'angle $\frac\pi2$.
- Oublier le caractère défini.
