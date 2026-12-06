---
id: concevoir-sequence-prod-1
type: analyse-production
titre: "Concevoir une séquence sur les suites géométriques en première"
notions: [concevoir-sequence, suites-arithmetiques-geometriques, outils-numeriques, histoire-des-mathematiques]
geste: expliquer-oral
difficulte: 3
duree: 45
profils: [capes-ext-bac5-2027]
confusions: [application-vs-activite-introduction]
origine: lemme
relecture: a-relire
---

## Énoncé

Tu enseignes en première, spécialité mathématiques. Les élèves connaissent déjà les suites arithmétiques et les modes de génération d'une suite (formule explicite, relation de récurrence). Le programme prévoit pour les suites géométriques : terme général, sens de variation, somme $1 + q + \dots + q^n$, et une approche intuitive de la limite ; la démonstration du terme général et celle de la somme figurent parmi les démonstrations à connaître ; des algorithmes de calcul de termes et de recherche de seuil sont attendus.

Propose une séquence d'environ six séances d'une heure sur les suites géométriques. Pour chaque séance, précise l'objectif, le déroulement et ce qui sera écrit dans le cahier. La séquence doit comporter une activité d'introduction, un usage argumenté d'un outil numérique, un élément d'histoire des mathématiques, un lien avec une autre discipline, et des évaluations.

## Indices
1. Commence par les objectifs de fin de séquence, puis remonte.
2. Une bonne activité d'introduction met en concurrence un modèle arithmétique, déjà connu, et un modèle géométrique.
3. Place les deux démonstrations du programme dans les séances d'institutionnalisation, et prévois une évaluation formative avant l'évaluation finale.

## Étape clé
Choisir une activité d'introduction qui rende la notion **nécessaire** (une évolution « en pourcentage » qui ne se modélise pas par une suite arithmétique), et non un exercice d'application déguisé qui commencerait par la définition.

## Corrigé

Voici une séquence possible, commentée. D'autres choix sont recevables s'ils sont justifiés.

**Objectifs de fin de séquence.** L'élève sait : reconnaître une situation d'évolution à taux constant et la modéliser par une suite géométrique ; démontrer qu'une suite est (ou n'est pas) géométrique ; exprimer $u_n$ en fonction de $n$ ; déterminer le sens de variation selon $q$ (pour $u_0 > 0$) ; calculer $1 + q + \dots + q^n$ ; écrire un algorithme de seuil.

**Séance 1 — Diagnostic et activité d'introduction.**
- *Questions flash* (10 min) : coefficient multiplicateur associé à une hausse de 4 %, à une baisse de 30 % ; terme général d'une suite arithmétique ; calcul de $1{,}04 \times 1000$.
- *Activité* (40 min) : « Un capital de 1 000 € est placé. Offre A : il augmente de 50 € par an. Offre B : il augmente de 4 % par an. Laquelle choisir ? » Les élèves calculent à la main quelques années, conjecturent, puis utilisent le **tableur** (recopie de `=B2+50` et `=C2*1,04`) pour trouver que l'offre B dépasse l'offre A à partir de la douzième année ($1\,000 \times 1{,}04^{12} \approx 1\,601{,}03$ contre $1\,600$ ; à 11 ans, $1\,539{,}45$ contre $1\,550$).
- *Commentaire* : les élèves reconnaissent l'offre A (suite arithmétique). L'offre B ne l'est pas (les écarts augmentent) : la notion nouvelle devient nécessaire. Le tableur sert à **explorer** sur un grand nombre d'années, pas à démontrer. Les nombres sont choisis pour que la réponse ne soit pas évidente.

