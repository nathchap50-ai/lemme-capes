---
id: derivabilite-annale-2
type: annale-question
titre: "La fonction x|x| est-elle dérivable sur R ?"
notions: [derivabilite]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+5, première épreuve écrite, problème 1 (vrai-faux), item 8"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
page: 5
---

## Énoncé
Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x|x|$.

L'assertion « $f$ est dérivable sur $\mathbb{R}$ » est-elle vraie ou fausse ? Justifie, puis donne l'expression de $f'$.

## Indices
1. Sur $]0,+\infty[$ et sur $]-\infty,0[$, enlève la valeur absolue.
2. En $0$, les formules usuelles ne s'appliquent pas : reviens au taux d'accroissement.
3. Que vaut $\dfrac{x|x|}{x}$ pour $x \neq 0$ ?

## Étape clé
Traiter le point $0$ par le taux d'accroissement : $|\cdot|$ n'est pas dérivable en $0$, mais le facteur $x$ « compense ».

## Corrigé
**Vrai.**

- Sur $]0,+\infty[$, $f(x) = x^2$ : $f$ y est dérivable et $f'(x) = 2x$.
- Sur $]-\infty,0[$, $f(x) = -x^2$ : $f$ y est dérivable et $f'(x) = -2x$.
- En $0$ : pour $x \neq 0$, $\dfrac{f(x) - f(0)}{x - 0} = \dfrac{x|x|}{x} = |x| \xrightarrow[x \to 0]{} 0$. Donc $f$ est dérivable en $0$ et $f'(0) = 0$.

Ainsi $f$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$, $f'(x) = 2|x|$.

(Les ensembles $]0,+\infty[$ et $]-\infty,0[$ sont ouverts : la dérivabilité de $f$ en un point $x_0 > 0$ ne dépend que des valeurs de $f$ au voisinage de $x_0$, où $f$ coïncide avec $x \mapsto x^2$.)

## Erreurs fréquentes
- Conclure « non dérivable en $0$ » parce que $|\cdot|$ ne l'est pas : le produit de $x$ et de $|x|$ est dérivable en $0$, même si un facteur ne l'est pas.
- Écrire $f'(x) = |x| + x \times \frac{x}{|x|}$ et « l'évaluer » en $0$ : la formule n'a pas de sens en $0$.
- Raisonner sur la dérivée à gauche et à droite en $0$ sans dire pourquoi elles existent : il faut un calcul de limite, pas une lecture des formules $2x$ et $-2x$ (sauf à invoquer le théorème de la limite de la dérivée, avec ses hypothèses).
