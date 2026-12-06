---
id: representations-donnees-calcul-1
type: calcul
titre: "Hauteurs d'un histogramme à classes inégales"
notions: [representations-donnees]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: [histogramme-hauteur-effectif]
reponse: '2'
origine: lemme
relecture: a-relire
---

## Énoncé
On a mesuré le temps de trajet (en minutes) de $100$ salariés :

| Classe | $[0;20[$ | $[20;30[$ | $[30;60]$ |
|---|---|---|---|
| Effectif | $40$ | $30$ | $30$ |

Dans l'histogramme, le rectangle de la classe $[20;30[$ mesure $6$ cm de haut. Quelle est, en centimètres, la hauteur du rectangle de la classe $[30;60]$ ?

## Indices
1. Dans un histogramme, c'est l'aire de chaque rectangle qui est proportionnelle à l'effectif.
2. Calcule la densité d'effectif (effectif divisé par amplitude) de chaque classe.

## Étape clé
Les hauteurs sont proportionnelles aux densités d'effectif $\frac{40}{20}=2$, $\frac{30}{10}=3$ et $\frac{30}{30}=1$.

## Corrigé
Les densités d'effectif sont :
- $[0;20[$ : $\frac{40}{20}=2$ ;
- $[20;30[$ : $\frac{30}{10}=3$ ;
- $[30;60]$ : $\frac{30}{30}=1$.

La classe $[20;30[$, de densité $3$, est représentée par une hauteur de $6$ cm : l'échelle est de $2$ cm par unité de densité. La classe $[30;60]$, de densité $1$, a donc une hauteur de **$2$ cm** (et la classe $[0;20[$ une hauteur de $4$ cm).

Vérification par les aires : avec $1$ cm pour $10$ minutes en abscisse, les aires valent $2\times 4=8$, $1\times 6=6$ et $3\times 2=6$ cm², proportionnelles à $40$, $30$, $30$.

## Erreurs fréquentes
- Répondre $6$ cm, au motif que les deux classes ont le même effectif : on oublie que $[30;60]$ est trois fois plus large.
- Prendre la hauteur proportionnelle à l'amplitude plutôt qu'à la densité.
