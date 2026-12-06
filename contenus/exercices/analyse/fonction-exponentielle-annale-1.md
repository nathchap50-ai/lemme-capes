---
id: fonction-exponentielle-annale-1
type: annale-question
titre: "Propriétés de exp à partir de la seule équation f' = f"
notions: [fonction-exponentielle]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: [proprietes-exp-non-demontrees]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+5, première épreuve écrite, problème 2, partie III, question 21"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
page: 6
---

## Énoncé
On admet qu'il existe une unique fonction $f$ dérivable sur $\mathbb{R}$ telle que $f' = f$ et $f(0) = 1$ ; on la note $\exp$. **Aucune autre propriété n'est supposée connue.**

1. En étudiant $\varphi : x \mapsto \exp(x)\exp(-x)$, montre que $\exp$ ne s'annule pas sur $\mathbb{R}$.
2. En déduire que $\exp(x) > 0$ pour tout réel $x$, puis que $\exp$ est strictement croissante sur $\mathbb{R}$.
3. Soit $a \in \mathbb{R}$. Montre que $\exp(x + a) = \exp(x)\exp(a)$ pour tout réel $x$.
4. Montre que $\exp(x) \geq 1 + x$ pour tout réel $x$ et déduis-en les limites de $\exp$ en $+\infty$ et en $-\infty$.

## Indices
1. Dérive $\varphi$ avec la formule du produit et la dérivée d'une composée $x \mapsto \exp(-x)$.
2. Pour la positivité : $\exp$ est continue, ne s'annule pas et vaut $1$ en $0$.
3. Pour la question 3, considère $h : x \mapsto \frac{\exp(x+a)}{\exp(a)}$ et utilise l'unicité.
4. Pour la question 4, étudie $g : x \mapsto \exp(x) - 1 - x$ ; pour la limite en $-\infty$, utilise la question 1.

## Étape clé
La question 3 : reconnaître que $h$ vérifie le même problème que $\exp$ ($h' = h$, $h(0) = 1$), et invoquer l'**unicité** admise plutôt qu'une propriété des puissances.

## Corrigé
**1.** $\varphi$ est dérivable sur $\mathbb{R}$ comme produit de fonctions dérivables, et
$$
\varphi'(x) = \exp'(x)\exp(-x) - \exp(x)\exp'(-x) = \exp(x)\exp(-x) - \exp(x)\exp(-x) = 0.
$$
Une fonction de dérivée nulle sur l'intervalle $\mathbb{R}$ est constante : $\varphi(x) = \varphi(0) = \exp(0)^2 = 1$. Si l'on avait $\exp(x_0) = 0$, on aurait $\varphi(x_0) = 0 \neq 1$. Donc $\exp$ ne s'annule pas.

**2.** $\exp$ est dérivable donc continue sur $\mathbb{R}$. Si elle prenait une valeur strictement négative en un point $x_1$, le théorème des valeurs intermédiaires, appliqué entre $0$ (où elle vaut $1$) et $x_1$, fournirait un point où elle s'annule, ce qui contredit la question 1. Donc $\exp(x) > 0$ pour tout $x$. Alors $\exp' = \exp > 0$ sur l'intervalle $\mathbb{R}$, et $\exp$ est strictement croissante.

**3.** Comme $\exp(a) \neq 0$, $h : x \mapsto \frac{\exp(x+a)}{\exp(a)}$ est définie et dérivable sur $\mathbb{R}$, avec $h'(x) = \frac{\exp'(x+a)}{\exp(a)} = h(x)$ et $h(0) = 1$. Par unicité, $h = \exp$, c'est-à-dire $\exp(x+a) = \exp(x)\exp(a)$.

**4.** $g(x) = \exp(x) - 1 - x$ est dérivable, $g'(x) = \exp(x) - 1$. Par stricte croissance de $\exp$, $g'(x) < 0$ pour $x < 0$ et $g'(x) > 0$ pour $x > 0$ ; $g$ admet donc un minimum en $0$, égal à $g(0) = 0$. Ainsi $\exp(x) \geq 1 + x$.

Comme $1 + x \to +\infty$ quand $x \to +\infty$, la comparaison donne $\exp(x) \to +\infty$. Enfin, d'après la question 1, $\exp(x) = \frac{1}{\exp(-x)}$ ; quand $x \to -\infty$, $-x \to +\infty$, donc $\exp(-x) \to +\infty$ et $\exp(x) \to 0$.

## Erreurs fréquentes
- Écrire $\exp(x)\exp(-x) = e^{x - x} = 1$ : c'est utiliser la relation fonctionnelle, non démontrée à ce stade. Le rapport du jury bac+5 2026 rappelle que les propriétés de l'exponentielle n'étaient pas supposées acquises.
- Passer de « ne s'annule pas » à « strictement positive » sans argument (continuité et valeurs intermédiaires).
- Oublier de vérifier $\exp(a) \neq 0$ avant de diviser.
