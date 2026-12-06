---
id: suites-extraites-demo-1
type: demonstration
titre: "Trois suites extraites qui suffisent"
notions: [suites-extraites]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [pairs-impairs-sans-meme-limite]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(u_n)_{n\in\mathbb{N}}$ une suite réelle telle que les trois suites $(u_{2n})$, $(u_{2n+1})$ et $(u_{3n})$ convergent.

Montre que $(u_n)$ converge.

## Indices
1. Note $a$, $b$, $c$ les limites respectives. Il suffit de montrer $a = b$.
2. Trouve une suite qui soit extraite à la fois de $(u_{2n})$ et de $(u_{3n})$.
3. Fais de même avec $(u_{2n+1})$ et $(u_{3n})$ : regarde les rangs de la forme $6n+3$.

## Étape clé
Écrire précisément les extractrices : $u_{6n} = u_{2(3n)} = u_{3(2n)}$ et $u_{6n+3} = u_{2(3n+1)+1} = u_{3(2n+1)}$.

## Corrigé
Notons $a$, $b$, $c$ les limites de $(u_{2n})$, $(u_{2n+1})$ et $(u_{3n})$.

**Étape 1 : $a = c$.** Posons $w_n = u_{6n}$. D'une part $w_n = u_{2(3n)}$ : $(w_n)$ est extraite de $(u_{2n})$ par l'extractrice $n \mapsto 3n$, donc $w_n \to a$. D'autre part $w_n = u_{3(2n)}$ : $(w_n)$ est extraite de $(u_{3n})$ par $n \mapsto 2n$, donc $w_n \to c$. Par unicité de la limite, $a = c$.

**Étape 2 : $b = c$.** Posons $t_n = u_{6n+3}$. On a $6n+3 = 2(3n+1)+1$, donc $(t_n)$ est extraite de $(u_{2n+1})$ par l'extractrice $n \mapsto 3n+1$, et $t_n \to b$. On a aussi $6n + 3 = 3(2n+1)$, donc $(t_n)$ est extraite de $(u_{3n})$ par $n \mapsto 2n+1$, et $t_n \to c$. Donc $b = c$.

**Conclusion.** Les suites $(u_{2n})$ et $(u_{2n+1})$ convergent vers la même limite $a = b$. Comme les rangs pairs et impairs recouvrent $\mathbb{N}$, $(u_n)$ converge vers $a$ (proposition sur les termes de rangs pairs et impairs).

## Erreurs fréquentes
- Conclure dès que $(u_{2n})$ et $(u_{2n+1})$ convergent, sans montrer l'égalité des limites : c'est précisément le rôle de $(u_{3n})$.
- Dire « $(u_{6n})$ est extraite de $(u_{2n})$ » sans donner l'extractrice : le jury attend $n \mapsto 3n$.
- Croire que $(u_{2n})$ et $(u_{3n})$ suffiraient : les rangs $6k+1$ et $6k+5$ ne sont atteints par aucune des deux.
