---
id: produit-scalaire-espace-demo-1
type: demonstration
titre: "Critère d'orthogonalité d'une droite et d'un plan"
notions: [produit-scalaire-espace]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [orthogonale-a-une-seule-droite-du-plan]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\mathcal{P}$ un plan contenant deux droites sécantes $\mathcal{D}_1$ et $\mathcal{D}_2$, de vecteurs directeurs $\vec u_1$ et $\vec u_2$, et $\Delta$ une droite de vecteur directeur $\vec w$ orthogonale à $\mathcal{D}_1$ et à $\mathcal{D}_2$. Démontre que $\Delta$ est orthogonale à toute droite de $\mathcal{P}$.

## Indices
1. Pourquoi $(\vec u_1,\vec u_2)$ est-elle une base de la direction de $\mathcal{P}$ ?
2. Utilise la bilinéarité du produit scalaire.

## Étape clé
Tout vecteur $\vec v$ de la direction de $\mathcal{P}$ s'écrit $\vec v=a\vec u_1+b\vec u_2$.

## Corrigé
Les droites $\mathcal{D}_1$ et $\mathcal{D}_2$ sont sécantes, donc non parallèles : $\vec u_1$ et $\vec u_2$ ne sont pas colinéaires. Ce sont deux vecteurs de la direction de $\mathcal{P}$, qui est de dimension $2$ : ils en forment une base.

Soit $\mathcal{D}$ une droite de $\mathcal{P}$, de vecteur directeur $\vec v$. Il existe $a,b$ réels tels que $\vec v=a\vec u_1+b\vec u_2$. Par bilinéarité,
$$
\vec w\cdot\vec v=a\,\vec w\cdot\vec u_1+b\,\vec w\cdot\vec u_2=a\times 0+b\times 0=0.
$$
Donc $\Delta$ est orthogonale à $\mathcal{D}$. Ainsi $\vec w$ est normal à $\mathcal{P}$.

L'hypothèse « sécantes » est indispensable : si $\mathcal{D}_1\parallel\mathcal{D}_2$, $\vec u_1$ et $\vec u_2$ sont colinéaires et n'engendrent qu'une droite vectorielle.

## Erreurs fréquentes
- Ne pas justifier que $(\vec u_1,\vec u_2)$ est une base.
- Confondre « orthogonale à toute droite du plan » et « perpendiculaire à toute droite du plan » : la plupart ne la coupent pas.
