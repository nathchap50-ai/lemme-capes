---
id: alignement-intersection-calcul-1
type: calcul
titre: "Intersection de deux droites et faisceau"
notions: [alignement-intersection]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '(1\,;\,2)\text{ ; toutes sauf }x-3y+5=0'
origine: lemme
relecture: a-relire
---

## Énoncé
Le plan est muni d'un repère.

1. Détermine les coordonnées du point d'intersection $I$ des droites $\mathcal{D}:2x+y-4=0$ et $\mathcal{D}':x-3y+5=0$, après avoir justifié qu'elles sont sécantes.
2. Pour $m$ réel, on note $\Delta_m$ l'ensemble des points $M(x,y)$ tels que $(2+m)x+(1-3m)y+5m-4=0$. Montre que $\Delta_m$ est une droite passant par $I$. Toute droite passant par $I$ est-elle l'une des $\Delta_m$ ?

## Indices
1. Deux droites $ax+by+c=0$ et $a'x+b'y+c'=0$ sont sécantes si et seulement si $ab'-a'b\neq 0$.
2. Exprime $y$ en fonction de $x$ dans la première équation.
3. Pour la question 2, remarque que l'équation de $\Delta_m$ est « équation de $\mathcal{D}$ $+\,m\times$ équation de $\mathcal{D}'$ ».

## Étape clé
$ab'-a'b=2\times(-3)-1\times 1=-7\neq 0$. Pour la réciproque, une droite passant par $I$ a une équation $a(x-1)+b(y-2)=0$ : il s'agit de savoir quand elle est proportionnelle à celle de $\Delta_m$.

## Corrigé
**1.** On a $ab'-a'b=-6-1=-7\neq 0$ : les droites ne sont pas parallèles, donc sécantes en un unique point.

La première équation donne $y=4-2x$. En reportant dans la seconde : $x-3(4-2x)+5=0$, soit $7x-7=0$, d'où $x=1$ puis $y=2$. Le point d'intersection est $(1,2)$.

Vérification : $2+2-4=0$ et $1-6+5=0$.

**2.** Les coefficients $2+m$ et $1-3m$ ne s'annulent pas simultanément ($m=-2$ et $m=\frac13$), donc $\Delta_m$ est une droite. Son équation s'écrit $(2x+y-4)+m(x-3y+5)=0$, vérifiée par $I$ puisque les deux parenthèses y sont nulles. En développant, l'équation de $\Delta_m$ est aussi $(2+m)(x-1)+(1-3m)(y-2)=0$.

Soit $L$ une droite passant par $I$, d'équation $a(x-1)+b(y-2)=0$ avec $(a,b)\neq(0,0)$. Deux équations définissent la même droite si et seulement si elles sont proportionnelles, donc
$$
L=\Delta_m\iff a(1-3m)-b(2+m)=0\iff a-2b=m(3a+b).
$$
- Si $3a+b\neq 0$, $m=\frac{a-2b}{3a+b}$ convient.
- Si $3a+b=0$, alors $b=-3a$ avec $a\neq 0$, et $a-2b=7a\neq 0$ : aucun $m$ ne convient. Dans ce cas $L$ a pour équation $x-3y+5=0$ : c'est $\mathcal{D}'$.

Les $\Delta_m$ sont donc toutes les droites passant par $I$, sauf $\mathcal{D}'$ (et $\mathcal{D}=\Delta_0$). C'est le **faisceau** de droites de sommet $I$ ; pour l'obtenir en entier, on prend les combinaisons $\lambda(2x+y-4)+\mu(x-3y+5)=0$ avec $(\lambda,\mu)\neq(0,0)$.

## Erreurs fréquentes
- Résoudre le système sans vérifier qu'il a une unique solution.
- Oublier de vérifier le couple trouvé dans les deux équations.
