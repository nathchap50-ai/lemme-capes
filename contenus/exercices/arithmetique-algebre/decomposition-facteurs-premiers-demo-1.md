---
id: decomposition-facteurs-premiers-demo-1
type: demonstration
titre: "Racine carrée rationnelle d'un entier"
notions: [decomposition-facteurs-premiers]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \in \mathbb{N}^*$. Montre que si $\sqrt n$ est rationnel, alors $n$ est le carré d'un entier. En déduire que $\sqrt{12}$ est irrationnel.

## Indices
1. Écris $\sqrt n = \frac{a}{b}$ avec $a, b \in \mathbb{N}^*$, d'où $n b^2 = a^2$.
2. Compare, pour chaque premier $p$, les valuations des deux membres.
3. Que peut-on dire de $v_p(n)$ ?

## Étape clé
Utiliser l'unicité de la décomposition : $v_p(n) + 2v_p(b) = 2v_p(a)$ pour tout premier $p$.

## Corrigé
Supposons $\sqrt n = \frac{a}{b}$ avec $a, b \in \mathbb{N}^*$ (c'est possible car $\sqrt n > 0$). Alors $n b^2 = a^2$. Pour tout nombre premier $p$, l'unicité de la décomposition en facteurs premiers donne l'égalité des exposants de $p$ :
$$
v_p(n) + 2 v_p(b) = 2 v_p(a),
$$
donc $v_p(n) = 2(v_p(a) - v_p(b))$ est pair. Posons $m = \prod_p p^{v_p(n)/2}$ (produit fini, sur les premiers qui divisent $n$ ; $m = 1$ si $n = 1$). Alors $m \in \mathbb{N}^*$ et $m^2 = n$.

**Application.** $12 = 2^2 \times 3$ et $v_3(12) = 1$ est impair : $12$ n'est pas un carré parfait (d'ailleurs $3^2 < 12 < 4^2$), donc $\sqrt{12}$ est irrationnel.

## Erreurs fréquentes
- Supposer la fraction irréductible sans en avoir besoin : ici, les valuations suffisent.
- Oublier de dire que l'on utilise l'unicité de la décomposition.
