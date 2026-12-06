---
id: integrales-absolument-convergentes-vf-1
type: vrai-faux
titre: "Équivalents et fonctions qui changent de signe"
notions: [integrales-absolument-convergentes, integrales-generalisees-positives]
geste: verifier-hypotheses
difficulte: 3
duree: 10
profils: []
confusions: [comparaison-integrale-sans-signe]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ et $g$ continues sur $[1,+\infty[$ telles que $f(t) \sim g(t)$ quand $t \to +\infty$. On suppose que $\int_1^{+\infty} f$ converge.

Assertion : « $\int_1^{+\infty} g$ converge ». Vrai ou faux ? Justifie.

On admettra que $\int_1^{+\infty}\frac{\sin t}{\sqrt t}\,\mathrm{d}t$ converge et que $\int_1^{+\infty}\frac{\sin^2 t}{t}\,\mathrm{d}t$ diverge.

## Indices
1. Le critère des équivalents est démontré pour des fonctions de signe constant. Cherche des fonctions qui oscillent.
2. Pars de $f(t) = \frac{\sin t}{\sqrt t}$ et ajoute-lui un terme positif négligeable devant $f$, mais d'intégrale divergente.
3. Essaie $g(t) = f(t)\left(1 + \frac{\sin t}{\sqrt t}\right)$.

## Étape clé
Vérifier l'équivalence $g \sim f$ avec la bonne définition ($g = f\cdot(1+\varepsilon)$ avec $\varepsilon \to 0$), alors que $f$ s'annule une infinité de fois.

## Corrigé
L'assertion est **fausse**.

Posons, pour $t \geq 1$, $f(t) = \dfrac{\sin t}{\sqrt t}$ et $g(t) = f(t)\left(1 + \dfrac{\sin t}{\sqrt t}\right) = \dfrac{\sin t}{\sqrt t} + \dfrac{\sin^2 t}{t}$.

- **Équivalence.** $g(t) = f(t)(1 + \varepsilon(t))$ avec $\varepsilon(t) = \frac{\sin t}{\sqrt t}$, et $\lvert\varepsilon(t)\rvert \leq \frac{1}{\sqrt t} \to 0$. Donc $g(t) \sim f(t)$ quand $t \to +\infty$.
- **$\int_1^{+\infty} f$ converge** (admis ; c'est une intégration par parties sur $[1,x]$).
- **$\int_1^{+\infty} g$ diverge.** Sinon, $\int_1^{+\infty}\frac{\sin^2 t}{t}\,\mathrm{d}t = \int_1^{+\infty}(g - f)$ convergerait comme différence de deux intégrales convergentes, ce qui contredit l'énoncé.

L'hypothèse oubliée est le **signe constant** de $f$ (ou de $g$) au voisinage de $+\infty$. Avec elle, l'assertion devient vraie : c'est le critère des équivalents pour les fonctions positives.

## Erreurs fréquentes
- Répondre « vrai » en citant le critère des équivalents sans vérifier son hypothèse de signe.
- Croire que $f \sim g$ est impossible quand $f$ s'annule : la définition par $g = f(1+\varepsilon)$ l'autorise.
- Proposer $f(t) = \frac{\sin t}{t}$ et $g(t) = \frac{\lvert\sin t\rvert}{t}$ : ces fonctions ne sont pas équivalentes.
