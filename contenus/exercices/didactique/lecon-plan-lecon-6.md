---
id: lecon-plan-lecon-6
type: oral-lecon
titre: "Leçon 24 : pourcentages et taux d'évolution"
notions: [lecon-plan, pourcentages-taux-evolution, proportionnalite]
geste: expliquer-oral
difficulte: 1
duree: 150
profils: [capes-ext-bac5-2027]
confusions: [reciter-cours-au-lieu-de-plan]
origine: lemme
relecture: a-relire
---

## Énoncé

Tu as tiré la leçon n° 24, *Pourcentages et taux d'évolution* (liste des leçons, rapport du jury bac+5 2026, p. 17).

Prépare le plan hiérarchisé et détaillé que tu exposerais en 20 minutes, du cycle 4 à la seconde (avec des prolongements vers la première). Propose au moins trois développements. Pense aux erreurs d'élèves fréquentes sur ce thème.

## Indices
1. Distingue deux usages du pourcentage : une **proportion** (part d'un tout) et une **évolution** (variation relative).
2. L'outil central est le coefficient multiplicateur ; il ramène les évolutions successives et réciproques à des produits et des quotients.
3. Une leçon à l'apparence simple : la valeur ajoutée est dans la rigueur des énoncés, les erreurs anticipées et les prolongements (suites géométriques, taux moyen).

## Étape clé
Faire du **coefficient multiplicateur** le pivot du plan : il explique pourquoi les taux ne s'additionnent pas et pourquoi l'évolution réciproque d'une hausse de $t$ % n'est pas une baisse de $t$ %.

## Corrigé

**Niveaux.** Cycle 4 : appliquer un pourcentage, calculer une proportion, augmenter ou diminuer d'un pourcentage. Seconde : proportion de proportion, taux d'évolution, coefficient multiplicateur, évolutions successives et réciproques. Prolongements en première : suites géométriques, taux moyen. Prérequis : proportionnalité ([[proportionnalite]]).

**I. Le pourcentage comme proportion**

1. **Définition.** La proportion d'une sous-population $A$ dans une population $E$ (finie, non vide) est $p = \frac{n_A}{n_E}$ ; l'écrire $p = \frac{t}{100}$ donne le pourcentage $t$ %. Prendre $t$ % d'une quantité, c'est la multiplier par $\frac{t}{100}$ : relation de proportionnalité.
2. **Propriété (proportion de proportion).** Si $A \subset B \subset E$, la proportion de $A$ dans $E$ est le produit des proportions de $A$ dans $B$ et de $B$ dans $E$. **Exemple** : 30 % des élèves d'un lycée sont en première, 40 % des élèves de première suivent la spécialité mathématiques ; ils représentent $0{,}3 \times 0{,}4 = 0{,}12$, soit 12 % des élèves du lycée.
3. **Exercice.** Comparer des proportions de populations d'effectifs différents ; pourquoi on ne peut pas moyenner directement deux pourcentages.

**II. Évolutions et coefficient multiplicateur**

1. **Définition.** Une quantité passe d'une valeur $V_D > 0$ à une valeur $V_A$. Le taux d'évolution est $t = \frac{V_A - V_D}{V_D}$ ; le coefficient multiplicateur est $c = \frac{V_A}{V_D} = 1 + t$.
2. **Propriété.** Augmenter de $t$ % revient à multiplier par $1 + \frac{t}{100}$ ; diminuer de $t$ % revient à multiplier par $1 - \frac{t}{100}$.
3. **Propriété (évolutions successives).** Le coefficient multiplicateur global est le produit des coefficients. **Exemple** : une hausse de 20 % suivie d'une baisse de 20 % donne $1{,}2 \times 0{,}8 = 0{,}96$, soit une baisse de 4 %.
4. **Propriété (évolution réciproque).** Le coefficient de l'évolution réciproque est $\frac{1}{c}$. Après une hausse de 25 %, il faut une baisse de 20 % pour revenir à la valeur initiale ($\frac{1}{1{,}25} = 0{,}8$).
5. **Exercice (TVA).** Un prix TTC de 96 € inclut une TVA de 20 %. Prix hors taxe : $\frac{96}{1{,}2} = 80$ €, et non $96 \times 0{,}8 = 76{,}80$ €.

**III. Applications et prolongements**

1. **Pourcentage et point de pourcentage.** Un taux de chômage qui passe de 10 % à 12 % augmente de 2 points, soit une hausse relative de 20 %.
2. **Indices base 100** : indice $= 100 \times \frac{V}{V_{\text{réf}}}$ ; lecture d'un tableau d'indices en sciences économiques et sociales.
3. **Évolutions répétées** et suites géométriques (première, [[suites-arithmetiques-geometriques]]) : une hausse de 3 % par an pendant $n$ ans multiplie par $1{,}03^n$.
4. **Taux moyen** : le taux annuel moyen $t_m$ d'une hausse globale de 50 % en 10 ans vérifie $(1 + t_m)^{10} = 1{,}5$, d'où $t_m = 1{,}5^{1/10} - 1 \approx 4{,}14$ %, et non $5$ %.
5. **Algorithme** : nombre d'années pour qu'un capital placé à 3 % double (boucle `while`) ; réponse 24 ans ($1{,}03^{23} \approx 1{,}974$ et $1{,}03^{24} \approx 2{,}033$).

**Développements proposés.**
- (a) Évolutions successives et réciproques : démonstration avec les coefficients, et exemple « $+20$ % puis $-20$ % ».
- (b) Proportion de proportion avec démonstration ($\frac{n_A}{n_E} = \frac{n_A}{n_B} \times \frac{n_B}{n_E}$).
- (c) Taux moyen et lien avec les suites géométriques.
- (d) Problème de TVA, avec analyse de l'erreur « $-20$ % ».

## Questions du jury
1. Pourquoi ne peut-on pas additionner deux taux d'évolution successifs ? Dans quel cas l'addition donne-t-elle une bonne approximation ?
2. Un taux d'évolution peut-il être inférieur à $-100$ % ? Supérieur à $100$ % ?
3. Un élève affirme qu'une hausse de 50 % suivie d'une baisse de 50 % ramène au prix de départ. Comment l'aider à corriger son erreur ?
4. Quelle différence faites-vous entre un pourcentage et un point de pourcentage ?
5. Comment présenteriez-vous la notion de taux moyen à des élèves qui ne connaissent pas la racine $n$-ième ?
6. Quel lien faites-vous entre cette leçon et la proportionnalité ? Entre cette leçon et la fonction exponentielle ?
7. Démontrez que la proportion de $A$ dans $E$ est le produit des proportions.
8. Quelles autres disciplines utilisent les taux d'évolution ? Donnez un exemple précis.
9. Que vaut le coefficient multiplicateur global de $n$ évolutions identiques de taux $t$ ?
10. Comment évaluer en question flash la maîtrise du coefficient multiplicateur ?

## Erreurs fréquentes
- Plan réduit à des techniques de calcul sans distinction entre proportion et évolution.
- Additionner les taux, ou présenter la baisse réciproque comme une baisse du même pourcentage.
- Définir le taux d'évolution sans exiger $V_D \neq 0$ (et $V_D > 0$ pour les grandeurs usuelles).
- Confondre points de pourcentage et pourcentage.
- Ne proposer que des exercices de calcul sans contexte ni modélisation.
