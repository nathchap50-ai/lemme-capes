---
id: relations-comparaison-demo-1
type: demonstration
titre: "Somme d'équivalents de même signe"
notions: [relations-comparaison]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [sommer-des-equivalents]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(u_n)$, $(u'_n)$, $(v_n)$, $(v'_n)$ quatre suites réelles avec $u'_n > 0$ et $v'_n > 0$ pour tout $n$.

1. On suppose $u_n \sim u'_n$ et $v_n \sim v'_n$. Montre que $u_n + v_n \sim u'_n + v'_n$.
2. Montre par un exemple que la conclusion peut tomber si l'on supprime l'hypothèse de signe.
3. Application : donne un équivalent simple de $\sqrt{n} + \ln n + \sin n$ quand $n \to +\infty$.

## Indices
1. Traduis $u_n \sim u'_n$ par : pour tout $\varepsilon > 0$, $|u_n - u'_n| \leq \varepsilon u'_n$ à partir d'un certain rang.
2. Utilise l'inégalité triangulaire sur $(u_n + v_n) - (u'_n + v'_n)$.
3. Pour la question 2, fais en sorte que $u'_n + v'_n$ soit nul.
4. Pour la question 3, n'additionne pas des équivalents : compare chaque terme à $\sqrt n$.

## Étape clé
La majoration $\varepsilon u'_n + \varepsilon v'_n = \varepsilon(u'_n + v'_n)$ n'est une majoration par $\varepsilon\,|u'_n + v'_n|$ que parce que $u'_n$ et $v'_n$ sont positifs.

## Corrigé
**1.** Comme $u'_n \neq 0$ et $v'_n \neq 0$, les hypothèses s'écrivent $\frac{u_n}{u'_n} \to 1$ et $\frac{v_n}{v'_n} \to 1$. Soit $\varepsilon > 0$. Il existe $N$ tel que, pour $n \geq N$, $\left|\frac{u_n}{u'_n} - 1\right| \leq \varepsilon$ et $\left|\frac{v_n}{v'_n} - 1\right| \leq \varepsilon$, c'est-à-dire, en multipliant par $u'_n > 0$ et $v'_n > 0$ :

$$
|u_n - u'_n| \leq \varepsilon u'_n \quad\text{et}\quad |v_n - v'_n| \leq \varepsilon v'_n.
$$

Par l'inégalité triangulaire, pour $n \geq N$,

$$
\bigl|(u_n + v_n) - (u'_n + v'_n)\bigr| \leq \varepsilon u'_n + \varepsilon v'_n = \varepsilon (u'_n + v'_n).
$$

Comme $u'_n + v'_n > 0$, on divise : $\left|\frac{u_n + v_n}{u'_n + v'_n} - 1\right| \leq \varepsilon$ pour $n \geq N$. Donc $\frac{u_n + v_n}{u'_n + v'_n} \to 1$, soit $u_n + v_n \sim u'_n + v'_n$.

**2.** Prenons $u_n = n + 1$, $u'_n = n$, $v_n = v'_n = -n$ (ici $v'_n < 0$). On a bien $u_n \sim u'_n$ et $v_n \sim v'_n$. Mais $u_n + v_n = 1$ et $u'_n + v'_n = 0$ : la suite constante $1$ n'est pas nulle à partir d'un certain rang, donc $1 \not\sim 0$.

**3.** On a $\ln n = o(\sqrt n)$ par croissances comparées et $|\sin n| \leq 1$, donc $\sin n = o(\sqrt n)$. Ainsi

$$
\sqrt n + \ln n + \sin n = \sqrt n \left(1 + \frac{\ln n}{\sqrt n} + \frac{\sin n}{\sqrt n}\right),
$$

et la parenthèse tend vers $1$ : $\sqrt n + \ln n + \sin n \sim \sqrt n$. On n'a pas sommé d'équivalents (d'ailleurs $\sin n$ n'a pas d'équivalent simple) : on a écrit la somme comme le terme dominant plus des termes négligeables devant lui.

## Erreurs fréquentes
- Écrire $|u_n + v_n - u'_n - v'_n| \leq \varepsilon(u'_n + v'_n)$ sans dire où sert la positivité.
- Diviser par $u'_n + v'_n$ sans avoir vérifié qu'il est non nul.
- À la question 3, chercher un équivalent de $\sin n$ : il n'y en a pas d'utile, seule la majoration $|\sin n| \leq 1$ compte.
