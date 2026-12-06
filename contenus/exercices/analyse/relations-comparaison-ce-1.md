---
id: relations-comparaison-ce-1
type: contre-exemple
titre: "Deux suites qu'on ne peut pas comparer"
notions: [relations-comparaison]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Trouve deux suites $(u_n)_{n \geq 1}$ et $(v_n)_{n \geq 1}$ de réels strictement positifs telles que l'on n'ait **ni** $u_n = O(v_n)$, **ni** $v_n = O(u_n)$.

Quelle conséquence pour la phrase « deux suites sont toujours comparables : l'une domine l'autre » ?

## Indices
1. Pour des termes strictement positifs, $u_n = O(v_n)$ signifie que $\left(\frac{u_n}{v_n}\right)$ est bornée.
2. Il faut donc que $\frac{u_n}{v_n}$ ne soit ni majorée, ni minorée par un réel strictement positif.
3. Prends $v_n = 1$ et une suite $(u_n)$ qui alterne entre de très grandes et de très petites valeurs.

## Étape clé
Construire un quotient $\frac{u_n}{v_n}$ qui prend des valeurs arbitrairement grandes **et** des valeurs arbitrairement proches de $0$.

## Corrigé
Posons, pour $n \geq 1$, $u_n = n^{(-1)^n}$ et $v_n = 1$. Ainsi $u_n = n$ si $n$ est pair et $u_n = \frac1n$ si $n$ est impair. Les deux suites sont à termes strictement positifs, donc les relations de domination se lisent sur les quotients.

- $\frac{u_n}{v_n} = u_n$ et $u_{2p} = 2p$ : la suite $\left(\frac{u_n}{v_n}\right)$ n'est pas bornée, donc on n'a pas $u_n = O(v_n)$.
- $\frac{v_n}{u_n} = \frac{1}{u_n}$ et $\frac{1}{u_{2p+1}} = 2p + 1$ : la suite $\left(\frac{v_n}{u_n}\right)$ n'est pas bornée, donc on n'a pas $v_n = O(u_n)$.

La relation de domination n'est donc pas un ordre total sur les suites : la phrase proposée est fausse. Ce phénomène vient d'une oscillation ; pour des suites usuelles monotones comme $n^\alpha$, $(\ln n)^\beta$, $e^{\gamma n}$, la comparaison se fait toujours.

## Erreurs fréquentes
- Proposer $u_n = (-1)^n$ et $v_n = 1$ : ici $u_n = O(v_n)$ et $v_n = O(u_n)$, les deux quotients étant bornés par $1$.
- Oublier de vérifier l'une des deux non-dominations.
