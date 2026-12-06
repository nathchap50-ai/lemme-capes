---
id: operations-derivees
titre: "Opérations sur les dérivées et dérivée d'une composée"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[derivabilite]]"]
ouvre_sur: ["[[derivee-reciproque]]", "[[derivees-successives]]", "[[fonction-exponentielle]]"]
voir_aussi: ["[[sens-de-variation-derivee]]", "[[fonction-logarithme]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soient $u$ et $v$ deux fonctions définies sur un intervalle $I$, dérivables en $a \in I$, et $\lambda \in \mathbb{R}$. Alors $u + v$, $\lambda u$ et $uv$ sont dérivables en $a$, et
$$
(u + v)'(a) = u'(a) + v'(a), \qquad (\lambda u)'(a) = \lambda u'(a), \qquad (uv)'(a) = u'(a)v(a) + u(a)v'(a).
$$
Si de plus $v(a) \neq 0$, alors $\frac1v$ et $\frac{u}{v}$ sont dérivables en $a$ et
$$
\left(\frac1v\right)'(a) = -\frac{v'(a)}{v(a)^2}, \qquad \left(\frac{u}{v}\right)'(a) = \frac{u'(a)v(a) - u(a)v'(a)}{v(a)^2}.
$$

**Composée.** Soient $v : I \to \mathbb{R}$ et $u : J \to \mathbb{R}$, avec $I, J$ intervalles et $v(I) \subset J$. Si $v$ est dérivable en $a$ et $u$ dérivable en $v(a)$, alors $u \circ v$ est dérivable en $a$ et
$$
(u \circ v)'(a) = v'(a) \times u'\big(v(a)\big).
$$
Cas usuels (sur un intervalle où $u$ est dérivable) : $\big(g(mx + p)\big)' = m\,g'(mx + p)$ ; $(e^u)' = u' e^u$ ; $(u^n)' = n u' u^{n-1}$ pour $n \in \mathbb{N}^*$ ; $(\sqrt u)' = \frac{u'}{2\sqrt u}$ là où $u > 0$ ; $(\ln u)' = \frac{u'}{u}$ là où $u > 0$ ; $(a^x)' = (\ln a)\, a^x$ pour $a > 0$.

## Hypothèses à vérifier

- **$v(a) \neq 0$ pour un quotient.** Sans cela, $\frac1v$ n'est même pas définie en $a$.
- **$u$ dérivable en $v(a)$ pour la composée.** $\sqrt{\cdot}$ n'est pas dérivable en $0$ et $x \mapsto \sqrt{x^2} = |x|$ n'est pas dérivable en $0$. Mais l'hypothèse n'est que suffisante : $x \mapsto \sqrt{x^4} = x^2$ est dérivable en $0$, alors que la formule $\frac{4x^3}{2\sqrt{x^4}}$ n'a pas de sens en $0$.
- **Les conditions ne sont que suffisantes, aussi pour les sommes et produits.** $|x| + (-|x|) = 0$ et $x \times |x|$ sont dérivables en $0$ alors que $|\cdot|$ ne l'est pas.
- **La formule de $(a^x)'$ suppose $a > 0$ constant** : $x \mapsto 2^x = e^{x \ln 2}$ a pour dérivée $(\ln 2)\,2^x$, pas $x\,2^{x-1}$ : cette expression applique à tort la règle de $(x^n)' = nx^{n-1}$, valable quand l'exposant est fixe et la base variable.

## Démonstration

**Produit.** Pour $x \neq a$ :
$$
\frac{u(x)v(x) - u(a)v(a)}{x - a} = \frac{u(x) - u(a)}{x - a}\, v(x) + u(a)\, \frac{v(x) - v(a)}{x - a}.
$$
Quand $x \to a$, le premier quotient tend vers $u'(a)$, $v(x) \to v(a)$ car $v$ dérivable en $a$ est continue en $a$ ([[derivabilite]]), et le dernier quotient tend vers $v'(a)$. D'où $(uv)'(a) = u'(a)v(a) + u(a)v'(a)$.

