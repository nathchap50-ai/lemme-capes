---
id: limite-suite-annale-1
type: annale-question
titre: "Trois vrai-faux sur les limites de suites"
notions: [limite-suite]
geste: verifier-hypotheses
difficulte: 1
duree: 20
profils: []
confusions: [suite-alternee-sans-limite-finie, geometrique-toujours-limite]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques 2025, première épreuve écrite, problème vrai-faux, questions 9 à 11 (analyse réelle)"
session: 2025
url: https://www.devenirenseignant.gouv.fr/media/16306/download
page: 2
---

## Énoncé
*Questions inspirées du sujet cité en source, réécrites.* Pour chaque assertion, dis si elle est vraie ou fausse et justifie.

1. Soit $(a_n)$ définie par $a_0 = 2$ et $a_{n+1} = -3a_n$ pour tout $n\in\mathbb{N}$. Assertion : $(a_n)$ tend vers $+\infty$.
2. Pour $n \in \mathbb{N}^*$, $b_n = \frac{(-1)^n}{n} + 2$. Assertion : $(b_n)$ n'admet pas de limite.
3. Soit $(c_n)$ une suite réelle qui converge vers un réel $\ell > 0$. Assertion : il existe un rang à partir duquel tous les termes $c_n$ sont strictement positifs.

## Indices
1. Pour 1, écris $a_n$ en fonction de $n$ et regarde le signe des termes.
2. Pour 2, ne te laisse pas impressionner par le $(-1)^n$ : quelle est la taille de $\frac{(-1)^n}{n}$ ?
3. Pour 3, applique la définition de la convergence avec un $\varepsilon$ bien choisi.

## Étape clé
Question 3 : choisir $\varepsilon = \frac\ell2$, qui est strictement positif parce que $\ell > 0$.

## Corrigé
**1. Faux.** $(a_n)$ est géométrique de raison $-3$ : $a_n = 2(-3)^n$. Pour tout $k$, $a_{2k+1} = -6 \times 9^k < 0$. Si $a_n \to +\infty$, il existerait $N$ tel que $a_n \geq 0$ pour tout $n \geq N$ ; c'est faux pour tout indice impair $n \geq N$. (La suite n'a d'ailleurs aucune limite, car sa raison est inférieure ou égale à $-1$.)

**2. Faux.** Pour tout $n \geq 1$, $|b_n - 2| = \frac1n$, et $\frac1n \to 0$, donc $b_n \to 2$. Le facteur $(-1)^n$ fait osciller les termes autour de $2$, de part et d'autre, avec une amplitude qui tend vers $0$.

**3. Vrai.** Posons $\varepsilon = \frac\ell2 > 0$. Par définition, il existe $N$ tel que pour tout $n \geq N$, $|c_n - \ell| \leq \frac\ell2$, donc $c_n \geq \ell - \frac\ell2 = \frac\ell2 > 0$.

## Erreurs fréquentes
- Question 1 : conclure « vrai » parce que $|a_n| \to +\infty$.
- Question 2 : croire que l'alternance de signe empêche toute limite (erreur relevée par le jury 2025 sur une question voisine).
- Question 3 : choisir $\varepsilon = \ell$, qui ne donne que $c_n \geq 0$.
