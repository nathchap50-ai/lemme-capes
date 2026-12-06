---
id: developpements-limites
titre: "Développements limités : définition et opérations"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[formule-taylor-young]]"]
ouvre_sur: ["[[dl-usuels]]"]
voir_aussi: ["[[relations-comparaison]]", "[[developpements-serie-entiere]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $I$ un intervalle, $a$ un point de $I$ ou une extrémité réelle de $I$, $f$ une fonction définie sur $I$ (ou sur $I \setminus \{a\}$) et $n \in \mathbb{N}$. On dit que $f$ admet un **développement limité d'ordre $n$ en $a$** (DL$_n(a)$) s'il existe des réels $c_0, \dots, c_n$ tels que, quand $x \to a$ :

$$
f(x) = c_0 + c_1(x-a) + \dots + c_n(x-a)^n + o\bigl((x-a)^n\bigr).
$$

Le polynôme $\sum_{k=0}^{n} c_k (x-a)^k$ est la **partie régulière** du DL. En posant $x = a + h$, on se ramène toujours à un DL en $0$ de $h \mapsto f(a+h)$.

**Premières propriétés.**
- **Unicité** : si $f$ admet un DL$_n(a)$, ses coefficients sont uniques.
- **Troncature** : un DL$_n(a)$ donne un DL$_p(a)$ pour tout $p \leq n$, en supprimant les termes de degré $> p$.
- **Petits ordres** : $f$ a un DL$_0(a)$ si et seulement si $f$ a une limite finie $c_0$ en $a$ ; $f$ (définie en $a$) a un DL$_1(a)$ si et seulement si $f$ est dérivable en $a$, avec $c_0 = f(a)$ et $c_1 = f'(a)$.
- **Parité** : si $f$ est paire (resp. impaire) et admet un DL$_n(0)$, les coefficients d'indice impair (resp. pair) sont nuls.
- **Forme normalisée et équivalent** : si $f(x) = c_p (x-a)^p + \dots + c_n (x-a)^n + o((x-a)^n)$ avec $c_p \neq 0$ et $p \leq n$, alors $f(x) \sim c_p (x-a)^p$.

**Existence.** Si $f$ est $n$ fois dérivable en $a$, la [[formule-taylor-young]] fournit le DL$_n(a)$, avec $c_k = \frac{f^{(k)}(a)}{k!}$. La réciproque est fausse dès $n = 2$.

**Opérations (en $0$).** Soit $f(x) = P(x) + o(x^n)$ et $g(x) = Q(x) + o(x^n)$, $P$ et $Q$ de degré $\leq n$.
- **Somme** : $f + g = P + Q + o(x^n)$.
- **Produit** : $fg = $ (produit $PQ$ tronqué au degré $n$) $+ o(x^n)$.
- **Composition** : si $u(x) \to 0$ quand $x \to 0$, $u$ a un DL$_n(0)$ et $g$ a un DL$_n(0)$, on obtient un DL$_n(0)$ de $g \circ u$ en substituant le DL de $u$ dans celui de $g$ et en tronquant au degré $n$. **Il faut $u(x) \to 0$.**
- **Inverse** : si $u(x) \to 0$, $\frac{1}{1 - u(x)} = 1 + u(x) + \dots + u(x)^n + o(u(x)^n)$ ; un quotient $\frac{f}{g}$ avec $g(0) \neq 0$ se traite en écrivant $g = g(0)(1 - u)$.
- **Primitivation** : si $f$ est dérivable sur un intervalle contenant $0$ et $f'(x) = \sum_{k=0}^{n} c_k x^k + o(x^n)$, alors $f(x) = f(0) + \sum_{k=0}^{n} \frac{c_k}{k+1}x^{k+1} + o(x^{n+1})$.

## Hypothèses à vérifier

- **Composition : la fonction intérieure doit tendre vers $0$.** On n'écrit pas $e^{\cos x} = 1 + \cos x + \frac{\cos^2 x}{2} + \dots$ : le DL de $\exp$ en $0$ ne s'applique qu'à une quantité qui tend vers $0$, et $\cos x \to 1$. On écrit $e^{\cos x} = e \cdot e^{\cos x - 1}$, avec $\cos x - 1 \to 0$.
- **On intègre un DL, on ne le dérive pas.** Avec $f(x) = x^3\sin\frac1x$, $f(0) = 0$ : $f(x) = o(x^2)$, mais $f'(x) = 3x^2 \sin\frac1x - x\cos\frac1x$ n'a pas de DL$_1(0)$, car $\frac{f'(x)}{x} = 3x\sin\frac1x - \cos\frac1x$ n'a pas de limite en $0$. Dériver le DL$_2$ nul de $f$ donnerait à tort $f'(x) = o(x)$.
- **Le DL ne détermine pas la fonction.** $f(x) = e^{-1/x^2}$ ($f(0) = 0$) a en $0$ un DL nul à tout ordre sans être nulle hors de $0$.

## Démonstration

**Unicité.** Si $\sum_{k=0}^{n} c_k x^k - \sum_{k=0}^{n} d_k x^k = o(x^n)$ et si les coefficients ne sont pas tous égaux, soit $p$ le plus petit indice tel que $c_p \neq d_p$. En divisant par $x^p$ : $(c_p - d_p) + \sum_{k > p}(c_k - d_k)x^{k-p} = o(x^{n-p})$, et le passage à la limite en $0$ donne $c_p - d_p = 0$, contradiction.

**Parité.** Si $f$ est paire, $f(x) = f(-x) = \sum_{k} c_k (-1)^k x^k + o(x^n)$ ; par unicité, $c_k = (-1)^k c_k$, donc $c_k = 0$ pour $k$ impair.

**Produit.** $fg = PQ + P\,o(x^n) + Q\,o(x^n) + o(x^n)o(x^n)$. Les polynômes $P$ et $Q$ étant bornés au voisinage de $0$, les trois derniers termes sont des $o(x^n)$ ; dans $PQ$, les termes de degré $> n$ sont aussi des $o(x^n)$.

**Primitivation.** Posons $R(x) = f(x) - f(0) - \sum_{k=0}^{n} \frac{c_k}{k+1}x^{k+1}$. Alors $R(0) = 0$ et $R'(x) = f'(x) - \sum_{k=0}^n c_k x^k = o(x^n)$. Soit $\varepsilon > 0$ et $\delta > 0$ tel que $|R'(t)| \leq \varepsilon |t|^n$ pour $|t| < \delta$. Pour $0 < |x| < \delta$, l'égalité des [[accroissements-finis]] donne $c$ entre $0$ et $x$ avec $|R(x)| = |R'(c)|\,|x| \leq \varepsilon |x|^{n+1}$. Donc $R(x) = o(x^{n+1})$.

## Exemples et contre-exemples

- **Série géométrique tronquée.** Pour $x \neq 1$, $\frac{1}{1-x} - \sum_{k=0}^{n} x^k = \frac{x^{n+1}}{1-x} = o(x^n)$, d'où $\frac{1}{1-x} = 1 + x + \dots + x^n + o(x^n)$.
- **Produit.** À l'ordre $3$ : $\frac{\sin x}{1 - x} = \left(x - \frac{x^3}{6}\right)(1 + x + x^2) + o(x^3) = x + x^2 + \frac56 x^3 + o(x^3)$.
- **Composition.** $\cos x - 1 = -\frac{x^2}{2} + \frac{x^4}{24} + o(x^4) =: u$, qui tend vers $0$ et vérifie $u^2 = \frac{x^4}{4} + o(x^4)$. Donc $e^{\cos x} = e\left(1 + u + \frac{u^2}{2} + o(u^2)\right) = e\left(1 - \frac{x^2}{2} + \frac{x^4}{6}\right) + o(x^4)$.
- **Fonction plate.** $f(x) = e^{-1/x^2}$, $f(0) = 0$ : avec $y = \frac{1}{x^2} \to +\infty$, $\frac{|f(x)|}{|x|^n} = y^{n/2}e^{-y} \to 0$ par croissances comparées. Donc $f(x) = o(x^n)$ pour tout $n$.

## Erreurs classiques

- **Composer avec une fonction intérieure qui ne tend pas vers $0$** (cas $e^{\cos x}$, $\ln(1 + e^x)$ en $0$…).
- **Mélanger les précisions** : garder un terme en $x^5$ à côté d'un $o(x^4)$, ou annoncer un DL d'ordre $4$ en n'ayant développé un facteur qu'à l'ordre $2$. Dans un produit $f g$ avec $f(x) \sim c x^p$, il suffit de développer $g$ à l'ordre $n - p$.
- **Simplifier des restes** : $o(x^3) - o(x^3)$ est un $o(x^3)$, pas $0$.
- **Dériver un DL** sans savoir que $f'$ en possède un.
- **Confondre DL et développement en série entière** : un DL est une égalité à un ordre fini avec un reste négligeable ; le rapport du jury bac+3 2026 signale cette confusion.

## À l'oral

Les DL ne figurent pas au programme du lycée ; ils restent un outil du professeur.

- **Leçon 30 (limites de fonctions)** : pour fabriquer des exercices de limites avec des formes indéterminées ou vérifier un résultat, le DL est l'outil le plus sûr ; en classe, on passe par des taux d'accroissement ou des factorisations.
- **Leçon 32 (nombre dérivé)** : le DL$_1$ n'est autre que l'approximation affine ; c'est l'occasion de dire que « dérivable » et « DL d'ordre $1$ » sont équivalents, et que cela s'arrête à l'ordre $1$.
- **Oral 1 bac+3** : définition, unicité avec preuve, règles de calcul (composition avec sa condition), primitivation avec preuve, contre-exemples ($x^3\sin\frac1x$ pour la dérivation, $e^{-1/x^2}$ pour la fonction plate).

## Pour aller plus loin

Les DL usuels sont regroupés dans [[dl-usuels]] et leurs usages (limites, position de la tangente, asymptotes) dans [[applications-dl]]. Une fonction développable en série entière admet des DL à tout ordre ; la fonction $e^{-1/x^2}$ montre que la réciproque est fausse ([[developpements-serie-entiere]]).
