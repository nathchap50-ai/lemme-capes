---
id: theoreme-pythagore-demo-1
type: demonstration
titre: "Une preuve du théorème de Pythagore par les aires"
notions: [theoreme-pythagore]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit un triangle rectangle de côtés de l'angle droit $a$, $b$ et d'hypoténuse $c$, d'angles aigus $\alpha$ et $\beta$. Dans un carré $PQRS$ de côté $a+b$, on place sur chaque côté un point qui le partage en deux segments de longueurs $a$ et $b$, en tournant toujours dans le même sens. Ces quatre points $K,L,M,N$ forment un quadrilatère.

1. Démontre que les quatre triangles des coins sont isométriques au triangle de départ.
2. Démontre que $KLMN$ est un carré de côté $c$.
3. En déduire que $a^2+b^2=c^2$.

## Indices
1. Chaque triangle de coin a un angle droit (un angle du carré) compris entre des côtés $a$ et $b$.
2. En un point comme $K$, les trois angles $\alpha$, $\widehat{LKN}$ et $\beta$ forment un angle plat.
3. Écris l'aire du grand carré de deux manières.

## Étape clé
$\alpha+\beta=90°$, donc l'angle de $KLMN$ en $K$ vaut $180°-90°=90°$.

## Corrigé
1. Chaque triangle de coin a un angle droit (angle du carré $PQRS$) entre deux côtés de longueurs $a$ et $b$ : par le cas d'isométrie « côté-angle-côté », il est isométrique au triangle de départ. Son troisième côté vaut donc $c$ et ses angles aigus valent $\alpha$ et $\beta$.

2. D'après 1, $KL=LM=MN=NK=c$, donc $KLMN$ est un losange. En $K$, point d'un côté du grand carré, les angles du triangle de coin adjacent ($\alpha$ d'un côté), de l'autre triangle de coin ($\beta$, grâce à la disposition tournante) et l'angle $\widehat{NKL}$ forment un angle plat : $\alpha+\widehat{NKL}+\beta=180°$. Or $\alpha+\beta=90°$ (somme des angles du triangle rectangle), donc $\widehat{NKL}=90°$. Un losange qui a un angle droit est un carré, de côté $c$.

3. L'aire du grand carré vaut $(a+b)^2$ ; c'est aussi la somme des aires des quatre triangles et du carré central :
$$
(a+b)^2=4\times\frac{ab}{2}+c^2,\qquad a^2+2ab+b^2=2ab+c^2,
$$
d'où $a^2+b^2=c^2$.

## Erreurs fréquentes
- Affirmer que $KLMN$ est un carré parce qu'il en « a l'air » : il faut prouver l'angle droit.
- Oublier que la disposition « tournante » est ce qui place $\alpha$ et $\beta$ (et non deux fois $\alpha$) de part et d'autre de $K$.