**Séance 2 — Institutionnalisation : définition et terme général.**
- Mise en commun : la suite $(b_n)$ de l'offre B vérifie $b_{n+1} = 1{,}04\, b_n$.
- *Trace écrite* : **définition** (une suite $(u_n)$ est géométrique s'il existe un réel $q$ tel que pour tout $n \in \mathbb{N}$, $u_{n+1} = q\, u_n$) ; **propriété** $u_n = u_0\, q^n$ pour tout $n$, avec sa démonstration de proche en proche (produit des égalités $u_{k+1} = q\, u_k$ pour $k$ de $0$ à $n-1$, ou raisonnement itératif), et sa variante $u_n = u_p\, q^{n-p}$.
- *Méthode* : pour montrer qu'une suite à termes non nuls est géométrique, on peut montrer que $\frac{u_{n+1}}{u_n}$ est constant ; pour montrer qu'elle ne l'est pas, un contre-exemple sur les trois premiers termes suffit.
- Exercices d'application : reconnaître des suites géométriques ; calculer un terme.

**Séance 3 — Sens de variation et évaluation formative.**
- *Propriété* (pour $u_0 > 0$ et $q > 0$) : si $q > 1$, la suite est strictement croissante ; si $0 < q < 1$, elle est strictement décroissante ; si $q = 1$, elle est constante. Démonstration : $u_{n+1} - u_n = u_0\, q^n (q - 1)$, du signe de $q - 1$.
- *Contre-exemple* : $q = -2$, $u_0 = 1$ : $1, -2, 4, -8, \dots$ n'est pas monotone. Il délimite la propriété.
- *Évaluation formative* (15 min, non notée, corrigée en classe) : trois exercices courts ciblant les erreurs attendues (confondre $u_0 q^n$ et $u_1 q^n$, appliquer la propriété de variation avec $q < 0$).

**Séance 4 — Somme des termes et histoire.**
- *Point d'histoire* : la légende de l'inventeur des échecs qui demande un grain de blé sur la première case, deux sur la deuxième, et ainsi de suite en doublant. Combien de grains en tout ?
- *Propriété* : pour $q \neq 1$, $1 + q + \dots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$, démontrée en calculant $S - qS$. Application : $1 + 2 + \dots + 2^{63} = 2^{64} - 1$, environ $1{,}8 \times 10^{19}$ grains, bien plus que la production mondiale de blé.
- *Points de vigilance* : le cas $q = 1$ (la somme vaut $n + 1$) et le **nombre de termes** ($n + 1$, pas $n$).

**Séance 5 — Seuil, algorithme et lien avec les sciences.**
- *Problème* (lien avec la physique-chimie et les SVT) : un médicament est éliminé à raison de 30 % de la quantité présente chaque heure ; on injecte 20 mg. Au bout de combien d'heures reste-t-il moins de 1 mg ? Modèle $q_n = 20 \times 0{,}7^n$.
- *Algorithme Python* avec une boucle `while` (le nombre d'itérations n'est pas connu à l'avance). Réponse : $20 \times 0{,}7^8 \approx 1{,}15$ et $20 \times 0{,}7^9 \approx 0{,}81$, donc 9 heures.
- *Approche intuitive de la limite* : les termes deviennent aussi proches de 0 qu'on veut ; discussion sur le **modèle** (élimination proportionnelle à la quantité présente, hypothèse simplificatrice).

**Séance 6 — Évaluation sommative.**
- Un exercice de reconnaissance (avec justification), un calcul de terme et de somme, une démonstration du cours (terme général ou somme), un problème de modélisation avec seuil. Les critères sont annoncés à l'avance.

**Fils conducteurs.** Automatismes en début de chaque séance (pourcentages et coefficients multiplicateurs, puissances). Compétences visées en priorité : *Modéliser* (séances 1 et 5), *Raisonner* (démonstrations des séances 2 à 4), *Calculer* (puissances, sommes). La séquence prépare l'étude des limites de suites en terminale et la fonction exponentielle, que l'on peut présenter comme le prolongement continu d'une évolution à taux constant.

## Erreurs fréquentes
- Commencer par la définition et appeler « activité » le premier exercice d'application.
- Ajouter le tableur, l'histoire ou un lien disciplinaire sans dire ce qu'ils apportent.
- Énoncer la propriété de variation sans les hypothèses ($u_0 > 0$, $q > 0$), ou la formule de la somme sans $q \neq 1$.
- Oublier les démonstrations exigibles ou les évaluations.
- Proposer une séquence irréaliste : six objectifs nouveaux par séance, ou aucun temps de mise en commun.
