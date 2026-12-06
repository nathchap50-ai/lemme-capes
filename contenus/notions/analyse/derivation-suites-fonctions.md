---
id: derivation-suites-fonctions
titre: "Dérivation d'une limite de suite de fonctions"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[regularite-limite-uniforme]]"]
ouvre_sur: []
voir_aussi: ["[[theoreme-fondamental-analyse]]", "[[series-entieres-regularite]]"]
origine: lemme
relecture: a-relire
---

# Dérivation d'une limite de suite de fonctions

## Énoncé

Soit $I$ un intervalle de $\mathbb{R}$ non réduit à un point, $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, et $(f_n)$ une suite de fonctions de $I$ dans $\mathbb{K}$.

**Théorème (classe $C^1$).** On suppose :

1. chaque $f_n$ est de classe $C^1$ sur $I$ ;
2. il existe $x_0 \in I$ tel que la suite numérique $(f_n(x_0))$ converge ;
3. la suite $(f_n')$ converge uniformément sur tout segment inclus dans $I$ vers une fonction $g$.

Alors $(f_n)$ converge uniformément sur tout segment de $I$ vers une fonction $f$, $f$ est de classe $C^1$ sur $I$ et $f' = g$, c'est-à-dire
$$
\left(\lim_{n \to +\infty} f_n\right)' = \lim_{n \to +\infty} f_n'.
$$

**Version $C^k$** ($k \geq 1$). Si les $f_n$ sont de classe $C^k$ sur $I$, si pour tout $j \in \llbracket 0, k-1 \rrbracket$ la suite $(f_n^{(j)})$ converge simplement sur $I$, et si $(f_n^{(k)})$ converge uniformément sur tout segment de $I$, alors la limite $f$ est de classe $C^k$ sur $I$ et $f^{(j)} = \lim_n f_n^{(j)}$ pour tout $j \in \llbracket 0, k \rrbracket$.

Ce qui doit converger uniformément, ce sont **les dérivées**, et non les fonctions elles-mêmes.

## Hypothèses à vérifier

- **La convergence uniforme des $f_n$ ne suffit pas.** $f_n(x) = \sqrt{x^2 + \frac{1}{n^2}}$ ($n \geq 1$) est de classe $C^\infty$ sur $\mathbb{R}$ et converge uniformément vers $|x|$ (écart majoré par $\frac1n$), qui n'est pas dérivable en $0$.
- **Même quand la limite est dérivable, les dérivées peuvent ne pas converger.** $f_n(x) = \frac{\sin(nx)}{n}$ converge uniformément vers $0$ sur $\mathbb{R}$ ($|f_n| \leq \frac1n$), mais $f_n'(\pi) = \cos(n\pi) = (-1)^n$ n'a pas de limite.
- **La convergence simple des dérivées ne suffit pas.** Pour $n \geq 1$, $f_n(x) = \dfrac{x}{1 + n^2 x^2}$. Comme $1 + n^2x^2 \geq 2n|x|$, $|f_n(x)| \leq \frac{1}{2n}$ : $(f_n)$ converge uniformément vers $0$ sur $\mathbb{R}$. On calcule $f_n'(x) = \dfrac{1 - n^2x^2}{(1 + n^2x^2)^2}$ : $f_n'(0) = 1$ et, pour $x \neq 0$, $f_n'(x) \to 0$. La limite simple $g$ des dérivées vaut $1$ en $0$, alors que la limite $f = 0$ a pour dérivée $0$ en $0$ : $f' \neq g$. (La convergence de $(f_n')$ n'est pas uniforme au voisinage de $0$ : $g$ n'est pas continue.)
- **Il faut un point de convergence.** $f_n = n$ (fonction constante) : $f_n' = 0$ converge uniformément, mais $(f_n)$ ne converge en aucun point.

## Démonstration

Soit $x \in I$. Comme $f_n$ est de classe $C^1$, le [[theoreme-fondamental-analyse]] donne
$$
f_n(x) = f_n(x_0) + \int_{x_0}^x f_n'(t)\,\mathrm{d}t.
$$

- Les $f_n'$ sont continues et convergent uniformément sur tout segment vers $g$ : $g$ est continue sur $I$ et $\int_{x_0}^x f_n' \to \int_{x_0}^x g$, uniformément sur tout segment ([[regularite-limite-uniforme]], théorème sur les primitives).
- $f_n(x_0)$ converge vers un nombre $\ell$.

Donc $f_n(x) \to f(x) := \ell + \int_{x_0}^x g(t)\,\mathrm{d}t$ pour tout $x \in I$. Comme $g$ est continue, $f$ est de classe $C^1$ et $f' = g$, de nouveau par le théorème fondamental.

Uniformité sur un segment $[c,d] \subset I$ contenant $x_0$ (cela suffit, tout segment de $I$ étant contenu dans un tel segment) : pour $x \in [c,d]$,
$$
|f_n(x) - f(x)| \leq |f_n(x_0) - \ell| + (d - c)\,\|f_n' - g\|_{\infty, [c,d]},
$$
majorant indépendant de $x$ qui tend vers $0$.

La version $C^k$ s'obtient par récurrence sur $k$, en appliquant le cas $C^1$ à la suite $(f_n^{(k-1)})$.

## Exemples et contre-exemples

- **La somme de la série exponentielle est sa propre dérivée.** Soit $S_n(x) = \sum_{k=0}^{n} \frac{x^k}{k!}$ et $E(x)$ la somme de la série, qui converge pour tout réel $x$. Pour $|x| \leq A$, $|E(x) - S_n(x)| \leq \sum_{k > n} \frac{A^k}{k!}$, reste d'une série convergente : $(S_n)$ converge uniformément vers $E$ sur $[-A, A]$. Comme $S_n' = S_{n-1}$ pour $n \geq 1$, $(S_n')$ converge uniformément vers $E$ sur tout segment, et $S_n(0) = 1$. Le théorème donne : $E$ est de classe $C^1$ et $E' = E$, $E(0) = 1$.
- **Sur un intervalle qui évite le point anguleux.** Sur $]0, +\infty[$, $f_n(x) = \sqrt{x^2 + \frac{1}{n^2}}$ a pour dérivée $\frac{x}{\sqrt{x^2 + 1/n^2}}$ ; pour $x \geq a > 0$, $0 \leq 1 - f_n'(x) = \dfrac{\sqrt{x^2 + 1/n^2} - x}{\sqrt{x^2 + 1/n^2}} \leq \dfrac{1/n}{x} \leq \dfrac{1}{na}$. Convergence uniforme des dérivées sur tout segment de $]0, +\infty[$ : la limite $x \mapsto x$ y est $C^1$ de dérivée $1$, comme prévu.
- **Contre-exemples à retenir** : $\sqrt{x^2 + 1/n^2}$ (limite non dérivable), $\frac{\sin(nx)}{n}$ (dérivées divergentes), $\frac{x}{1 + n^2x^2}$ (dérivées convergentes vers autre chose que $f'$).

## Erreurs classiques

- **« $(f_n)$ converge uniformément vers $f$, donc $f$ est dérivable et $f' = \lim f_n'$. »** Les trois contre-exemples ci-dessus le réfutent.
- **Vérifier la convergence uniforme des $f_n$ au lieu de celle des $f_n'$.** C'est l'hypothèse sur les dérivées qui compte ; pour les $f_n$, une convergence en un point suffit.
- **Se contenter de la convergence simple des dérivées.**
- **Oublier « sur tout segment ».** Sur un intervalle ouvert ou non borné, on n'a souvent la convergence uniforme que sur les segments ; c'est suffisant et il faut le dire ainsi.
- **Dériver « terme à terme » une somme infinie** comme une somme finie, sans vérifier les hypothèses (voir [[series-de-fonctions]]).

## À l'oral

La notion n'est pas au programme du lycée. Elle donne du recul pour :

- **Leçon 33 (fonctions exponentielles)** : si l'on définit l'exponentielle par une série, sa dérivabilité et la relation $\exp' = \exp$ reposent sur ce théorème. Au lycée, on admet l'existence d'une fonction dérivable égale à sa dérivée et valant $1$ en $0$ ; le professeur doit savoir qu'une construction existe.
- **Leçon 32 (nombre dérivé, fonction dérivée)** : l'exemple $\sqrt{x^2 + 1/n^2} \to |x|$ illustre qu'une courbe lisse peut approcher de très près une courbe anguleuse : la dérivabilité ne se lit pas sur un dessin.

**Oral 1 bac+3.** Énoncer le théorème avec ses trois hypothèses, le démontrer par le théorème fondamental de l'analyse et l'intégration d'une limite uniforme, puis donner les contre-exemples. Le jury apprécie qu'on situe ce théorème par rapport à celui de continuité : ici l'hypothèse forte porte sur les dérivées.

## Pour aller plus loin

Il existe une version sans continuité des dérivées : si $I$ est borné, si les $f_n$ sont dérivables sur $I$, si $(f_n(x_0))$ converge et si $(f_n')$ converge uniformément sur $I$, alors $(f_n)$ converge uniformément sur $I$ vers une fonction dérivable $f$ telle que $f' = \lim f_n'$. La preuve remplace l'intégrale par l'inégalité des accroissements finis ([[accroissements-finis]]).
