---
id: frises-pavages-calcul-1
type: calcul
titre: "Trois polygones réguliers autour d'un sommet"
notions: [frises-pavages]
geste: appliquer
difficulte: 2
duree: 20
profils: [capes-ext-bac5-2027]
confusions: []
reponse: '150^\circ\text{ ; dix triplets}'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule la mesure de l'angle intérieur d'un dodécagone régulier ($12$ côtés). Vérifie qu'un triangle équilatéral et deux dodécagones réguliers de même côté peuvent se rencontrer en un sommet sans trou ni chevauchement.

Plus généralement, détermine tous les triplets $(p,q,r)$, avec $3\leq p\leq q\leq r$, tels que trois polygones réguliers de même côté, à $p$, $q$ et $r$ côtés, se rencontrent en un sommet sans trou ni chevauchement.

## Indices
1. La somme des angles d'un polygone convexe à $n$ côtés vaut $(n-2)\times 180°$.
2. Autour d'un sommet, les angles doivent totaliser $360°$.
3. Pour la question générale, traduis la condition en $\frac1p+\frac1q+\frac1r=\frac12$, puis majore $p$.

## Étape clé
$\frac{10\times 180°}{12}=150°$.

## Corrigé
La somme des angles d'un dodécagone convexe vaut $(12-2)\times 180°=1800°$ ; dans un dodécagone régulier, les $12$ angles sont égaux et mesurent $\frac{1800°}{12}=150°$.

Autour d'un sommet : $60°+150°+150°=360°$. Un triangle équilatéral et deux dodécagones réguliers de même côté s'ajustent donc exactement ; c'est la configuration de sommet d'un pavage semi-régulier du plan.

**Cas général.** L'angle d'un polygone régulier à $n$ côtés vaut $\left(1-\frac2n\right)\pi$. La condition s'écrit
$$
\left(1-\frac2p\right)+\left(1-\frac2q\right)+\left(1-\frac2r\right)=2\iff\frac1p+\frac1q+\frac1r=\frac12 .
$$
Comme $p\leq q\leq r$, $\frac3p\geq\frac12$, donc $p\leq 6$ ; pour chaque $p$, $\frac1q+\frac1r=\frac12-\frac1p$ et $\frac2q\geq\frac12-\frac1p$ bornent $q$.
- $p=3$ : $\frac1q+\frac1r=\frac16$ avec $7\leq q\leq 12$ ; $q=7,8,9,10,12$ donnent $r=42,24,18,15,12$ ($q=11$ ne donne pas d'entier).
- $p=4$ : $\frac1q+\frac1r=\frac14$ avec $5\leq q\leq 8$ ; $q=5,6,8$ donnent $r=20,12,8$.
- $p=5$ : $\frac1q+\frac1r=\frac{3}{10}$ avec $5\leq q\leq 6$ ; seul $q=5$ convient, $r=10$.
- $p=6$ : $q=r=6$.

On obtient dix triplets : $(3,7,42)$, $(3,8,24)$, $(3,9,18)$, $(3,10,15)$, $(3,12,12)$, $(4,5,20)$, $(4,6,12)$, $(4,8,8)$, $(5,5,10)$, $(6,6,6)$. Seuls $(3,12,12)$, $(4,6,12)$, $(4,8,8)$ et $(6,6,6)$ se prolongent en un pavage du plan où tous les sommets sont de ce type (résultat admis) : si l'un des trois polygones a un nombre impair de côtés, les deux autres devraient alterner le long de ses côtés, ce qui est impossible s'ils sont différents ; cela élimine $(3,7,42)$, $(3,8,24)$, $(3,9,18)$, $(3,10,15)$, $(4,5,20)$ et $(5,5,10)$.

## Erreurs fréquentes
- Utiliser $n\times 180°$ au lieu de $(n-2)\times 180°$.
- Confondre angle intérieur ($150°$) et angle au centre ($30°$).
