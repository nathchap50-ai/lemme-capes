---
id: corps-des-reels-vf-1
type: vrai-faux
titre: "Multiplier deux inégalités membre à membre"
notions: [corps-des-reels]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [multiplier-inegalite-signe-inconnu]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour tous réels $x$, $y$, $z$, $t$, si $x \leq y$ et $z \leq t$, alors $xz \leq yt$.

## Indices
1. Essaie avec des nombres négatifs.
2. Prends $x = z = -2$ et $y = t = 0$.
3. Quelle hypothèse rend l'énoncé vrai ?

## Étape clé
Repérer que la multiplication d'inégalités demande des nombres positifs.

## Corrigé
**Faux.** Avec $x = z = -2$ et $y = t = 0$ : $x \leq y$ et $z \leq t$, mais $xz = 4 > 0 = yt$.

L'énoncé est vrai si $x \geq 0$ et $z \geq 0$ (donc $y, t \geq 0$) : $xz \leq yz$ car $z \geq 0$, et $yz \leq yt$ car $y \geq 0$, d'où $xz \leq yt$.

## Erreurs fréquentes
- Ne tester que des nombres positifs et répondre « vrai ».
- Démontrer la version positive en multipliant par $z$ sans en vérifier le signe.
