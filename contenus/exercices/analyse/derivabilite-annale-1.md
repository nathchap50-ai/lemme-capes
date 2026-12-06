---
id: derivabilite-annale-1
type: annale-question
titre: "Continue en a, donc dérivable en a ?"
notions: [derivabilite]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [continue-donc-derivable]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, première épreuve écrite, problème 1 (vrai-faux), analyse réelle, item 14"
session: 2025
url: https://www.devenirenseignant.gouv.fr/media/16306/download
page: 3
---

## Énoncé
Soient $I$ un intervalle de $\mathbb{R}$, $a \in I$ et $f : I \to \mathbb{R}$.

L'assertion suivante est-elle vraie ou fausse ? Justifie.

« Si $f$ est continue en $a$, alors $f$ est dérivable en $a$. »

## Indices
1. Connais-tu une fonction usuelle continue partout, mais dont la courbe a un « coin » ?
2. Calcule le taux d'accroissement de $x \mapsto |x|$ en $0$, à gauche et à droite.

## Étape clé
Prouver les deux choses : la continuité en $0$ **et** l'absence de limite du taux d'accroissement en $0$.

## Corrigé
**Faux.** Contre-exemple : $I = \mathbb{R}$, $a = 0$, $f(x) = |x|$.

- $f$ est continue en $0$ : $|f(x) - f(0)| = |x| \to 0$ quand $x \to 0$.
- Pour $x \neq 0$, $\dfrac{f(x) - f(0)}{x - 0} = \dfrac{|x|}{x}$ vaut $1$ si $x > 0$ et $-1$ si $x < 0$. Les limites à droite et à gauche en $0$ sont $1$ et $-1$ : elles diffèrent, donc le taux d'accroissement n'a pas de limite en $0$ et $f$ n'est pas dérivable en $0$.

C'est la réciproque qui est vraie : si $f$ est dérivable en $a$, elle est continue en $a$.

## Erreurs fréquentes
- Donner le contre-exemple sans vérifier la non-dérivabilité par le taux d'accroissement (« on voit sur le dessin »).
- Répondre « vrai » en confondant l'implication et sa réciproque ; le rapport du jury 2025 relève l'énoncé faux « toute fonction continue est dérivable ».
- Proposer une fonction non continue en $a$ : elle ne satisfait pas l'hypothèse, ce n'est pas un contre-exemple.
