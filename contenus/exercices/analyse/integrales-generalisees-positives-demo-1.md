---
id: integrales-generalisees-positives-demo-1
type: demonstration
titre: "La fonction Gamma est bien définie"
notions: [integrales-generalisees-positives, integrales-generalisees]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: [riemann-zero-infini-meme-condition]
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $x \in \mathbb{R}$, on considère $\Gamma(x) = \displaystyle\int_0^{+\infty} t^{x-1}e^{-t}\,\mathrm{d}t$.

1. Montre que cette intégrale converge si et seulement si $x > 0$.
2. Montre que, pour tout $x > 0$, $\Gamma(x+1) = x\,\Gamma(x)$.
3. Déduis-en $\Gamma(n+1)$ pour $n \in \mathbb{N}$.

## Indices
1. L'intégrande est continu et positif sur $]0,+\infty[$ ; l'intégrale est impropre en $0$ **et** en $+\infty$ : coupe en $1$.
2. En $0$, cherche un équivalent simple de $t^{x-1}e^{-t}$ ; en $+\infty$, compare à $\frac{1}{t^2}$.
3. Pour la question 2, intègre par parties sur un segment $[\varepsilon, A]$ avec $0 < \varepsilon < A$, puis fais tendre $\varepsilon$ vers $0$ et $A$ vers $+\infty$.

## Étape clé
Traiter séparément les deux bornes avec la bonne condition de Riemann : en $0$, la convergence de $\int_0^1 \frac{\mathrm{d}t}{t^{1-x}}$ demande $1 - x < 1$.

## Corrigé
Notons $h(t) = t^{x-1}e^{-t}$, continue et strictement positive sur $]0,+\infty[$.

**1. En $0$.** Comme $e^{-t} \to 1$, $h(t) \sim t^{x-1} = \dfrac{1}{t^{1-x}}$ quand $t \to 0^+$. Ces fonctions sont positives ; par le critère des équivalents, $\int_0^1 h$ a la nature de $\int_0^1 \frac{\mathrm{d}t}{t^{1-x}}$, qui converge si et seulement si $1 - x < 1$, c'est-à-dire $x > 0$.

**En $+\infty$.** Pour tout réel $x$, $t^2 h(t) = t^{x+1}e^{-t} \to 0$ par croissances comparées. Il existe donc $A_0 \geq 1$ tel que $0 \leq h(t) \leq \frac{1}{t^2}$ pour $t \geq A_0$ ; comme $\int_{A_0}^{+\infty}\frac{\mathrm{d}t}{t^2}$ converge, $\int_1^{+\infty} h$ converge (comparaison de fonctions positives, la partie $[1,A_0]$ étant un segment).

L'intégrale sur $]0,+\infty[$ converge si et seulement si les deux morceaux convergent, donc si et seulement si $x > 0$.

**2.** Soit $x > 0$ et $0 < \varepsilon < A$. Les fonctions $u : t \mapsto t^x$ et $v : t \mapsto -e^{-t}$ sont de classe $C^1$ sur $[\varepsilon, A]$, donc

$$
\int_\varepsilon^A t^x e^{-t}\,\mathrm{d}t = \Bigl[-t^x e^{-t}\Bigr]_\varepsilon^A + x\int_\varepsilon^A t^{x-1}e^{-t}\,\mathrm{d}t = \varepsilon^x e^{-\varepsilon} - A^x e^{-A} + x\int_\varepsilon^A t^{x-1}e^{-t}\,\mathrm{d}t .
$$

Quand $\varepsilon \to 0^+$, $\varepsilon^x \to 0$ (car $x > 0$) ; quand $A \to +\infty$, $A^x e^{-A} \to 0$. Les deux intégrales convergent d'après la question 1 (pour $x+1$ et pour $x$), d'où $\Gamma(x+1) = x\,\Gamma(x)$.

**3.** $\Gamma(1) = \int_0^{+\infty} e^{-t}\,\mathrm{d}t = 1$. Par récurrence sur $n$, $\Gamma(n+1) = n\,\Gamma(n) = \dots = n!\,\Gamma(1) = n!$.

## Erreurs fréquentes
- N'étudier que la borne $+\infty$ et oublier que, pour $x < 1$, l'intégrande n'est pas borné en $0$.
- Écrire la condition de Riemann à l'envers en $0$ (« converge si $1 - x > 1$ »).
- Intégrer par parties directement sur $]0,+\infty[$ sans vérifier que le crochet a des limites finies aux deux bornes.
