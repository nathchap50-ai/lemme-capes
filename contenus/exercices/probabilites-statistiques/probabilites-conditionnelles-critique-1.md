---
id: probabilites-conditionnelles-critique-1
type: critique
titre: "Deux enfants dont au moins une fille"
notions: [probabilites-conditionnelles]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [univers-non-equiprobable]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
On modélise une famille de deux enfants par l'univers $\{FF,FG,GF,GG\}$ (aîné puis cadet) muni de l'équiprobabilité. On sait que la famille a au moins une fille. Un élève calcule la probabilité que les deux enfants soient des filles. Trouve la ligne fautive.

## Raisonnement
1. Soit $A$ = « deux filles » $=\{FF\}$ et $B$ = « au moins une fille » $=\{FF,FG,GF\}$.
2. On cherche $P_B(A)$.
3. Sachant qu'il y a au moins une fille, il reste à savoir si l'autre enfant est une fille ou un garçon, ce qui fait deux cas équiprobables.
4. Donc $P_B(A)=\frac12$.

## Indices
1. Calcule $P_B(A)$ directement par la définition.
2. « L'autre enfant » : de quel enfant parle-t-on, si la famille a deux filles ?

## Étape clé
Revenir à la définition $P_B(A)=\frac{P(A\cap B)}{P(B)}$ plutôt qu'à une intuition sur « l'autre enfant ».

## Corrigé
**La ligne 3 est fausse.** « L'autre enfant » n'est pas défini : l'information « au moins une fille » ne désigne pas un enfant précis. Sous $B$, il reste trois issues équiprobables, $FF$, $FG$, $GF$, et une seule réalise $A$. Par définition,
$$
P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{P(\{FF\})}{P(\{FF,FG,GF\})}=\frac{1/4}{3/4}=\frac13.
$$
Le raisonnement de l'élève serait juste avec une autre information : « l'aînée est une fille ». Avec $C=\{FF,FG\}$, on trouve bien $P_C(A)=\frac{1/4}{1/2}=\frac12$.

## Erreurs fréquentes
- Confondre « au moins un enfant est une fille » et « un enfant désigné est une fille » : ce sont deux événements différents, de probabilités $\frac34$ et $\frac12$.
