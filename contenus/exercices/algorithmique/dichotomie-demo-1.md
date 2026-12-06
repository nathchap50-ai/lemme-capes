---
id: dichotomie-demo-1
type: demonstration
titre: "La dichotomie converge vers un zéro"
notions: [dichotomie]
geste: rediger-preuve
difficulte: 3
duree: 25
profils: []
confusions: [dichotomie-sans-continuite]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $a < b$ et $f : [a, b] \to \mathbb{R}$ continue avec $f(a)\,f(b) \leq 0$. On pose $a_0 = a$, $b_0 = b$ et, avec $m_n = \frac{a_n + b_n}{2}$ : si $f(a_n)\,f(m_n) \leq 0$, $a_{n+1} = a_n$ et $b_{n+1} = m_n$ ; sinon $a_{n+1} = m_n$ et $b_{n+1} = b_n$.

1. Démontre que $f(a_n)\,f(b_n) \leq 0$ pour tout $n$.
2. Démontre que $(a_n)$ et $(b_n)$ sont adjacentes.
3. En déduis qu'elles convergent vers un réel $c \in [a, b]$ tel que $f(c) = 0$.

## Indices
1. Dans le second cas, $f(a_n)$ et $f(m_n)$ sont non nuls et de même signe.
2. Calcule $b_n - a_n$.
3. Passe à la limite dans $f(a_n)\,f(b_n) \leq 0$ en utilisant la continuité.

## Étape clé
L'invariant $f(a_n)\,f(b_n) \leq 0$, puis le passage à la limite grâce à la continuité de $f$ en $c$.

## Corrigé
1. Par récurrence. C'est vrai pour $n = 0$. Supposons $f(a_n)\,f(b_n) \leq 0$.
   - Si $f(a_n)\,f(m_n) \leq 0$, le nouvel intervalle est $[a_n, m_n]$ et la propriété est immédiate.
   - Sinon, $f(a_n)\,f(m_n) > 0$ : $f(a_n)$ et $f(m_n)$ sont non nuls et de même signe. Alors $f(m_n)\,f(b_n)$ a le signe de $f(a_n)\,f(b_n)$, donc est $\leq 0$.
2. Dans les deux cas, $a_n \leq a_{n+1} \leq b_{n+1} \leq b_n$ et $b_{n+1} - a_{n+1} = \frac{b_n - a_n}{2}$. Donc $(a_n)$ est croissante, $(b_n)$ décroissante et $b_n - a_n = \frac{b - a}{2^n} \to 0$ : les suites sont adjacentes.
3. Elles convergent donc vers une même limite $c$, avec $a_n \leq c \leq b_n$, donc $c \in [a, b]$. Par continuité de $f$ en $c$, $f(a_n)\,f(b_n) \to f(c)^2$. En passant à la limite dans l'inégalité large de la question 1, $f(c)^2 \leq 0$, donc $f(c) = 0$.

Cette preuve démontre au passage le théorème des valeurs intermédiaires.

## Erreurs fréquentes
- Passer à la limite dans une inégalité stricte en la gardant stricte.
- Oublier où sert la continuité : sans elle, $f(a_n)$ et $f(b_n)$ ne tendent pas vers $f(c)$.
