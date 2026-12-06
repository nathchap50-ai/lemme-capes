---
id: relations-metriques-triangle
titre: "Relations métriques et angulaires dans le triangle"
domaine: geometrie
programmes: [licence, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[produit-scalaire-plan]]", "[[trigonometrie-triangle-rectangle]]"]
ouvre_sur: []
voir_aussi: ["[[theoreme-pythagore]]", "[[droites-remarquables-triangle]]", "[[angle-inscrit-angle-au-centre]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $ABC$ un triangle non aplati ; on note $a=BC$, $b=CA$, $c=AB$, $\widehat A$, $\widehat B$, $\widehat C$ les angles géométriques aux sommets, $R$ le rayon du cercle circonscrit, $\mathcal{S}$ l'aire et $p=\frac{a+b+c}{2}$ le demi-périmètre.

1. **Somme des angles** : $\widehat A+\widehat B+\widehat C=\pi$.
2. **Formule d'Al-Kashi** : $a^2=b^2+c^2-2bc\cos\widehat A$ (et de même pour $b$ et $c$). Elle se démontre en développant $\|\overrightarrow{AC}-\overrightarrow{AB}\|^2$ (voir [[produit-scalaire-plan]]) et généralise le [[theoreme-pythagore]].
3. **Aire** : $\mathcal{S}=\frac12bc\sin\widehat A=\frac12ca\sin\widehat B=\frac12ab\sin\widehat C$.
4. **Loi des sinus** : $\dfrac{a}{\sin\widehat A}=\dfrac{b}{\sin\widehat B}=\dfrac{c}{\sin\widehat C}=2R=\dfrac{abc}{2\mathcal{S}}$. L'égalité avec $2R$ s'obtient par le théorème de l'angle inscrit (voir [[angle-inscrit-angle-au-centre]]).
5. **Formule de Héron** : $\mathcal{S}=\sqrt{p(p-a)(p-b)(p-c)}$.
6. **Théorème de la médiane** : si $A'$ est le milieu de $[BC]$, $b^2+c^2=2AA'^2+\frac{a^2}{2}$.

En première, Al-Kashi et la formule de l'aire sont établies avec le produit scalaire ; la loi des sinus et Héron relèvent de l'approfondissement.

## Exemples et contre-exemples

- Triangle de côtés $13$, $14$, $15$ : $p=21$, $\mathcal{S}=\sqrt{21\times8\times7\times6}=\sqrt{7056}=84$, puis $R=\frac{abc}{4\mathcal{S}}=\frac{2730}{336}=\frac{65}{8}$.
- Si $b=4$, $c=5$ et $\widehat A=120°$ : $a^2=16+25-2\times20\times\left(-\frac12\right)=61$.
- Connaissant $a$, $b$ et $\widehat A$ (cas « ambigu »), il peut y avoir deux triangles : avec $b=2$, $a=\sqrt3$ et $\widehat A=60°$, la loi des sinus donne $\sin\widehat B=1$, une seule solution ; avec $b=2$, $a=1{,}8$ et $\widehat A=60°$, $\sin\widehat B=\frac{\sqrt3}{1{,}8}\approx0{,}96$ et les deux valeurs de $\widehat B$ conviennent.

## Erreurs classiques

- Utiliser le signe $+$ dans Al-Kashi, ou oublier le cosinus négatif pour un angle obtus.
- Déduire de la loi des sinus une valeur unique de l'angle à partir de son sinus (deux angles supplémentaires ont le même sinus).
- Appliquer les relations du triangle rectangle ($\cos=\frac{\text{adjacent}}{\text{hypoténuse}}$) dans un triangle quelconque.

## À l'oral

Leçon 15 (relations métriques et angulaires dans le triangle) et leçon 11 (trigonométrie).
