---
id: tangente-approximation-affine-calcul-1
type: calcul
titre: "Valeur approchée de la racine de 4,1"
notions: [tangente-approximation-affine]
geste: appliquer
difficulte: 1
duree: 12
profils: []
confusions: []
reponse: '2{,}025'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f(x) = \sqrt{x}$ sur $]0,+\infty[$.

1. Donne l'équation de la tangente à la courbe de $f$ au point d'abscisse $4$.
2. En déduire une valeur approchée de $\sqrt{4{,}1}$.
3. Montre que cette valeur approchée est une valeur par excès et que l'erreur commise est inférieure à $1{,}6 \times 10^{-4}$.

La réponse attendue est la valeur approchée de la question 2.

## Indices
1. $f'(x) = \frac{1}{2\sqrt x}$ ; calcule $f(4)$ et $f'(4)$.
2. Remplace $x$ par $4{,}1$ dans l'équation de la tangente.
3. Pour la question 3, calcule le carré de ta valeur approchée, puis utilise $u - v = \dfrac{u^2 - v^2}{u + v}$ pour $u, v > 0$.

## Étape clé
Contrôler l'erreur avec la quantité conjuguée : $2{,}025 - \sqrt{4{,}1} = \dfrac{2{,}025^2 - 4{,}1}{2{,}025 + \sqrt{4{,}1}}$.

## Corrigé
**1.** $f(4) = 2$ et $f'(4) = \frac{1}{2 \times 2} = \frac14$. La tangente a pour équation $y = \frac14(x - 4) + 2$, soit $y = \frac{x}{4} + 1$.

**2.** Pour $x$ proche de $4$, $\sqrt x \approx \frac{x}{4} + 1$, d'où $\sqrt{4{,}1} \approx \frac{4{,}1}{4} + 1 = 1{,}025 + 1 = 2{,}025$.

**3.** $2{,}025^2 = 4{,}100625 > 4{,}1$, donc $2{,}025 > \sqrt{4{,}1}$ (la racine carrée est croissante) : c'est une valeur par excès. Ce n'est pas un hasard : $\sqrt{\cdot}$ est concave, sa courbe est sous ses tangentes. Ensuite
$$
0 < 2{,}025 - \sqrt{4{,}1} = \frac{2{,}025^2 - 4{,}1}{2{,}025 + \sqrt{4{,}1}} = \frac{0{,}000625}{2{,}025 + \sqrt{4{,}1}} < \frac{0{,}000625}{4} = 1{,}5625 \times 10^{-4},
$$
car $2{,}025 + \sqrt{4{,}1} > 2 + 2 = 4$. L'erreur est donc inférieure à $1{,}6 \times 10^{-4}$. (La calculatrice donne $\sqrt{4{,}1} \approx 2{,}024846$.)

## Erreurs fréquentes
- Utiliser $f'(4{,}1)$ au lieu de $f'(4)$ : l'approximation se fait à partir du point connu.
- Écrire $\sqrt{4{,}1} = 2{,}025$ : c'est une valeur approchée, il faut le signe $\approx$ et, si possible, un contrôle de l'erreur.
- Oublier de justifier le sens de l'erreur.
