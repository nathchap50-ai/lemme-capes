---
notions: [suites-generalites]
origine: lemme
relecture: a-relire
---

## Définir « la suite $(u_n)$ est croissante » {#croissante}
Pour tout $n\in\mathbb{N}$, $u_{n+1} \geq u_n$. Par récurrence, on en déduit $u_n \leq u_p$ pour tous $n \leq p$.

## Définir « la suite $(u_n)$ est majorée » {#majoree}
Il existe $M \in \mathbb{R}$ tel que pour tout $n\in\mathbb{N}$, $u_n \leq M$. Le réel $M$ ne dépend pas de $n$.

## Caractériser une suite bornée avec une valeur absolue {#bornee-valeur-absolue}
$(u_n)$ est bornée si et seulement s'il existe $M \geq 0$ tel que pour tout $n$, $|u_n| \leq M$.

## Quand peut-on étudier la monotonie en comparant $\frac{u_{n+1}}{u_n}$ à $1$ ? {#quotient}
Quand tous les termes sont strictement positifs. Contre-exemple sinon : $u_n = -2^n$ a un quotient égal à $2$ et elle est strictement décroissante.

## Si $u_n = f(n)$ avec $f$ croissante sur $[0,+\infty[$, que dire de $(u_n)$ ? Et la réciproque ? {#fonction-associee}
$(u_n)$ est croissante. La réciproque est fausse : $f(x) = \sin(\pi x)$ n'est pas monotone et pourtant $f(n) = 0$ pour tout $n$.

## Écrire la négation de « $(u_n)$ est croissante » {#negation-croissante}
Il existe $n \in \mathbb{N}$ tel que $u_{n+1} < u_n$. Ce n'est pas « $(u_n)$ est décroissante » : $(-1)^n$ n'est ni l'une ni l'autre.

## Écrire la négation de « $(u_n)$ est majorée » {#negation-majoree}
Pour tout $M \in \mathbb{R}$, il existe $n \in \mathbb{N}$ tel que $u_n > M$.

## Une suite croissante est-elle forcément minorée ? {#croissante-minoree}
Oui, par son premier terme : $u_0 \leq u_n$ pour tout $n$.
