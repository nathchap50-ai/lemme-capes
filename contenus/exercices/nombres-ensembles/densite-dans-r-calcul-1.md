---
id: densite-dans-r-calcul-1
type: calcul
titre: "Un rationnel entre √2 et √2 + 0,01"
notions: [densite-dans-r]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '\frac{143}{101}'
origine: lemme
relecture: a-relire
---

## Énoncé
On note $a = \sqrt{2}$ et $b = \sqrt{2} + 0{,}01$. En suivant la preuve de la densité de $\mathbb{Q}$ dans $\mathbb{R}$, avec le plus petit entier $q \geq 1$ tel que $q(b - a) > 1$ et $p = \lfloor qa \rfloor + 1$, détermine un rationnel $\frac{p}{q}$ de $]a, b[$. On donne $\sqrt{2} \approx 1{,}414\,214$.

## Indices
1. $b - a = 0{,}01$ : quel est le plus petit $q$ tel que $0{,}01\,q > 1$ ?
2. Calcule $101\sqrt{2}$ à $10^{-2}$ près.
3. Vérifie le résultat en encadrant $\frac{p}{q}$.

## Étape clé
Le calcul de $\lfloor 101\sqrt{2} \rfloor$, qui demande une valeur approchée assez précise de $\sqrt{2}$.

## Corrigé
$q(b - a) > 1 \iff q > 100$ : le plus petit entier convenable est $q = 101$.

$101\sqrt{2} \approx 142{,}836$, donc $\lfloor 101\sqrt{2} \rfloor = 142$ (en effet $142^2 = 20\,164 < 20\,402 = 2 \times 101^2 < 20\,449 = 143^2$). Ainsi $p = 143$.

Le rationnel obtenu est $\dfrac{143}{101} \approx 1{,}415\,84$. Vérification : $\sqrt{2} \approx 1{,}414\,21 < 1{,}415\,84 < 1{,}424\,21 \approx \sqrt{2} + 0{,}01$.

La méthode n'est pas la seule : le décimal $1{,}42$ convient aussi, ce que donne l'approximation décimale par excès de $\sqrt{2}$ à $10^{-2}$ près.

## Erreurs fréquentes
- Prendre $q = 100$ : $100 \times 0{,}01 = 1$ n'est pas strictement supérieur à $1$.
- Arrondir $101\sqrt{2}$ à l'entier le plus proche au lieu de prendre la partie entière.
