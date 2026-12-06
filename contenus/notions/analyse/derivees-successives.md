---
id: derivees-successives
titre: "Dérivées successives, classe Ck, formule de Leibniz"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[operations-derivees]]"]
ouvre_sur: ["[[formule-taylor-young]]", "[[taylor-reste-integral]]", "[[racines-multiplicite]]"]
voir_aussi: ["[[limite-de-la-derivee]]", "[[formule-du-binome]]", "[[convexite]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $I$ un intervalle non réduit à un point et $f : I \to \mathbb{R}$ (ou $\mathbb{C}$).

- On pose $f^{(0)} = f$. Pour $n \in \mathbb{N}$, si $f^{(n)}$ est définie et dérivable sur $I$, on pose $f^{(n+1)} = \left(f^{(n)}\right)'$. On dit que $f$ est **$n$ fois dérivable** sur $I$ si $f^{(n)}$ est définie sur $I$.
- $f$ est **de classe $\mathcal{C}^n$** sur $I$ si elle est $n$ fois dérivable sur $I$ et si $f^{(n)}$ est **continue** sur $I$. $\mathcal{C}^0$ désigne les fonctions continues.
- $f$ est **de classe $\mathcal{C}^\infty$** si elle est de classe $\mathcal{C}^n$ pour tout $n \in \mathbb{N}$.

Notation : $f^{(n)}$ (dérivée $n$-ième) n'est pas $f^n$ (puissance ou composée itérée selon le contexte).

## Énoncé

**Inclusions.** Pour tout $n \in \mathbb{N}$ : $\mathcal{C}^{n+1} \subset$ « $n+1$ fois dérivable » $\subset \mathcal{C}^n$, et ces inclusions sont strictes.

**Opérations.** Si $f$ et $g$ sont de classe $\mathcal{C}^n$ (resp. $n$ fois dérivables) sur $I$, alors $\lambda f + \mu g$ et $fg$ le sont, $\frac{f}{g}$ aussi si $g$ ne s'annule pas sur $I$, et $g \circ f$ aussi si $f(I) \subset J$ et $g$ de classe $\mathcal{C}^n$ sur l'intervalle $J$.

**Formule de Leibniz.** Si $f$ et $g$ sont $n$ fois dérivables sur $I$, alors $fg$ est $n$ fois dérivable sur $I$ et
$$
(fg)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} f^{(k)}\, g^{(n-k)} .
$$

## Hypothèses à vérifier

