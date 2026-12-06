---
id: lecon-plan-lecon-1
type: oral-lecon
titre: "Leçon 42 : différents types de raisonnement en mathématiques"
notions: [lecon-plan, lecon-developpement, types-de-raisonnement]
geste: expliquer-oral
difficulte: 2
duree: 150
profils: [capes-ext-bac5-2027]
confusions: [reciter-cours-au-lieu-de-plan, propriete-non-demontrable]
origine: lemme
relecture: a-relire
---

## Énoncé

Tu as tiré la leçon n° 42, *Différents types de raisonnement en mathématiques* (liste des leçons, rapport du jury bac+5 2026, p. 17-18).

Prépare le plan hiérarchisé et détaillé que tu exposerais en 20 minutes : niveaux visés, définitions et énoncés, exemples et exercices. Propose au moins deux développements possibles et prépare-les complètement.

## Indices
1. Le titre porte sur les **raisonnements**, pas sur la logique en général : chaque partie doit montrer des raisonnements à l'œuvre sur de vrais énoncés mathématiques.
2. Un classement possible : démontrer une propriété universelle, démontrer une implication, démontrer une existence ou réfuter.
3. Choisis des exemples de niveaux variés (collège, seconde, terminale) et un exemple de recul (licence).

## Étape clé
Organiser le plan selon **ce que l'on veut démontrer** (une propriété pour tout $n$, une implication, une existence, une fausseté) plutôt qu'en liste de raisonnements juxtaposés : c'est ce qui donne une cohérence défendable pendant l'échange.

## Corrigé

**Niveaux et cadre.** Du cycle 4 (premières démonstrations en géométrie, contre-exemple) à la terminale (récurrence). Les programmes de lycée nomment explicitement le raisonnement direct, la disjonction de cas, le contre-exemple, la contraposée, l'absurde (dès la seconde) et la récurrence (terminale). Prérequis en une ligne : connecteurs et quantificateurs ([[logique-connecteurs]], [[quantificateurs]]).

**I. Démontrer une propriété vraie pour tous les objets d'un ensemble**

1. *Raisonnement direct (déductif).* On part des hypothèses et on enchaîne des propriétés établies. Exemple (cycle 4) : la somme de deux entiers impairs est paire ($2k+1 + 2m+1 = 2(k+m+1)$). Exemple en géométrie : un quadrilatère dont les diagonales ont le même milieu est un parallélogramme.
2. *Disjonction de cas.* On découpe en cas qui couvrent toutes les possibilités. **Propriété** : pour tout $n \in \mathbb{Z}$, $n(n+1)$ est pair (cas $n$ pair, cas $n$ impair). **Exercice** : montrer que le reste de la division de $n^2$ par $4$ vaut $0$ ou $1$, puis en déduire qu'aucun entier de la forme $4k+3$ n'est un carré.
3. *Raisonnement par récurrence* (terminale, [[raisonnement-par-recurrence]]). Principe : initialisation et hérédité. **Propriété** : pour tout $n \in \mathbb{N}^*$, $1 + 2 + \dots + n = \frac{n(n+1)}{2}$. **Propriété (inégalité de Bernoulli)** : pour tout réel $a > 0$ et tout $n \in \mathbb{N}$, $(1+a)^n \geq 1 + na$. **Application** : si $q > 1$, $q^n \to +\infty$.

**II. Démontrer une implication**

1. *Réciproque et contraposée.* Pour $P \Rightarrow Q$ : la réciproque $Q \Rightarrow P$ n'est pas équivalente ; la contraposée $\text{non}\,Q \Rightarrow \text{non}\,P$ l'est ([[negation-contraposee]]). Exemple : théorème de Pythagore, sa réciproque, sa contraposée (montrer qu'un triangle n'est pas rectangle).
2. *Raisonnement par contraposée.* **Propriété** : pour $n \in \mathbb{Z}$, si $n^2$ est pair alors $n$ est pair.
3. *Raisonnement par l'absurde.* **Théorème** : $\sqrt2$ est irrationnel ([[nombres-irrationnels]]). **Théorème (Euclide)** : il existe une infinité de nombres premiers ([[nombres-premiers]]).
4. *Équivalence* : démontrer les deux implications. Exemple : un quadrilatère est un parallélogramme si et seulement si ses diagonales ont le même milieu.

