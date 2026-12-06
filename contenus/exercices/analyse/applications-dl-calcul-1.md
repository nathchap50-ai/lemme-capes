---
id: applications-dl-calcul-1
type: calcul
titre: "Différence de deux fonctions équivalentes"
notions: [applications-dl]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [sommer-des-equivalents]
reponse: '\frac{1}{3}'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine $\displaystyle\lim_{x \to 0} \left(\frac{1}{\sin^2 x} - \frac{1}{x^2}\right)$.

## Indices
1. Réduis au même dénominateur.
2. Le dénominateur $x^2\sin^2 x$ est équivalent à $x^4$ : il faut donc le numérateur à l'ordre $4$.
3. $\sin^2 x = \left(x - \frac{x^3}{6} + o(x^3)\right)^2$ : quels termes gardes-tu jusqu'à l'ordre $4$ ?

## Étape clé
Choisir l'ordre : le dénominateur est d'ordre $4$, donc on développe $\sin^2 x$ jusqu'au terme en $x^4$. Un DL d'ordre $2$ de $\sin^2 x$ laisserait un $\frac{o(x^2)}{x^4}$ sans conclusion.

## Corrigé
Pour $x \in \,]-\pi, \pi[ \setminus \{0\}$, $\sin x \neq 0$ et

$$
\frac{1}{\sin^2 x} - \frac{1}{x^2} = \frac{x^2 - \sin^2 x}{x^2\sin^2 x}.
$$

**Numérateur.** $\sin x = x - \frac{x^3}{6} + o(x^3)$, donc, en ne gardant que les termes de degré $\leq 4$ du produit,

$$
\sin^2 x = x^2 - 2 \cdot x \cdot \frac{x^3}{6} + o(x^4) = x^2 - \frac{x^4}{3} + o(x^4),
$$

(le terme $\frac{x^6}{36}$ et les produits avec le reste sont des $o(x^4)$). D'où $x^2 - \sin^2 x = \frac{x^4}{3} + o(x^4) \sim \frac{x^4}{3}$.

**Dénominateur.** $\sin x \sim x$, donc $x^2\sin^2 x \sim x^4$ (produit d'équivalents).

**Quotient.** Par quotient d'équivalents, $\frac{x^2 - \sin^2 x}{x^2\sin^2 x} \sim \frac{x^4/3}{x^4} = \frac13$. La limite vaut $\dfrac13$.

## Erreurs fréquentes
- Écrire « $\frac{1}{\sin^2 x} \sim \frac{1}{x^2}$, donc la différence tend vers $0$ » : c'est soustraire des équivalents, et la différence de deux fonctions équivalentes qui tendent vers $+\infty$ peut avoir n'importe quelle limite.
- Écrire $\sin^2 x = x^2 - \frac{x^4}{6} + o(x^4)$ en oubliant le facteur $2$ du double produit.