- **Dérivable n'entraîne pas $\mathcal{C}^1$.** $f(x) = x^2\sin\frac1x$, $f(0) = 0$ : dérivable sur $\mathbb{R}$, $f'$ n'a pas de limite en $0$ (voir [[limite-de-la-derivee]]).
- **$\mathcal{C}^n$ n'entraîne pas $n+1$ fois dérivable.** Soit $g_n(x) = x^n|x|$. Pour $n \geq 1$, $g_n$ est dérivable sur $\mathbb{R}$ avec $g_n' = (n+1)\,g_{n-1}$ (calcul sur $\mathbb{R}^*$, et taux d'accroissement $x^{n-1}|x| \to 0$ en $0$). Comme $g_0 = |\cdot|$ est continue mais pas dérivable en $0$, une récurrence montre que $g_n$ est de classe $\mathcal{C}^n$ sur $\mathbb{R}$ sans être $n+1$ fois dérivable en $0$.
- **Leibniz demande que les deux facteurs soient $n$ fois dérivables.** Si $g$ ne l'est pas, $fg$ peut l'être ou non : $x \cdot |x|$ est dérivable alors que $|x|$ ne l'est pas, mais $1 \cdot |x|$ ne l'est pas. La formule ne s'applique pas.

## Démonstration

**Leibniz, par récurrence sur $n$.** Pour $n = 0$, la formule s'écrit $fg = fg$. Supposons-la vraie au rang $n$ pour toutes fonctions $n$ fois dérivables, et soit $f, g$ $n+1$ fois dérivables. Chaque terme $f^{(k)}g^{(n-k)}$ est dérivable (produit de fonctions dérivables, car $k \leq n$ et $n - k \leq n$), donc $(fg)^{(n)}$ l'est et
$$
(fg)^{(n+1)} = \sum_{k=0}^{n} \binom{n}{k} \left( f^{(k+1)} g^{(n-k)} + f^{(k)} g^{(n+1-k)} \right).
$$
On réindexe la première somme ($j = k+1$) :
$$
(fg)^{(n+1)} = \sum_{j=1}^{n+1} \binom{n}{j-1} f^{(j)} g^{(n+1-j)} + \sum_{k=0}^{n} \binom{n}{k} f^{(k)} g^{(n+1-k)} .
$$
On regroupe les termes de même indice ; pour $1 \leq j \leq n$, la formule de Pascal $\binom{n}{j-1} + \binom{n}{j} = \binom{n+1}{j}$ donne le coefficient, et les termes extrêmes $j = 0$ et $j = n+1$ ont pour coefficient $1 = \binom{n+1}{0} = \binom{n+1}{n+1}$. D'où la formule au rang $n+1$. C'est la même mécanique que pour la [[formule-du-binome]].

**Inclusions.** Une fonction dérivable est continue : si $f^{(n+1)}$ existe, $f^{(n)}$ est dérivable donc continue, et $f$ est $\mathcal{C}^n$. Les inclusions strictes viennent des exemples ci-dessus.

## Exemples et contre-exemples

- **Dérivées $n$-ièmes usuelles** (à savoir retrouver par récurrence) : pour $n \in \mathbb{N}$, $\sin^{(n)}(x) = \sin\left(x + n\frac{\pi}{2}\right)$, $\cos^{(n)}(x) = \cos\left(x + n\frac{\pi}{2}\right)$ ; $\left(\frac{1}{1-x}\right)^{(n)} = \frac{n!}{(1-x)^{n+1}}$ sur $]-\infty, 1[$ ; pour $n \geq 1$, $\ln^{(n)}(x) = \frac{(-1)^{n-1}(n-1)!}{x^n}$ sur $]0,+\infty[$ ; pour $p \in \mathbb{N}$, $(x^p)^{(n)} = \frac{p!}{(p-n)!}x^{p-n}$ si $n \leq p$ et $0$ si $n > p$.
- **Leibniz avec un polynôme.** $(x^2 e^x)^{(n)} = \left(x^2 + 2nx + n(n-1)\right)e^x$ : seuls les termes $k = 0, 1, 2$ de la somme (dérivées de $x^2$) sont non nuls, avec les coefficients $1$, $n$ et $\binom{n}{2} = \frac{n(n-1)}{2}$ multipliés par $x^2$, $2x$ et $2$.
- **Polynômes et multiplicité.** Pour $P \in \mathbb{K}[X]$ de degré $d$ et $a \in \mathbb{K}$, $P = \sum_{k=0}^{d} \frac{P^{(k)}(a)}{k!}(X-a)^k$ ; $a$ est racine de multiplicité au moins $m$ si et seulement si $P(a) = P'(a) = \dots = P^{(m-1)}(a) = 0$ ([[racines-multiplicite]]).
- **Fonction $\mathcal{C}^\infty$ non nulle, nulle sur un intervalle.** $x \mapsto e^{-1/x}$ pour $x > 0$, $0$ pour $x \leq 0$ (voir [[limite-de-la-derivee]]).

## Erreurs classiques

- **Leibniz mal indexé** : oublier les coefficients binomiaux, ou écrire $f^{(k)}g^{(k)}$.
- **Composer comme on multiplie** : il n'existe pas de formule de Leibniz simple pour $(g \circ f)^{(n)}$.
- **« Dérivable, donc $\mathcal{C}^1$ »**, ou définir « $\mathcal{C}^n$ » comme « $n$ fois dérivable » en oubliant la continuité de $f^{(n)}$.
- **Confondre $f^{(2)} = f''$ et $f^2 = f \times f$.**
- **Dériver un nombre** : écrire $(f(a))' = f'(a)$. La dérivée porte sur la fonction.

## À l'oral

- **Leçon 35 (fonctions convexes)** : en terminale, la dérivée seconde sert à caractériser la convexité d'une fonction deux fois dérivable ([[convexite]]) et à repérer les points d'inflexion.
- **Leçon 44 (applications à d'autres disciplines)** et **leçon 36 (équations différentielles)** : la dérivée seconde comme accélération ; l'équation $y'' + \omega^2 y = 0$ des oscillations.
- **Leçon 32** : la dérivée seconde est une suite naturelle de la leçon ; la formule de Leibniz et les classes $\mathcal{C}^n$ relèvent du recul du professeur.
- **Oral 1 bac+3** : la formule de Leibniz est une démonstration par récurrence courte et attendue ; savoir donner un exemple de fonction dérivable non $\mathcal{C}^1$.

## Pour aller plus loin

Les formules de Taylor ([[formule-taylor-young]], [[taylor-reste-integral]]) relient les dérivées successives en un point au comportement local de la fonction.
