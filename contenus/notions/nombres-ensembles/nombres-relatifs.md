---
id: nombres-relatifs
titre: "Nombres relatifs"
domaine: nombres-ensembles
programmes: [college]
profils: [capes-ext-bac5-2027]
prerequis: []
ouvre_sur: []
voir_aussi: ["[[fractions-et-rationnels]]", "[[construction-z-q]]", "[[valeur-absolue-intervalles]]", "[[analyser-production-eleve]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un **nombre relatif** est un nombre muni d'un signe : positif ($+3$, souvent noté $3$), négatif ($-3$) ou nul ($0$, à la fois positif et négatif). Sa **distance à zéro** est le nombre sans son signe (c'est la valeur absolue, voir [[valeur-absolue-intervalles]]). Deux nombres sont **opposés** s'ils ont la même distance à zéro et des signes contraires, c'est-à-dire si leur somme est nulle ; l'opposé de $a$ est noté $-a$.

**Repérage.** Sur une droite graduée d'origine $O$, chaque point est repéré par un relatif, son **abscisse** : positive d'un côté de $O$, négative de l'autre. Deux opposés sont repérés par des points symétriques par rapport à $O$. On compare deux relatifs par leur position : $a < b$ si $a$ est « à gauche » de $b$ ; entre deux négatifs, le plus petit est celui qui a la plus grande distance à zéro.

## Énoncé

Pour des relatifs $a$ et $b$ :

1. **Addition.** Même signe : on garde le signe commun et on ajoute les distances à zéro. Signes contraires : on prend le signe de celui qui a la plus grande distance à zéro et on soustrait les distances à zéro.
2. **Soustraction.** Soustraire un nombre, c'est ajouter son opposé : $a - b = a + (-b)$.
3. **Multiplication (règle des signes).** $(-a) \times b = a \times (-b) = -(a \times b)$ et $(-a) \times (-b) = a \times b$. Un produit de facteurs non nuls est positif si le nombre de facteurs négatifs est pair, négatif sinon.
4. **Division.** Pour $b \neq 0$, $\frac{a}{b}$ est le nombre qui, multiplié par $b$, donne $a$ ; la règle des signes est la même que pour le produit : $\frac{-a}{b} = \frac{a}{-b} = -\frac{a}{b}$ et $\frac{-a}{-b} = \frac{a}{b}$.

**Justification de la règle des signes.** On impose aux relatifs de conserver la distributivité. Alors $(-a) \times b + a \times b = (-a + a) \times b = 0 \times b = 0$, donc $(-a) \times b$ est l'opposé de $a \times b$. Ensuite $(-a) \times (-b) + (-a) \times b = (-a) \times (-b + b) = 0$, donc $(-a) \times (-b)$ est l'opposé de $(-a) \times b = -(ab)$, c'est-à-dire $ab$. La règle n'est donc pas une convention arbitraire : c'est la seule compatible avec la distributivité. Pour une construction de $\mathbb{Z}$, voir [[construction-z-q]].

Au collège (cycle 4), les relatifs sont introduits sur la droite graduée (repérage, comparaison) avec l'addition et la soustraction ; la multiplication et la division viennent ensuite, avec la justification de la règle des signes par la distributivité.

## Exemples et contre-exemples

- $(-7) + 4 = -3$ ; $(-7) + (-4) = -11$ ; $3 - (-4) = 3 + 4 = 7$.
- $(-2) \times (-3) \times (-1) = -6$ : trois facteurs négatifs.
- $-5 < -3$ : $-5$ est plus loin de zéro, du côté négatif.
- $(-2)^2 = 4$, mais $-2^2 = -(2^2) = -4$.

## Erreurs classiques

- Appliquer la règle des signes du produit à l'addition : « moins plus moins égale plus », d'où $(-3) + (-5) = 8$.
- Comparer deux négatifs par leur distance à zéro : « $-5 > -3$ car $5 > 3$ ».
- Soustraire sans passer à l'opposé : $3 - (-4) = -1$.
- Croire que $-x$ est toujours négatif (faux si $x < 0$), ou confondre le signe « $-$ » de l'opposé et l'opération de soustraction.
- Écrire $-2^2 = 4$ (priorité de la puissance).

## À l'oral

Bac+5 : leçon 43 (approche historique : la longue résistance aux nombres négatifs, jusqu'à leur acceptation au XIXᵉ siècle) et leçon 12 (repérage). Les erreurs sur les relatifs sont un support fréquent d'analyse de production d'élève (voir [[analyser-production-eleve]]).
