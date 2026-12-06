---
id: bases-dimension-calcul-1
type: calcul
titre: "Polynômes qui s'annulent en 1 et en −1"
notions: [bases-dimension]
geste: appliquer
difficulte: 1
duree: 12
profils: []
confusions: []
reponse: '2'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $F=\{P\in\mathbb{R}_3[X],\ P(1)=P(-1)=0\}$. Montre que $F$ est un sous-espace de $\mathbb{R}_3[X]$, donnes-en une base et sa dimension.

## Indices
1. $F$ est l'intersection des noyaux de deux applications linéaires.
2. Si $P(1)=P(-1)=0$, par quel polynôme $P$ est-il divisible ?
3. Écris $P=(X^2-1)Q$ : quel est le degré de $Q$ ?

## Étape clé
Traduire les deux annulations en une factorisation : $P\in F\iff P=(X^2-1)Q$ avec $Q\in\mathbb{R}_1[X]$.

## Corrigé
Les applications $P\mapsto P(1)$ et $P\mapsto P(-1)$ sont linéaires ; $F$ est l'intersection de leurs noyaux, donc un sous-espace de $\mathbb{R}_3[X]$.

Si $P\in F$, alors $1$ et $-1$ sont racines de $P$, donc $(X-1)(X+1)=X^2-1$ divise $P$ : $P=(X^2-1)Q$, et $\deg Q\leq 1$ (si $P\neq 0$). Réciproquement tout polynôme $(X^2-1)Q$ avec $Q\in\mathbb{R}_1[X]$ est dans $F$. Ainsi
$$
F=\{(X^2-1)(aX+b),\ a,b\in\mathbb{R}\}=\operatorname{Vect}\big(X^2-1,\ X(X^2-1)\big).
$$
Ces deux polynômes sont non nuls et de degrés distincts ($2$ et $3$), donc libres. C'est une base de $F$, et $\dim F=2$.

**Contrôle.** $F$ est l'intersection de deux hyperplans distincts de $\mathbb{R}_3[X]$ (dimension $4$) : on trouve bien $4-2=2$.

## Erreurs fréquentes
- Donner la base $(X-1,X+1)$ : ces polynômes ne sont pas dans $F$.
- Oublier de justifier la liberté de la famille trouvée.
