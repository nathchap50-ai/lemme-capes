---
id: vecteurs-plan
titre: "Vecteurs du plan et colinéarité"
domaine: geometrie
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[theoreme-thales]]"]
ouvre_sur: ["[[courbes-parametrees]]", "[[reperage]]", "[[equations-droites]]", "[[produit-scalaire-plan]]", "[[droites-plans-espace]]", "[[barycentres]]"]
voir_aussi: ["[[alignement-intersection]]", "[[espaces-vectoriels]]", "[[transformations-du-plan]]"]
origine: lemme
relecture: a-relire
---

## Définition

- À deux points $A$ et $B$ du plan, la **translation** qui envoie $A$ sur $B$ associe le **vecteur** $\overrightarrow{AB}$. On a $\overrightarrow{AB}=\overrightarrow{CD}$ si et seulement si $ABDC$ est un parallélogramme, éventuellement aplati (autrement dit, $[AD]$ et $[BC]$ ont même milieu).
- **Relation de Chasles** : $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.
- Deux vecteurs $\vec u$ et $\vec v$ sont **colinéaires** s'il existe un réel $k$ tel que $\vec v=k\vec u$ ou $\vec u=k\vec v$ ; le vecteur nul est colinéaire à tout vecteur.
- Dans une base $(\vec\imath,\vec\jmath)$, le **déterminant** de $\vec u\begin{pmatrix}x\\y\end{pmatrix}$ et $\vec v\begin{pmatrix}x'\\y'\end{pmatrix}$ est $\det(\vec u,\vec v)=xy'-x'y$.

## Énoncé

1. **Critère de colinéarité.** $\vec u$ et $\vec v$ sont colinéaires si et seulement si $\det(\vec u,\vec v)=0$, dans n'importe quelle base.
2. **Applications.** $A$, $B$, $C$ sont alignés si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires ; $(AB)\parallel(CD)$ (avec $A\neq B$, $C\neq D$) si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires (voir [[alignement-intersection]]).
3. **Bases.** Deux vecteurs non colinéaires forment une base du plan : tout vecteur $\vec w$ s'écrit de façon unique $\vec w=a\vec u+b\vec v$. Le plan vectoriel est un espace vectoriel réel de dimension $2$ (voir [[espaces-vectoriels]]).
4. **Milieu** : $I$ est le milieu de $[AB]$ si et seulement si $\overrightarrow{AI}=\overrightarrow{IB}$, si et seulement si $\overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}$ pour un (ou pour tout) point $M$.

En seconde, les vecteurs sont introduits par les translations, avec Chasles, les coordonnées et le déterminant comme critère de colinéarité ; le lien avec le [[theoreme-thales]] (vu au collège) donne le sens géométrique de $\overrightarrow{AM}=k\overrightarrow{AB}$.

## Exemples et contre-exemples

- $\vec u(2,-3)$ et $\vec v(-4,6)$ : $\det=2\times6-(-4)\times(-3)=12-12=0$, colinéaires ($\vec v=-2\vec u$).
- $\vec u(1,2)$ et $\vec v(2,3)$ : $\det=3-4=-1\neq0$, non colinéaires.
- $\overrightarrow{AB}=\overrightarrow{CD}$ ne signifie pas que $ABCD$ est un parallélogramme : c'est $ABDC$ qui l'est (ordre des sommets).

## Erreurs classiques

- Confondre égalité de vecteurs et égalité de longueurs ($AB=CD$ n'entraîne pas $\overrightarrow{AB}=\overrightarrow{CD}$).
- Appliquer Chasles à des vecteurs qui ne « s'enchaînent » pas ($\overrightarrow{AB}+\overrightarrow{CD}=\overrightarrow{AD}$ est faux en général).
- Vérifier la colinéarité en comparant les quotients $\frac{x'}{x}$ et $\frac{y'}{y}$ sans traiter les coordonnées nulles (le déterminant évite ce piège).

## À l'oral

Leçon 18 (vecteurs en géométrie plane) et leçon 22 (alignement, parallélisme).
