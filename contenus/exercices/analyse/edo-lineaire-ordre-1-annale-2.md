---
id: edo-lineaire-ordre-1-annale-2
type: annale-question
titre: "Équation différentielle et système linéaire : la même structure"
notions: [edo-lineaire-ordre-1, systemes-lineaires]
geste: expliquer-oral
difficulte: 1
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+3, deuxième épreuve écrite, partie 2 (questions sur le document 1), question 5"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19734/download
page: 4
---

## Énoncé
Soit $I$ un intervalle de $\mathbb{R}$ et $a, b : I \to \mathbb{R}$ continues. On note $\mathcal{S}$ l'ensemble des solutions sur $I$ de $(E) : y' = a(x)y + b(x)$, et $\mathcal{S}_0$ celui de $(H) : y' = a(x)y$.

Pour un système linéaire $AX = B$ ayant au moins une solution $X_0$, on sait que l'ensemble des solutions est $\{X_0 + U \mid AU = 0\}$.

1. Montre que $\mathcal{S}_0$ est un sous-espace vectoriel de l'espace des fonctions dérivables sur $I$.
2. Soit $y_0 \in \mathcal{S}$. Montre que $\mathcal{S} = \{y_0 + z \mid z \in \mathcal{S}_0\}$.
3. Explique en quelques lignes, comme à un élève de terminale, le point commun entre les deux situations.

## Indices
1. Introduis l'application $L : y \mapsto y' - ay$, définie sur l'espace des fonctions dérivables sur $I$.
2. $L$ est linéaire : $(E)$ s'écrit $L(y) = b$ et $(H)$ s'écrit $L(y) = 0$.
3. Pour la question 2, montre une double inclusion.

## Étape clé
Reconnaître que les deux problèmes sont de la forme « $L(\text{inconnue}) = \text{second membre}$ » avec $L$ linéaire.

## Corrigé
Notons $\mathcal{D}$ l'espace vectoriel des fonctions dérivables sur $I$ et $L : \mathcal{D} \to \mathbb{R}^I$, $L(y) = y' - ay$.

$L$ est linéaire : pour $y, z \in \mathcal{D}$ et $\lambda, \mu$ réels, $(\lambda y + \mu z)' - a(\lambda y + \mu z) = \lambda(y' - ay) + \mu(z' - az)$.

**1.** $\mathcal{S}_0 = \ker L$ est un sous-espace vectoriel de $\mathcal{D}$. (Directement : la fonction nulle est solution, et une combinaison linéaire de solutions est solution par le calcul ci-dessus.)

**2.** Soit $y \in \mathcal{D}$. Alors $L(y - y_0) = L(y) - L(y_0) = L(y) - b$. Donc $y \in \mathcal{S}$ si et seulement si $L(y - y_0) = 0$, c'est-à-dire $y - y_0 \in \mathcal{S}_0$. Ainsi $y \in \mathcal{S} \iff y = y_0 + z$ avec $z \in \mathcal{S}_0$.

**3.** Dans les deux cas, on résout une équation **linéaire** avec second membre. Toutes les solutions s'obtiennent en ajoutant à **une** solution particulière **toutes** les solutions de l'équation « sans second membre ». Pour un élève : « si $f$ et $g$ sont deux solutions de $y' = ay + b$, leur différence vérifie $y' = ay$ ; donc connaître une solution et toutes celles de $y' = ay$ suffit ». Ici $\mathcal{S}_0$ est une droite (les $\lambda e^{A}$, $A$ primitive de $a$), donc $\mathcal{S}$ est une « droite affine » de fonctions.

## Erreurs fréquentes
- Affirmer que $\mathcal{S}$ est un sous-espace vectoriel : il ne contient pas la fonction nulle si $b \neq 0$.
- Ne montrer qu'une inclusion à la question 2.
- Répondre à la question 3 par « on utilise la même méthode » sans nommer la linéarité.
