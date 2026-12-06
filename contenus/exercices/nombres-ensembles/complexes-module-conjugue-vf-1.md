---
id: complexes-module-conjugue-vf-1
type: vrai-faux
titre: "Un quotient imaginaire pur sur le cercle unité"
notions: [complexes-module-conjugue]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour tout complexe $z$ tel que $|z| = 1$ et $z \neq -1$, le nombre $w = \dfrac{z - 1}{z + 1}$ est imaginaire pur.

## Indices
1. Un complexe $w$ est imaginaire pur si et seulement si $\bar{w} = -w$.
2. Si $|z| = 1$, que vaut $\bar{z}$ ?
3. Calcule $\bar{w}$ et multiplie numérateur et dénominateur par $z$.

## Étape clé
Remplacer $\bar{z}$ par $\frac{1}{z}$, ce qu'autorise l'hypothèse $|z| = 1$.

## Corrigé
**Vrai.** Comme $|z| = 1$, $z\bar{z} = 1$, donc $\bar{z} = \frac{1}{z}$ (et $z \neq 0$). Alors
$$
\bar{w} = \frac{\bar{z} - 1}{\bar{z} + 1} = \frac{\frac{1}{z} - 1}{\frac{1}{z} + 1} = \frac{1 - z}{1 + z} = -w .
$$
Donc $w$ est imaginaire pur (éventuellement nul : $w = 0$ pour $z = 1$).

**Contrôle** : pour $z = i$, $w = \frac{i - 1}{i + 1} = \frac{(i - 1)(1 - i)}{2} = \frac{2i}{2} = i$.

**Interprétation.** Si $A$, $B$, $M$ ont pour affixes $1$, $-1$, $z$, le quotient $\frac{z - 1}{z + 1}$ a pour argument l'angle $(\overrightarrow{BM}, \overrightarrow{AM})$ lorsque $M \neq A$ : il est imaginaire pur parce que l'angle en $M$ est droit, le cercle unité ayant $[AB]$ pour diamètre.

## Erreurs fréquentes
- Écrire $\overline{\left(\frac{z - 1}{z + 1}\right)} = \frac{z - 1}{\bar{z} + 1}$ : on conjugue numérateur et dénominateur.
- Oublier le cas $w = 0$, qui est bien imaginaire pur (et réel).
