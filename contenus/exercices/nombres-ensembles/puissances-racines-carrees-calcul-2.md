---
id: puissances-racines-carrees-calcul-2
type: calcul
titre: "Expression conjuguée et partie entière d'une puissance"
notions: [puissances-racines-carrees]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [carre-somme-somme-carres]
reponse: '2 + \sqrt{3}\ ;\ 193'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Écris $B = \dfrac{\sqrt{3} + 1}{\sqrt{3} - 1}$ sous la forme $a + b\sqrt{3}$ avec $a$ et $b$ rationnels.
2. Pour $n \in \mathbb{N}$, on pose $u_n = B^n + (2 - \sqrt{3})^n$. Montre que $u_n$ est un entier, puis déduis-en la partie entière de $B^4$.

## Indices
1. Multiplie numérateur et dénominateur par l'expression conjuguée $\sqrt{3} + 1$.
2. Le dénominateur devient $(\sqrt{3})^2 - 1^2$.
3. Développe $(\sqrt{3} + 1)^2$ sans oublier le double produit.
4. Développe $(2 + \sqrt{3})^n$ et $(2 - \sqrt{3})^n$ par la formule du binôme : que deviennent les puissances impaires de $\sqrt{3}$ dans la somme ? Puis situe $(2 - \sqrt{3})^n$.

## Étape clé
Utiliser $(\sqrt{3} - 1)(\sqrt{3} + 1) = 3 - 1 = 2$.

## Corrigé
**1.**
$$
B = \frac{(\sqrt{3} + 1)^2}{(\sqrt{3} - 1)(\sqrt{3} + 1)} = \frac{3 + 2\sqrt{3} + 1}{3 - 1} = \frac{4 + 2\sqrt{3}}{2} = 2 + \sqrt{3}.
$$
Contrôle numérique : $\frac{2{,}732}{0{,}732} \approx 3{,}732 \approx 2 + 1{,}732$.

**2.** Par la formule du binôme,
$$
u_n = \sum_{k=0}^{n} \binom{n}{k} 2^{n-k} \left(\sqrt{3}^{\,k} + (-\sqrt{3})^{k}\right) = 2 \sum_{\substack{0 \leq k \leq n \\ k \text{ pair}}} \binom{n}{k} 2^{n-k}\, 3^{k/2} \in \mathbb{N}.
$$
(Autre voie : $2 \pm \sqrt{3}$ sont les racines de $X^2 - 4X + 1$, donc $u_{n+2} = 4u_{n+1} - u_n$ avec $u_0 = 2$, $u_1 = 4$.) On trouve $u_2 = 14$, $u_3 = 52$, $u_4 = 194$. Comme $0 < 2 - \sqrt{3} < 1$, on a $0 < (2 - \sqrt{3})^4 < 1$, donc $u_4 - 1 < B^4 < u_4$ et
$$
\lfloor B^4 \rfloor = u_4 - 1 = 193.
$$
Contrôle : $B^2 = 7 + 4\sqrt{3}$, $B^4 = 97 + 56\sqrt{3} \approx 193{,}99$.

## Erreurs fréquentes
- Oublier le double produit : $(\sqrt{3} + 1)^2 = 3 + 1$.
- Multiplier seulement le dénominateur par le conjugué.
