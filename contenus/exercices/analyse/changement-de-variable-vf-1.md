---
id: changement-de-variable-vf-1
type: vrai-faux
titre: "Intégrale sur une période"
notions: [changement-de-variable]
geste: rediger-preuve
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Soit $T>0$ et $f$ une fonction continue sur $\mathbb{R}$ et $T$-périodique. Pour tout réel $a$, $\displaystyle\int_a^{a+T}f(x)\,\mathrm{d}x=\int_0^Tf(x)\,\mathrm{d}x$.

## Indices
1. Découpe $\int_a^{a+T}$ par la relation de Chasles en passant par $0$ et $T$.
2. Dans $\int_T^{a+T}f(x)\,\mathrm{d}x$, pose $x=t+T$.
3. Autre méthode : dérive $a\mapsto\int_a^{a+T}f$.

## Étape clé
Le changement de variable $x=t+T$ et l'égalité $f(t+T)=f(t)$.

## Corrigé
**Vrai.** Par la relation de Chasles (valable pour des bornes dans un ordre quelconque, $f$ étant continue sur $\mathbb{R}$),

$$
\int_a^{a+T}f=\int_a^0f+\int_0^Tf+\int_T^{a+T}f .
$$

Dans le dernier terme, on applique le changement de variable $\varphi:t\mapsto t+T$, de classe $C^1$, avec $\varphi(0)=T$ et $\varphi(a)=a+T$ :

$$
\int_T^{a+T}f(x)\,\mathrm{d}x=\int_0^af(t+T)\,\mathrm{d}t=\int_0^af(t)\,\mathrm{d}t=-\int_a^0f .
$$

Le premier et le dernier terme s'annulent, d'où le résultat.

Autre méthode : soit $F$ une primitive de $f$ sur $\mathbb{R}$ ; $G(a)=\int_a^{a+T}f=F(a+T)-F(a)$ est dérivable de dérivée $f(a+T)-f(a)=0$ ; $G$ est donc constante sur l'intervalle $\mathbb{R}$, égale à $G(0)$.

## Erreurs fréquentes
- Traiter seulement le cas $0\leq a\leq T$ : la relation de Chasles avec les conventions d'orientation couvre tous les cas.
- Vérifier l'égalité sur un exemple ($f=\cos$) et conclure « vrai » : un exemple ne démontre pas un énoncé général.
