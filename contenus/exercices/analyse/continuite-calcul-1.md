---
id: continuite-calcul-1
type: calcul
titre: "Prolonger par continuité une expression avec racine"
notions: [continuite]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '\frac{1}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ définie sur $[-4, +\infty[$ par $f(x) = \frac{\sqrt{x + 4} - 2}{x}$ si $x \neq 0$, et $f(0) = a$. Détermine le réel $a$ pour lequel $f$ est continue sur $[-4, +\infty[$.

## Indices
1. Sur $[-4, 0[\, \cup\, ]0, +\infty[$, la continuité découle des opérations sur les fonctions continues.
2. En $0$, l'expression est une forme $\frac{0}{0}$ : multiplie par la quantité conjuguée.
3. Autre voie : reconnais un taux d'accroissement de $x \mapsto \sqrt{x + 4}$ en $0$.

## Étape clé
Calculer la limite de $f$ en $0$ (avec $x \neq 0$) : $f$ est continue en $0$ si et seulement si $a$ est égal à cette limite.

## Corrigé
**Hors de $0$.** Sur $[-4, 0[$ et sur $]0, +\infty[$, $f$ est continue comme quotient de fonctions continues ($x \mapsto \sqrt{x + 4}$ est continue sur $[-4, +\infty[$), le dénominateur ne s'annulant pas.

**En $0$.** Pour $x \neq 0$, $x \geq -4$ :
$$
f(x) = \frac{(\sqrt{x + 4} - 2)(\sqrt{x + 4} + 2)}{x(\sqrt{x + 4} + 2)} = \frac{x + 4 - 4}{x(\sqrt{x + 4} + 2)} = \frac{1}{\sqrt{x + 4} + 2} .
$$
Par continuité de la racine carrée en $4$, $\sqrt{x + 4} \to 2$, donc $f(x) \to \frac{1}{4}$ quand $x \to 0$, $x \neq 0$.

La fonction $f$ est continue en $0$ si et seulement si $f(0) = \frac{1}{4}$. Donc $a = \frac{1}{4}$.

**Variante.** Avec $g(x) = \sqrt{x + 4}$, $f(x) = \frac{g(x) - g(0)}{x - 0} \to g'(0) = \frac{1}{2\sqrt{4}} = \frac{1}{4}$.

## Erreurs fréquentes
- Écrire $f(0) = \frac{0}{0}$, ou conclure qu'aucune valeur ne convient.
- Oublier de justifier la continuité hors de $0$.
- Se tromper dans la dérivée : $g'(x) = \frac{1}{2\sqrt{x + 4}}$, donc $g'(0) = \frac{1}{4}$.
