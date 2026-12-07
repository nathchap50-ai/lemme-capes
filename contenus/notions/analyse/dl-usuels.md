---
id: dl-usuels
titre: "Développements limités usuels"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[developpements-limites]]", "[[fonctions-trigonometriques]]"]
ouvre_sur: ["[[applications-dl]]"]
voir_aussi: ["[[equivalents-usuels]]", "[[formule-taylor-young]]", "[[developpements-serie-entiere]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Pour tout $n \in \mathbb{N}$, quand $x \to 0$ :

$$
e^x = \sum_{k=0}^{n} \frac{x^k}{k!} + o(x^n) = 1 + x + \frac{x^2}{2} + \dots + \frac{x^n}{n!} + o(x^n),
$$

$$
\cos x = \sum_{k=0}^{n} (-1)^k \frac{x^{2k}}{(2k)!} + o(x^{2n+1}), \qquad \sin x = \sum_{k=0}^{n} (-1)^k \frac{x^{2k+1}}{(2k+1)!} + o(x^{2n+2}),
$$

$$
\operatorname{ch} x = \sum_{k=0}^{n} \frac{x^{2k}}{(2k)!} + o(x^{2n+1}), \qquad \operatorname{sh} x = \sum_{k=0}^{n} \frac{x^{2k+1}}{(2k+1)!} + o(x^{2n+2}),
$$

$$
\frac{1}{1-x} = \sum_{k=0}^{n} x^k + o(x^n), \qquad \frac{1}{1+x} = \sum_{k=0}^{n} (-1)^k x^k + o(x^n),
$$

$$
\ln(1+x) = \sum_{k=1}^{n} (-1)^{k-1}\frac{x^k}{k} + o(x^n) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots + o(x^n),
$$

$$
\arctan x = \sum_{k=0}^{n} (-1)^k \frac{x^{2k+1}}{2k+1} + o(x^{2n+2}),
$$

et, pour $\alpha \in \mathbb{R}$, avec $\binom{\alpha}{k} = \frac{\alpha(\alpha-1)\cdots(\alpha-k+1)}{k!}$ :

$$
(1+x)^\alpha = \sum_{k=0}^{n} \binom{\alpha}{k} x^k + o(x^n) = 1 + \alpha x + \frac{\alpha(\alpha-1)}{2}x^2 + \dots + o(x^n).
$$

Cas particuliers à connaître : $\sqrt{1+x} = 1 + \frac x2 - \frac{x^2}{8} + o(x^2)$, $\frac{1}{\sqrt{1+x}} = 1 - \frac x2 + \frac{3x^2}{8} + o(x^2)$, $\tan x = x + \frac{x^3}{3} + \frac{2x^5}{15} + o(x^5)$.

## Hypothèses à vérifier

- **Ce sont des énoncés en $0$.** $\ln$ n'a pas de DL en $0$ (elle n'y a pas de limite finie) ; c'est $x \mapsto \ln(1+x)$ qui en a un. Pour un DL en $a \neq 0$, on pose $x = a + h$ : par exemple $\ln x = \ln a + \ln\left(1 + \frac ha\right)$ pour $a > 0$.
- **Un DL décrit $x \to 0$, à $n$ fixé.** L'égalité $\ln(1+x) = \sum_{k=1}^{n} (-1)^{k-1}\frac{x^k}{k} + o(x^n)$ ne dit pas que la somme $S_n(x) = \sum_{k=1}^{n} (-1)^{k-1}\frac{x^k}{k}$ tend vers $\ln(1+x)$ quand $n \to +\infty$ : pour $x = 2$, l'écart $\lvert S_n(2) - S_{n-1}(2)\rvert = \frac{2^n}{n}$ tend vers $+\infty$, donc $(S_n(2))$ n'a pas de limite finie.
- **Le reste « gagne un ordre » par parité.** $\sin$ est impaire, donc le coefficient de $x^{2n+2}$ est nul : la même partie régulière vaut à l'ordre $2n+2$, d'où le $o(x^{2n+2})$. Écrire $o(x^{2n+1})$ n'est pas faux, mais moins précis.
- **Domaine de $(1+x)^\alpha$.** Pour $\alpha$ non entier, $(1+x)^\alpha = e^{\alpha\ln(1+x)}$ n'est définie que pour $x > -1$, ce qui suffit au voisinage de $0$.

## Démonstration

**Par Taylor-Young.** $\exp$, $\cos$, $\sin$, $\operatorname{ch}$, $\operatorname{sh}$ et $x \mapsto (1+x)^\alpha$ sont de classe $\mathcal{C}^\infty$ au voisinage de $0$ ; on applique la [[formule-taylor-young]] avec $\exp^{(k)}(0) = 1$, $\cos^{(k)}(0) = \cos\left(\frac{k\pi}{2}\right)$, $\sin^{(k)}(0) = \sin\left(\frac{k\pi}{2}\right)$, et, pour $\varphi(x) = (1+x)^\alpha$, $\varphi^{(k)}(0) = \alpha(\alpha-1)\cdots(\alpha-k+1)$, d'où le coefficient $\binom{\alpha}{k}$.

