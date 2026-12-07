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
3. Pour la limite de $f'(x)$ en $0$, pose $h(x) = (x-1)e^x + 1$ et compare $h(x)$ à $\frac{x^2}{2}$ et à $e^x\frac{x^2}{2}$ par des études de fonctions.

## Étape clé
Le numérateur $h(x)$ et sa dérivée $h'(x) = xe^x$ s'annulent en $0$ : il faut encadrer $h(x)$ par des multiples de $x^2$ pour lever l'indétermination.

## Corrigé
*Continuité en $0$.* $\frac{e^x - 1}{x}$ est le taux d'accroissement de $\exp$ en $0$, qui tend vers $\exp'(0) = 1 = f(0)$. Donc $f$ est continue sur $\mathbb{R}$ (sur $\mathbb{R}^*$, comme quotient de fonctions continues).

*Dérivée hors de $0$.* Pour $x \neq 0$,
$$
f'(x) = \frac{x e^x - (e^x - 1)}{x^2} = \frac{(x-1)e^x + 1}{x^2}.
$$
*Limite en $0$.* Posons $h(x) = (x-1)e^x + 1$, de sorte que $f'(x) = \frac{h(x)}{x^2}$ ; on a $h(0) = 0$ et $h'(x) = xe^x$. Comparons $h$ à $\frac{x^2}{2}$ et à $e^x\frac{x^2}{2}$ :
- $\varphi(x) = h(x) - \frac{x^2}{2}$ vérifie $\varphi'(x) = x(e^x - 1) \geq 0$ pour tout réel $x$ ($x$ et $e^x - 1$ sont de même signe) et $\varphi(0) = 0$ ;
- $\psi(x) = e^x\frac{x^2}{2} - h(x)$ vérifie $\psi'(x) = e^x\frac{x^2}{2} + xe^x - xe^x = e^x\frac{x^2}{2} \geq 0$ et $\psi(0) = 0$.

Les fonctions $\varphi$ et $\psi$ sont croissantes et nulles en $0$ : positives sur $[0, +\infty[$, négatives sur $]-\infty, 0]$. En divisant par $x^2 > 0$ :
$$
\frac12 \leq f'(x) \leq \frac{e^x}{2} \quad (x > 0), \qquad \frac{e^x}{2} \leq f'(x) \leq \frac12 \quad (x < 0).
$$
Comme $\frac{e^x}{2} \to \frac12$, le théorème des gendarmes donne $f'(x) \to \frac12$ quand $x \to 0$.

*Conclusion.* $f$ est continue sur $\mathbb{R}$, dérivable sur $\mathbb{R}^*$, et $f'(x) \to \frac12$ quand $x \to 0$. Par le théorème de la limite de la dérivée, $f$ est dérivable en $0$ avec $f'(0) = \frac12$, et $f'$ est continue en $0$. Comme $f'$ est continue sur $\mathbb{R}^*$, $f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}$.

*Remarque.* Les développements limités (étape « Analyse asymptotique ») donneront plus rapidement $(x-1)e^x + 1 = \frac{x^2}{2} + o(x^2)$.

## Erreurs fréquentes
- Écrire « $h(x) \to 0$ et $x^2 \to 0$, donc $f'(x) \to 1$ » ou toute autre conclusion sur une forme $\frac00$ sans encadrement.
- Oublier la continuité de $f$ en $0$ avant d'appliquer le théorème.
- Annoncer « $\mathcal{C}^1$ » sans mentionner la continuité de $f'$ sur $\mathbb{R}^*$.
