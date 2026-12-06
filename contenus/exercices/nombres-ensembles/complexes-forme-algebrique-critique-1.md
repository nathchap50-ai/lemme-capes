---
id: complexes-forme-algebrique-critique-1
type: critique
titre: "Une preuve que −1 = 1"
notions: [complexes-forme-algebrique]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [racine-produit-negatifs]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Le raisonnement suivant aboutit à $-1 = 1$. Trouve la ligne fautive et explique pourquoi.

## Raisonnement
1. Par définition, $i^2 = -1$.
2. Notons $\sqrt{-1}$ le nombre $i$.
3. Alors $i^2 = \sqrt{-1} \times \sqrt{-1}$.
4. Or $\sqrt{-1} \times \sqrt{-1} = \sqrt{(-1) \times (-1)}$.
5. Donc $i^2 = \sqrt{1} = 1$, et $-1 = 1$.

## Indices
1. La ligne 2 est une simple notation : elle ne crée pas d'erreur à elle seule.
2. Pour quels réels $a$, $b$ la règle $\sqrt{a}\sqrt{b} = \sqrt{ab}$ a-t-elle été démontrée ?
3. Rappelle comment on la démontre : il faut que $\sqrt{a}\sqrt{b}$ soit positif.

## Étape clé
Identifier le domaine de validité de la règle $\sqrt{a}\sqrt{b} = \sqrt{ab}$ : $a \geq 0$ et $b \geq 0$.

## Corrigé
**La ligne 4 est fausse.** La règle $\sqrt{a}\sqrt{b} = \sqrt{ab}$ est démontrée pour des réels $a, b \geq 0$ : $\sqrt{a}\sqrt{b}$ est alors un réel positif de carré $ab$, donc c'est $\sqrt{ab}$. Pour $a = b = -1$, le « nombre » $\sqrt{-1}\sqrt{-1}$ vaut $i^2 = -1$, qui n'est pas positif : il ne peut pas être égal à $\sqrt{1} = 1$.

La ligne 2 n'est qu'une notation, mais elle est dangereuse parce qu'elle invite à utiliser les règles de calcul des racines carrées réelles. C'est pourquoi on réserve la notation $\sqrt{\cdot}$ aux réels positifs et l'on parle, dans $\mathbb{C}$, d'**une** racine carrée : $-1$ en a deux, $i$ et $-i$.

## Erreurs fréquentes
- Accuser la ligne 1 ou la ligne 5, qui sont correctes compte tenu des précédentes.
- Répondre « $i$ n'existe pas » : $\mathbb{C}$ est bien construit, c'est la règle de calcul qui est mal employée.
