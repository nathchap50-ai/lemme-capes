---
id: continuite-uniforme-vf-1
type: vrai-faux
titre: "Une fonction uniformément continue croît au plus comme une fonction affine"
notions: [continuite-uniforme]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [continue-donc-uniformement-continue]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $f : \mathbb{R} \to \mathbb{R}$ est uniformément continue sur $\mathbb{R}$, alors il existe deux réels $a$ et $b$ tels que $\lvert f(x)\rvert \leq a\lvert x\rvert + b$ pour tout réel $x$.

En déduire, sans suites, que $x \mapsto x^2$ n'est pas uniformément continue sur $\mathbb{R}$.

## Indices
1. Applique la définition avec $\varepsilon = 1$ : tu obtiens un $\eta > 0$.
2. Pour $x > 0$, va de $0$ à $x$ par sauts de longueur au plus $\eta$. Combien en faut-il ?
3. Additionne les écarts $\lvert f(x_{i}) - f(x_{i-1})\rvert$ le long des sauts.

## Étape clé
Avec $\eta$ associé à $\varepsilon = 1$, on relie $0$ à $x$ par $N = \lfloor \lvert x\rvert/\eta\rfloor + 1$ pas de longueur au plus $\eta$ : chaque pas fait varier $f$ d'au plus $1$, donc $\lvert f(x) - f(0)\rvert \leq N \leq \frac{\lvert x\rvert}{\eta} + 1$.

## Corrigé
**Vrai.** Par continuité uniforme avec $\varepsilon = 1$, il existe $\eta > 0$ tel que $\lvert u - v\rvert \leq \eta \Rightarrow \lvert f(u) - f(v)\rvert \leq 1$.

Soit $x \in \mathbb{R}$ et $N = \left\lfloor \frac{\lvert x\rvert}{\eta}\right\rfloor + 1$, entier $\geq 1$ tel que $\frac{\lvert x\rvert}{N} < \eta$. Posons $x_i = \frac{i}{N}x$ pour $0 \leq i \leq N$ : $x_0 = 0$, $x_N = x$ et $\lvert x_i - x_{i-1}\rvert = \frac{\lvert x\rvert}{N} \leq \eta$. Par l'inégalité triangulaire,
$$
\lvert f(x) - f(0)\rvert \leq \sum_{i=1}^{N} \lvert f(x_i) - f(x_{i-1})\rvert \leq N \leq \frac{\lvert x\rvert}{\eta} + 1 .
$$
Donc $\lvert f(x)\rvert \leq \frac1\eta\lvert x\rvert + 1 + \lvert f(0)\rvert$ : on prend $a = \frac1\eta$ et $b = 1 + \lvert f(0)\rvert$.

**Application.** Si $x \mapsto x^2$ était uniformément continue sur $\mathbb{R}$, on aurait $x^2 \leq a\lvert x\rvert + b$ pour tout $x$, donc $\lvert x\rvert \leq a + \frac{b}{\lvert x\rvert}$ pour $x \neq 0$, ce qui est faux pour $\lvert x\rvert$ grand. Elle n'est donc pas uniformément continue sur $\mathbb{R}$. Même conclusion pour toute fonction polynomiale de degré au moins $2$, ou pour $\exp$.

**La réciproque est fausse.** $x \mapsto \sin(x^2)$ est bornée, donc vérifie l'inégalité avec $a = 0$ et $b = 1$, sans être uniformément continue sur $\mathbb{R}$.

## Erreurs fréquentes
- Faire dépendre $\eta$ de $x$ : c'est exactement ce que la continuité uniforme interdit, et c'est ce qui rend l'argument possible.
- Utiliser des pas de longueur exactement $\eta$ sans gérer le dernier morceau : le découpage régulier en $N$ pas évite ce problème.
- Croire que l'inégalité caractérise la continuité uniforme.
