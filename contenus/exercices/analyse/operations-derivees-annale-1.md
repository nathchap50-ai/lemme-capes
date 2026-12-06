---
id: operations-derivees-annale-1
type: annale-question
titre: "Dérivée d'une fonction paire"
notions: [operations-derivees]
geste: rediger-preuve
difficulte: 1
duree: 10
profils: []
confusions: [derivee-composee-sans-facteur]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+5, première épreuve écrite, problème 1 (vrai-faux), item 10"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
page: 5
---

## Énoncé
Soit $f$ une fonction définie et dérivable sur $\mathbb{R}$, paire.

L'assertion « la fonction dérivée $f'$ est impaire » est-elle vraie ou fausse ? Justifie de deux façons : par la dérivée d'une composée, puis par le taux d'accroissement.

## Indices
1. La parité s'écrit $f(-x) = f(x)$ pour tout réel $x$ : c'est une égalité entre deux fonctions de $x$, que l'on peut dériver.
2. La fonction $x \mapsto f(-x)$ est la composée de $x \mapsto -x$ suivie de $f$.
3. Pour la seconde méthode, écris $f'(-a)$ comme limite d'un taux d'accroissement et fais le changement $h \to -h$.

## Étape clé
Dériver $x \mapsto f(-x)$ sans oublier le facteur $-1$ venant de la fonction intérieure.

## Corrigé
**Vrai.**

*Par la composée.* Soit $g(x) = f(-x)$. $g = f \circ v$ avec $v(x) = -x$, dérivable, $v'(x) = -1$ ; $f$ est dérivable en $v(x)$. Donc $g$ est dérivable et $g'(x) = v'(x) f'(v(x)) = -f'(-x)$. Comme $f$ est paire, $g = f$, donc $g' = f'$ : pour tout réel $x$, $-f'(-x) = f'(x)$, c'est-à-dire $f'(-x) = -f'(x)$. Comme $\mathbb{R}$ est symétrique par rapport à $0$, $f'$ est impaire.

*Par le taux d'accroissement.* Soit $a \in \mathbb{R}$. Pour $h \neq 0$,
$$
\frac{f(-a + h) - f(-a)}{h} = \frac{f(a - h) - f(a)}{h} = -\,\frac{f(a + (-h)) - f(a)}{-h}.
$$
Quand $h \to 0$, $-h \to 0$, donc le membre de droite tend vers $-f'(a)$, et le membre de gauche vers $f'(-a)$. D'où $f'(-a) = -f'(a)$.

## Erreurs fréquentes
- Écrire $(f(-x))' = f'(-x)$ en oubliant le facteur $-1$, ce qui « prouverait » que $f'$ est paire.
- Vérifier sur un exemple ($x^2$, dérivée $2x$) au lieu de démontrer : un exemple ne prouve pas une assertion générale.
- Oublier de mentionner que l'ensemble de définition est symétrique par rapport à $0$.
