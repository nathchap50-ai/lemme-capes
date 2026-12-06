---
id: series-absolument-convergentes-vf-1
type: vrai-faux
titre: "Produit par une suite bornée"
notions: [series-absolument-convergentes]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [convergence-donc-absolue]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $(u_n)$ et $(v_n)$ deux suites réelles. Vrai ou faux : si la série $\sum u_n$ converge et si la suite $(v_n)$ est bornée, alors la série $\sum u_nv_n$ converge.

Que devient la réponse si l'on suppose que $\sum u_n$ converge **absolument** ?

## Indices
1. Pars d'une série semi-convergente et choisis $(v_n)$ pour « redresser » les signes.
2. Essaie $u_n=\frac{(-1)^n}{n}$ et $v_n=(-1)^n$.
3. Dans le cas absolument convergent, majore $|u_nv_n|$.

## Étape clé
Voir que multiplier par une suite bornée peut supprimer les compensations de signe qui faisaient converger une série semi-convergente.

## Corrigé
**L'affirmation est fausse.** Pour $n\geq1$, posons $u_n=\frac{(-1)^n}{n}$ et $v_n=(-1)^n$. La série $\sum u_n$ converge (série semi-convergente classique : les sommes partielles d'indices pairs et impairs forment des suites adjacentes). La suite $(v_n)$ est bornée par $1$. Mais $u_nv_n=\frac{(-1)^{2n}}{n}=\frac1n$, et $\sum\frac1n$ diverge.

**Si $\sum u_n$ converge absolument, c'est vrai.** Soit $M$ tel que $|v_n|\leq M$ pour tout $n$. Alors $0\leq|u_nv_n|\leq M|u_n|$, et $\sum M|u_n|$ converge. Par comparaison de séries à termes positifs, $\sum|u_nv_n|$ converge : $\sum u_nv_n$ converge absolument, donc converge.

## Erreurs fréquentes
- Répondre « vrai » en majorant $|u_nv_n|\leq M|u_n|$ sans remarquer que $\sum|u_n|$ n'est pas supposée convergente.
- Proposer un contre-exemple où $\sum u_n$ diverge déjà.
