---
id: statistique-dispersion-vf-1
type: vrai-faux
titre: "Même moyenne et même étendue"
notions: [statistique-dispersion]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : deux séries de même effectif, de même moyenne et de même étendue ont le même écart-type.

## Indices
1. L'étendue ne dépend que des deux valeurs extrêmes.
2. Essaie deux séries de $5$ valeurs comprises entre $0$ et $10$, de moyenne $5$.

## Étape clé
Construire deux séries qui ne diffèrent que par la position des valeurs intermédiaires.

## Corrigé
**Faux.** Les séries $0,5,5,5,10$ et $0,0,5,10,10$ ont toutes deux pour effectif $5$, pour moyenne $5$ et pour étendue $10$. Pourtant :
$$
V_1=\frac{25+0+0+0+25}{5}=10,\qquad V_2=\frac{25+25+0+25+25}{5}=20.
$$
Leurs écarts-types $\sqrt{10}$ et $\sqrt{20}$ sont différents : la seconde série a davantage de valeurs loin de la moyenne.

## Erreurs fréquentes
- Penser que l'étendue « résume » la dispersion : elle ignore tout ce qui se passe entre les extrêmes.
- Répondre « vrai » après avoir testé un seul exemple où les écarts-types coïncident.
