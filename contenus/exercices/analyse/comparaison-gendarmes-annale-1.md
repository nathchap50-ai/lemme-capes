---
id: comparaison-gendarmes-annale-1
type: annale-question
titre: "Une somme de petits termes"
notions: [comparaison-gendarmes, suites-arithmetiques-geometriques]
geste: verifier-hypotheses
difficulte: 1
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques 2026, voie bac+5, première épreuve écrite, problème 1 (vrai-faux), question 7"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
page: 5
---

## Énoncé
*Question inspirée du sujet cité en source, réécrite.*

Pour $n \in \mathbb{N}^*$, on pose
$$
u_n = \frac{1}{n^2} + \frac{2}{n^2} + \cdots + \frac{n}{n^2} = \sum_{k=1}^{n} \frac{k}{n^2}.
$$

1. Un élève affirme : « chaque terme $\frac{k}{n^2}$ tend vers $0$, donc $(u_n)$ converge vers $0$ ». Vrai ou faux ? Justifie.
2. Pour $n \in \mathbb{N}^*$, on pose $v_n = \displaystyle\sum_{k=1}^{n} \frac{k}{n^3}$. Montre, sans calculer la somme, que $(v_n)$ converge vers $0$.

## Indices
1. La somme $1 + 2 + \cdots + n$ a une expression simple.
2. Le nombre de termes de la somme dépend de $n$ : la règle « somme de limites » ne s'applique qu'à un nombre fixé de suites.
3. Pour la question 2, majore chacun des $n$ termes par le plus grand d'entre eux.

## Étape clé
Comprendre que l'opération « limite d'une somme » vaut pour un nombre **fixe** de termes, pas pour une somme dont le nombre de termes croît avec $n$.

## Corrigé
**1. Faux.** On factorise $\frac{1}{n^2}$ et on utilise la somme des entiers :
$$
u_n = \frac{1}{n^2} \sum_{k=1}^{n} k = \frac{1}{n^2} \cdot \frac{n(n+1)}{2} = \frac{n+1}{2n} = \frac12 + \frac{1}{2n} \longrightarrow \frac12.
$$
L'argument de l'élève est faux : le nombre de termes, $n$, augmente avec $n$, et l'on ne peut pas appliquer la règle sur la somme de deux (ou d'un nombre fixé de) suites convergentes. Chaque terme est petit, mais il y en a de plus en plus.

**2.** Pour $1 \leq k \leq n$, $0 < \frac{k}{n^3} \leq \frac{n}{n^3} = \frac{1}{n^2}$. En sommant ces $n$ inégalités,
$$
0 < v_n \leq n \times \frac{1}{n^2} = \frac1n.
$$
Comme $\frac1n \to 0$, le théorème des gendarmes donne $v_n \to 0$. (Contrôle : $v_n = \frac{n+1}{2n^2}$.)

## Erreurs fréquentes
- Répondre « vrai » en appliquant terme à terme la règle de la somme.
- Écrire la somme des entiers avec une erreur d'indice, par exemple $\frac{n(n-1)}{2}$.
- Majorer chaque terme sans compter combien de termes on additionne.
