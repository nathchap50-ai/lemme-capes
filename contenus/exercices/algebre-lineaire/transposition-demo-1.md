---
id: transposition-demo-1
type: demonstration
titre: "Matrices symétriques et antisymétriques"
notions: [somme-directe, transposition]
utilise: [sous-espaces-vectoriels, bases-dimension]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Montre que $\mathcal{S}_n(\mathbb{K})$ et $\mathcal{A}_n(\mathbb{K})$ sont des sous-espaces supplémentaires de $\mathcal{M}_n(\mathbb{K})$ ($\mathbb{K}=\mathbb{R}$ ou $\mathbb{C}$).

## Indices
1. Vérifie que chacun contient $0$ et est stable par combinaison linéaire.
2. Pour l'intersection : si $A^{\top}=A$ et $A^{\top}=-A$…
3. Pour la somme, pose $S=\frac{A+A^{\top}}{2}$ et $T=\frac{A-A^{\top}}{2}$.

## Étape clé
Trouver la décomposition par analyse-synthèse : si $A=S+T$, alors $A^{\top}=S-T$.

## Corrigé
**Sous-espaces.** $0^{\top}=0=-0$. Si $A,B\in\mathcal{S}_n(\mathbb{K})$ et $\lambda,\mu\in\mathbb{K}$, alors $(\lambda A+\mu B)^{\top}=\lambda A^{\top}+\mu B^{\top}=\lambda A+\mu B$ ; de même pour $\mathcal{A}_n(\mathbb{K})$ avec un signe $-$. (On peut aussi y voir les noyaux de $A\mapsto A^{\top}\mp A$.)

**Intersection.** Si $A\in\mathcal{S}_n\cap\mathcal{A}_n$, alors $A=A^{\top}=-A$, donc $2A=0$ et $A=0$.

**Somme.** Pour $A\in\mathcal{M}_n(\mathbb{K})$, posons $S=\frac{A+A^{\top}}{2}$ et $T=\frac{A-A^{\top}}{2}$. Alors $S^{\top}=\frac{A^{\top}+A}{2}=S$, $T^{\top}=\frac{A^{\top}-A}{2}=-T$ et $S+T=A$.

Donc $\mathcal{M}_n(\mathbb{K})=\mathcal{S}_n(\mathbb{K})\oplus\mathcal{A}_n(\mathbb{K})$.

**Dimensions.** $(E_{ii})_{i}$ et $(E_{ij}+E_{ji})_{i<j}$ forment une base de $\mathcal{S}_n$ : $n+\frac{n(n-1)}{2}=\frac{n(n+1)}{2}$. $(E_{ij}-E_{ji})_{i<j}$ forment une base de $\mathcal{A}_n$ : $\frac{n(n-1)}{2}$. La somme vaut bien $n^2$.

## Erreurs fréquentes
- Oublier de diviser par $2$, ou ne pas vérifier que $S$ et $T$ sont bien symétrique et antisymétrique.
