---
id: fractions-et-rationnels
titre: "Fractions et nombres rationnels au collège"
domaine: nombres-ensembles
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: []
ouvre_sur: ["[[puissances-racines-carrees]]", "[[proportionnalite]]"]
voir_aussi: ["[[nombres-decimaux-approximations]]", "[[construction-z-q]]", "[[analyser-production-eleve]]"]
origine: lemme
relecture: a-relire
---

## Définition

Pour $a \in \mathbb{Z}$ et $b \in \mathbb{Z}^*$, le **quotient** $\frac{a}{b}$ est l'unique nombre $x$ tel que $b \times x = a$. Une **fraction** est une écriture $\frac{a}{b}$ de ce quotient ; le même nombre a une infinité d'écritures fractionnaires : $\frac{a}{b} = \frac{ka}{kb}$ pour tout $k \in \mathbb{Z}^*$. Un **nombre rationnel** est un nombre qui peut s'écrire comme quotient de deux entiers ; leur ensemble est $\mathbb{Q}$ (pour une construction rigoureuse, voir [[construction-z-q]]).

Règles de calcul, pour $b, d \neq 0$ :
$$
\frac{a}{b} + \frac{c}{d} = \frac{ad + bc}{bd}, \qquad \frac{a}{b} \times \frac{c}{d} = \frac{ac}{bd}, \qquad \frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c} \ (c \neq 0).
$$

Tout rationnel a une unique écriture **irréductible** $\frac{p}{q}$ avec $q \in \mathbb{N}^*$ et $\mathrm{PGCD}(p,q) = 1$ (voir [[pgcd-ppcm]]).

Au collège, la fraction est d'abord un partage (cycle 3 : $\frac{3}{4}$ d'une unité), puis un quotient ($\frac{a}{b}$ est le nombre qui multiplié par $b$ donne $a$), puis un nombre repéré sur une droite graduée ; les opérations sont construites progressivement jusqu'en quatrième, la forme irréductible en troisième.

## Exemples et contre-exemples

- $\frac{1}{4} + \frac{1}{6} = \frac{3}{12} + \frac{2}{12} = \frac{5}{12}$ (dénominateur commun $\mathrm{PPCM}(4,6) = 12$).
- $\frac{12}{18} = \frac{2}{3}$ : on divise numérateur et dénominateur par $\mathrm{PGCD}(12,18) = 6$.
- Tout rationnel n'est pas décimal : $\frac{2}{3}$ ne l'est pas (voir [[nombres-decimaux-approximations]]).

## Erreurs classiques

- $\frac{a}{b} + \frac{c}{d} = \frac{a+c}{b+d}$ : par exemple $\frac{1}{2} + \frac{1}{2} \neq \frac{2}{4}$. Le rapport du jury bac+3 2026 note que la somme de deux fractions est souvent fausse, même chez les candidats.
- Simplifier une somme terme à terme : $\frac{2+x}{2} = 1 + x$.
- Penser qu'une fraction est toujours inférieure à $1$, ou qu'un nombre « en fraction » n'est pas un vrai nombre (obstacle didactique fréquent).
- Comparer deux fractions en comparant séparément numérateurs et dénominateurs.

## À l'oral

Bac+5 : leçons 24 (pourcentages) et 20 (proportionnalité et géométrie), et support fréquent d'analyse de production d'élève (voir [[analyser-production-eleve]]). Bac+3 : la maîtrise du calcul fractionnaire est vérifiée tout au long de l'exercice.
