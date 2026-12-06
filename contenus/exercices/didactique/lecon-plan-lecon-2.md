---
id: lecon-plan-lecon-2
type: oral-lecon
titre: "Leçon 31 : théorème des valeurs intermédiaires"
notions: [lecon-plan, lecon-developpement, theoreme-valeurs-intermediaires, dichotomie]
geste: expliquer-oral
difficulte: 3
duree: 150
profils: [capes-ext-bac5-2027]
confusions: [propriete-non-demontrable]
origine: lemme
relecture: a-relire
---

## Énoncé

Tu as tiré la leçon n° 31, *Théorème des valeurs intermédiaires* (liste des leçons, rapport du jury bac+5 2026, p. 17).

Prépare le plan hiérarchisé et détaillé que tu exposerais en 20 minutes, au niveau de la terminale spécialité, avec un recul de niveau licence. Propose au moins trois développements possibles, dont la démonstration du théorème.

## Indices
1. Le théorème est admis en terminale : le jury peut pourtant t'en demander la preuve.
2. Prévois un contre-exemple pour chaque hypothèse (continuité, intervalle) et pour l'unicité.
3. Pense à l'aspect algorithmique (dichotomie) et à des applications variées (équations, point fixe, polynômes de degré impair).

## Étape clé
Séparer nettement **existence** (TVI) et **unicité** (stricte monotonie, théorème de la bijection), et relier la démonstration du théorème à l'algorithme de dichotomie.

## Corrigé

**Niveau et prérequis.** Terminale spécialité ; prérequis : limites de suites et de fonctions, notion de continuité, sens de variation.

**I. Le théorème et ses hypothèses**

1. **Définition.** Soit $f$ définie sur un intervalle $I$ et $a \in I$. $f$ est continue en $a$ si $\lim\limits_{x \to a} f(x) = f(a)$ ; continue sur $I$ si elle l'est en tout point de $I$. Fonctions de référence continues (admis en terminale).
2. **Théorème des valeurs intermédiaires.** Soit $f$ continue sur $[a, b]$ ($a < b$). Pour tout réel $k$ compris entre $f(a)$ et $f(b)$, il existe $c \in [a, b]$ tel que $f(c) = k$.
3. **Hypothèses nécessaires.**
   - Continuité : la partie entière sur $[0, 1]$ prend les valeurs $0$ et $1$ mais jamais $\frac12$.
   - Intervalle : $x \mapsto \frac1x$ sur $[-1, 0[ \cup ]0, 1]$ est continue, vaut $-1$ et $1$, mais ne s'annule pas.
4. **Pas d'unicité** : $\cos$ sur $[0, 3\pi]$ passe de $1$ à $-1$ et s'annule en $\frac{\pi}{2}$, $\frac{3\pi}{2}$ et $\frac{5\pi}{2}$.
5. **Recul** : l'image d'un intervalle par une fonction continue est un intervalle ; avec le théorème des bornes atteintes, l'image d'un segment est un segment ([[bornes-atteintes]]).

**II. Existence et unicité d'une solution**

1. **Corollaire (théorème de la bijection, [[theoreme-bijection]]).** Si $f$ est continue et strictement monotone sur $[a, b]$, pour tout $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ admet une **unique** solution dans $[a, b]$. Extension aux intervalles ouverts ou non bornés avec des limites.
2. **Convention des tableaux de variations** : une flèche signifie continuité et stricte monotonie sur l'intervalle.
3. **Exercice.** Montrer que l'équation $x^3 + x - 1 = 0$ admet une unique solution réelle $\alpha$, et que $\alpha \in [0, 1]$.
4. **Exercice.** Montrer que $e^x = 3 - x$ admet une unique solution réelle.

**III. Approcher la solution : dichotomie**

