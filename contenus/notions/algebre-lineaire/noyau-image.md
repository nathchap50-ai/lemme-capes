---
id: noyau-image
titre: "Noyau et image"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[applications-lineaires]]", "[[sous-espaces-vectoriels]]"]
ouvre_sur: ["[[theoreme-du-rang]]", "[[elements-propres]]"]
voir_aussi: ["[[systemes-lineaires]]", "[[edo-lineaire-ordre-1]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $f\in\mathcal{L}(E,F)$. Le **noyau** de $f$ est $\operatorname{Ker} f=\{x\in E,\ f(x)=0_F\}=f^{-1}(\{0_F\})$, sous-espace de $E$. L'**image** de $f$ est $\operatorname{Im} f=f(E)=\{f(x),\ x\in E\}$, sous-espace de $F$.

## Énoncé

- $f$ est injective si et seulement si $\operatorname{Ker} f=\{0_E\}$.
- $f$ est surjective si et seulement si $\operatorname{Im} f=F$.
- Si $(e_1,\dots,e_n)$ est une famille **génératrice** de $E$, alors $\operatorname{Im} f=\operatorname{Vect}\big(f(e_1),\dots,f(e_n)\big)$.
- **Équation linéaire.** Si $b\in F$ et si $x_0$ vérifie $f(x_0)=b$, les solutions de $f(x)=b$ sont exactement les $x_0+k$, $k\in\operatorname{Ker} f$. Systèmes linéaires, suites récurrentes linéaires et équations différentielles linéaires relèvent de ce schéma.

## Exemples et contre-exemples

- Dérivation $D:f\mapsto f'$ sur $\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$ : $\operatorname{Ker} D$ est l'ensemble des fonctions constantes, et $\operatorname{Im} D=\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$ (toute fonction $g$ de classe $\mathcal{C}^\infty$ est la dérivée de $x\mapsto\int_0^x g$). $D$ est surjective sans être injective, ce qui n'arrive pas pour un endomorphisme en dimension finie ([[theoreme-du-rang]]).
- $f:(x,y)\mapsto(y,0)$ sur $\mathbb{R}^2$ : $\operatorname{Ker} f=\operatorname{Im} f=\operatorname{Vect}\big((1,0)\big)$. Noyau et image ne sont donc pas toujours en somme directe.
- Pour $A\in\mathcal{M}_{n,p}(\mathbb{K})$, $\operatorname{Ker} A$ est l'ensemble des solutions de $AX=0$ et $\operatorname{Im} A$ est engendrée par les colonnes de $A$.

## Erreurs classiques

- Chercher le noyau dans l'espace d'arrivée, ou l'image dans l'espace de départ.
- Croire que $E=\operatorname{Ker} f\oplus\operatorname{Im} f$ pour tout endomorphisme (contre-exemple ci-dessus).
- Écrire $\operatorname{Im} f=\operatorname{Vect}\big(f(e_1),\dots,f(e_n)\big)$ pour une famille non génératrice.
- Pour l'injectivité, partir de $f(x)=f(y)$ sans utiliser la linéarité, alors que $f(x)=0\Rightarrow x=0$ suffit.

## À l'oral

Notion mise en jeu à l'oral bac+3 ; la structure « solution particulière plus solutions de l'équation homogène » se retrouve en leçon 36 (équations différentielles linéaires) et en leçon 29 (suites arithmético-géométriques).
