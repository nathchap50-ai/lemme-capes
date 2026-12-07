---
id: formule-du-binome-vf-1
type: vrai-faux
titre: "Parties de cardinal pair et impair"
notions: [formule-du-binome]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour tout entier $n\geq 1$, un ensemble à $n$ éléments possède autant de parties de cardinal pair que de parties de cardinal impair.

## Indices
1. Le nombre de parties de cardinal $k$ est $\binom nk$. Que vaut $\sum_k(-1)^k\binom nk$ ?
2. Teste $n=1$ et $n=2$, puis vois ce qui se passe pour $n=0$.
3. Une preuve sans calcul : fixe un élément $a$ et associe à chaque partie $A$ la partie $A\,\Delta\,\{a\}$ (on ajoute $a$ s'il n'y est pas, on le retire sinon).

## Étape clé
Traduire l'énoncé par l'égalité $\sum_{k\text{ pair}}\binom nk=\sum_{k\text{ impair}}\binom nk$, c'est-à-dire $\sum_{k=0}^n(-1)^k\binom nk=0$.

## Corrigé
**Vrai.** Notons $p_n$ et $i_n$ les nombres de parties de cardinal pair et impair. Par la formule du binôme appliquée à $(-1+1)^n$,
$$
p_n-i_n=\sum_{k=0}^{n}(-1)^k\binom nk=(1-1)^n=0\quad\text{car }n\geq 1.
$$
Comme $p_n+i_n=2^n$, on obtient $p_n=i_n=2^{n-1}$.

Preuve bijective : soit $a$ un élément fixé de l'ensemble $E$. L'application $A\mapsto A\,\Delta\,\{a\}$ (on retire $a$ de $A$ s'il y est, on l'ajoute sinon) est une involution de $\mathcal{P}(E)$ (l'appliquer deux fois redonne $A$), donc une bijection, et elle change le cardinal de $\pm 1$, donc sa parité. Elle échange les parties de cardinal pair et celles de cardinal impair.

L'hypothèse $n\geq 1$ est nécessaire : pour $n=0$, l'unique partie $\varnothing$ est de cardinal pair, et $(1-1)^0=1$.

## Erreurs fréquentes
- Oublier le cas $n=0$, où la propriété est fausse (et où la preuve bijective ne marche pas, faute d'élément $a$).
