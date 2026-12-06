---
id: suites-recurrentes-critique-1
type: critique
titre: "Une suite croissante qui « converge » vers 1"
notions: [suites-recurrentes]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [passage-limite-sans-convergence]
ligne_fautive: 4
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques (bac+3), épreuve d'admissibilité 2, partie 1, exercice 3 (situation analogue, réécrite)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19734/download
page: 3
---

## Énoncé
On considère la suite définie par $u_0 = 2$ et $u_{n+1} = 3u_n - 2$ pour tout $n \in \mathbb{N}$. Un candidat étudie sa convergence. Trouve la ligne fausse de son raisonnement, puis rédige une étude correcte.

## Raisonnement
1. Montrons par récurrence que $u_n \geq 1$ pour tout $n \in \mathbb{N}$ : on a $u_0 = 2 \geq 1$.
2. Si $u_n \geq 1$ pour un entier $n$, alors $u_{n+1} = 3u_n - 2 \geq 3 - 2 = 1$. Donc $u_n \geq 1$ pour tout $n$.
3. Pour tout $n$, $u_{n+1} - u_n = 2u_n - 2 \geq 0$, donc $(u_n)$ est croissante.
4. Une suite croissante converge ; on note $\ell$ sa limite.
5. Par continuité de $x \mapsto 3x - 2$ en $\ell$, on a $\ell = 3\ell - 2$, donc $\ell = 1$.
6. La suite $(u_n)$ converge vers $1$.

## Indices
1. Une suite croissante converge-t-elle toujours ?
2. La conclusion est-elle compatible avec $u_0 = 2$ et la croissance de la suite ?
3. Étudie la suite $(u_n - 1)$.

## Étape clé
Le théorème de la limite monotone exige une suite croissante **et majorée**.

## Corrigé
**La ligne 4 est fausse.** Une suite croissante converge si elle est majorée ; sinon elle tend vers $+\infty$. Aucune majoration n'a été établie. Les lignes 1 à 3 sont correctes, et les lignes 5 et 6 ne valent que si la suite converge.

D'ailleurs la conclusion est absurde : la suite est croissante, donc $u_n \geq u_0 = 2$ pour tout $n$, et une limite éventuelle vérifierait $\ell \geq 2$, ce qui exclut $\ell = 1$.

**Étude correcte.** Posons $w_n = u_n - 1$. Alors $w_{n+1} = 3u_n - 2 - 1 = 3(u_n - 1) = 3w_n$, donc $(w_n)$ est géométrique de raison $3$ et $w_n = 3^n w_0 = 3^n$. Ainsi $u_n = 1 + 3^n$, et comme $3^n \to +\infty$, la suite $(u_n)$ diverge vers $+\infty$.

Variante sans formule explicite : si $(u_n)$ convergeait vers $\ell$, la ligne 5 donnerait $\ell = 1$, alors que $\ell \geq 2$ par croissance ; contradiction. La suite, croissante et non convergente, n'est donc pas majorée et tend vers $+\infty$.

## Erreurs fréquentes
- Repérer la faute à la ligne 5 (« on ne peut pas utiliser la continuité ») : la continuité est bien là, c'est la convergence qui manque.
- Corriger en « montrant » une majoration qui n'existe pas.
- Ne pas voir que la suite est arithmético-géométrique et admet une forme explicite, ce que le jury regrette dans son rapport 2026.
