---
id: bases-dimension
titre: "Bases et dimension finie"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[familles-libres]]"]
ouvre_sur: ["[[base-incomplete]]", "[[somme-directe]]", "[[theoreme-du-rang]]", "[[matrice-application-lineaire]]", "[[bases-orthonormees]]"]
voir_aussi: ["[[reperage]]", "[[vecteurs-plan]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une **base** d'un $\mathbb{K}$-espace vectoriel $E$ est une famille à la fois [[familles-libres|libre]] et [[familles-generatrices|génératrice]] de $E$. De façon équivalente, $(e_1,\dots,e_n)$ est une base de $E$ si et seulement si tout $x\in E$ s'écrit de manière **unique** $x=\sum_{k=1}^{n}x_k e_k$ ; les scalaires $x_1,\dots,x_n$ sont les **coordonnées** de $x$ dans cette base.

$E$ est **de dimension finie** s'il admet une famille génératrice finie.

## Énoncé

- **Existence.** Tout espace de dimension finie non réduit à $\{0_E\}$ admet une base finie (on peut l'extraire de toute famille génératrice finie).
- **Lemme clé.** Dans un espace engendré par $n$ vecteurs, toute famille de $n+1$ vecteurs est liée.
- **Dimension.** Toutes les bases d'un espace $E$ de dimension finie ont le même nombre d'éléments, noté $\dim E$ ; par convention $\dim\{0_E\}=0$.
- **Si $\dim E=n$** : une famille libre a au plus $n$ éléments, une famille génératrice au moins $n$ ; pour une famille de **exactement** $n$ vecteurs, libre $\iff$ génératrice $\iff$ base.
- **Sous-espaces.** Si $F$ est un sous-espace de $E$, alors $\dim F\leq\dim E$, avec égalité si et seulement si $F=E$.

## Exemples et contre-exemples

- $\dim\mathbb{K}^n=n$, $\dim\mathcal{M}_{n,p}(\mathbb{K})=np$ (bases canoniques ; pour les matrices, les $E_{ij}$).
- Notons $\mathcal{P}_n$ l'espace des fonctions polynomiales réelles de degré au plus $n$. Les fonctions $x\mapsto x^k$, $0\leq k\leq n$, l'engendrent et sont libres (degrés distincts) : $\dim\mathcal{P}_n=n+1$. À l'étape « Polynômes », on aura de même $\dim\mathbb{K}_n[X]=n+1$.
- $\dim_{\mathbb{C}}\mathbb{C}=1$ mais $\dim_{\mathbb{R}}\mathbb{C}=2$, de base $(1,i)$.
- Les fonctions $1$, $x\mapsto x-1$, $x\mapsto(x-1)^2$ sont libres (degrés distincts) et sont $3=\dim\mathcal{P}_2$ : elles forment une base de $\mathcal{P}_2$.
- L'espace de toutes les fonctions polynomiales réelles n'est pas de dimension finie (aucune famille finie ne l'engendre).

## Erreurs classiques

- Écrire $\dim\mathcal{P}_n=n$ (ou $\dim\mathbb{K}_n[X]=n$) : il y a $n+1$ monômes $1,x,\dots,x^n$.
- Conclure « $n$ vecteurs libres, donc une base » sans avoir établi que la dimension vaut $n$.
- Déduire $F=G$ de $\dim F=\dim G$ sans l'inclusion $F\subset G$.
- Parler de « la » base d'un espace : un espace non nul a une infinité de bases.

## À l'oral

Notion mise en jeu à l'oral bac+3 ; elle éclaire le repérage (leçon 12) et la décomposition d'un vecteur selon une base du plan ou de l'espace (leçons 13 et 18).
