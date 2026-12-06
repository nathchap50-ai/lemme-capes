---
id: scratch-college-prod-1
type: analyse-production
titre: "Polygones réguliers d'un élève de quatrième"
notions: [scratch-college]
geste: expliquer-oral
difficulte: 2
duree: 20
profils: [capes-ext-bac5-2027]
confusions: [angle-interieur-scratch]
origine: lemme
relecture: a-relire
---

## Énoncé
On demande à un élève de quatrième de tracer des polygones réguliers de côté 50 avec Scratch. Il propose les trois scripts suivants (après « stylo en position d'écriture »).

```text
(a) carré :              répéter 4 fois : avancer de 50, tourner de 90 degrés
(b) triangle équilatéral : répéter 3 fois : avancer de 50, tourner de 60 degrés
(c) pentagone régulier :   répéter 5 fois : avancer de 50, tourner de 108 degrés
```

Pour chaque script, dis ce qui est tracé et s'il est juste. Formule une hypothèse sur la conception de l'élève, puis propose une remédiation.

## Indices
1. Pour le carré, l'angle intérieur et l'angle extérieur sont égaux : pourquoi le script (a) ne permet-il pas de trancher ?
2. Que vaut l'angle intérieur d'un triangle équilatéral ? d'un pentagone régulier ?
3. De combien le lutin a-t-il tourné au total après avoir fait le tour d'un polygone ?

## Étape clé
Repérer que l'élève fait tourner le lutin de l'angle intérieur du polygone, alors que le lutin tourne de l'angle extérieur, $\frac{360}{n}$ degrés.

## Corrigé
**(a) Juste** : un carré. Mais l'angle intérieur et l'angle extérieur valent tous deux 90°, donc ce script ne dit rien de la conception de l'élève.

**(b) Faux** : avec des virages de 60°, le lutin trace trois côtés consécutifs d'un hexagone régulier et la figure ne se referme pas. Il fallait tourner de 120°.

**(c) Faux** : 108° est l'angle intérieur du pentagone régulier ($\frac{(5-2) \times 180}{5}$). Le lutin tourne au total de $5 \times 108 = 540°$ et ne revient pas à son point de départ. Il fallait tourner de $\frac{360}{5} = 72°$.

**Hypothèse.** L'élève identifie « l'angle dont tourne le lutin » à « l'angle du polygone », c'est-à-dire l'angle intérieur ; le succès du carré a pu conforter cette idée.

**Remédiation.** Faire jouer le rôle du lutin en marchant sur un triangle tracé au sol, en mesurant de combien on tourne à chaque sommet ; faire constater qu'après un tour complet, on a tourné de 360° au total. On en déduit l'angle de virage $\frac{360}{n}$ et la relation « angle intérieur $= 180 -$ angle de virage ».

## Erreurs fréquentes
- Juger le script (a) comme une preuve que l'élève a compris.
- Corriger sans expliquer pourquoi le lutin tourne de l'angle extérieur.
