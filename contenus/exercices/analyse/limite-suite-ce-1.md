---
id: limite-suite-ce-1
type: contre-exemple
titre: "Tendre vers 0 sans décroître"
notions: [limite-suite]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève affirme : « une suite de réels strictement positifs qui tend vers $0$ est décroissante, au moins à partir d'un certain rang ».

Donne une suite $(u_n)_{n\geq 1}$ de réels strictement positifs, de limite $0$, qui n'est décroissante à partir d'aucun rang. Vérifie toutes les propriétés.

## Indices
1. Il suffit que la suite remonte une fois sur deux.
2. Fais osciller le numérateur : essaie $u_n = \frac{a_n}{n}$ avec $a_n$ qui alterne entre deux valeurs positives.
3. Essaie $a_n = 2 + (-1)^n$, qui vaut $1$ ou $3$.

## Étape clé
Montrer que la suite remonte **infiniment souvent**, et pas seulement une fois : c'est ce qui contredit « décroissante à partir d'un certain rang ».

## Corrigé
Soit $u_n = \dfrac{2 + (-1)^n}{n}$ pour $n \geq 1$.

**Positivité.** $2 + (-1)^n \in \{1, 3\}$, donc $u_n > 0$.

**Limite.** Pour tout $n \geq 1$, $0 < u_n \leq \frac3n$. Soit $\varepsilon > 0$ et $N$ un entier tel que $N \geq \frac3\varepsilon$ (propriété d'Archimède). Pour tout $n \geq N$, $|u_n - 0| = u_n \leq \frac3n \leq \frac3N \leq \varepsilon$ : donc $u_n \to 0$, par la seule définition.

**Pas de décroissance à partir d'un rang.** Pour tout $k \geq 1$, $u_{2k+1} = \frac{1}{2k+1}$ et $u_{2k+2} = \frac{3}{2k+2}$. Or
$$
\frac{3}{2k+2} > \frac{1}{2k+1} \iff 3(2k+1) > 2k+2 \iff 4k + 1 > 0,
$$
ce qui est vrai. Donc $u_{2k+2} > u_{2k+1}$ pour tout $k \geq 1$. Pour tout rang $N$, en choisissant $k$ avec $2k+1 \geq N$, on trouve deux termes consécutifs d'indice au moins $N$ tels que $u_{2k+2} > u_{2k+1}$ : la suite n'est décroissante à partir d'aucun rang.

Premiers termes : $u_1 = 1$, $u_2 = \frac32$, $u_3 = \frac13$, $u_4 = \frac34$, $u_5 = \frac15$.

## Erreurs fréquentes
- Proposer $\frac{(-1)^n}{n}$ : elle n'est pas à termes positifs.
- Proposer une suite qui remonte une seule fois (par exemple $u_1 = 1$, $u_2 = 2$, puis $u_n = \frac1n$) : elle est décroissante à partir du rang $2$.
- Oublier de démontrer la limite.
