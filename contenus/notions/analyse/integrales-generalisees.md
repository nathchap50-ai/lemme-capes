---
id: integrales-generalisees
titre: "Intégrales généralisées : définition"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[theoreme-fondamental-analyse]]", "[[limite-fonction]]"]
ouvre_sur: ["[[integrales-generalisees-positives]]", "[[variables-a-densite]]"]
voir_aussi: ["[[series-numeriques]]", "[[comparaison-serie-integrale]]", "[[integrales-absolument-convergentes]]"]
origine: lemme
relecture: a-relire
---

## Définition

On considère des fonctions **continues** (ou continues par morceaux) à valeurs réelles.

- **Une borne impropre.** Soit $-\infty < a < b \leq +\infty$ et $f$ continue sur $[a,b[$. On dit que l'intégrale $\int_a^b f(t)\,\mathrm{d}t$ **converge** si la fonction $x \mapsto \int_a^x f(t)\,\mathrm{d}t$ admet une **limite finie** quand $x \to b^-$ ; cette limite est alors notée $\int_a^b f(t)\,\mathrm{d}t$. Sinon, l'intégrale **diverge**. Même définition sur $]a,b]$ avec $-\infty \leq a < b < +\infty$, par la limite de $\int_x^b f$ quand $x \to a^+$.
- **Deux bornes impropres.** Si $f$ est continue sur $]a,b[$ ($-\infty \leq a < b \leq +\infty$), $\int_a^b f$ converge si, pour un $c \in \,]a,b[$, les **deux** intégrales $\int_a^c f$ et $\int_c^b f$ convergent. Par la relation de Chasles, ce choix de $c$ ne change ni la convergence ni la valeur $\int_a^c f + \int_c^b f$.

**Avec une primitive.** Si $F$ est une primitive de $f$ sur $[a,b[$, alors $\int_a^b f$ converge si et seulement si $F$ a une limite finie en $b$, et dans ce cas $\int_a^b f = \lim\limits_{x\to b^-} F(x) - F(a)$ (car $\int_a^x f = F(x) - F(a)$ par le [[theoreme-fondamental-analyse]]).

## Énoncé

**Intégrales de référence.**

- $\displaystyle\int_1^{+\infty} \frac{\mathrm{d}t}{t^\alpha}$ converge si et seulement si $\alpha > 1$ ; sa valeur est alors $\frac{1}{\alpha-1}$.
- $\displaystyle\int_0^{1} \frac{\mathrm{d}t}{t^\alpha}$ converge si et seulement si $\alpha < 1$ ; sa valeur est alors $\frac{1}{1-\alpha}$.
- $\displaystyle\int_0^{+\infty} e^{-\lambda t}\,\mathrm{d}t$ converge si et seulement si $\lambda > 0$ ; sa valeur est alors $\frac1\lambda$.
- $\displaystyle\int_0^1 \ln t\,\mathrm{d}t$ converge et vaut $-1$.

**Faussement impropre.** Si $b$ est **fini** et si $f$, continue sur $[a,b[$, admet une limite finie en $b$, alors $\int_a^b f$ converge : on prolonge $f$ par continuité en $b$ et l'on retrouve une intégrale sur un segment.

**Propriétés.** Si $\int_a^b f$ et $\int_a^b g$ convergent, alors $\int_a^b (\lambda f + \mu g)$ converge et vaut $\lambda\int_a^b f + \mu\int_a^b g$ ; si de plus $f \leq g$ sur $]a,b[$, alors $\int_a^b f \leq \int_a^b g$.

**Intégration par parties.** Soit $f, g$ de classe $C^1$ sur $[a,b[$. Si $fg$ admet une limite finie en $b$, alors $\int_a^b f'g$ et $\int_a^b fg'$ sont de même nature et, en cas de convergence, $\displaystyle\int_a^b f'g = \lim_{b^-} fg - f(a)g(a) - \int_a^b fg'$.

**Changement de variable.** Soit $\varphi : \,]\alpha,\beta[\, \to \,]a,b[$ une bijection strictement croissante de classe $C^1$ et $f$ continue sur $]a,b[$. Alors $\int_a^b f(x)\,\mathrm{d}x$ et $\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t$ sont de même nature et égales en cas de convergence (si $\varphi$ est décroissante, les bornes s'échangent).

## Hypothèses à vérifier

- **Deux bornes impropres : deux limites indépendantes.** $\int_{-x}^{x} t\,\mathrm{d}t = 0$ pour tout $x$, mais $\int_0^{+\infty} t\,\mathrm{d}t$ diverge, donc $\int_{-\infty}^{+\infty} t\,\mathrm{d}t$ diverge. La limite symétrique n'est pas la définition.
- **Linéarité : seulement entre intégrales convergentes.** $\int_1^{+\infty}\left(\frac1t - \frac{1}{t+1}\right)\mathrm{d}t = \Bigl[\ln\frac{t}{t+1}\Bigr]_1^{+\infty} = \ln 2$ converge, alors que $\int_1^{+\infty}\frac{\mathrm{d}t}{t}$ et $\int_1^{+\infty}\frac{\mathrm{d}t}{t+1}$ divergent. On ne peut pas couper.
- **Intégration par parties : le terme $fg$ doit avoir une limite finie.** Sinon on écrit des différences « $\infty - \infty$ ». Une méthode sûre : intégrer par parties sur $[a,x]$, puis faire tendre $x$ vers $b$.
- **Singularités intérieures.** $\int_{-1}^{1}\frac{\mathrm{d}t}{t^2}$ est impropre en $0$ (et diverge) : il faut repérer tous les points où $f$ n'est pas définie ou pas continue, pas seulement les bornes.
- **Faussement impropre : $b$ fini.** Sur $[1,+\infty[$, $f(t) = \frac1t$ a une limite finie ($0$) en $+\infty$ et pourtant $\int_1^{+\infty}\frac{\mathrm{d}t}{t}$ diverge.

## Démonstration

**Référence en $+\infty$.** Pour $x > 1$ et $\alpha \neq 1$, $\int_1^x t^{-\alpha}\,\mathrm{d}t = \frac{x^{1-\alpha} - 1}{1-\alpha}$. Si $\alpha > 1$, $x^{1-\alpha} \to 0$ et la limite vaut $\frac{1}{\alpha-1}$ ; si $\alpha < 1$, $x^{1-\alpha} \to +\infty$ et l'intégrale diverge. Si $\alpha = 1$, $\int_1^x \frac{\mathrm{d}t}{t} = \ln x \to +\infty$.

**Référence en $0$.** Pour $0 < x < 1$ et $\alpha \neq 1$, $\int_x^1 t^{-\alpha}\,\mathrm{d}t = \frac{1 - x^{1-\alpha}}{1-\alpha}$, qui tend vers $\frac{1}{1-\alpha}$ si $\alpha < 1$ et vers $+\infty$ si $\alpha > 1$ ; pour $\alpha = 1$, $\int_x^1\frac{\mathrm{d}t}{t} = -\ln x \to +\infty$.

**Logarithme.** $t \mapsto t\ln t - t$ est une primitive de $\ln$ sur $]0,1]$ et $t\ln t \to 0$ en $0$ ([[puissances-croissances-comparees]]), donc $\int_x^1 \ln t\,\mathrm{d}t = -1 - (x\ln x - x) \to -1$.

**Une propriété utile.** Si $\int_a^{+\infty} f$ converge et si $f$ admet une limite $\ell$ en $+\infty$, alors $\ell = 0$. En effet, si $\ell > 0$, il existe $A \geq a$ tel que $f \geq \frac\ell2$ sur $[A,+\infty[$, donc $\int_A^x f \geq \frac\ell2(x-A) \to +\infty$ : contradiction (de même si $\ell < 0$, ou si $\ell = \pm\infty$). Sans hypothèse d'existence de la limite, $f$ peut ne pas tendre vers $0$ (voir [[integrales-generalisees-positives]]).

## Exemples et contre-exemples

- **Fraction rationnelle.** $\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{(x+1)(x+2)} = \Bigl[\ln\frac{x+1}{x+2}\Bigr]_0^{+\infty} = 0 - \ln\frac12 = \ln 2$ ([[primitives-fractions-rationnelles]]).
- **Arc tangente.** $\int_0^x\frac{\mathrm{d}t}{1+t^2} = \arctan x \to \frac\pi2$, donc $\displaystyle\int_{-\infty}^{+\infty}\frac{\mathrm{d}t}{1+t^2} = \frac\pi2 + \frac\pi2 = \pi$.
- **Par parties.** Sur $[0,x]$, $\int_0^x t e^{-t}\,\mathrm{d}t = \bigl[-te^{-t}\bigr]_0^x + \int_0^x e^{-t}\,\mathrm{d}t = -xe^{-x} + 1 - e^{-x} \to 1$.
- **Faussement impropre.** $\int_0^1 \frac{\sin t}{t}\,\mathrm{d}t$ converge : $\frac{\sin t}{t} \to 1$ en $0$.
- **Divergence sans explosion de $f$.** $\int_0^{+\infty}\cos t\,\mathrm{d}t$ diverge : $\int_0^x \cos t\,\mathrm{d}t = \sin x$ n'a pas de limite, bien que cette fonction reste bornée.

## Erreurs classiques

- **Écrire $\int_a^{+\infty} f = F(+\infty) - F(a)$ sans avoir établi que $F$ a une limite finie.** Le rapport du jury 2025 (première épreuve) demande que l'existence des intégrales manipulées soit vérifiée avant tout calcul.
- **Confondre une suite d'intégrales et une intégrale généralisée.** Pour $I_n = \int_0^1 \frac{t^n}{1+t^2}\,\mathrm{d}t$, chaque $I_n$ est une intégrale sur un segment ; la question « la suite $(I_n)$ converge-t-elle ? » porte sur $n \to +\infty$, pas sur une borne. Le rapport bac+5 2026 relève cette confusion (question 9 de la première épreuve).
- **Remplacer $\int_{-\infty}^{+\infty}$ par $\lim\limits_{x\to+\infty}\int_{-x}^{x}$.**
- **Séparer une intégrale convergente en deux intégrales divergentes**, ou intégrer par parties avec un crochet infini.
- **Croire que $\int_a^{+\infty} f$ converge entraîne toujours $f \to 0$.** C'est faux en général ; c'est vrai si l'on sait que $f$ a une limite.

## À l'oral

- **Leçon 37 (intégrales, primitives) et leçon 38 (calculs d'intégrales)** : au lycée, pas de vocabulaire d'intégrale généralisée, mais des limites du type $\lim\limits_{x\to+\infty}\int_0^x e^{-t}\,\mathrm{d}t$ apparaissent dans les études de fonctions définies par une intégrale.
- **Leçon 04 (variables à densité)** : la loi exponentielle (option Mathématiques complémentaires) demande de calculer $\lim\limits_{x\to+\infty}\int_0^x \lambda e^{-\lambda t}\,\mathrm{d}t = 1$ ; le professeur doit savoir que c'est une intégrale généralisée et justifier la limite ([[variables-a-densite]]).
- **Oral 1 bac+3** : comme notion mise en jeu, donne la définition (une borne, puis deux bornes avec Chasles), les intégrales de Riemann avec preuve, et le contre-exemple de la limite symétrique.

## Pour aller plus loin

La comparaison série-intégrale ([[comparaison-serie-integrale]]) relie $\sum \frac{1}{n^\alpha}$ et $\int_1^{+\infty}\frac{\mathrm{d}t}{t^\alpha}$. Pour les fonctions positives, la convergence se ramène à une majoration ([[integrales-generalisees-positives]]).
