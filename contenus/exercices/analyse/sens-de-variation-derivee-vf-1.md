---
id: sens-de-variation-derivee-vf-1
type: vrai-faux
titre: "Dérivée positive sur l'ouvert, comparaison aux bornes"
notions: [sens-de-variation-derivee]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Soit $f$ continue sur $[0,1]$ et dérivable sur $]0,1[$, avec $f'(x) > 0$ pour tout $x \in \,]0,1[$. Alors $f(0) < f(1)$.

## Indices
1. La dérivabilité en $0$ et en $1$ n'est pas supposée : est-ce gênant ?
2. Quel théorème relie $f(1) - f(0)$ à une valeur de $f'$ ?

## Étape clé
Remarquer que l'égalité des accroissements finis demande exactement ces hypothèses : continuité sur le segment, dérivabilité sur l'ouvert.

## Corrigé
**Vrai.** La fonction $f$ est continue sur $[0,1]$ et dérivable sur $]0,1[$ : l'égalité des accroissements finis donne $c \in \,]0,1[$ tel que $f(1) - f(0) = f'(c)(1 - 0) = f'(c) > 0$. Donc $f(0) < f(1)$.

Plus généralement, $f$ est strictement croissante sur $[0,1]$ (même argument entre deux points $x < y$ de $[0,1]$). L'hypothèse de continuité aux bornes est indispensable : la fonction valant $1$ en $0$ et $x$ sur $]0,1]$ a une dérivée égale à $1$ sur $]0,1[$, et $f(0) = 1 = f(1)$.

## Erreurs fréquentes
- Répondre « faux » parce que $f$ n'est pas supposée dérivable en $0$ et $1$.
- Justifier par « $f' > 0$ donc $f$ croissante » sans préciser sur quel intervalle ni pourquoi les bornes sont incluses.
