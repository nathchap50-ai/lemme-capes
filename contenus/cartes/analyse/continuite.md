---
notions: [continuite]
origine: lemme
relecture: a-relire
---

## Définir « $f$ est continue en $a$ » {#definition}
$\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x \in D,\ |x - a| \leq \delta \Rightarrow |f(x) - f(a)| \leq \varepsilon$ ; autrement dit $\lim_{x \to a} f(x) = f(a)$.

## Dérivable en $a$ implique… ? Et la réciproque ? {#derivable-continue}
Continue en $a$. La réciproque est fausse : $|x|$ en $0$, $\sqrt{x}$ en $0$.

## Preuve de « dérivable implique continue » {#preuve-derivable}
$f(x) - f(a) = (x - a) \cdot \frac{f(x) - f(a)}{x - a} \to 0 \cdot f'(a) = 0$.

## Quand peut-on prolonger $f$ par continuité en $a \notin D$ ? {#prolongement}
Quand $f$ a une limite **finie** $\ell$ en $a$ ; on pose $f(a) = \ell$. Exemple : $\frac{\sin x}{x}$ prolongée par $1$.

## Conservation locale du signe {#signe}
Si $f$ est continue en $a$ et $f(a) > 0$, alors $f > 0$ sur $D \cap [a - \delta, a + \delta]$ pour un $\delta > 0$ (prendre $\varepsilon = \frac{f(a)}{2}$).

## Une fonction continue en un seul point {#un-seul-point}
$g(x) = x$ si $x \in \mathbb{Q}$, $0$ sinon : continue en $0$ seulement.

## $f$ continue sur $\mathbb{R}$ et $f^2 = 1$ : conclusion et argument {#carre-un}
$f$ est constante ($1$ ou $-1$) : sinon elle prendrait $1$ et $-1$, donc $0$ par le théorème des valeurs intermédiaires.

## Partie entière en $1$ {#partie-entiere}
Continue à droite ($\lfloor x \rfloor = 1$ sur $[1, 2[$), pas à gauche ($\lfloor x \rfloor = 0$ sur $[0, 1[$) : discontinue en $1$.
