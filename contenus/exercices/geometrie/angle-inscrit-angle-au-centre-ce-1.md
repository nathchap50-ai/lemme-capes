---
id: angle-inscrit-angle-au-centre-ce-1
type: contre-exemple
titre: "Deux angles égaux sans cocyclicité"
notions: [angle-inscrit-angle-au-centre]
geste: verifier-hypotheses
difficulte: 3
duree: 15
profils: []
confusions: [angles-egaux-donc-cocycliques]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne un contre-exemple à l'énoncé : « Si $\widehat{AMB}=\widehat{ANB}$, alors $A$, $B$, $M$, $N$ sont cocycliques. » Puis corrige l'énoncé.

## Indices
1. Prends $N$ symétrique de $M$ par rapport à $(AB)$ : les angles sont égaux par symétrie.
2. Choisis $M$ pour que l'angle $\widehat{AMB}$ ne soit pas droit.

## Étape clé
Le symétrique du cercle passant par $A$, $B$, $M$ par rapport à $(AB)$ est un autre cercle, sauf si son centre est sur $(AB)$.

## Corrigé
Dans un repère orthonormé, $A(-1,0)$, $B(1,0)$, $M(0,2)$ et $N(0,-2)$. La réflexion d'axe $(AB)$ fixe $A$ et $B$ et échange $M$ et $N$ ; elle conserve les angles géométriques, donc $\widehat{AMB}=\widehat{ANB}$.

Le cercle passant par $A$, $B$, $M$ a son centre sur la médiatrice de $[AB]$, l'axe des ordonnées : $\Omega(0,k)$ avec $\Omega A^2=\Omega M^2$, soit $1+k^2=(2-k)^2$, d'où $k=\frac34$ et un rayon $\frac54$. Or $\Omega N=2+\frac34=\frac{11}{4}\neq\frac54$ : $N$ n'est pas sur ce cercle. Les quatre points ne sont pas cocycliques.

Énoncé correct : si $M$ et $N$ sont **du même côté** de $(AB)$ et $\widehat{AMB}=\widehat{ANB}$, alors $A,B,M,N$ sont cocycliques. Si $M$ et $N$ sont de part et d'autre de $(AB)$, la condition est $\widehat{AMB}+\widehat{ANB}=180°$.

## Erreurs fréquentes
- Choisir $M(0,1)$ : l'angle est droit, le centre est sur $(AB)$ et les quatre points sont alors cocycliques.
- Oublier de prouver que $N$ n'est pas sur le cercle.
