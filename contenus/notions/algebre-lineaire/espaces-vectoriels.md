---
id: espaces-vectoriels
titre: "Espaces vectoriels"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[systemes-lineaires]]", "[[ensembles-operations]]"]
ouvre_sur: ["[[sous-espaces-vectoriels]]", "[[applications-lineaires]]", "[[produit-scalaire-abstrait]]"]
voir_aussi: ["[[vecteurs-plan]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $\mathbb{K}=\mathbb{R}$ ou $\mathbb{C}$. Un **$\mathbb{K}$-espace vectoriel** est un ensemble $E$ muni
- d'une loi interne $+$, associative et commutative, admettant un élément neutre $0_E$ (le **vecteur nul**) et pour laquelle tout $x\in E$ a un opposé $-x$ (on dira plus loin que $(E,+)$ est un groupe commutatif, voir [[groupes-sous-groupes]]) ;
- d'une loi externe $\mathbb{K}\times E\to E$, $(\lambda,x)\mapsto \lambda x$, vérifiant pour tous $\lambda,\mu\in\mathbb{K}$ et $x,y\in E$ :
  $\lambda(x+y)=\lambda x+\lambda y$, $(\lambda+\mu)x=\lambda x+\mu x$, $\lambda(\mu x)=(\lambda\mu)x$ et $1\cdot x=x$.

Conséquences des axiomes : $0\cdot x=0_E$, $\lambda 0_E=0_E$, $(-1)x=-x$, et surtout
$$
\lambda x=0_E \iff (\lambda=0 \ \text{ou}\ x=0_E).
$$

## Exemples et contre-exemples

- Espaces de référence : $\mathbb{K}^n$, $\mathcal{M}_{n,p}(\mathbb{K})$, l'ensemble $\mathbb{K}^{\mathbb{N}}$ des suites, l'ensemble $\mathcal{F}(X,\mathbb{K})$ des fonctions d'un ensemble $X$ dans $\mathbb{K}$ (et, à l'étape « Polynômes », $\mathbb{K}[X]$ et $\mathbb{K}_n[X]$). La plupart des autres s'obtiennent comme [[sous-espaces-vectoriels]] de ceux-là.
- $\mathbb{C}$ est à la fois un $\mathbb{C}$-espace vectoriel et un $\mathbb{R}$-espace vectoriel : le corps fait partie de la structure.
- Exemple moins attendu : $\mathbb{R}_+^*$ muni de $x\oplus y=xy$ et $\lambda\cdot x=x^{\lambda}$ est un $\mathbb{R}$-espace vectoriel, de vecteur nul $1$ ($\ln$ transforme $\oplus$ en $+$ et $\cdot$ en produit : on dira plus loin que c'est un isomorphisme vers $\mathbb{R}$).
- Contre-exemple : $\mathbb{R}_+$ avec les lois usuelles n'en est pas un ($1$ n'a pas d'opposé dans $\mathbb{R}_+$).

## Erreurs classiques

- Confondre le scalaire $0$ et le vecteur nul $0_E$ (qui vaut $1$ dans l'exemple de $\mathbb{R}_+^*$ ci-dessus).
- Oublier de préciser le corps : « dimension de $\mathbb{C}$ » n'a pas de sens sans lui ($1$ sur $\mathbb{C}$, $2$ sur $\mathbb{R}$).
- Prendre $0\cdot x=0_E$ pour un axiome : c'est une conséquence de la distributivité.
- Pour montrer qu'un ensemble usuel est un espace vectoriel, revérifier tous les axiomes au lieu de montrer que c'est un sous-espace d'un espace connu.

## À l'oral

Notion mise en jeu à l'oral bac+3 (définition précise, exemples d'espaces de fonctions, de suites, de polynômes). En bac+5, elle sous-tend la leçon 18 (vecteurs en géométrie plane) au niveau du professeur.
