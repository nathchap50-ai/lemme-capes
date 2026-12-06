---
notions: [developpements-limites]
origine: lemme
relecture: a-relire
---

## Définir « $f$ admet un DL d'ordre $n$ en $a$ » {#definition}
Il existe des réels $c_0, \dots, c_n$ tels que $f(x) = \sum_{k=0}^{n} c_k (x-a)^k + o\bigl((x-a)^n\bigr)$ quand $x \to a$.

## DL d'ordre $0$ et d'ordre $1$ : que signifient-ils ? {#petits-ordres}
DL$_0(a)$ : $f$ a une limite finie en $a$. DL$_1(a)$ (pour $f$ définie en $a$) : $f$ est dérivable en $a$, avec $c_0 = f(a)$, $c_1 = f'(a)$.

## Condition pour composer deux DL en $0$ {#composition}
La fonction intérieure $u$ doit tendre vers $0$. Pour $e^{\cos x}$, on écrit $e \cdot e^{\cos x - 1}$.

## Peut-on dériver un DL ? L'intégrer ? {#deriver-integrer}
L'intégrer oui : si $f' = P + o(x^n)$, alors $f = f(0) + \int_0^x P + o(x^{n+1})$. Le dériver non en général : $x^3\sin\frac1x$ est un $o(x^2)$ dont la dérivée n'est pas un $o(x)$.

## DL d'une fonction paire en $0$ {#parite}
Les coefficients d'indice impair sont nuls, par unicité du DL appliquée à $f(x) = f(-x)$.

## Une fonction non nulle dont tous les DL en $0$ sont nuls {#fonction-plate}
$f(x) = e^{-1/x^2}$, $f(0) = 0$ : $\frac{f(x)}{x^n} \to 0$ pour tout $n$ par croissances comparées.

## Dans un produit $fg$ avec $f(x) \sim cx^p$, à quel ordre développer $g$ pour un DL$_n$ ? {#ordre-produit}
À l'ordre $n - p$ : les termes suivants de $g$, multipliés par $x^p$, sont des $o(x^n)$.

## DL$_4(0)$ de $e^{\cos x}$ {#exemple-composition}
$e\left(1 - \frac{x^2}{2} + \frac{x^4}{6}\right) + o(x^4)$, en posant $u = \cos x - 1$ et en utilisant $e^u = 1 + u + \frac{u^2}{2} + o(u^2)$.
