---
id: pourcentages-taux-evolution
titre: "Pourcentages et taux d'évolution"
domaine: nombres-ensembles
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[proportionnalite]]"]
ouvre_sur: []
voir_aussi: ["[[suites-arithmetiques-geometriques]]", "[[fonctions-generalites]]"]
origine: lemme
relecture: a-relire
---

## Définition

Prendre $p$ % d'une quantité $Q$, c'est calculer $\frac{p}{100}\,Q$. Si une grandeur passe d'une valeur $V_0 > 0$ à une valeur $V_1$ :

- le **taux d'évolution** est $t = \frac{V_1 - V_0}{V_0}$, souvent exprimé en pourcentage ;
- le **coefficient multiplicateur** est $c = \frac{V_1}{V_0} = 1 + t$.

Une hausse de $p$ % correspond à $c = 1 + \frac{p}{100}$, une baisse de $p$ % à $c = 1 - \frac{p}{100}$.

## Énoncé

1. **Évolutions successives.** Des évolutions de taux $t_1, \dots, t_n$ se composent en multipliant les coefficients : le taux global $T$ vérifie $1 + T = (1 + t_1) \cdots (1 + t_n)$.
2. **Évolution réciproque.** L'évolution qui ramène $V_1$ à $V_0$ a pour coefficient $\frac{1}{1+t}$, donc pour taux $\frac{1}{1+t} - 1 = \frac{-t}{1+t}$.
3. **Taux moyen.** Le taux moyen $t_m$ de $n$ évolutions de taux global $T$ est défini par $(1 + t_m)^n = 1 + T$, soit $t_m = (1 + T)^{1/n} - 1$.

Au collège, les pourcentages sont vus comme cas de proportionnalité (cycle 3 et 4) ; le lycée (seconde) introduit coefficient multiplicateur, évolutions successives et réciproques, et le taux moyen, qui fait intervenir une racine $n$-ième, apparaît plus tard au lycée, en lien avec les suites géométriques et la fonction $x \mapsto x^{1/n}$.

## Exemples et contre-exemples

- Une hausse de $10$ % suivie d'une baisse de $10$ % donne $c = 1{,}1 \times 0{,}9 = 0{,}99$ : baisse globale de $1$ %.
- Après une hausse de $20$ %, il faut une baisse d'environ $16{,}7$ % (et non $20$ %) pour revenir au départ : $\frac{1}{1{,}2} = \frac{5}{6}$.
- Une hausse de $35$ % en dix ans correspond à un taux annuel moyen $1{,}35^{1/10} - 1 \approx 3{,}05$ %, et non $3{,}5$ % (vrai-faux n° 2, épreuve 1 bac+5 2026).

## Erreurs classiques

- Additionner des pourcentages d'évolutions successives.
- Diviser le taux global par le nombre de périodes pour obtenir le taux moyen.
- Croire que l'évolution réciproque d'une hausse de $t$ est une baisse de $t$.
- Confondre « augmenter de $p$ % » et « augmenter de $p$ points » (pour des grandeurs déjà exprimées en pourcentage).

## À l'oral

Bac+5 : leçon 24 (pourcentages et taux d'évolution), et 40 (modèles d'évolution) pour le lien avec les [[suites-arithmetiques-geometriques|suites géométriques]].
