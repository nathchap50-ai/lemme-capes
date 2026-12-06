---
id: petit-theoreme-fermat-critique-1
type: critique
titre: "Fermat pour tout module ?"
notions: [petit-theoreme-fermat]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [fermat-sans-hypothese]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat croit démontrer : « pour tout entier $n \geq 2$ et tout $a \in \mathbb{N}$, $a^n \equiv a \pmod n$ ». Trouve la ligne fautive et un contre-exemple à l'énoncé.

## Raisonnement
1. Soit $n \geq 2$ et $a \in \mathbb{N}$. Par la formule du binôme, $(a + 1)^n = a^n + \sum_{k=1}^{n-1} \binom{n}{k} a^k + 1$.
2. Pour $1 \leq k \leq n - 1$, $n$ divise $\binom{n}{k}$.
3. Donc $(a + 1)^n \equiv a^n + 1 \pmod n$.
4. Par récurrence sur $a$ (avec $0^n = 0$), on obtient $a^n \equiv a \pmod n$ pour tout $a \in \mathbb{N}$.

## Indices
1. Teste l'énoncé avec $n = 4$ et $a = 2$.
2. Calcule $\binom{4}{2}$.
3. Dans la preuve de Fermat, quelle hypothèse sur $n$ sert à justifier la ligne 2 ?

## Étape clé
La divisibilité $p \mid \binom{p}{k}$ utilise le lemme de Gauss avec $p$ premier : $p \mid k\binom{p}{k}$ et $\operatorname{pgcd}(p, k) = 1$.

## Corrigé
**L'énoncé est faux** : pour $n = 4$ et $a = 2$, $2^4 = 16 \equiv 0 \pmod 4$, alors que $2 \not\equiv 0$.

**La ligne 2 est fausse** pour $n$ non premier : $\binom{4}{2} = 6$ n'est pas divisible par $4$.

Pour $n = p$ premier, elle est juste : $k\binom{p}{k} = p\binom{p-1}{k-1}$, donc $p \mid k\binom{p}{k}$ ; comme $1 \leq k \leq p - 1$, $\operatorname{pgcd}(p, k) = 1$ et Gauss donne $p \mid \binom{p}{k}$. Les lignes 3 et 4 démontrent alors le petit théorème de Fermat. La preuve n'utilise la primalité qu'en ligne 2.
