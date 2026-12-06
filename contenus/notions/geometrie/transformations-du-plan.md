---
id: transformations-du-plan
titre: "Transformations du plan : symétries, translations, rotations, homothéties"
domaine: geometrie
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: []
ouvre_sur: ["[[frises-pavages]]", "[[isometries-affines-plan]]"]
voir_aussi: ["[[complexes-geometrie]]", "[[applications-affines]]", "[[similitudes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Dans le plan :

- **Symétrie axiale** (réflexion) d'axe $\mathcal{D}$ : $M'$ est l'image de $M$ si $\mathcal{D}$ est la médiatrice de $[MM']$ (et $M'=M$ si $M\in\mathcal{D}$).
- **Symétrie centrale** de centre $O$ : $O$ est le milieu de $[MM']$.
- **Translation** de vecteur $\vec u$ : $\overrightarrow{MM'}=\vec u$.
- **Rotation** de centre $O$ et d'angle $\theta$ : $M'=O$ si $M=O$ ; sinon $OM'=OM$ et $(\overrightarrow{OM},\overrightarrow{OM'})\equiv\theta\pmod{2\pi}$.
- **Homothétie** de centre $O$ et de rapport $k\neq0$ : $\overrightarrow{OM'}=k\,\overrightarrow{OM}$.

## Énoncé

1. **Isométries.** Symétries, translations et rotations conservent les longueurs, donc les angles géométriques, les aires, l'alignement, le parallélisme et les milieux. Translations, rotations et symétries centrales (rotations d'angle $\pi$) conservent de plus les angles orientés ; la symétrie axiale les change en leurs opposés.
2. **Homothéties.** L'homothétie de rapport $k$ multiplie les longueurs par $|k|$ et les aires par $k^2$ ; elle conserve les angles orientés, l'alignement, le parallélisme (l'image d'une droite est une droite parallèle) ; c'est la transformation sous-jacente à [[theoreme-thales]].
3. **Composées.** La composée de deux symétries axiales d'axes parallèles est une translation, d'axes sécants en $O$ une rotation de centre $O$ ; la composée de deux symétries centrales est une translation ; la composée de deux homothéties de rapports $k$ et $k'$ est une homothétie de rapport $kk'$ si $kk'\neq1$, une translation si $kk'=1$ (voir [[isometries-affines-plan]]).
4. **Éléments invariants.** Un point $M$ est invariant par la symétrie d'axe $\mathcal{D}$ si et seulement si $M\in\mathcal{D}$ ; par une rotation d'angle non nul, seul le centre est invariant ; une translation de vecteur non nul n'a aucun point invariant.

Progression scolaire : symétrie axiale au cycle 3, symétrie centrale en 5e, translations et rotations au cycle 4, homothéties en 3e ; elles sont reprises au lycée avec les vecteurs, puis avec les nombres complexes (voir [[complexes-geometrie]]).

## Exemples et contre-exemples

- La composée de la symétrie d'axe $(Ox)$ puis de la symétrie d'axe $(Oy)$ est la symétrie centrale de centre $O$ : $(x,y)\mapsto(x,-y)\mapsto(-x,-y)$.
- La composée de deux rotations n'est pas toujours une rotation : la rotation de centre $A$ d'angle $\theta$ suivie de la rotation de centre $B\neq A$ d'angle $-\theta$ ($\theta\not\equiv0$) est une translation de vecteur non nul.
- L'homothétie de rapport $-1$ est la symétrie centrale ; une homothétie de rapport $k\neq\pm1$ n'est pas une isométrie.

## Erreurs classiques

- Confondre symétrie axiale et symétrie centrale, ou croire que l'ordre de composition est indifférent.
- Croire que l'image d'une figure par une symétrie axiale peut s'obtenir par un glissement dans le plan (elle retourne la figure).
- Oublier que l'homothétie de rapport négatif « retourne » la figure de l'autre côté du centre.

## À l'oral

Leçon 14 (transformations, frises et pavages) ; aussi leçon 20 (homothéties et proportionnalité).
