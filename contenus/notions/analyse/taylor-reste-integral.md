---
id: taylor-reste-integral
titre: "Formule de Taylor avec reste intégral"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[integration-par-parties]]", "[[derivees-successives]]"]
ouvre_sur: ["[[developpements-serie-entiere]]"]
voir_aussi: ["[[formule-taylor-young]]", "[[theoreme-fondamental-analyse]]", "[[dl-usuels]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Formule de Taylor avec reste intégral.** Soit $I$ un intervalle de $\mathbb{R}$, $n \in \mathbb{N}$ et $f : I \to \mathbb{R}$ de classe $\mathcal{C}^{n+1}$ sur $I$. Pour tous $a$ et $x$ dans $I$ :

$$
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k + \int_a^x \frac{(x-t)^n}{n!}\,f^{(n+1)}(t)\,\mathrm{d}t.
$$

**Inégalité de Taylor-Lagrange.** Sous les mêmes hypothèses, si $|f^{(n+1)}| \leq M$ sur le segment d'extrémités $a$ et $x$, alors

$$
\left|f(x) - \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k\right| \leq M\,\frac{|x-a|^{n+1}}{(n+1)!}.
$$

Contrairement à la [[formule-taylor-young]], ces énoncés sont **globaux** : ils valent pour tout $x$ de $I$, pas seulement à la limite $x \to a$. Ils restent vrais pour une fonction à valeurs complexes.

## Hypothèses à vérifier

- **Classe $\mathcal{C}^{n+1}$, pas seulement $n+1$ fois dérivable.** Le reste est l'intégrale de $f^{(n+1)}$ ; il faut pouvoir l'intégrer. Pour $n = 0$, la formule est $f(x) = f(a) + \int_a^x f'(t)\,\mathrm{d}t$. Avec $f(x) = x^2\sin\frac{1}{x^2}$, $f(0) = 0$, $f$ est dérivable sur $\mathbb{R}$, mais $f'(x) = 2x\sin\frac{1}{x^2} - \frac{2}{x}\cos\frac{1}{x^2}$ ($x \neq 0$) n'est pas bornée au voisinage de $0$ : l'intégrale de $f'$ sur $[0,1]$ n'a pas de sens dans le cadre du programme (intégrale d'une fonction continue, ou continue par morceaux, sur un segment).
- **Le segment entre $a$ et $x$.** Si $x < a$, l'intégrale $\int_a^x$ est prise « à l'envers » ; on majore la valeur absolue du reste par $\left|\int_a^x |\cdots|\right|$, et la borne $M$ doit valoir sur $[x, a]$.
- **L'égalité de Taylor-Lagrange est réservée aux fonctions réelles.** Pour $f$ réelle de classe $\mathcal{C}^{n+1}$, il existe $c$ entre $a$ et $x$ tel que le reste vaille $\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$. Pour $f(t) = e^{it}$, $n = 0$, $a = 0$, $x = 2\pi$ : $f(2\pi) - f(0) = 0$, alors que $2\pi\, f'(c) = 2\pi i e^{ic}$ n'est jamais nul. L'**inégalité**, elle, reste vraie.

## Démonstration

**Formule, par récurrence sur $n$.** Pour $n = 0$, $f$ est de classe $\mathcal{C}^1$, donc $f$ est une primitive de la fonction continue $f'$ et $f(x) - f(a) = \int_a^x f'(t)\,\mathrm{d}t$ ([[theoreme-fondamental-analyse]]).

Supposons la formule vraie au rang $n$ pour toute fonction de classe $\mathcal{C}^{n+1}$ sur $I$, et soit $f$ de classe $\mathcal{C}^{n+2}$. On applique le rang $n$ à $f$, puis on intègre le reste par parties ([[integration-par-parties]]) avec $u = f^{(n+1)}$ et $v(t) = -\frac{(x-t)^{n+1}}{(n+1)!}$, toutes deux de classe $\mathcal{C}^1$, $v'(t) = \frac{(x-t)^n}{n!}$ :

$$
\int_a^x \frac{(x-t)^n}{n!}f^{(n+1)}(t)\,\mathrm{d}t = \left[-\frac{(x-t)^{n+1}}{(n+1)!}f^{(n+1)}(t)\right]_a^x + \int_a^x \frac{(x-t)^{n+1}}{(n+1)!}f^{(n+2)}(t)\,\mathrm{d}t.
$$

Le crochet vaut $\frac{f^{(n+1)}(a)}{(n+1)!}(x-a)^{n+1}$ : c'est le terme d'ordre $n+1$ du polynôme de Taylor. D'où la formule au rang $n+1$.

**Inégalité.** Sur le segment d'extrémités $a$ et $x$, $\left|\frac{(x-t)^n}{n!}f^{(n+1)}(t)\right| \leq M\frac{|x-t|^n}{n!}$, donc

$$
\left|\int_a^x \frac{(x-t)^n}{n!}f^{(n+1)}(t)\,\mathrm{d}t\right| \leq M \left|\int_a^x \frac{|x-t|^n}{n!}\,\mathrm{d}t\right| = M\frac{|x-a|^{n+1}}{(n+1)!}.
$$

**Retour à Taylor-Young.** Si $f$ est de classe $\mathcal{C}^{n+1}$, $f^{(n+1)}$ est bornée sur tout segment contenant $a$ et l'inégalité donne un reste $O((x-a)^{n+1})$, donc $o((x-a)^n)$.

## Exemples et contre-exemples

- **Calcul de $e$.** Avec $f = \exp$, $a = 0$, $x = 1$ et $M = e \leq 3$ : $\left|e - \sum_{k=0}^{n}\frac{1}{k!}\right| \leq \frac{3}{(n+1)!}$. Pour $n = 6$, l'erreur est inférieure à $\frac{3}{5040} < 10^{-3}$.
- **Les sommes $\sum_{k=0}^{n}\frac{x^k}{k!}$ tendent vers $e^x$.** Pour tout réel $x$, avec $M = e^{|x|}$, $\left|e^x - \sum_{k=0}^{n}\frac{x^k}{k!}\right| \leq e^{|x|}\frac{|x|^{n+1}}{(n+1)!} \to 0$ quand $n \to +\infty$ ($x$ fixé). C'est un énoncé à $x$ fixé et $n \to +\infty$, à l'inverse d'un DL.
- **Encadrement du logarithme.** Pour $g(x) = \ln(1+x)$ et $x \geq 0$, le reste a le signe de $g^{(n+1)}$ sur $[0, x]$, car $(x-t)^n \geq 0$. Comme $g''(t) = -\frac{1}{(1+t)^2} < 0$ (reste d'ordre $1$) et $g^{(3)}(t) = \frac{2}{(1+t)^3} > 0$ (reste d'ordre $2$), on obtient pour $x \geq 0$ :

$$
x - \frac{x^2}{2} \leq \ln(1+x) \leq x.
$$

- **Convexité.** Si $f$ est de classe $\mathcal{C}^2$ et $f'' \geq 0$, le reste d'ordre $1$ est positif (pour $x < a$ aussi : $(x-t)$ et $\mathrm{d}t$ changent tous deux de signe) : $f(x) \geq f(a) + f'(a)(x-a)$, la courbe est au-dessus de ses tangentes.

## Erreurs classiques

- **Utiliser Taylor-Young pour une inégalité** sur un intervalle (« $\ln(1+x) = x - \frac{x^2}{2} + o(x^2)$, donc $\ln(1+x) \geq x - \frac{x^2}{2}$ sur $[0,1]$ ») : il faut le reste intégral.
- **Se tromper dans le reste** : $(x-t)^n$ et non $(t-a)^n$, $n!$ dans l'intégrale et $(n+1)!$ dans la majoration.
- **Oublier l'hypothèse $\mathcal{C}^{n+1}$**, ou appliquer la formule d'ordre $n$ avec seulement $n$ dérivées.
- **Majorer $\left|\int_a^x\right|$ par $\int_a^x |\cdots|$ quand $x < a$** : cette dernière intégrale est négative.
- **Écrire l'égalité de Taylor-Lagrange pour une fonction complexe.**

## À l'oral

La formule est hors programme du lycée, mais elle fonde plusieurs résultats qu'on y enseigne.

- **Leçon 37 (intégrales, primitives)** : une intégration par parties itérée, avec une hypothèse de régularité qui se vérifie à chaque étape ; un développement possible est la formule suivie de l'inégalité de Taylor-Lagrange.
- **Leçon 38 (calculs d'intégrales exactes ou approchées)** et **leçon 41 (problèmes et algorithmes)** : approximation de $e$ par $\sum_{k=0}^{n}\frac{1}{k!}$ avec un critère d'arrêt garanti par l'inégalité ; un programme Python s'y prête.
- **Leçons 33 et 34 (exponentielle, logarithme)** : les inégalités $e^x \geq 1 + x$ et $x - \frac{x^2}{2} \leq \ln(1+x) \leq x$ ($x \geq 0$) sont des cas de reste de signe constant. En classe, on les obtient par étude de fonction.
- **Oral 1 bac+3** : énoncé avec ses hypothèses, preuve par récurrence, différence avec Taylor-Young (global contre local), contre-exemple de l'égalité de Lagrange pour $e^{it}$.

## Pour aller plus loin

Le reste intégral sert à montrer qu'une fonction est développable en série entière : on prouve que le reste tend vers $0$ quand $n \to +\infty$ ([[developpements-serie-entiere]]).