**III. Démontrer une existence, réfuter, caractériser**

1. *Contre-exemple* pour réfuter une propriété universelle. Exemple : « pour tout $n \in \mathbb{N}$, $n^2 + n + 41$ est premier » est faux, car pour $n = 40$, $40^2 + 40 + 41 = 1681 = 41^2$. Les 40 premiers cas vérifiés ne prouvent rien.
2. *Existence non constructive* : le théorème des valeurs intermédiaires donne l'existence d'une solution de $x^3 + x - 1 = 0$ dans $[0, 1]$ sans la calculer.
3. *Analyse-synthèse* (recul, licence) : toute fonction $f : \mathbb{R} \to \mathbb{R}$ s'écrit de manière unique comme somme d'une fonction paire et d'une fonction impaire. L'analyse donne $g(x) = \frac{f(x) + f(-x)}{2}$ et $h(x) = \frac{f(x) - f(-x)}{2}$ (unicité), la synthèse vérifie que ces fonctions conviennent (existence).

**Développements proposés.**
- (a) Irrationalité de $\sqrt2$ par l'absurde, avec le lemme « $n^2$ pair implique $n$ pair » démontré par contraposée.
- (b) Infinitude des nombres premiers : si $p_1, \dots, p_k$ sont tous les nombres premiers, $N = p_1 \cdots p_k + 1 \geq 2$ admet un diviseur premier $p$ (le plus petit diviseur de $N$ supérieur à 1 est premier) ; $p$ est l'un des $p_i$, il divise donc $N - p_1 \cdots p_k = 1$, contradiction.
- (c) Inégalité de Bernoulli par récurrence et application à la limite de $q^n$ : hérédité, $(1+a)^{n+1} = (1+a)^n(1+a) \geq (1+na)(1+a) = 1 + (n+1)a + na^2 \geq 1 + (n+1)a$, en utilisant $1 + a > 0$ pour multiplier l'inégalité.
- (d) Décomposition paire-impaire par analyse-synthèse.

## Questions du jury
1. Quelle différence faites-vous entre un raisonnement par l'absurde et un raisonnement par contraposée ? Votre preuve de l'irrationalité de $\sqrt2$ relève-t-elle vraiment de l'absurde ?
2. Écrivez la négation de « pour tout $\varepsilon > 0$, il existe $N \in \mathbb{N}$ tel que pour tout $n \geq N$, $|u_n - \ell| < \varepsilon$ ».
3. Pourquoi le raisonnement par récurrence est-il valide ? Sur quelle propriété de $\mathbb{N}$ repose-t-il ?
4. Donnez un exemple de propriété dont l'hérédité est vraie mais l'initialisation fausse.
5. Dans la preuve d'Euclide, le nombre $p_1 \cdots p_k + 1$ est-il toujours premier ?
6. Pourquoi peut-on supposer la fraction $\frac{p}{q}$ irréductible ?
7. Un élève vérifie une propriété sur cinquante exemples et dit l'avoir démontrée. Que lui répondez-vous ?
8. À quel niveau introduiriez-vous la contraposée, et sur quel exemple ?
9. Où intervient un raisonnement par analyse-synthèse dans les programmes du lycée ?
10. Quelle erreur typique les élèves commettent-ils dans l'hérédité d'une récurrence ?

## Erreurs fréquentes
- Réciter des définitions de logique sans exemples mathématiques consistants : le titre parle de raisonnements « en mathématiques ».
- Confondre réciproque et contraposée, ou présenter une preuve par contraposée comme une preuve par l'absurde sans le discuter.
- Dans la preuve d'Euclide, affirmer que $p_1 \cdots p_k + 1$ est premier (c'est faux en général : $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30\,031 = 59 \times 509$).
- Énoncer l'inégalité de Bernoulli sans hypothèse sur $a$.
- Ne proposer qu'un développement, ou des développements tous de niveau collège.
