---
id: complexes-module-conjugue
titre: "Module et conjugué"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[complexes-forme-algebrique]]"]
ouvre_sur: ["[[complexes-argument]]", "[[second-degre-complexe]]", "[[suites-complexes]]"]
voir_aussi: ["[[valeur-absolue-intervalles]]", "[[complexes-geometrie]]"]
origine: lemme
relecture: a-relire
---

## Définition

Pour $z = a + ib$ avec $(a,b) \in \mathbb{R}^2$ :

- le **conjugué** de $z$ est $\bar{z} = a - ib$ ;
- le **module** de $z$ est le réel $|z| = \sqrt{a^2 + b^2} = \sqrt{z\bar{z}}$.

Géométriquement, si $M$ a pour affixe $z$, $|z| = OM$, et le point d'affixe $\bar{z}$ est le symétrique de $M$ par rapport à l'axe des abscisses. Si $A$ et $B$ ont pour affixes $z_A$ et $z_B$, $AB = |z_B - z_A|$.

## Énoncé

Pour tous $z, z' \in \mathbb{C}$ :

1. $\overline{z + z'} = \bar{z} + \bar{z'}$, $\overline{zz'} = \bar{z}\,\bar{z'}$, $\bar{\bar{z}} = z$ ; $\mathrm{Re}(z) = \frac{z + \bar{z}}{2}$, $\mathrm{Im}(z) = \frac{z - \bar{z}}{2i}$.
2. $z \in \mathbb{R} \iff \bar{z} = z$ ; $z \in i\mathbb{R} \iff \bar{z} = -z$.
3. $z\bar{z} = |z|^2$ ; $|zz'| = |z|\,|z'|$ ; si $z \neq 0$, $\frac{1}{z} = \frac{\bar{z}}{|z|^2}$.
4. **Inégalité triangulaire** : $|z + z'| \leq |z| + |z'|$, avec égalité si et seulement si $z' = 0$ ou il existe $\lambda \in \mathbb{R}_+$ tel que $z = \lambda z'$.
5. $|\mathrm{Re}(z)| \leq |z|$ et $|\mathrm{Im}(z)| \leq |z|$.

Pour un réel, le module coïncide avec la [[valeur-absolue-intervalles|valeur absolue]].

## Exemples et contre-exemples

- $|3 - 4i| = 5$ ; $\left|\frac{1+i}{1-i}\right| = \frac{\sqrt{2}}{\sqrt{2}} = 1$.
- L'ensemble des points $M$ d'affixe $z$ tels que $|z - 2i| = 3$ est le cercle de centre le point d'affixe $2i$ et de rayon $3$.
- $|z|^2 \neq z^2$ en général : pour $z = i$, $|z|^2 = 1$ et $z^2 = -1$.

## Erreurs classiques

- Écrire $|a + ib| = \sqrt{a^2 + (ib)^2}$, ou oublier que $a$ et $b$ doivent être réels pour appliquer la formule.
- Écrire $|z + z'| = |z| + |z'|$.
- Confondre $|z|^2$ et $z^2$.
- Écrire $z \leq |z|$ pour un complexe non réel.

## À l'oral

Bac+5 : leçons 09 (écritures d'un nombre complexe) et 10 (nombres complexes et géométrie, voir [[complexes-geometrie]]).
