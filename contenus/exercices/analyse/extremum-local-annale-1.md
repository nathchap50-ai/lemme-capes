---
id: extremum-local-annale-1
type: annale-question
titre: "Dérivée nulle et extremum local"
notions: [extremum-local]
geste: verifier-hypotheses
difficulte: 1
duree: 15
profils: []
confusions: [derivee-nulle-donc-extremum]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+3, première épreuve écrite, exercice 1 (vrai/faux), assertion 1"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19731/download
page: 2
---

## Énoncé
Soit $f$ une fonction dérivable sur $\mathbb{R}$ et $a$ un réel.

1. On considère l'assertion : « si $f'(a) = 0$, alors $f$ admet un extremum local en $a$ ». Est-elle vraie ou fausse ? Justifie.
2. On suppose de plus que $f'$ est dérivable en $a$, que $f'(a) = 0$ et que $f''(a) > 0$. Montre que $f$ admet un minimum local strict en $a$.

## Indices
1. Pense à une fonction strictement croissante dont la dérivée s'annule en un point.
2. Pour la question 2, écris $\frac{f'(x)}{x-a}$ comme un taux d'accroissement de $f'$.
3. Une fonction dont le quotient $\frac{f'(x)}{x-a}$ est strictement positif près de $a$ a une dérivée du signe de $x - a$ : déduis-en les variations de $f$ de chaque côté de $a$.

## Étape clé
Dans la question 2, passer de « $f''(a) > 0$ » (une information en un seul point) à un signe de $f'$ sur tout un voisinage de $a$ : c'est la définition de la limite qui le permet.

## Corrigé
**1. L'assertion est fausse.** Soit $f : x \mapsto x^3$, dérivable sur $\mathbb{R}$, avec $f'(x) = 3x^2$, donc $f'(0) = 0$. Pour tout $\eta > 0$, le réel $x = -\eta/2$ vérifie $f(x) < 0 = f(0)$ et $y = \eta/2$ vérifie $f(y) > 0 = f(0)$. Sur aucun intervalle $]-\eta, \eta[$, $f(0)$ n'est ni le plus grand ni le plus petit : $f$ n'a pas d'extremum local en $0$.

Une fonction constante ne convient pas comme contre-exemple : elle atteint un extremum (non strict) en tout point.

**2.** Comme $f'(a) = 0$,
$$
\frac{f'(x)}{x-a} = \frac{f'(x) - f'(a)}{x-a} \xrightarrow[x \to a]{} f''(a) > 0.
$$
Par définition de la limite (avec $\varepsilon = f''(a)/2$), il existe $\eta > 0$ tel que pour $0 < |x - a| < \eta$, $\frac{f'(x)}{x-a} > \frac{f''(a)}{2} > 0$. Ainsi $f'(x) < 0$ sur $]a-\eta, a[$ et $f'(x) > 0$ sur $]a, a+\eta[$.

La fonction $f$ est continue sur $[a, a+\eta[$ et de dérivée strictement positive sur $]a, a+\eta[$, donc strictement croissante sur $[a, a+\eta[$ (accroissements finis) : $f(x) > f(a)$ pour $x \in \,]a, a+\eta[$. De même $f$ est strictement décroissante sur $]a-\eta, a]$, donc $f(x) > f(a)$ pour $x \in \,]a-\eta, a[$. Finalement $f(x) > f(a)$ pour $0 < |x-a| < \eta$ : minimum local strict en $a$.

## Erreurs fréquentes
- Proposer une fonction constante comme contre-exemple : le rapport du jury 2026 (voie bac+3) signale ce choix, qui ne réfute pas l'assertion si « extremum » est pris au sens large.
- Affirmer « $f''(a) > 0$ donc $f'$ est croissante au voisinage de $a$ » : la dérivabilité de $f'$ en un seul point ne donne aucune monotonie de $f'$ ; seul le signe de $f'(x)$ est obtenu.
- Pour la question 1, montrer seulement que $f$ est croissante : il faut la stricte croissance, ou une comparaison directe des valeurs.
