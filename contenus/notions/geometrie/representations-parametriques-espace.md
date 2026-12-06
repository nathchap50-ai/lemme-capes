---
id: representations-parametriques-espace
titre: "Représentations paramétriques et équations cartésiennes dans l'espace"
domaine: geometrie
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[droites-plans-espace]]"]
ouvre_sur: []
voir_aussi: ["[[produit-scalaire-espace]]", "[[orientation-produit-vectoriel]]", "[[systemes-lineaires]]", "[[alignement-intersection]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

L'espace est muni d'un repère $(O;\vec\imath,\vec\jmath,\vec k)$.

1. **Droite.** La droite passant par $A(x_A,y_A,z_A)$ et dirigée par $\vec u(\alpha,\beta,\gamma)\neq\vec0$ admet la **représentation paramétrique** $x=x_A+t\alpha$, $y=y_A+t\beta$, $z=z_A+t\gamma$, $t\in\mathbb{R}$. Une droite a une infinité de représentations paramétriques (changer de point ou de vecteur directeur). Elle peut aussi être décrite par un système de deux équations cartésiennes de plans sécants.
2. **Plan, forme paramétrique.** Le plan passant par $A$ et dirigé par $\vec u$, $\vec v$ non colinéaires est l'ensemble des points $M$ tels que $\overrightarrow{AM}=s\vec u+t\vec v$, $(s,t)\in\mathbb{R}^2$.
3. **Plan, équation cartésienne.** Tout plan admet une équation $ax+by+cz+d=0$ avec $(a,b,c)\neq(0,0,0)$, définie à un facteur non nul près ; réciproquement une telle équation définit un plan. En repère **orthonormé**, $\vec n(a,b,c)$ est normal au plan (voir [[produit-scalaire-espace]]) ; un vecteur normal au plan dirigé par $\vec u$ et $\vec v$ est $\vec u\wedge\vec v$.
4. **Intersections.** Remplacer la représentation paramétrique d'une droite dans l'équation d'un plan donne une équation du premier degré en $t$ : une solution (sécants), aucune (droite parallèle et disjointe) ou tous les réels (droite incluse). L'intersection de deux droites données paramétriquement se ramène à un système de trois équations à deux inconnues, avec **deux paramètres distincts**.

En terminale (spécialité), représentations paramétriques des droites et équations cartésiennes des plans sont au programme ; une droite de l'espace n'y a pas d'« équation cartésienne » unique.

## Exemples et contre-exemples

- Droite $\mathcal{D}$ : $x=1+t$, $y=2t$, $z=-1+t$ et plan $\mathcal{P}:x+y+z=3$ : $(1+t)+2t+(-1+t)=3$ donne $t=\frac34$, d'où le point $\left(\frac74,\frac32,-\frac14\right)$.
- Droites $\mathcal{D}_1:(t,\ t,\ 0)$ et $\mathcal{D}_2:(1,\ s,\ s)$ : le système $t=1$, $t=s$, $0=s$ est incompatible, et les directions $(1,1,0)$ et $(0,1,1)$ ne sont pas colinéaires : les droites sont non coplanaires.
- Une seule équation $ax+by+cz+d=0$ définit un plan, jamais une droite, dans l'espace.

## Erreurs classiques

- Utiliser le même paramètre $t$ pour deux droites dont on cherche l'intersection.
- Croire qu'une équation du type $y=2x+1$ définit une droite de l'espace (c'est un plan parallèle à l'axe des cotes).
- Lire un vecteur normal sur l'équation cartésienne dans un repère qui n'est pas orthonormé.

## À l'oral

Leçon 13 (droites et plans de l'espace) et leçon 23 (intersection).
