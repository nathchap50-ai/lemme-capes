---
id: borne-superieure-vf-1
type: vrai-faux
titre: "Suite strictement croissante vers la borne supérieure"
notions: [borne-superieure]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [sup-egal-max]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $A$ est une partie non vide et majorée de $\mathbb{R}$, il existe une suite **strictement croissante** d'éléments de $A$ qui converge vers $\sup A$.

## Indices
1. La caractérisation séquentielle fournit une suite d'éléments de $A$ qui tend vers $\sup A$. Est-elle forcément strictement croissante ?
2. Que se passe-t-il si $A$ n'a qu'un élément ?
3. Plus généralement, regarde le cas où $\sup A \in A$.

## Étape clé
Distinguer le cas où la borne supérieure est atteinte : une suite strictement croissante d'éléments de $A$ doit alors prendre des valeurs distinctes inférieures au maximum.

## Corrigé
**Faux.** Prenons $A = \{0\}$ : non vide, majorée, de borne supérieure $0$. Une suite d'éléments de $A$ est constante égale à $0$ ; elle n'est pas strictement croissante.

Le résultat est vrai lorsque $\sup A \notin A$. Notons $M = \sup A$ et construisons $(a_n)$ par récurrence : on choisit $a_0 \in A$, puis, $a_n$ étant construit avec $a_n < M$, on pose $\varepsilon = \min\left(M - a_n, \frac{1}{n + 1}\right) > 0$ et on choisit $a_{n+1} \in A$ tel que $M - \varepsilon < a_{n+1}$. Alors $a_{n+1} > a_n$, $a_{n+1} < M$ (car $M \notin A$) et $M - \frac{1}{n + 1} < a_{n+1} \leq M$, donc $a_n \to M$.

## Erreurs fréquentes
- Citer la caractérisation séquentielle et en déduire la stricte croissance, qu'elle ne donne pas.
- Oublier le cas où la borne supérieure est un maximum.
