---
id: derivees-partielles-gradient-calcul-1
type: calcul
titre: "Gradient, plan tangent et approximation affine"
notions: [derivees-partielles-gradient]
geste: appliquer
difficulte: 1
duree: 15
profils: [capes-ext-bac3-2027]
confusions: []
reponse: 'z = -x + 2y - 2'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : \mathbb{R}^2 \to \mathbb{R}$ définie par $f(x,y) = x^3 - 2xy + y^2$, et $a = (1,2)$.

1. Justifie que $f$ est différentiable sur $\mathbb{R}^2$ et calcule $\nabla f(a)$.
2. Donne une équation du plan tangent au graphe de $f$ au point $(1,2,f(1,2))$.
3. Calcule la dérivée de $f$ en $a$ selon le vecteur unitaire $u = \left(\frac35, \frac45\right)$. Quelle est la plus grande valeur possible de $D_uf(a)$ pour $u$ unitaire ?
4. Donne la valeur approchée de $f(1{,}1\,;\,1{,}9)$ fournie par l'approximation affine en $a$, puis compare à la valeur exacte.

## Indices
1. Une fonction polynomiale en $x$ et $y$ a des dérivées partielles polynomiales, donc continues.
2. Dérive par rapport à $x$ en traitant $y$ comme une constante, et inversement.
3. $D_uf(a) = \langle \nabla f(a), u\rangle$ quand $f$ est différentiable en $a$.
4. L'approximation affine s'écrit $f(a+H) \approx f(a) + \langle \nabla f(a), H \rangle$ avec ici $H = (0{,}1\,;\,-0{,}1)$.

## Étape clé
Le calcul de $f(a)$ et des dérivées partielles en $a$ : une erreur de signe sur le terme $-2xy$ fausse toute la suite. Contrôle que le point de contact vérifie l'équation du plan.

## Corrigé
**1.** Les dérivées partielles existent en tout point :
$$
\partial_1 f(x,y) = 3x^2 - 2y, \qquad \partial_2 f(x,y) = -2x + 2y.
$$
Elles sont polynomiales, donc continues sur $\mathbb{R}^2$ : $f$ est de classe $C^1$, donc différentiable sur $\mathbb{R}^2$. En $a = (1,2)$ : $\partial_1 f(a) = 3 - 4 = -1$ et $\partial_2 f(a) = -2 + 4 = 2$, donc $\nabla f(a) = (-1, 2)$.

**2.** $f(a) = 1 - 4 + 4 = 1$. Le plan tangent a pour équation
$$
z = 1 - (x-1) + 2(y-2), \quad \text{soit} \quad z = -x + 2y - 2.
$$
Vérification : en $(1,2)$, $-1 + 4 - 2 = 1 = f(a)$.

**3.** $D_uf(a) = \langle (-1,2), (\frac35,\frac45)\rangle = -\frac35 + \frac85 = 1$. Par Cauchy-Schwarz, $D_uf(a) \leq \|\nabla f(a)\| = \sqrt{1+4} = \sqrt5$ pour $u$ unitaire, avec égalité pour $u = \frac{1}{\sqrt5}(-1,2)$. La plus grande valeur est $\sqrt5$.

**4.** Avec $H = (0{,}1\,;\,-0{,}1)$ : $f(a+H) \approx 1 + (-1)(0{,}1) + 2(-0{,}1) = 0{,}7$. Valeur exacte : $1{,}1^3 - 2 \times 1{,}1 \times 1{,}9 + 1{,}9^2 = 1{,}331 - 4{,}18 + 3{,}61 = 0{,}761$. L'écart $0{,}061$ est plus petit que $\|H\| = \sqrt{0{,}02} \approx 0{,}14$, comme l'annonce le terme $o(\|H\|)$ ; il provient des termes de degré $2$ et $3$ en $(h,k)$ du développement de $f(1+h, 2+k)$.

## Erreurs fréquentes
- Dériver $-2xy$ par rapport à $x$ en $-2x$ ou $-2$ au lieu de $-2y$.
- Écrire le plan tangent $z = -x + 2y$ : on oublie $f(a)$ et le point de contact ne vérifie plus l'équation.
- Prendre un vecteur non unitaire pour la question 3 et comparer des valeurs qui ne sont pas comparables.