**$\frac{1}{1-x}$.** Pour $x \neq 1$, $\frac{1}{1-x} - \sum_{k=0}^{n} x^k = \frac{x^{n+1}}{1-x}$, qui est un $o(x^n)$. On remplace $x$ par $-x$ pour $\frac{1}{1+x}$, et par $-x^2$ pour $\frac{1}{1+x^2} = \sum_{k=0}^{n}(-1)^k x^{2k} + o(x^{2n+1})$.

**Par primitivation** ([[developpements-limites]]). La dérivée de $x \mapsto \ln(1+x)$ est $\frac{1}{1+x} = \sum_{k=0}^{n-1}(-1)^k x^k + o(x^{n-1})$ ; on intègre terme à terme avec $\ln 1 = 0$, ce qui donne le DL$_n$ de $\ln(1+x)$. De même $\arctan' = \frac{1}{1+x^2}$ et $\arctan 0 = 0$.

**$\tan$.** $\tan$ est de classe $\mathcal{C}^\infty$ et impaire, donc $\tan x = x + a x^3 + b x^5 + o(x^5)$ (on a $\tan'(0) = 1$). Sa dérivée $1 + \tan^2$ admet aussi un DL ; par primitivation et unicité, il s'obtient en dérivant : $1 + 3ax^2 + 5bx^4 + o(x^4)$. Or $1 + \tan^2 x = 1 + x^2 + 2a x^4 + o(x^4)$. Par unicité, $3a = 1$ et $5b = 2a$ : $a = \frac13$, $b = \frac{2}{15}$.

## Exemples et contre-exemples

- **Arc sinus.** $\arcsin'(x) = (1 - x^2)^{-1/2} = 1 + \frac{x^2}{2} + \frac{3x^4}{8} + o(x^4)$ (on remplace $x$ par $-x^2$ dans le DL de $(1+x)^{-1/2}$ à l'ordre $2$). En intégrant : $\arcsin x = x + \frac{x^3}{6} + \frac{3x^5}{40} + o(x^5)$.
- **Logarithme d'un quotient.** $\ln\frac{1+x}{1-x} = \ln(1+x) - \ln(1-x) = 2\left(x + \frac{x^3}{3} + \frac{x^5}{5}\right) + o(x^6)$ : les termes pairs se compensent.
- **DL en $1$ de $\ln$.** $\ln(1 + h) = h - \frac{h^2}{2} + o(h^2)$, donc $\ln x = (x-1) - \frac{(x-1)^2}{2} + o\bigl((x-1)^2\bigr)$ quand $x \to 1$.
- **Contre-exemple.** $\sqrt{x}$ n'a pas de DL d'ordre $1$ en $0$ (à droite) : $\frac{\sqrt x}{x} = \frac{1}{\sqrt x} \to +\infty$, alors qu'un DL$_1$ imposerait une limite finie à ce quotient (le terme constant étant nul). Ce n'est pas de la forme $(1+x)^\alpha$.

## Erreurs classiques

- **Mettre des factorielles partout** : $\ln(1+x)$ et $\arctan x$ ont des coefficients en $\frac1k$, pas en $\frac1{k!}$.
- **Oublier l'alternance des signes** dans $\ln(1+x)$, $\cos$, $\sin$, $\arctan$, ou la mettre dans $\operatorname{ch}$ et $\operatorname{sh}$.
- **Coefficients binomiaux généralisés** : le coefficient de $x^2$ dans $(1+x)^\alpha$ est $\frac{\alpha(\alpha-1)}{2}$ ; pour $\alpha = \frac12$, cela donne $-\frac18$, souvent écrit $+\frac18$ ou $-\frac14$.
- **Confondre DL et développement en série entière** (relevé par le jury bac+3 2026) : un DL tronque à un ordre fixé et vaut au voisinage de $0$ ; la série entière demande d'étudier une convergence pour chaque $x$.
- **Appliquer un DL en $0$ à une quantité qui ne tend pas vers $0$** (cas $e^{\cos x}$, voir [[developpements-limites]]).

## À l'oral

Les DL usuels sont hors programme du lycée, mais leurs premiers termes y apparaissent sous forme d'inégalités ou d'approximations.

- **Leçon 33 (exponentielle)** : $e^x \geq 1 + x$ (convexité), l'approximation $e^h \approx 1 + h$ ; en développement, l'approximation de $e$ par $\sum_{k=0}^n \frac1{k!}$ avec une majoration de l'erreur (voir [[taylor-reste-integral]]).
- **Leçon 34 (logarithme)** : $\ln(1+x) \leq x$ pour $x > -1$, et $\lim_{x \to 0}\frac{\ln(1+x)}{x} = 1$.
- **Leçon 11 (trigonométrie)** : $|\sin x| \leq |x|$, $1 - \frac{x^2}{2} \leq \cos x$, et la justification des approximations « petits angles » en physique (leçon 44).
- **Oral 1 bac+3** : savoir redémontrer chaque DL (Taylor-Young ou primitivation), justifier l'ordre du reste, et dire en quoi un DL diffère d'une série entière.

## Pour aller plus loin

Toutes ces fonctions sont développables en série entière, avec les mêmes coefficients, sur un intervalle qui dépend de la fonction : $\mathbb{R}$ pour $\exp$, $\cos$, $\sin$ ; $]-1, 1[$ pour $\frac{1}{1-x}$ ; $]-1,1]$ pour $\ln(1+x)$ ([[developpements-serie-entiere]]). Leurs usages sont regroupés dans [[applications-dl]].
