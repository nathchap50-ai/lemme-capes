---
id: limite-fonction-calcul-1
type: calcul
titre: "Une forme 0/0 avec des racines"
notions: [limite-fonction]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '1'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine
$$
\lim_{x \to 0} \frac{\sqrt{1 + x} - \sqrt{1 - x}}{x},
$$
la fonction étant définie sur $[-1, 0[\, \cup\, ]0, 1]$.

## Indices
1. Numérateur et dénominateur tendent vers $0$ : forme indéterminée.
2. Multiplie numérateur et dénominateur par la quantité conjuguée $\sqrt{1 + x} + \sqrt{1 - x}$.
3. Autre voie : fais apparaître deux taux d'accroissement de $t \mapsto \sqrt{1 + t}$ en $0$.

## Étape clé
Simplifier par $x$ après multiplication par la quantité conjuguée, ce qui supprime la forme indéterminée.

## Corrigé
Pour $x \in [-1, 0[\, \cup\, ]0, 1]$, $\sqrt{1 + x} + \sqrt{1 - x} > 0$ (les deux racines sont positives et ne s'annulent pas en même temps), donc
$$
\frac{\sqrt{1 + x} - \sqrt{1 - x}}{x} = \frac{(1 + x) - (1 - x)}{x\left(\sqrt{1 + x} + \sqrt{1 - x}\right)} = \frac{2}{\sqrt{1 + x} + \sqrt{1 - x}} .
$$
La fonction racine carrée étant continue en $1$, $\sqrt{1 + x} \to 1$ et $\sqrt{1 - x} \to 1$ quand $x \to 0$. Donc la limite cherchée vaut
$$
\frac{2}{1 + 1} = 1 .
$$

**Variante.** Avec $g(t) = \sqrt{1 + t}$, dérivable en $0$ de dérivée $\frac{1}{2}$ : $\frac{g(x) - g(0)}{x} \to \frac{1}{2}$ et $\frac{g(-x) - g(0)}{x} \to -\frac{1}{2}$ ; la différence tend vers $\frac{1}{2} - \left(-\frac{1}{2}\right) = 1$.

## Erreurs fréquentes
- Écrire « $\frac{0}{0} = 1$ » ou « $= 0$ » sans transformer l'expression.
- Se tromper dans le produit $(\sqrt{1+x} - \sqrt{1-x})(\sqrt{1+x} + \sqrt{1-x})$, qui vaut $2x$.
- Dans la variante, oublier le signe : $\frac{g(-x) - g(0)}{x} = -\frac{g(-x) - g(0)}{-x}$.
