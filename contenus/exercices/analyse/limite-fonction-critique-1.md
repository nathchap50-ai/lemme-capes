---
id: limite-fonction-critique-1
type: critique
titre: "Un produit qui ne tend pas vers 0"
notions: [limite-fonction]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: []
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat cherche la limite en $+\infty$ de $f(x) = x\left(\sqrt{1 + \frac{1}{x}} - 1\right)$, définie pour $x > 0$. Trouve la ligne fausse et donne la bonne limite.

## Raisonnement
1. Pour $x > 0$, $f(x) = x\left(\sqrt{1 + \frac{1}{x}} - 1\right)$.
2. Quand $x \to +\infty$, $\frac{1}{x} \to 0$, donc $1 + \frac{1}{x} \to 1$.
3. Par continuité de la racine carrée en $1$, $\sqrt{1 + \frac{1}{x}} \to 1$, donc $\sqrt{1 + \frac{1}{x}} - 1 \to 0$.
4. $f(x)$ est le produit d'un facteur qui tend vers $+\infty$ par un facteur qui tend vers $0$, donc $f(x) \to 0$.

## Indices
1. Que dit le théorème sur la limite d'un produit quand un facteur tend vers $+\infty$ et l'autre vers $0$ ?
2. Multiplie et divise par $\sqrt{1 + \frac{1}{x}} + 1$.

## Étape clé
Reconnaître la forme indéterminée $\infty \times 0$.

## Corrigé
**La ligne 4 est fausse.** « $+\infty \times 0$ » est une forme indéterminée : aucun théorème ne permet de conclure. Les lignes 2 et 3 sont justes.

**Calcul correct.** Pour $x > 0$,
$$
f(x) = x \cdot \frac{\left(1 + \frac{1}{x}\right) - 1}{\sqrt{1 + \frac{1}{x}} + 1} = \frac{1}{\sqrt{1 + \frac{1}{x}} + 1} .
$$
D'après la ligne 3, le dénominateur tend vers $2$, donc $f(x) \to \frac{1}{2}$.

Contrôle : $f(100) = 100\left(\sqrt{1{,}01} - 1\right) \approx 100 \times 0{,}004988 \approx 0{,}499$.

## Erreurs fréquentes
- Accuser la ligne 3 : la continuité de la racine carrée en $1$ est correctement utilisée.
- Remplacer la ligne 4 par « $f(x) \to +\infty$ car $x \to +\infty$ » : c'est la même erreur dans l'autre sens.
