---
id: extremum-local
titre: Extremum local et point critique
type: notion
domaine: analyse
programmes: [licence, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[derivabilite]]"]
ouvre_sur: ["[[theoreme-de-rolle]]", "[[convexite]]"]
origine: lemme
relecture: a-relire
source: "Fiche d'exemple rédigée pour Lemme — à faire relire"
session: null
page: null
url: null
licence: "À définir"
relu_par: null
relu_le: null
---

# Extremum local et point critique

## Énoncé

Soit $f : I \to \mathbb{R}$ dérivable sur un intervalle **ouvert** $I$ et $a \in I$.
Si $f$ admet un extremum local en $a$, alors $f'(a) = 0$.

## Hypothèses à vérifier

- $I$ ouvert, ou plus précisément $a$ intérieur à $I$ : sur $[0,1]$, $x \mapsto x$ a un maximum en $1$ avec $f'(1) = 1$.
- $f$ dérivable en $a$ : $x \mapsto |x|$ a un minimum en $0$ sans y être dérivable.

## La réciproque est fausse

$f(x) = x^3$ : $f'(0) = 0$, mais pour $x < 0 < y$, $f(x) < f(0) < f(y)$, donc il n'y a pas d'extremum en $0$.

## Erreurs classiques

- Conclure « $f$ croissante donc pas d'extremum » : une fonction constante est croissante et atteint un extremum en tout point. Il faut la **stricte** monotonie ou une comparaison directe.
- Oublier les bords de l'intervalle dans la recherche d'extremums globaux.

## Condition suffisante (rappel)

Si $f'$ s'annule en $a$ **en changeant de signe**, alors $f$ admet un extremum local en $a$.
