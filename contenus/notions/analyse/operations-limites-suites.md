---
id: operations-limites-suites
titre: "Opérations sur les limites et formes indéterminées"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[limite-suite]]"]
ouvre_sur: []
voir_aussi: ["[[puissances-croissances-comparees]]", "[[relations-comparaison]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soient $(u_n)$ et $(v_n)$ deux suites réelles, $\ell$ et $\ell'$ deux réels.

**Limites finies.** Si $u_n \to \ell$ et $v_n \to \ell'$, alors $u_n + v_n \to \ell + \ell'$, $\lambda u_n \to \lambda \ell$ pour tout réel $\lambda$, $u_n v_n \to \ell\ell'$ et, si $\ell' \neq 0$, $v_n \neq 0$ à partir d'un certain rang et $\dfrac{u_n}{v_n} \to \dfrac{\ell}{\ell'}$.

**Limites infinies** (avec $\ell$ réel) :

| $\lim u_n$ | $\lim v_n$ | $\lim (u_n + v_n)$ | $\lim (u_n v_n)$ |
|---|---|---|---|
| $\ell$ | $+\infty$ | $+\infty$ | $+\infty$ si $\ell > 0$, $-\infty$ si $\ell < 0$, **indéterminé** si $\ell = 0$ |
| $+\infty$ | $+\infty$ | $+\infty$ | $+\infty$ |
| $+\infty$ | $-\infty$ | **indéterminé** | $-\infty$ |

**Inverse.** Si $v_n \to \pm\infty$, alors $\frac{1}{v_n} \to 0$. Si $v_n \to 0$ et $v_n > 0$ à partir d'un certain rang, alors $\frac{1}{v_n} \to +\infty$ (de même $-\infty$ si $v_n < 0$ à partir d'un rang).

**Formes indéterminées** : $+\infty - \infty$, $0 \times \infty$, $\dfrac{\infty}{\infty}$, $\dfrac00$, et pour les puissances $1^\infty$, $0^0$, $\infty^0$. « Indéterminée » signifie que les limites de $(u_n)$ et $(v_n)$ ne suffisent pas à conclure : tout peut arriver.

**Composition.** Si $u_n \to \ell$ et si $f$ est continue en $\ell$, alors $f(u_n) \to f(\ell)$ ; plus généralement, si $u_n \to a$ et $f(x) \to L$ quand $x \to a$ ($a$, $L$ finis ou infinis), alors $f(u_n) \to L$ ([[caracterisation-sequentielle]]).

## Hypothèses à vérifier

- **Existence des limites de départ.** Avec $u_n = (-1)^n$ et $v_n = -(-1)^n$, $u_n + v_n = 0$ converge alors qu'aucune des deux suites n'a de limite : on ne peut pas écrire $\lim(u_n + v_n) = \lim u_n + \lim v_n$.
- **$\ell' \neq 0$ pour le quotient.** Avec $u_n = \frac1n$ et $v_n = \frac{1}{n^2}$, $\frac{u_n}{v_n} = n \to +\infty$ ; avec $v_n = \frac1n$, le quotient vaut $1$.
- **Le signe pour l'inverse d'une suite de limite nulle.** $v_n = \frac{(-1)^n}{n} \to 0$, mais $\frac{1}{v_n} = (-1)^n n$ n'a pas de limite.
- **Les formes indéterminées ne se tranchent pas par une règle.** Pour $+\infty - \infty$ : $(n+1) - n \to 1$, $n^2 - n \to +\infty$, $n - n^2 \to -\infty$, $\big(n + (-1)^n\big) - n$ n'a pas de limite. Pour $1^\infty$ : $\left(1 + \frac1n\right)^n \to e$, $\left(1 + \frac{1}{n^2}\right)^n \to 1$, $\left(1 + \frac{1}{\sqrt n}\right)^n \to +\infty$.

## Démonstration

**Somme.** Soit $\varepsilon > 0$. Il existe $N_1$ et $N_2$ tels que $|u_n - \ell| \leq \frac\varepsilon2$ pour $n \geq N_1$ et $|v_n - \ell'| \leq \frac\varepsilon2$ pour $n \geq N_2$. Pour $n \geq \max(N_1, N_2)$, $|(u_n + v_n) - (\ell + \ell')| \leq |u_n - \ell| + |v_n - \ell'| \leq \varepsilon$.

