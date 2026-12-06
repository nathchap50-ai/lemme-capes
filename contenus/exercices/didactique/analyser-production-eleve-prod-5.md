---
id: analyser-production-eleve-prod-5
type: analyse-production
titre: "Première : probabilités conditionnelles et test de dépistage"
notions: [analyser-production-eleve, probabilites-conditionnelles, arbres-ponderes, probabilites-totales]
geste: expliquer-oral
difficulte: 2
duree: 40
profils: [capes-ext-bac5-2027]
confusions: [resoudre-au-lieu-d-analyser]
origine: lemme
relecture: a-relire
---

## Énoncé

Un professeur de première (spécialité mathématiques) donne l'exercice suivant.

**Exercice.** Une maladie touche 2 % d'une population. On dispose d'un test : il est positif chez 95 % des personnes malades et chez 10 % des personnes non malades. On choisit une personne au hasard ; on note $M$ l'événement « la personne est malade » et $T$ l'événement « le test est positif ».
1. Représente la situation par un arbre pondéré.
2. Calcule $P(M \cap T)$.
3. Calcule $P(T)$.
4. Le test d'une personne est positif. Quelle est la probabilité qu'elle soit malade ? Commente.

**Production de Paul.**
> 1. Arbre juste : $M$ (0,02) puis $T$ (0,95) et $\overline{T}$ (0,05) ; $\overline{M}$ (0,98) puis $T$ (0,10) et $\overline{T}$ (0,90).
> 2. $P(M \cap T) = 0{,}95$
> 3. $P(T) = 0{,}95 + 0{,}10 = 1{,}05$
> 4. $P_T(M) = 0{,}95$ car le test est fiable à 95 %.

**Production de Jade.**
> 1. Arbre juste.
> 2. $P(M \cap T) = 0{,}02 \times 0{,}95 = 0{,}019$
> 3. $P(T) = 0{,}019 + 0{,}10 = 0{,}119$
> 4. $P_T(M) = \dfrac{0{,}019}{0{,}119} \approx 0{,}16$. Le test n'est pas fiable.

**Production de Samir.**
> 1. J'ai fait un tableau à la place, pour 10 000 personnes :
>
> | | $T$ | $\overline{T}$ | Total |
> |---|---|---|---|
> | $M$ | 190 | 10 | 200 |
> | $\overline{M}$ | 980 | 8 820 | 9 800 |
> | Total | 1 170 | 8 830 | 10 000 |
>
> 2. $P(M \cap T) = \dfrac{190}{10\,000} = 0{,}019$
> 3. $P(T) = \dfrac{1\,170}{10\,000} = 0{,}117$
> 4. Parmi les 1 170 positifs, 190 sont malades : $\dfrac{190}{1\,170} \approx 0{,}162$.

**Questions.**
1. Rédige une correction des questions 3 et 4 telle qu'elle pourrait figurer dans un cahier d'élève.
2. Analyse chaque production en termes de réussites et d'erreurs.
3. Quel intérêt y a-t-il à présenter à la classe la production de Samir à côté d'un arbre ?
4. Propose une remédiation pour Paul.

## Indices
1. Distingue soigneusement les trois nombres $P(M \cap T)$, $P_M(T)$ et $P_T(M)$, et dis où chacun se lit sur l'arbre.
2. Chez Jade, d'où vient le $0{,}10$ de la question 3 ? Sur quelle branche se trouve-t-il ?
3. Samir n'a pas fait d'arbre : la consigne n'est pas respectée, mais que montre son tableau ?

## Étape clé
Identifier, derrière les résultats faux, **quelle probabilité** l'élève a calculée à la place de celle demandée : Paul lit les nombres de l'arbre comme des probabilités d'intersection et inverse le conditionnement ; Jade oublie un produit le long d'un chemin.

## Corrigé

**1. Correction des questions 3 et 4.**

*Question 3.* Les événements $M$ et $\overline{M}$ forment une partition de l'univers. D'après la formule des probabilités totales :
$$
P(T) = P(M \cap T) + P(\overline{M} \cap T) = P(M) \times P_M(T) + P(\overline{M}) \times P_{\overline{M}}(T) = 0{,}02 \times 0{,}95 + 0{,}98 \times 0{,}10 = 0{,}019 + 0{,}098 = 0{,}117.
$$

*Question 4.* On cherche $P_T(M)$. Par définition d'une probabilité conditionnelle ($P(T) \neq 0$) :
$$
P_T(M) = \frac{P(M \cap T)}{P(T)} = \frac{0{,}019}{0{,}117} \approx 0{,}162.
$$
*Commentaire* : moins d'une personne testée positive sur six est malade. Ce n'est pas que le test soit mauvais : la maladie est rare, et les 10 % de faux positifs portent sur 98 % de la population, ce qui fait beaucoup plus de personnes que les malades détectés. Un test positif conduit en pratique à un second examen.

