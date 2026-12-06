---
id: relations-metriques-triangle-calcul-1
type: calcul
titre: "Aire et rayon du cercle circonscrit"
notions: [relations-metriques-triangle]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '\frac{25}{8}'
origine: lemme
relecture: a-relire
---

## Énoncé
Un triangle a pour côtés $5$, $5$ et $6$. Calcule son aire, puis le rayon $R$ de son cercle circonscrit (valeur exacte).

## Indices
1. Formule de Héron, ou hauteur du triangle isocèle.
2. La loi des sinus donne $2R=\frac{abc}{2\mathcal{S}}$.

## Étape clé
$\mathcal{S}=12$ et $R=\frac{abc}{4\mathcal{S}}$.

## Corrigé
Le demi-périmètre vaut $p=8$, et par la formule de Héron
$$
\mathcal{S}=\sqrt{8\times(8-5)\times(8-5)\times(8-6)}=\sqrt{144}=12.
$$
(Vérification : la hauteur issue du sommet principal tombe au milieu de la base et mesure $\sqrt{25-9}=4$, d'où $\frac{6\times 4}{2}=12$.)

Puis $R=\frac{abc}{4\mathcal{S}}=\frac{5\times 5\times 6}{48}=\frac{150}{48}=\frac{25}{8}$.

## Erreurs fréquentes
- Oublier le facteur $4$ et écrire $R=\frac{abc}{\mathcal{S}}$.
- Utiliser le périmètre au lieu du demi-périmètre dans la formule de Héron.
