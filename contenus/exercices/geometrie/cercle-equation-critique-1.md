---
id: cercle-equation-critique-1
type: critique
titre: "Centre et rayon d'un cercle"
notions: [cercle-equation]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [cercle-centre-rayon-mal-lus]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
En repère orthonormé, un élève cherche la nature de l'ensemble $\mathcal{E}$ d'équation $x^2+y^2-4x+6y-3=0$. Trouve la ligne fautive, puis conclus correctement.

## Raisonnement
1. On complète les carrés : $(x-2)^2-4+(y+3)^2-9-3=0$.
2. Donc $(x-2)^2+(y+3)^2=16$.
3. $\mathcal{E}$ est le cercle de centre $(-2,3)$ et de rayon $4$.

## Indices
1. Développe $(x-2)^2$ et compare avec l'équation de départ.
2. Le point $(-2,3)$ vérifie-t-il $(x-2)^2+(y+3)^2=0$ ?

## Étape clé
$(x-a)^2+(y-b)^2=r^2$ a pour centre $(a,b)$ ; ici $a=2$ et $b=-3$.

## Corrigé
Les lignes 1 et 2 sont justes : $(x-2)^2=x^2-4x+4$ et $(y+3)^2=y^2+6y+9$. **La ligne 3 est fausse** pour le centre : $(y+3)^2=(y-(-3))^2$, donc $\mathcal{E}$ est le cercle de centre $(2,-3)$ et de rayon $\sqrt{16}=4$.

Vérification : le point $(2,1)$, situé à distance $4$ de $(2,-3)$, vérifie $4+1-8+6-3=0$.

## Erreurs fréquentes
- Accuser la ligne 2 : le calcul $4+9+3=16$ est exact.
- Corriger le centre mais donner un rayon $16$.
