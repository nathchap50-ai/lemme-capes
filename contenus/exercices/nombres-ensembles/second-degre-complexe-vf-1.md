---
id: second-degre-complexe-vf-1
type: vrai-faux
titre: "Discriminant négatif, solutions conjuguées ?"
notions: [second-degre-complexe]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [solutions-toujours-conjuguees]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $a, b, c$ complexes avec $a \neq 0$. Vrai ou faux : si $\Delta = b^2 - 4ac$ est un réel strictement négatif, les solutions de $az^2 + bz + c = 0$ sont conjuguées.

## Indices
1. Le discriminant peut être réel sans que les coefficients le soient.
2. Essaie une équation sans terme constant, avec un coefficient $b$ imaginaire pur.

## Étape clé
Construire une équation avec $\Delta < 0$ et des coefficients non réels, par exemple $z^2 + 2iz = 0$.

## Corrigé
**Faux.** Pour $z^2 + 2iz = 0$, on a $\Delta = (2i)^2 = -4 < 0$. Or $z^2 + 2iz = z(z + 2i)$, donc les solutions sont $0$ et $-2i$, qui ne sont pas conjuguées.

Avec la formule : $\delta = 2i$ convient et $\frac{-2i \pm 2i}{2}$ donne bien $0$ et $-2i$.

Ce qui est vrai : si $a, b, c$ sont **réels** et $\Delta < 0$, les solutions sont $\frac{-b \pm i\sqrt{-\Delta}}{2a}$, conjuguées. C'est l'hypothèse sur les coefficients qui compte, pas le signe de $\Delta$.

## Erreurs fréquentes
- Appliquer la formule $\frac{-b \pm i\sqrt{-\Delta}}{2a}$ et conclure à la conjugaison sans regarder si $a$ et $b$ sont réels.
