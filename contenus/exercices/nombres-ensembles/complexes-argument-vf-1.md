---
id: complexes-argument-vf-1
type: vrai-faux
titre: "Même argument et inégalité triangulaire"
notions: [complexes-argument]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $z$ et $z'$ sont deux complexes non nuls qui ont un argument commun, alors $|z + z'| = |z| + |z'|$.

## Indices
1. Écris $z$ et $z'$ sous forme trigonométrique avec le même $\theta$.
2. Factorise $z + z'$.
3. Interprète géométriquement : les vecteurs d'affixes $z$ et $z'$ sont-ils colinéaires et de même sens ?

## Étape clé
Mettre en facteur $\cos\theta + i\sin\theta$ dans $z + z'$, puis utiliser que $r + r' > 0$.

## Corrigé
**Vrai.** Soit $\theta$ un argument commun : $z = r(\cos\theta + i\sin\theta)$ et $z' = r'(\cos\theta + i\sin\theta)$, avec $r = |z| > 0$ et $r' = |z'| > 0$. Alors
$$
z + z' = (r + r')(\cos\theta + i\sin\theta),
$$
et comme $r + r' > 0$, c'est une forme trigonométrique : $|z + z'| = r + r' = |z| + |z'|$.

Géométriquement, les vecteurs d'affixes $z$ et $z'$ sont colinéaires et de même sens : c'est le cas d'égalité de l'inégalité triangulaire. La réciproque est vraie aussi pour $z, z'$ non nuls.

## Erreurs fréquentes
- Répondre « faux » en pensant qu'on a toujours $|z + z'| < |z| + |z'|$ : l'inégalité triangulaire est large.
- Additionner les arguments au lieu de factoriser.
