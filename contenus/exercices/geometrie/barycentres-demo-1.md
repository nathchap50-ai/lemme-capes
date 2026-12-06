---
id: barycentres-demo-1
type: demonstration
titre: "Existence et unicité du barycentre"
notions: [barycentres]
geste: rediger-preuve
difficulte: 1
duree: 12
profils: [capes-ext-bac3-2027]
confusions: [barycentre-poids-total-nul]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $A_1,\dots,A_n$ des points d'un espace affine réel et $\lambda_1,\dots,\lambda_n$ des réels de somme $\Lambda$.

1. On suppose $\Lambda\neq 0$. Démontre qu'il existe un unique point $G$ tel que $\sum\lambda_i\overrightarrow{GA_i}=\vec 0$, et que $\overrightarrow{OG}=\frac1\Lambda\sum\lambda_i\overrightarrow{OA_i}$ pour tout point $O$.
2. On suppose $\Lambda=0$. Démontre que le vecteur $\sum\lambda_i\overrightarrow{MA_i}$ ne dépend pas du point $M$.

## Indices
1. Fixe un point $O$ et écris $\overrightarrow{GA_i}=\overrightarrow{GO}+\overrightarrow{OA_i}$.
2. Fais de même avec $M$ et $O$.

## Étape clé
$\sum\lambda_i\overrightarrow{MA_i}=\Lambda\overrightarrow{MO}+\sum\lambda_i\overrightarrow{OA_i}$.

## Corrigé
Pour tous points $M$ et $O$, par la relation de Chasles,
$$
\sum_{i=1}^n\lambda_i\overrightarrow{MA_i}=\sum_{i=1}^n\lambda_i\left(\overrightarrow{MO}+\overrightarrow{OA_i}\right)=\Lambda\,\overrightarrow{MO}+\sum_{i=1}^n\lambda_i\overrightarrow{OA_i}.
$$

1. Si $\Lambda\neq 0$, fixons $O$. Un point $M$ vérifie $\sum\lambda_i\overrightarrow{MA_i}=\vec 0$ si et seulement si $\Lambda\overrightarrow{OM}=\sum\lambda_i\overrightarrow{OA_i}$, c'est-à-dire $\overrightarrow{OM}=\frac1\Lambda\sum\lambda_i\overrightarrow{OA_i}$. Ce vecteur est fixé, donc il existe un unique tel point $G$, et la formule vaut pour tout $O$.

2. Si $\Lambda=0$, l'égalité devient $\sum\lambda_i\overrightarrow{MA_i}=\sum\lambda_i\overrightarrow{OA_i}$ pour tous $M$, $O$ : le vecteur ne dépend pas de $M$. S'il est non nul, aucun point ne l'annule ; s'il est nul, tous les points l'annulent. Dans les deux cas, il n'y a pas de barycentre.

## Erreurs fréquentes
- Diviser par $\Lambda$ sans avoir supposé $\Lambda\neq 0$.
- Oublier de démontrer l'unicité, qui découle ici de l'équivalence.
