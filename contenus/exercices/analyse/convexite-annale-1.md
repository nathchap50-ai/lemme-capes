---
id: convexite-annale-1
type: annale-question
titre: "Une primitive de exp(x²) est-elle convexe ?"
notions: [convexite]
geste: verifier-hypotheses
difficulte: 1
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+5, première épreuve écrite, problème 1 (vrai-faux), item 12"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
page: 6
---

## Énoncé
Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = e^{x^2}$ et $F$ une primitive de $f$ sur $\mathbb{R}$.

1. Vrai ou faux : « $F$ est convexe sur $\mathbb{R}$ ». Justifie.
2. Détermine les intervalles sur lesquels $F$ est convexe, ceux sur lesquels elle est concave, et le point d'inflexion de sa courbe.

## Indices
1. On ne connaît pas d'expression de $F$ avec les fonctions usuelles : travaille avec $F' = f$.
2. $F$ est deux fois dérivable : calcule $F''$.
3. Pour réfuter la convexité sur $\mathbb{R}$, il suffit de montrer que $F'$ n'est pas croissante sur $\mathbb{R}$.

## Étape clé
Ne pas confondre « $F' > 0$ » (croissance de $F$) et « $F'' \geq 0$ » (convexité de $F$).

## Corrigé
$f$ est continue sur $\mathbb{R}$, donc admet des primitives ; $F$ est dérivable avec $F' = f$. Comme $f$ est dérivable, $F$ est deux fois dérivable et
$$
F''(x) = f'(x) = 2x\,e^{x^2}.
$$

**1. Faux.** $F$ est dérivable sur l'intervalle $\mathbb{R}$, donc $F$ est convexe sur $\mathbb{R}$ si et seulement si $F'$ est croissante sur $\mathbb{R}$. Or $F'(-1) = e > 1 = F'(0)$ : $F' = f$ n'est pas croissante. Donc $F$ n'est pas convexe sur $\mathbb{R}$.

**2.** $F''(x) = 2x e^{x^2}$ a le signe de $x$. Donc $F'' \leq 0$ sur $]-\infty, 0]$ et $F'' \geq 0$ sur $[0, +\infty[$ : $F$ est concave sur $]-\infty, 0]$ et convexe sur $[0, +\infty[$. Comme $F''$ s'annule en changeant de signe en $0$, la courbe de $F$ admet un point d'inflexion d'abscisse $0$ : elle y traverse sa tangente, de pente $F'(0) = 1$.

Ce résultat ne dépend pas de la primitive choisie : deux primitives diffèrent d'une constante.

## Erreurs fréquentes
- Conclure « vrai » parce que $e^{x^2} > 0$ : cela montre que $F$ est croissante, pas convexe.
- Chercher une expression explicite de $F$ : il n'en existe pas avec les fonctions usuelles, et ce n'est pas nécessaire.
- Répondre « faux » sans argument précis : un vrai/faux se justifie par une preuve ou un contre-exemple vérifié.
