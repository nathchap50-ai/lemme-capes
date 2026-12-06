---
id: fonctions-generalites-annale-1
type: annale-question
titre: "Parité de la dérivée et des primitives"
notions: [fonctions-generalites]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques (bac+5), épreuve disciplinaire, problème 1 (vrai-faux), questions 10 et 11 (réécrites)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
---

## Énoncé
Pour chaque affirmation, dis si elle est vraie ou fausse et justifie.

1. Si $g : \mathbb{R} \to \mathbb{R}$ est dérivable et paire, alors sa dérivée $g'$ est impaire.
2. Si $h : \mathbb{R} \to \mathbb{R}$ est continue et paire, alors toute primitive de $h$ sur $\mathbb{R}$ est impaire.

## Indices
1. Pour l'affirmation 1, dérive les deux membres de l'égalité $g(-x) = g(x)$.
2. Pour l'affirmation 2, que vaut une fonction impaire en $0$ ?
3. Essaie $h$ constante égale à $1$.

## Étape clé
Une primitive est définie à une constante près ; la condition « impaire » impose la valeur $0$ en $0$, donc fixe la constante.

## Corrigé
**1. Vrai.** Pour tout $x \in \mathbb{R}$, $g(-x) = g(x)$. La fonction $x \mapsto g(-x)$ est dérivable, de dérivée $x \mapsto -g'(-x)$ (dérivée d'une composée). En dérivant l'égalité, on obtient $-g'(-x) = g'(x)$ pour tout $x \in \mathbb{R}$, soit $g'(-x) = -g'(x)$ : $g'$ est impaire (et $\mathbb{R}$ est symétrique).

**2. Faux.** La fonction $h : x \mapsto 1$ est continue et paire. La fonction $H : x \mapsto x + 1$ en est une primitive sur $\mathbb{R}$. Elle n'est pas impaire : $H(0) = 1 \neq 0$, alors qu'une fonction impaire définie en $0$ y vaut $0$ (ou directement : $H(-1) = 0 \neq -H(1) = -2$).

**Ce qui est vrai.** La primitive $H_0 : x \mapsto \int_0^x h(t)\,dt$ est impaire : par le changement de variable $t = -u$, $H_0(-x) = -\int_0^x h(-u)\,du = -H_0(x)$. Les autres primitives sont les $H_0 + c$, impaires seulement pour $c = 0$.

## Erreurs fréquentes
- Répondre « vrai » à l'affirmation 2 en oubliant la constante d'intégration.
- Pour l'affirmation 1, oublier le signe moins de la dérivée de $x \mapsto g(-x)$ et conclure que $g'$ est paire.
- Justifier l'affirmation 1 sur un exemple ($g = \cos$) au lieu d'une preuve générale.
