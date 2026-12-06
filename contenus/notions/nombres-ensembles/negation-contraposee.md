---
id: negation-contraposee
titre: "Négation, contraposée et réciproque"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[quantificateurs]]"]
ouvre_sur: ["[[types-de-raisonnement]]"]
voir_aussi: ["[[logique-connecteurs]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soient $P$ et $Q$ deux assertions et l'implication $P \Rightarrow Q$.

- Sa **réciproque** est $Q \Rightarrow P$. Elle n'a aucun lien logique avec l'implication de départ : l'une peut être vraie et l'autre fausse.
- Sa **contraposée** est $(\text{non}\,Q) \Rightarrow (\text{non}\,P)$. Elle est **équivalente** à $P \Rightarrow Q$ : les deux s'écrivent $(\text{non}\,P)$ ou $Q$.
- Sa **négation** est « $P$ et $(\text{non}\,Q)$ ». Ce n'est pas une implication.

Pour un énoncé quantifié $\forall x \in E,\ (P(x) \Rightarrow Q(x))$ :

- la contraposée est $\forall x \in E,\ (\text{non}\,Q(x) \Rightarrow \text{non}\,P(x))$ ;
- la négation est $\exists x \in E,\ (P(x) \text{ et } \text{non}\,Q(x))$ : on la prouve en exhibant un **contre-exemple**.

Les règles de négation des connecteurs et des quantificateurs sont dans [[logique-connecteurs]] et [[quantificateurs]].

Au lycée, réciproque et contraposée sont nommées dès la seconde, à propos de propriétés géométriques (Pythagore, Thalès) et de propriétés simples sur les nombres.

## Exemples et contre-exemples

- « Si $n$ est un entier pair, alors $n^2$ est pair ». Contraposée : « si $n^2$ est impair, alors $n$ est impair ». Réciproque : « si $n^2$ est pair, alors $n$ est pair » ; elle est vraie aussi, mais se démontre à part (par contraposée : $n$ impair donne $n^2$ impair).
- « Si $z$ et $z'$ sont réels, alors $zz'$ est réel ». La contraposée est « si $zz'$ n'est pas réel, alors $z$ **ou** $z'$ n'est pas réel ». La réciproque est fausse : $z = z' = i$ donne $zz' = -1$.

## Erreurs classiques

- Confondre contraposée et réciproque : le rapport du jury 2026 (bac+5) le signale comme attendu non maîtrisé.
- Nier « $z$ et $z'$ sont réels » en « $z$ et $z'$ ne sont pas réels » au lieu de « $z$ n'est pas réel ou $z'$ n'est pas réel » (vrai-faux n° 21 de l'épreuve 1, bac+5, 2026).
- Écrire la négation d'une implication sous forme d'implication (« si $P$ alors non $Q$ »).
- Croire qu'un exemple démontre un énoncé universel ; seul un contre-exemple suffit, et seulement pour réfuter.

## À l'oral

Bac+5 : leçon 42 (types de raisonnement). Le jury 2026 indique que réciproque, contraposée et négation sont trop souvent mal écrites lors de l'entretien, quelle que soit la leçon.
