---
id: formule-taylor-young-vf-1
type: vrai-faux
titre: "Développement limité d'ordre 2 et dérivée seconde"
notions: [formule-taylor-young, developpements-limites]
geste: verifier-hypotheses
difficulte: 3
duree: 10
profils: []
confusions: [dl-donc-derivable]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
On considère l'assertion : « si $f : \mathbb{R} \to \mathbb{R}$ admet un développement limité d'ordre $2$ en $0$, alors $f$ est deux fois dérivable en $0$ ». Est-elle vraie ou fausse ?

## Indices
1. Que dit un DL d'ordre $1$ ? Et que faut-il de plus pour une dérivée seconde ?
2. Une fonction majorée en valeur absolue par $|x|^3$ a toujours un DL d'ordre $2$ nul en $0$.
3. Essaie $f(x) = x^3\sin\frac1x$ pour $x \neq 0$, $f(0) = 0$, et calcule $f'$.

## Étape clé
Le DL ne contrôle que les valeurs de $f$ près de $0$ ; il ne dit rien de la régularité de $f'$ en dehors de $0$. Une fonction qui oscille vite peut être très petite tout en ayant une dérivée qui oscille sans se stabiliser.

## Corrigé
**L'assertion est fausse.** Soit $f(x) = x^3\sin\frac1x$ pour $x \neq 0$ et $f(0) = 0$.

*DL d'ordre $2$.* Pour $x \neq 0$, $\left|\frac{f(x)}{x^2}\right| = |x|\left|\sin\frac1x\right| \leq |x|$, donc $f(x) = o(x^2)$ : $f(x) = 0 + 0\cdot x + 0 \cdot x^2 + o(x^2)$.

*Dérivée première.* Le DL d'ordre $1$ (qui découle du précédent) montre que $f$ est dérivable en $0$ avec $f'(0) = 0$. Pour $x \neq 0$, $f$ est dérivable comme produit et composée, et

$$
f'(x) = 3x^2\sin\frac1x - x\cos\frac1x.
$$

*Pas de dérivée seconde en $0$.* Pour $x \neq 0$,

$$
\frac{f'(x) - f'(0)}{x} = 3x\sin\frac1x - \cos\frac1x.
$$

Le premier terme tend vers $0$. Le second n'a pas de limite : avec $x_k = \frac{1}{2k\pi}$, $\cos\frac{1}{x_k} = 1$, et avec $y_k = \frac{1}{(2k+1)\pi}$, $\cos\frac{1}{y_k} = -1$, alors que $x_k, y_k \to 0$. Le taux d'accroissement de $f'$ en $0$ n'a donc pas de limite : $f$ n'est pas deux fois dérivable en $0$.

**Ce qui reste vrai.** Pour l'ordre $1$, l'équivalence est exacte : $f$ a un DL d'ordre $1$ en $a$ si et seulement si $f$ est dérivable en $a$. Dans l'autre sens, la formule de Taylor-Young dit que deux dérivées en $0$ donnent un DL d'ordre $2$.

## Erreurs fréquentes
- Prendre $x \mapsto x^2 \sin\frac1x$ : elle est bien $o(x)$ mais n'est pas un $o(x^2)$, donc ne réfute pas l'assertion à l'ordre $2$.
- Conclure que $f''(0)$ n'existe pas parce que $f'$ n'est pas continue en $0$ sans le démontrer : ici $f'$ est continue en $0$ (elle tend vers $0$) ; c'est le taux d'accroissement de $f'$ qui n'a pas de limite.
