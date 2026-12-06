---
id: formule-taylor-young-calcul-1
type: calcul
titre: "Dérivée seconde et différences symétriques"
notions: [formule-taylor-young]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: 'f''''(a)'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $I$ un intervalle ouvert, $a \in I$ et $f : I \to \mathbb{R}$ deux fois dérivable en $a$.

1. Détermine $\displaystyle\lim_{h \to 0} \frac{f(a+h) + f(a-h) - 2f(a)}{h^2}$.
2. Application : en déduire $\displaystyle\lim_{h \to 0} \frac{\ln(1+h) + \ln(1-h)}{h^2}$, puis vérifie le résultat par un calcul direct.
3. La fonction $g : x \mapsto x|x|$ vérifie $g(h) + g(-h) - 2g(0) = 0$ pour tout $h$. Est-elle deux fois dérivable en $0$ ?

## Indices
1. Écris la formule de Taylor-Young à l'ordre $2$ en $a$, au point $a + h$, puis au point $a - h$.
2. Le terme $o(h^2)$ pour $a + h$ et celui pour $a - h$ ne sont pas les mêmes fonctions : ne les simplifie pas.
3. Pour la question 3, calcule $g'$ et regarde sa dérivabilité en $0$.

## Étape clé
Quand on ajoute les deux développements, les termes d'ordre $1$ s'annulent et la somme de deux $o(h^2)$ est un $o(h^2)$ (et non $0$).

## Corrigé
**1.** Comme $a$ est intérieur à $I$, $a + h$ et $a - h$ sont dans $I$ pour $h$ assez petit. Par Taylor-Young à l'ordre $2$ en $a$, quand $h \to 0$ :

$$
f(a+h) = f(a) + f'(a)h + \frac{f''(a)}{2}h^2 + o(h^2), \qquad f(a-h) = f(a) - f'(a)h + \frac{f''(a)}{2}h^2 + o(h^2).
$$

En ajoutant : $f(a+h) + f(a-h) - 2f(a) = f''(a)h^2 + o(h^2)$. En divisant par $h^2$, la limite vaut $f''(a)$.

**2.** Avec $f = \ln$ sur $]0, +\infty[$, $a = 1$ : $f''(x) = -\frac{1}{x^2}$, donc $f''(1) = -1$ et la limite vaut $-1$. Vérification : pour $|h| < 1$, $\ln(1+h) + \ln(1-h) = \ln(1 - h^2) \sim -h^2$, d'où le quotient tend vers $-1$.

**3.** Non. Pour $x \geq 0$, $g(x) = x^2$ et pour $x \leq 0$, $g(x) = -x^2$ ; donc $g'(x) = 2|x|$ pour tout $x$ (en $0$, le taux $\frac{g(h)}{h} = |h| \to 0$). Or $x \mapsto 2|x|$ n'est pas dérivable en $0$. La limite de la question 1 existe (elle vaut $0$) sans que $g''(0)$ existe : la réciproque de la question 1 est fausse.

## Erreurs fréquentes
- Écrire $o(h^2) - o(h^2) = 0$, ou au contraire garder deux restes différents sans conclure que leur somme est un $o(h^2)$.
- Oublier que $a$ doit être intérieur à $I$ pour que $a - h$ et $a + h$ soient dans $I$.
- Conclure de la question 1 que l'existence de la limite entraîne la dérivabilité seconde.
