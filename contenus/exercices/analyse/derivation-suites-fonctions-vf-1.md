---
id: derivation-suites-fonctions-vf-1
type: vrai-faux
titre: "Dérivées qui convergent simplement"
notions: [derivation-suites-fonctions]
geste: verifier-hypotheses
difficulte: 3
duree: 10
profils: []
confusions: [uniforme-donc-derivee-converge]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
L'assertion suivante est-elle vraie ou fausse ? Justifie.

« Soit $(f_n)$ une suite de fonctions dérivables sur $\mathbb{R}$ qui converge uniformément sur $\mathbb{R}$ vers une fonction $f$ dérivable sur $\mathbb{R}$. Si $(f_n')$ converge simplement sur $\mathbb{R}$ vers une fonction $g$, alors $f' = g$. »

## Indices
1. Cherche des $f_n$ qui tendent vers $0$ mais gardent une pente fixe en $0$.
2. Une petite bosse de hauteur $\frac{1}{2n}$ et de largeur de l'ordre de $\frac1n$ a une pente d'ordre $1$.
3. Essaie $f_n(x) = \dfrac{x}{1 + n^2x^2}$ et calcule $f_n'(0)$.

## Étape clé
Calculer la limite simple des dérivées **en $0$** séparément des autres points.

## Corrigé
**Faux.** Pour $n \geq 1$ et $x \in \mathbb{R}$, soit $f_n(x) = \dfrac{x}{1 + n^2x^2}$.

- *Convergence uniforme vers $f = 0$.* L'inégalité $(1 - n|x|)^2 \geq 0$ donne $1 + n^2x^2 \geq 2n|x|$, d'où $|f_n(x)| \leq \frac{1}{2n}$ pour tout $x$. La limite $f$ est nulle, dérivable, et $f' = 0$.
- *Dérivées.* $f_n$ est dérivable et $f_n'(x) = \dfrac{(1 + n^2x^2) - 2n^2x^2}{(1 + n^2x^2)^2} = \dfrac{1 - n^2x^2}{(1 + n^2x^2)^2}$.
  - En $0$ : $f_n'(0) = 1$ pour tout $n$, donc $g(0) = 1$.
  - Pour $x \neq 0$ : le numérateur est équivalent à $-n^2x^2$ et le dénominateur à $n^4x^4$, donc $f_n'(x) \sim -\frac{1}{n^2x^2} \to 0$ et $g(x) = 0$.

Ainsi $(f_n')$ converge simplement vers $g$, mais $g(0) = 1 \neq 0 = f'(0)$.

**Lien avec le théorème.** Il demande la convergence **uniforme** des dérivées sur tout segment. Ici $g$ n'est pas continue en $0$ alors que les $f_n'$ le sont : la convergence de $(f_n')$ n'est uniforme sur aucun segment contenant $0$.

## Erreurs fréquentes
- Répondre « vrai » en citant le théorème de dérivation sans voir que la convergence des dérivées n'est que simple.
- Calculer la limite de $f_n'(x)$ pour $x \neq 0$ et l'étendre à $x = 0$ « par continuité ».
