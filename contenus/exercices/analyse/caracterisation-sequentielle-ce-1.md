---
id: caracterisation-sequentielle-ce-1
type: contre-exemple
titre: "Une suite qui trompe sur la continuité"
notions: [caracterisation-sequentielle]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [une-suite-suffit-pour-la-limite]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne une fonction $f : \mathbb{R} \to \mathbb{R}$ et une suite $(x_n)$ tendant vers $0$ telles que $f(x_n) \to f(0)$, mais telles que $f$ ne soit **pas** continue en $0$. Vérifie toutes les propriétés.

## Indices
1. Une fonction qui vaut $1$ sur une partie dense et $0$ sur une autre partie dense.
2. Choisis $(x_n)$ dans la partie où $f$ vaut $f(0)$.
3. Pour la non-continuité, il faut une autre suite.

## Étape clé
Montrer la non-continuité par une **seconde** suite, à valeurs dans l'autre partie.

## Corrigé
Soit $f = \mathbf{1}_{\mathbb{Q}}$ : $f(x) = 1$ si $x \in \mathbb{Q}$, $f(x) = 0$ sinon. On a $f(0) = 1$.

**La suite.** $x_n = \frac{1}{n+1}$ est rationnelle et tend vers $0$ ; $f(x_n) = 1$ pour tout $n$, donc $f(x_n) \to 1 = f(0)$.

**Non-continuité en $0$.** Soit $y_n = \frac{\sqrt{2}}{n+1}$. Comme $\sqrt{2}$ est irrationnel, $y_n$ l'est aussi (si $y_n = r \in \mathbb{Q}$, alors $\sqrt{2} = (n+1)r \in \mathbb{Q}$). Donc $f(y_n) = 0$ pour tout $n$, et $y_n \to 0$. Ainsi $(f(y_n))$ tend vers $0 \neq f(0)$ : par la caractérisation séquentielle, $f$ n'est pas continue en $0$.

**Variante plus simple.** $f(x) = 0$ pour $x \leq 0$ et $f(x) = 1$ pour $x > 0$, avec $x_n = -\frac{1}{n+1}$ : $f(x_n) = 0 = f(0)$, mais $f\left(\frac{1}{n+1}\right) = 1 \not\to f(0)$.

## Erreurs fréquentes
- Donner une fonction continue en $0$ : elle ne répond pas à la question.
- Oublier de justifier l'irrationalité de $\frac{\sqrt{2}}{n+1}$.
- Prendre $(x_n)$ dans la mauvaise partie : avec des irrationnels, $f(x_n) = 0 \neq f(0)$, et la suite ne vérifie pas la propriété demandée.
