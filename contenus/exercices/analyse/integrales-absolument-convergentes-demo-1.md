---
id: integrales-absolument-convergentes-demo-1
type: demonstration
titre: "Une intégrale semi-convergente"
notions: [integrales-absolument-convergentes, integration-par-parties]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: [convergente-donc-absolument-convergente]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Montre que $\displaystyle\int_1^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$ converge.
2. Montre que $\displaystyle\int_1^{+\infty}\frac{\lvert\sin t\rvert}{t}\,\mathrm{d}t$ diverge.

## Indices
1. Le critère des équivalents et la comparaison ne s'appliquent pas directement : $\frac{\sin t}{t}$ change de signe. Intègre par parties sur $[1,x]$.
2. Après intégration par parties, la nouvelle intégrale est absolument convergente.
3. Pour la question 2, minore $\lvert\sin t\rvert$ par $\sin^2 t$, puis linéarise.
4. Une intégrale divergente plus une intégrale convergente donne une intégrale divergente.

## Étape clé
Question 1 : faire apparaître, par une intégration par parties **sur un segment**, une intégrale dont l'intégrande est en $\frac{1}{t^2}$. Question 2 : la minoration $\lvert\sin t\rvert \geq \sin^2 t$, valable car $\lvert\sin t\rvert \leq 1$.

## Corrigé
**1.** Soit $x > 1$. Les fonctions $u : t \mapsto \frac1t$ et $v : t \mapsto -\cos t$ sont de classe $C^1$ sur $[1,x]$, donc

$$
\int_1^x \frac{\sin t}{t}\,\mathrm{d}t = \Bigl[-\frac{\cos t}{t}\Bigr]_1^x - \int_1^x \frac{\cos t}{t^2}\,\mathrm{d}t = \cos 1 - \frac{\cos x}{x} - \int_1^x \frac{\cos t}{t^2}\,\mathrm{d}t .
$$

Comme $\left\lvert\frac{\cos x}{x}\right\rvert \leq \frac1x$, on a $\frac{\cos x}{x} \to 0$. Pour $t \geq 1$, $\left\lvert\frac{\cos t}{t^2}\right\rvert \leq \frac{1}{t^2}$ et $\int_1^{+\infty}\frac{\mathrm{d}t}{t^2}$ converge : $\int_1^{+\infty}\frac{\cos t}{t^2}\,\mathrm{d}t$ est absolument convergente, donc convergente. Le membre de droite admet une limite finie quand $x \to +\infty$ ; donc $\int_1^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$ converge.

**2.** Pour tout réel $t$, $0 \leq \lvert\sin t\rvert \leq 1$, donc $\lvert\sin t\rvert \geq \sin^2 t = \frac{1 - \cos(2t)}{2}$. Pour $t \geq 1$ :

$$
\frac{\lvert\sin t\rvert}{t} \geq \frac{1}{2t} - \frac{\cos(2t)}{2t} .
$$

- $\int_1^{+\infty}\frac{\cos(2t)}{2t}\,\mathrm{d}t$ converge : même intégration par parties qu'en 1, avec $v(t) = \frac{\sin(2t)}{2}$, qui fait apparaître $\int_1^x\frac{\sin(2t)}{4t^2}\,\mathrm{d}t$, absolument convergente.
- $\int_1^{+\infty}\frac{\mathrm{d}t}{2t}$ diverge (Riemann, $\alpha = 1$).

Si $\int_1^{+\infty}\frac{\sin^2 t}{t}\,\mathrm{d}t$ convergeait, alors $\int_1^{+\infty}\frac{\mathrm{d}t}{2t} = \int_1^{+\infty}\left(\frac{\sin^2 t}{t} + \frac{\cos(2t)}{2t}\right)\mathrm{d}t$ convergerait comme somme de deux intégrales convergentes : contradiction. Donc $\int_1^{+\infty}\frac{\sin^2 t}{t}\,\mathrm{d}t$ diverge, et comme $0 \leq \frac{\sin^2 t}{t} \leq \frac{\lvert\sin t\rvert}{t}$, la comparaison de fonctions positives donne la divergence de $\int_1^{+\infty}\frac{\lvert\sin t\rvert}{t}\,\mathrm{d}t$.

**Bilan.** $\int_1^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$ est semi-convergente.

## Erreurs fréquentes
- Écrire « $\frac{\sin t}{t} \sim \frac1t$ » ou « $\frac{\sin t}{t} \leq \frac1t$ donc divergence » : la fonction change de signe, aucun critère de comparaison ne s'applique.
- Intégrer par parties directement sur $[1,+\infty[$ sans vérifier la limite du crochet.
- Minorer $\lvert\sin t\rvert$ par une constante : c'est faux au voisinage des $k\pi$.
