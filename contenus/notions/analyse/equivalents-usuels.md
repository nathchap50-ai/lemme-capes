---
id: equivalents-usuels
titre: "Équivalents usuels et calculs d'équivalents"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[relations-comparaison]]", "[[puissances-croissances-comparees]]"]
ouvre_sur: []
voir_aussi: ["[[dl-usuels]]", "[[derivabilite]]", "[[comparaison-serie-integrale]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Équivalents usuels en $0$.** Quand $x \to 0$ :

$$
\sin x \sim x, \quad \tan x \sim x, \quad \ln(1+x) \sim x, \quad e^x - 1 \sim x, \quad \arctan x \sim x, \quad \arcsin x \sim x,
$$

$$
1 - \cos x \sim \frac{x^2}{2}, \qquad (1+x)^\alpha - 1 \sim \alpha x \quad (\alpha \in \mathbb{R}^*), \qquad \operatorname{sh} x \sim x, \qquad \operatorname{ch} x - 1 \sim \frac{x^2}{2}.
$$

**Principe commun.** Si $f$ est dérivable en $0$, avec $f(0) = 0$ et $f'(0) \neq 0$, alors $f(x) \sim f'(0)\,x$ quand $x \to 0$.

**Substitution.** Si $f(x) \sim g(x)$ quand $x \to 0$ et si $u_n \to 0$ avec $u_n \neq 0$ à partir d'un certain rang, alors $f(u_n) \sim g(u_n)$. Exemple : $\sin\frac1n \sim \frac1n$, $\ln\left(1 + \frac{1}{n^2}\right) \sim \frac{1}{n^2}$.

**En $+\infty$.** $H_n = \sum_{k=1}^{n} \frac1k \sim \ln n$ ; un polynôme est équivalent à son terme de plus haut degré ; la formule de Stirling $n! \sim \sqrt{2\pi n}\,\left(\frac{n}{e}\right)^n$ est à connaître pour la culture.

**Logarithme et exponentielle.**
- Si $u_n \sim v_n$, termes strictement positifs, et $v_n \to \ell \in [0, +\infty]$ avec $\ell \neq 1$, alors $\ln u_n \sim \ln v_n$.
- $e^{u_n} \sim e^{v_n} \iff u_n - v_n \to 0$.

## Hypothèses à vérifier

- **La variable doit tendre vers $0$.** $\sin x \sim x$ est un énoncé en $0$. Avec $u_n = n$, $\frac{\sin n}{n} \to 0$ : $\sin n \not\sim n$.
- **$f'(0) \neq 0$ dans le principe commun.** Pour $f = \cos - 1$, $f'(0) = 0$ et l'on obtiendrait « $\cos x - 1 \sim 0$ », ce qui est faux : la fonction ne s'annule en aucun point de $]-2\pi, 2\pi[$ autre que $0$. Il faut aller à l'ordre $2$.
- **$\ell \neq 1$ pour le logarithme.** $1 + \frac1n \sim 1 + \frac2n$ (les deux tendent vers $1$), mais $\ln\left(1 + \frac1n\right) \sim \frac1n$ et $\ln\left(1 + \frac2n\right) \sim \frac2n$ ne sont pas équivalents (quotient de limite $\frac12$).
- **$u_n \neq 0$ pour la substitution.** Elle garantit que l'on écrit $f(u_n) = h(u_n)\,g(u_n)$ avec $h(u_n) \to 1$, la fonction $h$ n'étant définie qu'au voisinage de $0$ privé de $0$.

## Démonstration

**Principe commun.** Pour $x \neq 0$ voisin de $0$, $\frac{f(x)}{f'(0)\,x} = \frac{1}{f'(0)} \cdot \frac{f(x) - f(0)}{x - 0} \to \frac{f'(0)}{f'(0)} = 1$ ([[derivabilite]]). On l'applique à $\sin$, $\tan$, $x \mapsto \ln(1+x)$, $x \mapsto e^x - 1$, $\arctan$, $\arcsin$, $\operatorname{sh}$, $x \mapsto (1+x)^\alpha - 1$, dont les dérivées en $0$ valent $1$ (ou $\alpha$).

**$1 - \cos x$.** $1 - \cos x = 2\sin^2\frac{x}{2}$ et $\sin\frac x2 \sim \frac x2$, donc, par produit d'équivalents, $1 - \cos x \sim 2 \cdot \frac{x^2}{4} = \frac{x^2}{2}$. De même $\operatorname{ch} x - 1 = 2\operatorname{sh}^2\frac x2$.

**$H_n \sim \ln n$.** Pour $k \geq 1$ et $t \in [k, k+1]$, $\frac{1}{k+1} \leq \frac1t \leq \frac1k$. En intégrant puis en sommant ([[comparaison-serie-integrale]]) : $\ln(n+1) \leq H_n \leq 1 + \ln n$. On divise par $\ln n > 0$ ($n \geq 2$) ; comme $\frac{\ln(n+1)}{\ln n} = 1 + \frac{\ln(1 + 1/n)}{\ln n} \to 1$ et $\frac{1 + \ln n}{\ln n} \to 1$, le théorème d'encadrement donne $\frac{H_n}{\ln n} \to 1$.

**Logarithme.** $\ln u_n = \ln v_n + \ln\frac{u_n}{v_n}$, et $\ln\frac{u_n}{v_n} \to 0$. Si $\ell \neq 1$, $\ln v_n$ tend vers $\ln \ell \neq 0$ ou vers $\pm\infty$, donc ne tend pas vers $0$ et ne s'annule pas à partir d'un certain rang ; alors $\frac{\ln u_n}{\ln v_n} = 1 + \frac{\ln(u_n/v_n)}{\ln v_n} \to 1$.

## Exemples et contre-exemples

- $\displaystyle\lim_{n \to +\infty} \left(1 + \frac1n\right)^n = e$ : $n \ln\left(1 + \frac1n\right) \sim n \cdot \frac1n = 1$, donc l'exposant tend vers $1$, puis on compose par $\exp$, qui est **continue** (on compose une limite, pas un équivalent).
- $n^{1/n} - 1 = e^{\frac{\ln n}{n}} - 1 \sim \frac{\ln n}{n}$, car $\frac{\ln n}{n} \to 0$ et $\frac{\ln n}{n} \neq 0$ pour $n \geq 2$.
- $\ln(\cos x) = \ln\bigl(1 + (\cos x - 1)\bigr) \sim \cos x - 1 \sim -\frac{x^2}{2}$ quand $x \to 0$.
- **Contre-exemple, différence.** $\tan x \sim x$ et $\sin x \sim x$, mais $\tan x - \sin x \not\sim 0$. On factorise : $\tan x - \sin x = \tan x\,(1 - \cos x) \sim x \cdot \frac{x^2}{2} = \frac{x^3}{2}$.
- **Contre-exemple, exponentielle.** $n^2 + n \sim n^2$, mais $\frac{e^{n^2+n}}{e^{n^2}} = e^n \to +\infty$.

## Erreurs classiques

- **Remplacer dans une somme.** Dans $\frac{\tan x - \sin x}{x^3}$, remplacer $\tan x$ et $\sin x$ par $x$ donne $0$, alors que la limite vaut $\frac12$. On ne remplace par un équivalent que dans un **produit** ou un **quotient**.
- **Composer par $\exp$** : de $u_n \sim v_n$ on ne déduit pas $e^{u_n} \sim e^{v_n}$.
- **« $\cos x \sim 1$, donc $1 - \cos x \sim 0$ »** : c'est encore une différence d'équivalents.
- **Oublier que la variable doit tendre vers $0$** : écrire $\sin(n) \sim n$, ou $\ln(1 + x) \sim x$ en $+\infty$.
- **Puissance variable** : $\cos\frac1n \sim 1$ n'entraîne pas $\left(\cos\frac1n\right)^{n^2} \to 1$ ; la limite vaut $e^{-1/2}$.

## À l'oral

- **Leçon 32 (nombre dérivé)** et **leçon 30 (limites de fonctions)** : en terminale, $\lim_{x \to 0} \frac{\sin x}{x} = 1$, $\lim_{x \to 0} \frac{e^x - 1}{x} = 1$ et $\lim_{x \to 0} \frac{\ln(1+x)}{x} = 1$ s'obtiennent comme des nombres dérivés en $0$. C'est exactement le principe commun ci-dessus ; le mot « équivalent » reste du côté du professeur.
- **Leçons 33 et 34 (exponentielle, logarithme)** : un développement possible est la limite $\left(1 + \frac{x}{n}\right)^n \to e^x$, avec le passage au logarithme et l'argument de continuité de $\exp$ bien isolé.
- **Leçon 28 (suites, limites)** : les formes indéterminées $1^\infty$ sont l'occasion de montrer pourquoi « $1^\infty = 1$ » est faux.
- **Oral 1 bac+3** : on attend la liste des équivalents usuels avec leur justification par la dérivée, et les deux interdits (somme, composition) illustrés par un exemple chacun.

## Pour aller plus loin

Quand une différence d'équivalents se simplifie, il faut des [[developpements-limites]] : ils gardent les termes suivants que l'équivalent oublie. Les [[dl-usuels]] contiennent tous les équivalents ci-dessus comme premier terme non nul.