1. **Principe** : on coupe l'intervalle en deux et on garde la moitié où $f$ change de signe. Après $n$ étapes, la solution est encadrée à $\frac{b-a}{2^n}$ près.
2. **Algorithme Python** ([[dichotomie]]) avec une boucle `while` sur la largeur de l'intervalle. Pour $x^3 + x - 1$ sur $[0, 1]$, on obtient $\alpha \approx 0{,}682$ ; une précision de $10^{-3}$ demande $n \geq 10$ étapes puisque $2^{10} = 1024$.
3. Comparaison avec le balayage (calculatrice, tableur) : nombre d'évaluations nécessaires.

**IV. Applications**

1. **Polynômes de degré impair** : tout polynôme réel de degré impair admet au moins une racine réelle (limites opposées en $\pm\infty$, puis TVI sur un segment bien choisi).
2. **Point fixe** : toute fonction continue $f : [0, 1] \to [0, 1]$ admet un point fixe (appliquer le TVI à $g(x) = f(x) - x$, avec $g(0) \geq 0$ et $g(1) \leq 0$). Lien avec les suites $u_{n+1} = f(u_n)$ ([[suites-recurrentes]]).
3. **Définition de fonctions réciproques** : la racine carrée, le logarithme népérien comme réciproque de l'exponentielle.

**Développements proposés.**
- (a) Démonstration du TVI par dichotomie. On se ramène à $f(a) \leq k \leq f(b)$ (sinon on considère $-f$ et $-k$). On construit $a_0 = a$, $b_0 = b$ et, si $m = \frac{a_n + b_n}{2}$ vérifie $f(m) \leq k$, $a_{n+1} = m$, $b_{n+1} = b_n$, sinon $a_{n+1} = a_n$, $b_{n+1} = m$. Les suites sont adjacentes ($b_n - a_n = \frac{b-a}{2^n}$), de limite commune $c \in [a, b]$ ([[suites-adjacentes]]). Par récurrence, $f(a_n) \leq k \leq f(b_n)$ pour tout $n$ ; par continuité de $f$ en $c$, $f(a_n) \to f(c)$ et $f(b_n) \to f(c)$, d'où $f(c) \leq k \leq f(c)$.
- (b) Existence et unicité de la solution de $x^3 + x - 1 = 0$, encadrement par dichotomie et programme Python.
- (c) Théorème du point fixe sur $[0, 1]$.
- (d) Polynômes de degré impair.

## Questions du jury
1. Votre démonstration utilise-t-elle la propriété de la borne supérieure ? Où se cache-t-elle ?
2. Donnez la définition de la continuité en un point avec des quantificateurs.
3. La réciproque du TVI est-elle vraie ? Une fonction qui vérifie la propriété des valeurs intermédiaires est-elle continue ?
4. Le TVI reste-t-il vrai pour une fonction de $\mathbb{Q}$ dans $\mathbb{Q}$ ? Pensez à $x \mapsto x^2 - 2$ sur $[0, 2] \cap \mathbb{Q}$.
5. Combien d'étapes de dichotomie faut-il pour encadrer $\alpha$ à $10^{-6}$ près ?
6. Comment justifiez-vous en terminale qu'une fonction est continue ?
7. Pourquoi l'algorithme de dichotomie termine-t-il ?
8. Quelle erreur un élève commet-il souvent en appliquant le corollaire sur un tableau de variations ?
9. Comment le TVI sert-il à définir la fonction racine carrée ?
10. Dans le point fixe, que se passe-t-il si $f$ est définie sur $]0, 1[$ ?

## Erreurs fréquentes
- Énoncer le TVI sans l'hypothèse d'intervalle, ou en concluant à l'unicité.
- Proposer la démonstration en développement sans savoir justifier que $f(c) = k$ (passage à la limite dans les inégalités et continuité en $c$).
- Oublier le cas $f(a) > f(b)$.
- Présenter la dichotomie comme une démonstration d'existence alors qu'elle n'en est une qu'avec l'argument des suites adjacentes et de la continuité.
- Plan réduit à « énoncé, corollaire, exemples » sans aspect algorithmique ni recul.
