---
id: angle-inscrit-angle-au-centre
titre: "Angle inscrit et angle au centre"
domaine: geometrie
programmes: [licence, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[droites-remarquables-triangle]]"]
ouvre_sur: []
voir_aussi: ["[[cercle-equation]]", "[[complexes-geometrie]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $\mathcal{C}$ un cercle de centre $O$, $A$ et $B$ deux points distincts de $\mathcal{C}$, et $M$ un point de $\mathcal{C}$ distinct de $A$ et de $B$. On note $\widehat{AMB}\in[0,\pi]$ l'angle géométrique.

**Théorème de l'angle inscrit (angles géométriques).**

- Si $M$ et $O$ sont strictement du même côté de la droite $(AB)$ (autrement dit $M$ est sur le grand arc), alors $\widehat{AMB}=\frac12\widehat{AOB}$.
- Si $M$ et $O$ sont strictement de part et d'autre de $(AB)$, alors $\widehat{AMB}=\pi-\frac12\widehat{AOB}$.
- Si $O\in(AB)$, c'est-à-dire si $[AB]$ est un diamètre, alors $\widehat{AMB}=\frac{\pi}{2}$.

**Version en angles orientés.** Sous les mêmes hypothèses,

$$
2\,(\overrightarrow{MA},\overrightarrow{MB}) \equiv (\overrightarrow{OA},\overrightarrow{OB}) \pmod{2\pi}.
$$

Elle couvre tous les cas à la fois. On en déduit le **critère de cocyclicité** : quatre points distincts $A$, $B$, $C$, $D$ sont cocycliques ou alignés si et seulement si $(\overrightarrow{CA},\overrightarrow{CB}) \equiv (\overrightarrow{DA},\overrightarrow{DB}) \pmod{\pi}$.

Cas limite : si $T$ est la tangente en $A$, l'angle entre $T$ et la corde $(AB)$ est égal à l'angle inscrit qui intercepte le même arc.

La preuve élémentaire passe par le triangle isocèle $OAM$ : on traite d'abord le cas où $[MA]$ est un diamètre, puis on ajoute ou retranche deux angles selon la position de $O$. Dans les programmes, le résultat relève de la géométrie du triangle et du cercle, explicitement au programme du concours bac+3.

## Exemples et contre-exemples

- Triangle équilatéral inscrit : l'angle au centre interceptant un côté vaut $120°$, l'angle inscrit $60°$.
- Si $\widehat{AOB}=90°$ et $M$ est sur le petit arc, $\widehat{AMB}=180°-45°=135°$, et non $45°$.
- Cas du diamètre : $M$ est sur le cercle de diamètre $[AB]$ privé de $A$ et $B$ si et seulement si le triangle $AMB$ est rectangle en $M$.

## Erreurs classiques

- Appliquer $\widehat{AMB}=\frac12\widehat{AOB}$ sans vérifier que $M$ est sur le grand arc.
- Oublier, dans le critère de cocyclicité, le cas des points alignés ou le fait que l'égalité est modulo $\pi$ et non $2\pi$.
- Confondre angle inscrit (sommet sur le cercle) et angle de sommet quelconque intérieur au disque.

## À l'oral

Leçon 15 (relations métriques et angulaires dans le triangle) et leçon 21 (constructions : arc capable) ; à l'oral bac+3, la démonstration par disjonction de cas est un attendu classique.