**Produit.** On écrit $u_n v_n - \ell\ell' = u_n(v_n - \ell') + \ell'(u_n - \ell)$. La suite $(u_n)$ converge, donc elle est bornée par un réel $M > 0$ ([[limite-suite]]). Ainsi $|u_n v_n - \ell\ell'| \leq M|v_n - \ell'| + |\ell'|\,|u_n - \ell|$, et le membre de droite tend vers $0$ par le résultat sur les sommes. On conclut avec la seule définition : si $|x_n - L| \leq w_n$ pour tout $n$ et $w_n \to 0$, tout rang $N$ qui convient pour $w_n$ et $\varepsilon$ convient aussi pour $x_n$ (c'est le principe des [[comparaison-gendarmes|théorèmes de comparaison]], étudiés juste après).

**Inverse.** Si $\ell' \neq 0$, il existe $N$ tel que $|v_n - \ell'| \leq \frac{|\ell'|}{2}$ pour $n \geq N$, donc $|v_n| \geq \frac{|\ell'|}{2} > 0$. Pour $n \geq N$,
$$
\left|\frac{1}{v_n} - \frac{1}{\ell'}\right| = \frac{|v_n - \ell'|}{|v_n|\,|\ell'|} \leq \frac{2}{|\ell'|^2}\,|v_n - \ell'| \longrightarrow 0.
$$
Le quotient s'en déduit : $\frac{u_n}{v_n} = u_n \times \frac{1}{v_n}$.

**Une limite infinie.** Si $u_n \to +\infty$ et si $(v_n)$ est minorée par $m$ (c'est le cas si elle converge), alors pour tout $A$, il existe $N$ tel que $u_n \geq A - m$ pour $n \geq N$, d'où $u_n + v_n \geq A$.

## Exemples et contre-exemples

- **Terme dominant.** $\dfrac{3n^2 - n + 1}{2n^2 + 5} = \dfrac{3 - \frac1n + \frac{1}{n^2}}{2 + \frac{5}{n^2}} \to \dfrac32$.
- **Quantité conjuguée.** $\sqrt{n^2 + n} - n = \dfrac{n}{\sqrt{n^2 + n} + n} = \dfrac{1}{\sqrt{1 + \frac1n} + 1} \to \dfrac12$ (forme $+\infty - \infty$).
- **Forme $1^\infty$.** $\left(1 + \frac1n\right)^n = \exp\!\left(n \ln\!\left(1 + \frac1n\right)\right)$ ; or $n\ln\!\left(1 + \frac1n\right) = \dfrac{\ln(1 + x_n)}{x_n}$ avec $x_n = \frac1n \to 0$, et $\frac{\ln(1+x)}{x} \to 1$ quand $x \to 0$ (nombre dérivé de $\ln$ en $1$). Par composition, la suite tend vers $e^1 = e$.
- **Croissances comparées.** $\dfrac{n^3}{2^n} \to 0$ (voir [[puissances-croissances-comparees]]).

## Erreurs classiques

- Trancher une forme indéterminée par une règle inventée : « $\infty - \infty = 0$ », « $0 \times \infty = 0$ », « $1^\infty = 1$ ».
- Ne pas nommer l'argument : le rapport du jury bac+3 2026 demande que les passages à la limite soient explicités, car composition, somme, produit et comparaison ne sont pas interchangeables.
- Écrire $\lim(u_n + v_n) = \lim u_n + \lim v_n$ sans savoir que ces limites existent (le rapport 2025 pénalise l'usage de la notation $\lim$ avant d'en avoir justifié l'existence).
- Conclure $\frac{u_n}{v_n} \to +\infty$ quand $v_n \to 0$ sans étudier le signe de $v_n$.

## À l'oral

- **Bac+5.** Leçon 28 (suites numériques, limites), après la définition : tableaux d'opérations, formes indéterminées, techniques pour les lever (terme dominant, quantité conjuguée, croissances comparées). Mêmes outils en leçon 30 pour les fonctions. Niveau : terminale, où les règles d'opérations sont admises et les formes indéterminées illustrées par des exemples. Développement possible : démontrer la règle du produit à partir de la définition, puis montrer sur des exemples que $0 \times \infty$ peut donner n'importe quelle limite.
- **Bac+3, notion mise en jeu.** Démonstrations de la somme, du produit (avec l'argument « une suite convergente est bornée ») et de l'inverse ; exemples des trois issues possibles pour $+\infty - \infty$.

## Pour aller plus loin

Les [[relations-comparaison]] ($o$, $O$, $\sim$) et les [[equivalents-usuels]] organisent le calcul des formes indéterminées : on ne somme pas des équivalents, mais on les multiplie et on les divise.
