---
id: trace-demo-2
type: demonstration
titre: "Caractérisation de la trace"
notions: [trace]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\varphi$ une forme linéaire sur $\mathcal{M}_n(\mathbb{K})$ telle que $\varphi(AB)=\varphi(BA)$ pour toutes $A,B$. Montre qu'il existe $c\in\mathbb{K}$ tel que $\varphi=c\operatorname{tr}$.

## Indices
1. Utilise les matrices élémentaires : $E_{ij}E_{kl}=\delta_{jk}E_{il}$.
2. Pour $i\neq j$, écris $E_{ij}=E_{ii}E_{ij}$ et calcule $E_{ij}E_{ii}$.
3. Écris $E_{ii}$ et $E_{jj}$ comme produits de $E_{ij}$ et $E_{ji}$.

## Étape clé
$\varphi(E_{ij})=0$ si $i\neq j$, et $\varphi(E_{ii})$ ne dépend pas de $i$.

## Corrigé
**Coefficients hors diagonale.** Pour $i\neq j$, $E_{ij}=E_{ii}E_{ij}$ et $E_{ij}E_{ii}=0$ (car $j\neq i$). Donc $\varphi(E_{ij})=\varphi(E_{ii}E_{ij})=\varphi(E_{ij}E_{ii})=\varphi(0)=0$.

**Coefficients diagonaux.** Pour $i\neq j$, $E_{ii}=E_{ij}E_{ji}$ et $E_{jj}=E_{ji}E_{ij}$, donc $\varphi(E_{ii})=\varphi(E_{jj})$. Notons $c$ cette valeur commune.

**Conclusion.** Pour $M=\sum_{i,j}m_{ij}E_{ij}$, la linéarité donne $\varphi(M)=\sum_{i,j}m_{ij}\varphi(E_{ij})=c\sum_{i}m_{ii}=c\operatorname{tr}M$. Avec $M=I_n$, on trouve $c=\frac{\varphi(I_n)}{n}$.

## Erreurs fréquentes
- Vérifier seulement que $c\operatorname{tr}$ convient : c'est la réciproque, facile ; la question demande l'implication directe.