**Inverse.** $v$ est continue en $a$ et $v(a) \neq 0$, donc $v$ ne s'annule pas au voisinage de $a$, et pour $x$ proche de $a$, $x \neq a$ :
$$
\frac{1}{x - a}\left(\frac{1}{v(x)} - \frac{1}{v(a)}\right) = -\frac{v(x) - v(a)}{x - a} \times \frac{1}{v(x)v(a)} \xrightarrow[x \to a]{} -\frac{v'(a)}{v(a)^2}.
$$
Le quotient s'en déduit en écrivant $\frac{u}{v} = u \times \frac1v$.

**Composée.** Posons $b = v(a)$ et définissons sur $J$ la fonction
$$
\varphi(y) = \frac{u(y) - u(b)}{y - b} \ \text{ si } y \neq b, \qquad \varphi(b) = u'(b).
$$
$\varphi$ est continue en $b$ (c'est la définition de $u'(b)$), et **pour tout** $y \in J$, $u(y) - u(b) = \varphi(y)(y - b)$, y compris pour $y = b$. Donc, pour $x \neq a$,
$$
\frac{u(v(x)) - u(v(a))}{x - a} = \varphi\big(v(x)\big) \times \frac{v(x) - v(a)}{x - a}.
$$
Quand $x \to a$, $v(x) \to b$ (continuité de $v$), donc $\varphi(v(x)) \to \varphi(b) = u'(b)$, et le second facteur tend vers $v'(a)$.

L'introduction de $\varphi$ évite de diviser par $v(x) - v(a)$, qui peut s'annuler pour des $x$ arbitrairement proches de $a$ (par exemple si $v(x) = x^2 \sin\frac1x$ et $a = 0$).

## Exemples et contre-exemples

- **Parité.** Si $f$ est dérivable sur $\mathbb{R}$ et paire, alors $f'$ est impaire : en dérivant $f(-x) = f(x)$, on obtient $-f'(-x) = f'(x)$. De même, la dérivée d'une fonction impaire est paire.
- **$f(x) = x\sqrt{1 - x^2}$ sur $]-1, 1[$** : $f'(x) = \sqrt{1 - x^2} + x \times \frac{-2x}{2\sqrt{1 - x^2}} = \frac{1 - 2x^2}{\sqrt{1 - x^2}}$. En $\pm 1$, la formule ne s'applique pas ; le taux d'accroissement y tend vers $-\infty$.
- **$f(x) = e^{\sin x}$** : $f'(x) = \cos x \, e^{\sin x}$.
- **$f(x) = \ln(x^2 + 1)$** : $f'(x) = \frac{2x}{x^2 + 1}$, définie sur $\mathbb{R}$ car $x^2 + 1 > 0$.
- **Dérivée de $x \mapsto x^n$** ($n \in \mathbb{N}^*$), par récurrence avec la formule du produit : $(x^{n+1})' = (x \cdot x^n)' = x^n + x \cdot n x^{n-1} = (n+1)x^n$.

## Erreurs classiques

- **$(uv)' = u'v'$** et **$\left(\frac{u}{v}\right)' = \frac{u'}{v'}$**.
- **Oublier le facteur $v'$** dans la dérivée d'une composée : $(\sin(3x))' = \cos(3x)$ au lieu de $3\cos(3x)$.
- **Dériver une puissance à exposant variable comme une puissance fixe** : $(2^x)' = x\,2^{x-1}$. C'était l'objet d'un item du vrai-faux de la session 2026 (bac+5) ; le rapport note qu'un quart des réponses n'explique pas pourquoi l'expression proposée est fausse.
- **Appliquer $(\sqrt u)' = \frac{u'}{2\sqrt u}$ en un point où $u$ s'annule**, ou $(\ln u)' = \frac{u'}{u}$ sans vérifier que $u > 0$.
- **Ne pas préciser l'ensemble de dérivabilité** avant de calculer.
- **Rédiger la dérivée d'une composée par une preuve naïve** qui divise par $v(x) - v(a)$.

## À l'oral

**Bac+5.** Leçon 32 (nombre dérivé, fonction dérivée) : en première (spécialité), dérivées de la somme, du produit, de l'inverse, du quotient, et de $x \mapsto g(mx + p)$ ; en terminale, dérivée d'une composée $v \circ u$. Leçons 33 et 34 : dérivées de $e^u$ et $\ln u$. Leçon 11 (trigonométrie) : dérivées de $\cos(\omega t + \varphi)$. La démonstration de la formule du produit par le taux d'accroissement est accessible en première ; elle fait un bon développement avec la récurrence pour $x^n$. Autre développement : la preuve de la dérivée d'une composée, avec la fonction auxiliaire $\varphi$.

**Bac+3 (oral 1).** Attendus : énoncés avec hypothèses, preuves du produit et de la composée, exemples où les hypothèses ne sont pas satisfaites et où la fonction est pourtant dérivable.

## Pour aller plus loin

Formule de Leibniz pour les dérivées successives d'un produit : $(uv)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} u^{(k)} v^{(n-k)}$ ([[derivees-successives]]). La formule de la composée se généralise aux fonctions de plusieurs variables (règle de la chaîne, [[derivees-partielles-gradient]]).
