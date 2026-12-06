---
id: logique-connecteurs-vf-1
type: vrai-faux
titre: "Une implication dans un sens ou dans l'autre"
notions: [logique-connecteurs]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : quelles que soient les assertions $P$ et $Q$, l'assertion « $(P \Rightarrow Q)$ ou $(Q \Rightarrow P)$ » est vraie.

## Indices
1. Remplace chaque implication par sa forme « non … ou … ».
2. Dans quel cas $P \Rightarrow Q$ est-elle fausse ? Que vaut alors $Q \Rightarrow P$ ?
3. Tu peux aussi dresser une table de vérité à quatre lignes.

## Étape clé
Remarquer que $P \Rightarrow Q$ n'est fausse que si $P$ est vraie, et qu'alors $Q \Rightarrow P$ est vraie.

## Corrigé
**Vrai.** L'assertion s'écrit $(\text{non}\,P \text{ ou } Q)$ ou $(\text{non}\,Q \text{ ou } P)$, qui contient « $Q$ ou $\text{non}\,Q$ », toujours vraie.

Autrement : si $P \Rightarrow Q$ est fausse, alors $P$ est vraie, donc $Q \Rightarrow P$ est vraie (sa conclusion est vraie).

Ce résultat surprend souvent : il illustre que l'implication logique ne traduit pas un lien de cause. Par exemple, pour un réel $x$, « $(x > 0 \Rightarrow x > 1)$ ou $(x > 1 \Rightarrow x > 0)$ » est vraie, grâce à la seconde implication.

## Erreurs fréquentes
- Chercher un contre-exemple où $P$ et $Q$ « n'ont rien à voir » : la valeur de vérité ne dépend que des valeurs de $P$ et $Q$.
- Confondre avec « $P \Leftrightarrow Q$ », qui n'est pas toujours vraie.
