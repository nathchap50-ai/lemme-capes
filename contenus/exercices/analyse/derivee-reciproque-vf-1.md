---
id: derivee-reciproque-vf-1
type: vrai-faux
titre: "Réciproque d'une bijection dérivable"
notions: [derivee-reciproque]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [reciproque-toujours-derivable]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : \mathbb{R} \to \mathbb{R}$ une bijection dérivable et strictement croissante.

Vrai ou faux : $f^{-1}$ est dérivable sur $\mathbb{R}$.

## Indices
1. Quelle condition sur $f'$ le théorème de dérivation d'une réciproque demande-t-il ?
2. Une fonction strictement croissante peut-elle avoir une dérivée nulle en un point ?
3. Pense à $x \mapsto x^3$.

## Étape clé
Remarquer qu'une fonction strictement croissante peut avoir une dérivée qui s'annule, et que cela crée une tangente verticale pour la réciproque.

## Corrigé
**Faux.** $f(x) = x^3$ est dérivable et strictement croissante sur $\mathbb{R}$, de limites $\mp\infty$ en $\mp\infty$ : c'est une bijection de $\mathbb{R}$ sur $\mathbb{R}$, de réciproque $g : y \mapsto \sqrt[3]{y}$.

Pour $y \neq 0$ :
$$
\frac{g(y) - g(0)}{y - 0} = \frac{\sqrt[3]{y}}{y} = \frac{1}{\left(\sqrt[3]{y}\right)^2} \xrightarrow[y \to 0]{} +\infty.
$$
Donc $g$ n'est pas dérivable en $0$. Cela correspond à $f'(0) = 0$ : le théorème demande $f'(f^{-1}(b)) \neq 0$.

## Erreurs fréquentes
- Croire que « strictement croissante » entraîne $f' > 0$ : on a seulement $f' \geq 0$.
- Écrire $(f^{-1})'(0) = \frac{1}{f'(0)} = \frac10$ sans conclure proprement : il faut revenir au taux d'accroissement.
