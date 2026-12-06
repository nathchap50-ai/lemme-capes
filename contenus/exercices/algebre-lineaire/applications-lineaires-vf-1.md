---
id: applications-lineaires-vf-1
type: vrai-faux
titre: "Trois images imposées"
notions: [applications-lineaires]
geste: appliquer
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : il existe une application linéaire $f:\mathbb{R}^2\to\mathbb{R}^2$ telle que $f(1,0)=(1,1)$, $f(0,1)=(2,0)$ et $f(1,1)=(3,2)$.

## Indices
1. Les deux premières conditions déterminent $f$ entièrement : pourquoi ?
2. Calcule alors $f(1,1)$.

## Étape clé
$(1,1)=(1,0)+(0,1)$ : la troisième image est imposée par les deux premières.

## Corrigé
**Faux.** $\big((1,0),(0,1)\big)$ est une base de $\mathbb{R}^2$ ; une application linéaire vérifiant les deux premières conditions est unique, et
$$
f(1,1)=f(1,0)+f(0,1)=(1,1)+(2,0)=(3,1)\neq(3,2).
$$
Aucune application linéaire ne vérifie les trois conditions.

On peut imposer librement les images des vecteurs d'une **base**, pas celles d'une famille liée.

## Erreurs fréquentes
- Croire que l'on peut imposer les images de n'importe quelle famille de vecteurs.
