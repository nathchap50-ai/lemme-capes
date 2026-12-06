---
id: fonction-logarithme-demo-1
type: demonstration
titre: "Construire ln par l'intégrale et retrouver exp"
notions: [fonction-logarithme, fonction-exponentielle]
geste: rediger-preuve
difficulte: 3
duree: 30
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
On ne suppose connue aucune propriété de $\exp$ ni de $\ln$. Pour $x > 0$, on pose $L(x) = \int_1^x \frac{\mathrm{d}t}{t}$.

1. Justifie que $L$ est dérivable sur $]0, +\infty[$ et calcule $L'$. En déduire que $L$ est strictement croissante.
2. Montre que $L(ax) = L(a) + L(x)$ pour tous $a, x > 0$.
3. Montre que $L(2^n) = nL(2)$ pour $n \in \mathbb{N}$, puis que $L$ tend vers $+\infty$ en $+\infty$ et vers $-\infty$ en $0^+$.
4. En déduire que $L$ est une bijection de $]0, +\infty[$ sur $\mathbb{R}$, que sa réciproque $E$ est dérivable sur $\mathbb{R}$, et que $E' = E$, $E(0) = 1$.

## Indices
1. Théorème fondamental de l'analyse : la fonction intégrée doit être continue sur un intervalle contenant $1$ et $x$.
2. Pour la question 2, dérive $x \mapsto L(ax) - L(x)$.
3. Une fonction croissante non majorée tend vers $+\infty$. Pour $0^+$, utilise $L\left(\frac1x\right) = -L(x)$.
4. Dérivée d'une réciproque : $(L^{-1})'(y) = \frac{1}{L'(L^{-1}(y))}$, valable quand $L'$ ne s'annule pas.

## Étape clé
La question 3 : passer de la valeur de $L$ sur la suite $(2^n)$ à la limite en $+\infty$, grâce à la monotonie.

## Corrigé
**1.** La fonction $t \mapsto \frac1t$ est continue sur l'intervalle $]0, +\infty[$, qui contient $1$. D'après le théorème fondamental de l'analyse, $L$ est la primitive de $t \mapsto \frac1t$ sur $]0, +\infty[$ qui s'annule en $1$ : $L$ est dérivable et $L'(x) = \frac1x > 0$. Donc $L$ est strictement croissante sur l'intervalle $]0, +\infty[$.

**2.** Fixons $a > 0$ et posons $g(x) = L(ax) - L(x)$ pour $x > 0$. Par dérivation d'une composée, $g'(x) = a \cdot \frac{1}{ax} - \frac1x = 0$. Sur l'intervalle $]0, +\infty[$, $g$ est constante, égale à $g(1) = L(a) - L(1) = L(a)$.

**3.** Par récurrence : $L(2^0) = L(1) = 0$, et si $L(2^n) = nL(2)$, alors $L(2^{n+1}) = L(2 \cdot 2^n) = L(2) + nL(2)$. Comme $L$ est strictement croissante, $L(2) > L(1) = 0$, donc $L(2^n) = nL(2) \to +\infty$ : $L$ n'est pas majorée. Étant croissante, elle tend vers $+\infty$ en $+\infty$ (pour tout $M$, il existe $n$ avec $L(2^n) > M$, et alors $L(x) > M$ pour tout $x \geq 2^n$).

Avec $a = \frac1x$ dans la question 2 : $L(1) = L\left(\frac1x\right) + L(x)$, donc $L(x) = -L\left(\frac1x\right)$. Quand $x \to 0^+$, $\frac1x \to +\infty$, donc $L(x) \to -\infty$.

**4.** $L$ est continue et strictement croissante sur l'intervalle $]0, +\infty[$, de limites $-\infty$ et $+\infty$ aux bornes : par le théorème de la bijection, elle réalise une bijection de $]0, +\infty[$ sur $\mathbb{R}$. Sa réciproque $E : \mathbb{R} \to\, ]0, +\infty[$ est continue ; comme $L$ est dérivable et $L'$ ne s'annule pas, $E$ est dérivable et
$$
E'(y) = \frac{1}{L'(E(y))} = \frac{1}{1/E(y)} = E(y).
$$
Enfin $L(1) = 0$ donne $E(0) = 1$. La fonction $E$ est donc l'unique solution de $f' = f$, $f(0) = 1$ : c'est $\exp$, et $L = \ln$.

## Erreurs fréquentes
- Dériver $L(ax)$ en $\frac{1}{ax}$ sans le facteur $a$.
- Conclure $L(x) \to +\infty$ de $L(2^n) \to +\infty$ sans invoquer la monotonie.
- Oublier l'hypothèse « $L'$ ne s'annule pas » pour dériver la réciproque.
