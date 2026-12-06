---
id: operations-derivees-calcul-1
type: calcul
titre: "Dériver x racine de 1 - x²"
notions: [operations-derivees]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [derivee-composee-sans-facteur]
reponse: '\frac{1-2x^2}{\sqrt{1-x^2}}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ définie sur $[-1,1]$ par $f(x) = x\sqrt{1 - x^2}$.

1. Justifie que $f$ est dérivable sur $]-1,1[$ et calcule $f'(x)$ sous la forme d'un seul quotient.
2. $f$ est-elle dérivable en $1$ ?
3. Dresse le tableau de variations de $f$ sur $[-1,1]$.

La réponse attendue est l'expression de $f'(x)$ pour $x \in \,]-1,1[$.

## Indices
1. Sur quel ensemble $x \mapsto 1 - x^2$ est-elle strictement positive ? C'est là que $\sqrt{1 - x^2}$ est dérivable.
2. Produit puis composée : $\left(\sqrt{u}\right)' = \frac{u'}{2\sqrt u}$ avec $u(x) = 1 - x^2$.
3. Pour la question 2, reviens au taux d'accroissement et factorise $1 - x^2 = (1-x)(1+x)$.

## Étape clé
Ne pas appliquer la formule $\frac{u'}{2\sqrt{u}}$ en $x = \pm 1$, où $u$ s'annule : la dérivabilité en $1$ se décide par le taux d'accroissement.

## Corrigé
**1.** Pour $x \in \,]-1,1[$, $u(x) = 1 - x^2 > 0$ ; $u$ est dérivable et $\sqrt{\cdot}$ est dérivable sur $]0,+\infty[$, donc $x \mapsto \sqrt{1 - x^2}$ est dérivable sur $]-1,1[$, de dérivée $\frac{-2x}{2\sqrt{1 - x^2}} = \frac{-x}{\sqrt{1-x^2}}$. Par produit :
$$
f'(x) = \sqrt{1 - x^2} + x \times \frac{-x}{\sqrt{1 - x^2}} = \frac{(1 - x^2) - x^2}{\sqrt{1 - x^2}} = \frac{1 - 2x^2}{\sqrt{1 - x^2}}.
$$

**2.** Pour $x \in [-1, 1[$, $f(1) = 0$ et
$$
\frac{f(x) - f(1)}{x - 1} = \frac{x\sqrt{(1-x)(1+x)}}{x - 1} = -\frac{x\sqrt{1+x}}{\sqrt{1-x}},
$$
car $x - 1 = -(1 - x) = -\sqrt{1-x}^{\,2}$. Quand $x \to 1^-$, le numérateur $x\sqrt{1+x} \to \sqrt2$ et $\sqrt{1 - x} \to 0^+$ : le taux tend vers $-\infty$. $f$ n'est pas dérivable en $1$ (tangente verticale).

**3.** $f'(x)$ a le signe de $1 - 2x^2$ : positif sur $\left]-\frac{1}{\sqrt2}, \frac{1}{\sqrt2}\right[$, négatif sur $\left]-1, -\frac{1}{\sqrt2}\right[$ et $\left]\frac{1}{\sqrt2}, 1\right[$. Avec $f(\pm 1) = 0$ et $f\left(\pm\frac{1}{\sqrt2}\right) = \pm\frac{1}{\sqrt2} \times \frac{1}{\sqrt2} = \pm\frac12$ : $f$ décroît de $0$ à $-\frac12$ sur $\left[-1, -\frac{1}{\sqrt2}\right]$, croît de $-\frac12$ à $\frac12$ sur $\left[-\frac{1}{\sqrt2}, \frac{1}{\sqrt2}\right]$, décroît de $\frac12$ à $0$ sur $\left[\frac{1}{\sqrt2}, 1\right]$.

## Erreurs fréquentes
- Oublier le facteur $-2x$ en dérivant $\sqrt{1 - x^2}$.
- Écrire « $f$ est dérivable sur $[-1,1]$ » et évaluer la formule en $\pm 1$, où elle n'a pas de sens.
- Mal réduire au même dénominateur : $\sqrt{1-x^2} = \frac{1 - x^2}{\sqrt{1-x^2}}$.
