---
id: integrales-absolument-convergentes
titre: "Intégrales absolument convergentes"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[integrales-generalisees-positives]]"]
ouvre_sur: []
voir_aussi: ["[[series-absolument-convergentes]]", "[[integration-par-parties]]", "[[variables-a-densite]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $-\infty < a < b \leq +\infty$ et $f$ continue sur $[a,b[$ à valeurs réelles (ou complexes). On dit que $\int_a^b f$ est **absolument convergente** si $\int_a^b \lvert f(t)\rvert\,\mathrm{d}t$ converge. Une intégrale convergente qui n'est pas absolument convergente est dite **semi-convergente**.

## Énoncé

**Théorème.** Si $\int_a^b f$ est absolument convergente, alors elle converge, et

$$
\left\lvert\int_a^b f(t)\,\mathrm{d}t\right\rvert \leq \int_a^b \lvert f(t)\rvert\,\mathrm{d}t .
$$

**Conséquence pratique.** Pour une fonction de signe quelconque, la comparaison se fait sur $\lvert f\rvert$ ([[integrales-generalisees-positives]]) : si $f(t) = O(g(t))$ quand $t \to b$ et si $\int_a^b \lvert g\rvert$ converge, alors $\int_a^b f$ est absolument convergente. Par exemple, $\lvert f(t)\rvert \leq \frac{C}{t^\alpha}$ au voisinage de $+\infty$ avec $\alpha > 1$ suffit.

**La réciproque est fausse** : $\int_1^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$ converge mais n'est pas absolument convergente.

## Hypothèses à vérifier

- **Convergence n'entraîne pas convergence absolue.** Voir $\int_1^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$ ci-dessous.
- **Le critère des équivalents exige un signe constant.** Sur $[1,+\infty[$, posons $f(t) = \frac{\sin t}{\sqrt t}$ et $g(t) = \frac{\sin t}{\sqrt t} + \frac{\sin^2 t}{t}$. On a $g(t) = f(t)\left(1 + \frac{\sin t}{\sqrt t}\right)$ avec $\frac{\sin t}{\sqrt t} \to 0$, donc $g \sim f$ en $+\infty$. Pourtant $\int_1^{+\infty} f$ converge (par parties, comme ci-dessous) et $\int_1^{+\infty}\frac{\sin^2 t}{t}\,\mathrm{d}t$ diverge, donc $\int_1^{+\infty} g$ diverge.
- **L'inégalité $\lvert\int f\rvert \leq \int\lvert f\rvert$ suppose la convergence de $\int\lvert f\rvert$.** Sinon le membre de droite vaut $+\infty$ et l'inégalité n'apprend rien ; et écrire $\int f$ suppose de savoir que l'intégrale existe.
- **Domination : $\lvert g\rvert$ intégrable.** $\frac{\sin t}{t^2} = O\left(\frac{\sin t}{t}\right)$ ne permet rien de conclure, car $\int_1^{+\infty}\frac{\lvert\sin t\rvert}{t}$ diverge ; on écrit plutôt $\left\lvert\frac{\sin t}{t^2}\right\rvert \leq \frac{1}{t^2}$.

## Démonstration

**Cas réel.** On pose $f^+ = \max(f,0) = \frac{\lvert f\rvert + f}{2}$ et $f^- = \max(-f,0) = \frac{\lvert f\rvert - f}{2}$. Ces fonctions sont continues, et $0 \leq f^\pm \leq \lvert f\rvert$. Par comparaison de fonctions positives, $\int_a^b f^+$ et $\int_a^b f^-$ convergent ; par linéarité, $\int_a^b f = \int_a^b f^+ - \int_a^b f^-$ converge. Pour tout $x \in [a,b[$, $\left\lvert\int_a^x f\right\rvert \leq \int_a^x \lvert f\rvert \leq \int_a^b \lvert f\rvert$ (inégalité sur un segment, puis positivité), et on passe à la limite.

**Cas complexe.** $\lvert\mathrm{Re}\,f\rvert \leq \lvert f\rvert$ et $\lvert\mathrm{Im}\,f\rvert \leq \lvert f\rvert$ : on applique le cas réel aux parties réelle et imaginaire ([[fonctions-valeurs-complexes]]).

**$\int_1^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$ converge.** Pour $x > 1$, une intégration par parties sur $[1,x]$ ([[integration-par-parties]]) donne

$$
\int_1^x \frac{\sin t}{t}\,\mathrm{d}t = \cos 1 - \frac{\cos x}{x} - \int_1^x \frac{\cos t}{t^2}\,\mathrm{d}t .
$$

$\frac{\cos x}{x} \to 0$, et $\left\lvert\frac{\cos t}{t^2}\right\rvert \leq \frac{1}{t^2}$ : la dernière intégrale est absolument convergente. Le membre de gauche a donc une limite finie.

**Elle n'est pas absolument convergente.** Comme $\lvert\sin t\rvert \leq 1$, $\lvert\sin t\rvert \geq \sin^2 t = \frac{1 - \cos(2t)}{2}$. Or $\int_1^{+\infty}\frac{\cos(2t)}{2t}\,\mathrm{d}t$ converge (même intégration par parties) et $\int_1^{+\infty}\frac{\mathrm{d}t}{2t}$ diverge, donc $\int_1^{+\infty}\frac{\sin^2 t}{t}\,\mathrm{d}t$ diverge (sinon la différence convergerait). Par comparaison de fonctions positives, $\int_1^{+\infty}\frac{\lvert\sin t\rvert}{t}\,\mathrm{d}t$ diverge.

## Exemples et contre-exemples

- $\displaystyle\int_1^{+\infty}\frac{\cos t}{t^2}\,\mathrm{d}t$ est absolument convergente : $\left\lvert\frac{\cos t}{t^2}\right\rvert \leq \frac{1}{t^2}$.
- $\displaystyle\int_0^{+\infty} e^{-t}\cos t\,\mathrm{d}t$ est absolument convergente ($\lvert e^{-t}\cos t\rvert \leq e^{-t}$) et vaut $\mathrm{Re}\displaystyle\int_0^{+\infty} e^{(-1+i)t}\,\mathrm{d}t = \mathrm{Re}\,\frac{1}{1-i} = \frac12$.
- $\displaystyle\int_0^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$ est semi-convergente (faussement impropre en $0$). Sa valeur, $\frac\pi2$ (intégrale de Dirichlet), demande des outils hors programme ou un long détour.
- **Équivalents sans signe :** l'exemple $f(t) = \frac{\sin t}{\sqrt t}$, $g(t) = f(t) + \frac{\sin^2 t}{t}$ ci-dessus.

## Erreurs classiques

- **« L'intégrale converge, donc elle est absolument convergente. »** C'est la réciproque, fausse.
- **Utiliser des équivalents pour une fonction qui change de signe** ($\frac{\sin t}{t}$ en $+\infty$) : le critère n'est valable que pour des fonctions de signe constant au voisinage de la borne.
- **Majorer $f$ au lieu de $\lvert f\rvert$** : écrire « $\frac{\sin t}{t^2} \leq \frac{1}{t^2}$, donc convergence » oublie le signe (même confusion que pour les séries, signalée par le rapport du jury bac+3 2026).
- **Oublier le terme de bord** dans l'intégration par parties sur $[1,x]$.

## À l'oral

- Notion **hors programme du lycée**. Le parallèle avec les séries absolument convergentes ([[series-absolument-convergentes]]) donne du recul : mêmes définitions, même preuve par $f^+$ et $f^-$, même exemple de semi-convergence ($\sum\frac{(-1)^n}{n}$ d'un côté, $\int\frac{\sin t}{t}$ de l'autre).
- **Leçon 04 (variables à densité)** : l'espérance d'une variable de densité $f$ est définie lorsque $\int_{-\infty}^{+\infty}\lvert t\rvert f(t)\,\mathrm{d}t$ converge, c'est-à-dire lorsque $\int t f(t)\,\mathrm{d}t$ est absolument convergente ([[variables-a-densite]]).
- **Oral 1 bac+3** : prépare la preuve « absolue implique convergence » et la semi-convergence de $\int_1^{+\infty}\frac{\sin t}{t}$, deux démonstrations courtes souvent demandées.
