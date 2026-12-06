---
id: series-entieres-regularite-vf-1
type: vrai-faux
titre: "Somme nulle d'un seul côté de 0"
notions: [series-entieres-regularite]
geste: verifier-hypotheses
difficulte: 3
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\sum a_n x^n$ une série entière réelle de rayon $R > 0$ et $S$ sa somme sur $]-R, R[$. L'assertion suivante est-elle vraie ou fausse ? Justifie.

« Si $S(x) = 0$ pour tout $x \in \,]0, R[$, alors $a_n = 0$ pour tout $n$. »

## Indices
1. Le théorème d'unicité des coefficients demande l'égalité sur un intervalle centré en $0$ ; ici on ne l'a que d'un côté.
2. Exprime $a_n$ à l'aide de $S^{(n)}(0)$.
3. Que valent les dérivées successives de $S$ sur $]0, R[$ ? Utilise la continuité de $S^{(n)}$ en $0$.

## Étape clé
Passer de « $S^{(n)} = 0$ sur $]0, R[$ » à « $S^{(n)}(0) = 0$ » grâce à la continuité de $S^{(n)}$ en $0$.

## Corrigé
**Vrai.** La somme $S$ est de classe $C^\infty$ sur $]-R, R[$ et $a_n = \dfrac{S^{(n)}(0)}{n!}$ pour tout $n$.

Sur l'intervalle ouvert $]0, R[$, $S$ est la fonction nulle, donc toutes ses dérivées y sont nulles : $S^{(n)}(x) = 0$ pour $x \in \,]0, R[$ et tout $n \in \mathbb{N}$.

Chaque $S^{(n)}$ est continue en $0$ ; donc $S^{(n)}(0) = \lim_{x \to 0^+} S^{(n)}(x) = 0$. Ainsi $a_n = 0$ pour tout $n$, et $S$ est nulle sur tout $]-R, R[$.

Le résultat est propre aux sommes de séries entières : la fonction $f$ définie par $f(x) = 0$ si $x \geq 0$ et $f(x) = e^{-1/x^2}$ si $x < 0$ est de classe $C^\infty$ sur $\mathbb{R}$, nulle sur $]0, +\infty[$, et pourtant non nulle.

## Erreurs fréquentes
- Répondre « faux » parce que l'énoncé d'unicité vu en cours porte sur un intervalle $]-r, r[$ : il faut regarder ce que la preuve utilise réellement.
- Écrire « $S$ est nulle sur $]0,R[$ donc sur $]-R, R[$ par parité » : rien ne dit que $S$ est paire.
