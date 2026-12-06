---
id: proportionnalite-vf-1
type: vrai-faux
titre: "Une fonction affine qui double une fois"
notions: [proportionnalite]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [affine-donc-proportionnel]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : x \mapsto ax + b$ une fonction affine. Vrai ou faux : s'il existe un réel $x_0$ tel que $f(2x_0) = 2f(x_0)$, alors $f$ est linéaire (c'est-à-dire $b = 0$).

## Indices
1. Écris $f(2x_0)$ et $2f(x_0)$ en fonction de $a$, $b$, $x_0$.
2. Simplifie l'égalité.
3. Le réel $x_0$ intervient-il dans la conclusion ?

## Étape clé
Le calcul $2ax_0 + b = 2ax_0 + 2b$, qui ne dépend pas de $x_0$.

## Corrigé
**Vrai.** $f(2x_0) = 2ax_0 + b$ et $2f(x_0) = 2ax_0 + 2b$. L'égalité équivaut à $b = 2b$, soit $b = 0$ : $f$ est linéaire, quel que soit $x_0$ (même $x_0 = 0$, puisque $f(0) = 2f(0)$ donne aussi $b = 0$).

Une seule vérification de la linéarité multiplicative (avec le facteur $2$) suffit donc à reconnaître la proportionnalité **parmi les fonctions affines**. Pour une fonction quelconque, ce serait faux : $x \mapsto x^2$ vérifie $f(2 \times 0) = 2f(0)$ sans être linéaire.

## Erreurs fréquentes
- Répondre « faux » en pensant qu'une seule valeur ne suffit jamais : ici l'hypothèse « $f$ affine » fait tout le travail.
- Oublier de préciser que le raisonnement suppose $f$ affine.
