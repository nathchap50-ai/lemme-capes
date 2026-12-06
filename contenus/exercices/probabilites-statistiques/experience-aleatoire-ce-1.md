---
id: experience-aleatoire-ce-1
type: contre-exemple
titre: "Familles qui ne sont pas des systèmes complets"
notions: [experience-aleatoire]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [incompatibles-et-contraires, systeme-incomplet]
origine: lemme
relecture: a-relire
---

## Énoncé
On lance un dé à six faces, $\Omega=\llbracket 1,6\rrbracket$. Donne :

1. trois événements non vides, deux à deux incompatibles, qui ne forment pas un système complet ;
2. trois événements dont la réunion est $\Omega$ et qui ne forment pas un système complet.

## Indices
1. Pour la question 1, il suffit que la réunion ne recouvre pas tout $\Omega$.
2. Pour la question 2, fais se chevaucher deux des événements.

## Étape clé
Un système complet exige deux conditions indépendantes l'une de l'autre : chaque question en fait échouer une seule.

## Corrigé
**1.** $A_1=\{1\}$, $A_2=\{2\}$, $A_3=\{3\}$ sont non vides et deux à deux incompatibles, mais $A_1\cup A_2\cup A_3=\{1,2,3\}\neq\Omega$ : l'issue $6$ n'est dans aucun d'eux.

**2.** $B_1=\{1,2,3\}$, $B_2=\{3,4,5\}$, $B_3=\{5,6\}$ ont pour réunion $\Omega$, mais $B_1\cap B_2=\{3\}\neq\varnothing$.

Conséquence : avec la famille de la question 2, la somme $P(B_1\cap C)+P(B_2\cap C)+P(B_3\cap C)$ compte deux fois les issues $3$ et $5$ ; avec celle de la question 1, elle oublie les issues $4,5,6$. Dans les deux cas, la formule des probabilités totales ne s'applique pas.

## Erreurs fréquentes
- Proposer un événement vide : la consigne exige des événements non vides, sinon l'exemple est artificiel.
