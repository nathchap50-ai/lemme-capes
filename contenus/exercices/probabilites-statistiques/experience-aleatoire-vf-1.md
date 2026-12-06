---
id: experience-aleatoire-vf-1
type: vrai-faux
titre: "Système complet et événements contraires"
notions: [experience-aleatoire]
geste: rappeler
difficulte: 1
duree: 6
profils: []
confusions: [incompatibles-et-contraires]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $(A_1,A_2,A_3)$ est un système complet d'événements, alors $A_1$ et $A_2\cup A_3$ sont deux événements contraires.

## Indices
1. Deux événements $C$ et $D$ sont contraires si $C\cap D=\varnothing$ et $C\cup D=\Omega$.
2. Calcule $A_1\cap(A_2\cup A_3)$ par distributivité.

## Étape clé
Vérifier les **deux** conditions : incompatibilité et réunion égale à $\Omega$.

## Corrigé
**Vrai.** Par définition d'un système complet, $A_1$, $A_2$, $A_3$ sont deux à deux incompatibles et $A_1\cup A_2\cup A_3=\Omega$. D'une part
$$
A_1\cap(A_2\cup A_3)=(A_1\cap A_2)\cup(A_1\cap A_3)=\varnothing\cup\varnothing=\varnothing ;
$$
d'autre part $A_1\cup(A_2\cup A_3)=\Omega$. Donc $A_2\cup A_3=\Omega\setminus A_1=\overline{A_1}$.

## Erreurs fréquentes
- Vérifier seulement l'incompatibilité : deux événements incompatibles ne sont pas forcément contraires.
