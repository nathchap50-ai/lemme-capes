---
id: tangente-approximation-affine-annale-2
type: annale-question
titre: "L'équation exp(x) = x + 1"
notions: [tangente-approximation-affine]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, première épreuve écrite, problème 1 (vrai-faux), analyse réelle, item 13"
session: 2025
url: https://www.devenirenseignant.gouv.fr/media/16306/download
page: 3
---

## Énoncé
L'assertion suivante est-elle vraie ou fausse ? Justifie, puis interprète graphiquement.

« L'équation $e^x = x + 1$ admet une unique solution réelle. »

## Indices
1. Une solution est évidente.
2. Étudie les variations de $g(x) = e^x - x - 1$ sur $\mathbb{R}$.
3. Que représente la droite d'équation $y = x + 1$ pour la courbe de $\exp$ ?

## Étape clé
Montrer que $g$ a un minimum strict en $0$, égal à $0$ : alors $g$ ne s'annule qu'en $0$.

## Corrigé
**Vrai.** Soit $g(x) = e^x - x - 1$, dérivable sur $\mathbb{R}$, avec $g'(x) = e^x - 1$. Comme $\exp$ est strictement croissante et $e^0 = 1$ : $g'(x) < 0$ pour $x < 0$ et $g'(x) > 0$ pour $x > 0$. Donc $g$ est strictement décroissante sur $]-\infty, 0]$ et strictement croissante sur $[0, +\infty[$.

Ainsi, pour $x < 0$, $g(x) > g(0) = 0$, et pour $x > 0$, $g(x) > g(0) = 0$. La fonction $g$ ne s'annule qu'en $0$ : l'équation $e^x = x + 1$ a pour unique solution $x = 0$.

*Interprétation.* La droite $y = x + 1$ est la tangente à la courbe de $\exp$ au point d'abscisse $0$ (car $\exp(0) = \exp'(0) = 1$). On vient de montrer que la courbe est strictement au-dessus de cette tangente, sauf au point de contact. C'est un cas particulier de la position d'une courbe convexe par rapport à ses tangentes.

## Erreurs fréquentes
- Trouver la solution $0$ et conclure à l'unicité sans argument.
- Invoquer le théorème des valeurs intermédiaires, qui ne donne ni l'unicité ni ici l'existence (une solution évidente suffit).
- Écrire « $g' \geq 0$ donc $g$ croissante sur $\mathbb{R}$ » : $g'$ change de signe en $0$.
