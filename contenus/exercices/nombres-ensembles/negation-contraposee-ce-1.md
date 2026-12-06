---
id: negation-contraposee-ce-1
type: contre-exemple
titre: "Réfuter une implication universelle"
notions: [negation-contraposee]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
On considère l'assertion : « pour toute fonction $f : \mathbb{R} \to \mathbb{R}$, si $f$ est croissante sur $\mathbb{R}$, alors $f$ est continue sur $\mathbb{R}$ ». Écris sa négation, puis donne un contre-exemple que tu vérifieras complètement.

## Indices
1. La négation commence par « il existe une fonction $f$ ».
2. Le contre-exemple doit vérifier l'hypothèse (croissante) et contredire la conclusion.
3. Pense à la partie entière.

## Étape clé
Écrire la négation sous la forme « il existe $f$ croissante et non continue », puis vérifier les deux propriétés.

## Corrigé
**Négation** : il existe une fonction $f : \mathbb{R} \to \mathbb{R}$ croissante sur $\mathbb{R}$ et non continue sur $\mathbb{R}$.

**Contre-exemple** : $f = \lfloor \cdot \rfloor$, la partie entière.

- Croissante : si $x \leq y$, alors $\lfloor x \rfloor \leq x \leq y$, donc $\lfloor x \rfloor$ est un entier inférieur ou égal à $y$, et $\lfloor x \rfloor \leq \lfloor y \rfloor$ (la partie entière de $y$ est le plus grand entier inférieur ou égal à $y$).
- Non continue en $0$ : $f(0) = 0$, mais $f\left(-\frac{1}{n}\right) = -1$ pour $n \geq 2$, alors que $-\frac{1}{n} \to 0$.

L'assertion est donc fausse.

## Erreurs fréquentes
- Donner une fonction non croissante et discontinue : elle ne vérifie pas l'hypothèse.
- Écrire la négation « si $f$ est croissante, alors $f$ n'est pas continue ».
