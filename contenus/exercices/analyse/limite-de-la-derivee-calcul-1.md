---
id: limite-de-la-derivee-calcul-1
type: calcul
titre: "Dérivée en 0 d'un prolongement par continuité"
notions: [limite-de-la-derivee]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\frac{1}{2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ définie sur $\mathbb{R}$ par $f(x) = \dfrac{e^x - 1}{x}$ si $x \neq 0$ et $f(0) = 1$. Montre que $f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}$ et calcule $f'(0)$.

## Indices
1. Commence par la continuité de $f$ en $0$ : c'est une limite de taux d'accroissement.
2. Calcule $f'(x)$ pour $x \neq 0$.
3. Pour la limite de $f'(x)$ en $0$, utilise le développement limité de $e^x$ à l'ordre $2$.

## Étape clé
Le numérateur de $f'(x)$ est de la forme « $0 + 0 \cdot x + \dots$ » : il faut un développement à l'ordre $2$ pour obtenir le terme dominant en $x^2$.

## Corrigé
*Continuité en $0$.* $\frac{e^x - 1}{x}$ est le taux d'accroissement de $\exp$ en $0$, qui tend vers $\exp'(0) = 1 = f(0)$. Donc $f$ est continue sur $\mathbb{R}$ (sur $\mathbb{R}^*$, comme quotient de fonctions continues).

*Dérivée hors de $0$.* Pour $x \neq 0$,
$$
f'(x) = \frac{x e^x - (e^x - 1)}{x^2} = \frac{(x-1)e^x + 1}{x^2}.
$$
*Limite en $0$.* Avec $e^x = 1 + x + \frac{x^2}{2} + o(x^2)$ :
$$
(x - 1)e^x + 1 = x + x^2 - 1 - x - \frac{x^2}{2} + 1 + o(x^2) = \frac{x^2}{2} + o(x^2),
$$
donc $f'(x) = \frac12 + o(1) \to \frac12$.

*Conclusion.* $f$ est continue sur $\mathbb{R}$, dérivable sur $\mathbb{R}^*$, et $f'(x) \to \frac12$ quand $x \to 0$. Par le théorème de la limite de la dérivée, $f$ est dérivable en $0$ avec $f'(0) = \frac12$, et $f'$ est continue en $0$. Comme $f'$ est continue sur $\mathbb{R}^*$, $f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}$.

*Vérification.* $f(x) = 1 + \frac{x}{2} + \frac{x^2}{6} + o(x^2)$, ce qui confirme $f'(0) = \frac12$.

## Erreurs fréquentes
- Développer à l'ordre $1$ seulement : on obtient $0 + o(x)$ au numérateur, ce qui ne permet pas de conclure.
- Oublier la continuité de $f$ en $0$ avant d'appliquer le théorème.
- Annoncer « $\mathcal{C}^1$ » sans mentionner la continuité de $f'$ sur $\mathbb{R}^*$.
