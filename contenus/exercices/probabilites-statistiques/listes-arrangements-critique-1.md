---
id: listes-arrangements-critique-1
type: critique
titre: "Placer des invités sur des chaises"
notions: [listes-arrangements]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [avec-ou-sans-remise]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
On veut placer $4$ invités sur $6$ chaises numérotées, au plus un invité par chaise. Un élève rédige le raisonnement ci-dessous. Trouve la ligne fautive et corrige.

## Raisonnement
1. On place les invités l'un après l'autre, dans l'ordre alphabétique.
2. Chaque invité a $6$ chaises possibles.
3. Par le principe multiplicatif, il y a $6^4=1296$ placements.

## Indices
1. Combien de chaises restent libres quand on place le deuxième invité ?
2. Un placement est une application des invités vers les chaises : quelle propriété doit-elle avoir ?

## Étape clé
Traduire « au plus un invité par chaise » : l'application qui associe à chaque invité sa chaise doit être injective.

## Corrigé
**La ligne 2 est fausse.** Le premier invité a $6$ chaises possibles, mais le deuxième n'en a plus que $5$ (une est occupée), le troisième $4$, le quatrième $3$. Le nombre de choix à chaque étape ne dépend pas des choix précédents, donc le principe multiplicatif s'applique et donne
$$
6\times 5\times 4\times 3=A_6^4=360 \text{ placements.}
$$
Le nombre $6^4$ compte toutes les applications des $4$ invités vers les $6$ chaises, y compris celles qui assoient deux invités sur la même chaise.

## Erreurs fréquentes
- Répondre $\binom64=15$ : on choisirait les chaises occupées sans dire qui s'assoit où. Il faut ensuite multiplier par $4!$ les façons de répartir les invités : $15\times 24=360$.
