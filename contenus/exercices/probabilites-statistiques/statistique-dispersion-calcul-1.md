---
id: statistique-dispersion-calcul-1
type: calcul
titre: "Variance de la réunion de deux groupes"
notions: [statistique-dispersion]
geste: appliquer
difficulte: 3
duree: 15
profils: []
confusions: [moyenne-des-moyennes, ecarts-types-additifs]
reponse: '\frac{43}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
Un groupe A de $10$ élèves a une moyenne de $12$ et un écart-type de $2$. Un groupe B de $30$ élèves a une moyenne de $8$ et un écart-type de $3$. Calcule la variance des notes de l'ensemble des $40$ élèves.

## Indices
1. Commence par la moyenne de l'ensemble, pondérée par les effectifs.
2. La formule de König-Huygens $V=\overline{x^2}-\bar x^2$ permet de retrouver la somme des carrés de chaque groupe.

## Étape clé
Pour chaque groupe, $\sum x_i^2=n(V+\bar x^2)$ ; ces sommes s'additionnent.

## Corrigé
**Moyenne de l'ensemble** : $\bar x=\frac{10\times 12+30\times 8}{40}=\frac{360}{40}=9$.

**Sommes des carrés.** Par König-Huygens, dans chaque groupe $\sum x_i^2=n(V+\bar x^2)$ :
- groupe A : $10\times(4+144)=1480$ ;
- groupe B : $30\times(9+64)=2190$.

**Variance de l'ensemble** :
$$
V=\frac{1480+2190}{40}-9^2=\frac{3670}{40}-81=\frac{367}{4}-\frac{324}{4}=\frac{43}{4}=10{,}75.
$$

On peut le lire autrement : $V=\frac{10\times 4+30\times 9}{40}+\frac{10\times(12-9)^2+30\times(8-9)^2}{40}=\frac{310}{40}+\frac{120}{40}=\frac{43}{4}$, soit la moyenne des variances plus la variance des moyennes.

## Erreurs fréquentes
- Prendre la moyenne des variances, $\frac{10\times 4+30\times 9}{40}=7{,}75$ : on oublie la dispersion due à l'écart entre les deux moyennes.
- Additionner ou moyenner les écarts-types.
