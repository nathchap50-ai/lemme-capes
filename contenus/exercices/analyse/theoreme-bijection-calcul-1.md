---
id: theoreme-bijection-calcul-1
type: calcul
titre: "Bijection et valeurs de la réciproque"
notions: [theoreme-bijection]
geste: appliquer
difficulte: 1
duree: 12
profils: []
confusions: []
reponse: '1'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : \mathbb{R} \to \mathbb{R}$ définie par $f(x) = x + e^x$.

1. Montre que $f$ réalise une bijection de $\mathbb{R}$ sur un intervalle $J$ que tu préciseras.
2. Calcule $f^{-1}(1)$ et $f^{-1}(1 + e)$.
3. Justifie que l'équation $x + e^x = 0$ a une unique solution $\alpha$, et donne un encadrement de $\alpha$ d'amplitude $\frac12$.

La réponse attendue est la valeur de $f^{-1}(1 + e)$.

## Indices
1. Étudie le signe de $f'$ et les limites de $f$ en $\pm\infty$.
2. Pour la question 2, cherche un antécédent évident : $f^{-1}(y) = x$ équivaut à $f(x) = y$.
3. Pour la question 3, calcule $f(-1)$ et $f\left(-\frac12\right)$.

## Étape clé
Remplacer le calcul de $f^{-1}(y)$, impossible par une formule, par la recherche d'un antécédent : $f^{-1}(y) = x \iff f(x) = y$.

## Corrigé
**1.** $f$ est dérivable sur $\mathbb{R}$ et $f'(x) = 1 + e^x > 0$ : $f$ est continue et strictement croissante sur l'intervalle $\mathbb{R}$. En $-\infty$, $x \to -\infty$ et $e^x \to 0$, donc $f(x) \to -\infty$ ; en $+\infty$, $f(x) \to +\infty$. Par le théorème de la bijection, $f$ réalise une bijection de $\mathbb{R}$ sur $J = \mathbb{R}$.

**2.** $f(0) = 0 + 1 = 1$, donc $f^{-1}(1) = 0$. $f(1) = 1 + e$, donc $f^{-1}(1+e) = 1$.

**3.** $0 \in J$, donc l'équation $f(x) = 0$ a une unique solution $\alpha = f^{-1}(0)$. On a $f(-1) = -1 + e^{-1} \approx -0{,}63 < 0$ et $f\left(-\frac12\right) = -\frac12 + e^{-1/2} \approx 0{,}11 > 0$. Comme $f$ est strictement croissante, $-1 < \alpha < -\frac12$. (En fait $\alpha \approx -0{,}567$.)

## Erreurs fréquentes
- Écrire $f^{-1}(1) = \frac{1}{f(1)} = \frac{1}{1+e}$ : confusion entre réciproque et inverse.
- Chercher une expression explicite de $f^{-1}$ : il n'en existe pas avec les fonctions usuelles.
- Oublier les limites en $\pm\infty$ et ne pas pouvoir affirmer $J = \mathbb{R}$.