**2. Analyse.**

*Paul.*
- Réussite : l'arbre est juste, il sait traduire l'énoncé en probabilités sur les branches.
- Question 2 : il donne $0{,}95$, qui est $P_M(T)$. Il confond **probabilité conditionnelle** et **probabilité de l'intersection** : il lit le nombre porté par la branche au lieu de multiplier le long du chemin.
- Question 3 : il additionne deux probabilités conditionnelles, $P_M(T) + P_{\overline{M}}(T)$, et ne réagit pas à un résultat supérieur à $1$. Même confusion, aggravée par l'absence de contrôle (une probabilité est dans $[0, 1]$).
- Question 4 : il répond $P_M(T)$ à la place de $P_T(M)$, en s'appuyant sur le sens courant de « fiable à 95 % ». C'est l'**inversion du conditionnement**, erreur bien documentée (y compris chez des adultes), qui relève d'une conception et pas d'une inattention.

*Jade.*
- Questions 1, 2 et la méthode de la question 4 sont justes (définition de $P_T(M)$ comme quotient).
- Question 3 : elle ajoute $P(M \cap T)$ et $P_{\overline{M}}(T) = 0{,}10$ au lieu de $P(\overline{M} \cap T) = 0{,}098$. Elle a bien compris qu'il faut sommer sur les deux chemins menant à $T$, mais n'a pas multiplié sur le second : erreur de **procédure**, d'autant plus visible que le premier chemin est bien traité. Comme $0{,}098$ est proche de $0{,}10$, le résultat final reste voisin du bon ($\approx 0{,}16$), ce qui masque l'erreur.
- Son commentaire « le test n'est pas fiable » est une interprétation hâtive : la sensibilité ($0{,}95$) et le taux de faux positifs ne changent pas ; c'est la rareté de la maladie qui fait chuter $P_T(M)$.

*Samir.*
- Il ne respecte pas la consigne de la question 1 : point à signaler.
- Mais son tableau d'effectifs est entièrement juste ($200 \times 0{,}95 = 190$, $9\,800 \times 0{,}10 = 980$) et ses trois résultats sont exacts. Il raisonne en **fréquences naturelles** : la question 4 devient « parmi les positifs, quelle proportion de malades ? », lecture directe du tableau. Il maîtrise donc le sens de $P_T(M)$, peut-être mieux que Jade.

**3. Intérêt de confronter tableau et arbre.** Les deux représentations décrivent la même situation : chaque case du tableau correspond à une feuille de l'arbre (190 personnes pour le chemin $M$ puis $T$, soit $0{,}019 \times 10\,000$). Le tableau rend visible ce que l'arbre cache : $P_T(M)$ se lit dans la **colonne** $T$, alors que l'arbre est organisé selon $M$ d'abord. La confrontation aide à comprendre pourquoi $P_T(M) \neq P_M(T)$, et prépare l'idée d'« arbre inversé » (formule de Bayes, [[formule-de-bayes]]). C'est un travail sur la compétence *Représenter* : changer de registre pour éclairer une notion.

**4. Remédiation pour Paul.**
- Repartir des effectifs, comme Samir : sur 10 000 personnes, combien de malades ? Combien de malades positifs ? Combien de positifs en tout ? Il calcule lui-même $\frac{190}{1\,170}$ et constate que ce n'est pas $0{,}95$.
- Faire verbaliser chaque nombre avec une phrase complète : « parmi les malades, 95 % ont un test positif » ($P_M(T)$) et « parmi les personnes testées positives, … % sont malades » ($P_T(M)$). Le mot « parmi » désigne la population de référence, c'est-à-dire l'événement par lequel on conditionne.
- Sur l'arbre, colorier un chemin entier et écrire sous la feuille le produit des probabilités : c'est la probabilité de l'intersection.
- Installer un contrôle systématique : toute probabilité calculée doit être dans $[0, 1]$, et $P(T)$ doit être comprise entre les deux taux $0{,}10$ et $0{,}95$ puisqu'elle en est une moyenne pondérée.

## Erreurs fréquentes
- Refaire l'exercice dans la question 2 au lieu d'analyser les productions.
- Ne pas identifier précisément quelle probabilité Paul a calculée à chaque question.
- Sanctionner Samir pour la consigne sans voir la qualité de son raisonnement.
- Laisser passer le commentaire de Jade sur la fiabilité du test.
