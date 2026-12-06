---
notions: [integrales-generalisees]
origine: lemme
relecture: a-relire
---

## Définir la convergence de $\int_a^b f$ pour $f$ continue sur $[a,b[$ {#definition}
L'intégrale converge si $x \mapsto \int_a^x f(t)\,\mathrm{d}t$ admet une limite **finie** quand $x \to b^-$ ; cette limite est la valeur de $\int_a^b f$.

## Et si $f$ est continue sur $]a,b[$, impropre aux deux bornes ? {#deux-bornes}
On choisit $c \in \,]a,b[$ ; $\int_a^b f$ converge si $\int_a^c f$ **et** $\int_c^b f$ convergent toutes les deux. Le choix de $c$ est indifférent (Chasles). Ce n'est pas la limite de $\int_{-x}^{x} f$.

## Nature de $\int_1^{+\infty}\frac{\mathrm{d}t}{t^\alpha}$ et de $\int_0^1\frac{\mathrm{d}t}{t^\alpha}$ {#riemann}
En $+\infty$ : convergence si et seulement si $\alpha > 1$ (valeur $\frac{1}{\alpha-1}$). En $0$ : convergence si et seulement si $\alpha < 1$ (valeur $\frac{1}{1-\alpha}$). Pour $\alpha = 1$, les deux divergent.

## Valeur de $\int_0^{+\infty} e^{-\lambda t}\,\mathrm{d}t$ et de $\int_0^1 \ln t\,\mathrm{d}t$ {#exp-ln}
Pour $\lambda > 0$ : $\frac1\lambda$ (divergence si $\lambda \leq 0$). Et $\int_0^1 \ln t\,\mathrm{d}t = -1$, avec la primitive $t\ln t - t$ et $t\ln t \to 0$.

## Quand une intégrale est-elle « faussement impropre » ? {#faussement-impropre}
Quand la borne $b$ est **finie** et que $f$, continue sur $[a,b[$, a une limite finie en $b$ : on prolonge par continuité. Exemple : $\int_0^1\frac{\sin t}{t}\,\mathrm{d}t$.

## Condition pour intégrer par parties une intégrale généralisée {#ipp}
$f, g$ de classe $C^1$ sur $[a,b[$ et $fg$ admet une limite finie en $b$ : alors $\int_a^b f'g$ et $\int_a^b fg'$ ont même nature. Réflexe sûr : intégrer sur $[a,x]$ puis faire $x \to b$.

## Si $\int_a^{+\infty} f$ converge et $f$ a une limite $\ell$ en $+\infty$, que vaut $\ell$ ? {#limite-nulle}
$\ell = 0$ : si $\ell > 0$, on aurait $f \geq \frac\ell2$ au-delà d'un réel $A$ et $\int_A^x f \geq \frac\ell2(x-A) \to +\infty$.

## Contre-exemple : linéarité entre intégrales divergentes {#linearite}
$\int_1^{+\infty}\left(\frac1t - \frac1{t+1}\right)\mathrm{d}t = \ln 2$ converge, mais $\int_1^{+\infty}\frac{\mathrm{d}t}{t}$ et $\int_1^{+\infty}\frac{\mathrm{d}t}{t+1}$ divergent : on ne peut pas séparer.
