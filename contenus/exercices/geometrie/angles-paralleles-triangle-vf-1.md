---
id: angles-paralleles-triangle-vf-1
type: vrai-faux
titre: "Angles opposés égaux et parallélogramme"
notions: [angles-paralleles-triangle]
geste: verifier-hypotheses
difficulte: 3
duree: 15
profils: [capes-ext-bac5-2027]
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : un quadrilatère non croisé $ABCD$ dont les angles opposés sont égaux deux à deux ($\widehat A=\widehat C$ et $\widehat B=\widehat D$) est un parallélogramme.

## Indices
1. Que vaut la somme des angles d'un quadrilatère non croisé ?
2. Montre d'abord qu'aucun angle n'est rentrant, donc que $ABCD$ est convexe.
3. Deux droites coupées par une sécante sont parallèles si les angles « internes du même côté » sont supplémentaires.

## Étape clé
$\widehat A+\widehat B=180°$ et $\widehat A+\widehat D=180°$.

## Corrigé
**Vrai.** Une diagonale bien choisie découpe un quadrilatère non croisé en deux triangles, donc $\widehat A+\widehat B+\widehat C+\widehat D=360°$. Avec $\widehat A=\widehat C$ et $\widehat B=\widehat D$, on obtient $\widehat A+\widehat B=180°$ et $\widehat A+\widehat D=180°$.

Aucun angle n'est rentrant : si $\widehat A\geq 180°$, alors $\widehat A+\widehat C\geq 360°$ et la somme dépasserait $360°$. De même pour $B$. Le quadrilatère est donc convexe : $C$ et $D$ sont du même côté de $(AB)$, et $B$ et $C$ du même côté de $(AD)$.

Les droites $(AD)$ et $(BC)$, coupées par la sécante $(AB)$, forment les angles internes du même côté $\widehat A$ et $\widehat B$, supplémentaires : elles sont parallèles. De même, $(AB)$ et $(DC)$ coupées par $(AD)$ forment $\widehat A$ et $\widehat D$ supplémentaires : elles sont parallèles. Un quadrilatère dont les côtés opposés sont parallèles est un parallélogramme.

## Erreurs fréquentes
- Oublier de justifier la convexité, nécessaire pour parler d'angles internes du même côté.
- Démontrer la réciproque (les angles opposés d'un parallélogramme sont égaux) au lieu de l'énoncé.
