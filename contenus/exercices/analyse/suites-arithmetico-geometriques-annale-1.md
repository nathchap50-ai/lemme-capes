---
id: suites-arithmetico-geometriques-annale-1
type: annale-question
titre: "Tous à 6 : la suite préliminaire"
notions: [suites-arithmetico-geometriques]
geste: appliquer
difficulte: 1
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques 2026, voie bac+3, première épreuve écrite, exercice 4 (Tous à 6), question 1"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19731/download
page: 6
---

## Énoncé
*Question inspirée du sujet cité en source, réécrite.*

On lance des dés équilibrés ; un dé qui a donné $6$ est mis de côté, les autres sont relancés. On note $p_n$ la probabilité qu'un dé donné ait déjà donné $6$ après $n$ lancers. On admet que $p_1 = \frac16$ et que, pour tout $n \in \mathbb{N}^*$,
$$
p_{n+1} = \frac56\,p_n + \frac16.
$$

1. Détermine, pour tout $n \in \mathbb{N}^*$, une expression explicite de $p_n$ en fonction de $n$.
2. Détermine la limite de $(p_n)$ et interprète-la.
3. Retrouve l'expression de $p_n$ par un raisonnement direct sur l'événement contraire.

## Indices
1. Cherche le réel $\ell$ tel que $\ell = \frac56 \ell + \frac16$.
2. Montre que $(p_n - \ell)_{n\geq 1}$ est géométrique ; attention, le premier terme est d'indice $1$.
3. Pour la question 3 : un dé n'a jamais donné $6$ après $n$ lancers si et seulement si chacun de ses $n$ lancers a donné autre chose que $6$.

## Étape clé
Écrire le terme général à partir du rang $1$ : $p_n - \ell = \left(\frac56\right)^{n-1}(p_1 - \ell)$.

## Corrigé
**1.** Le réel $\ell$ vérifiant $\ell = \frac56\ell + \frac16$ est $\ell = 1$. Posons $v_n = p_n - 1$ pour $n \geq 1$. Pour tout $n \geq 1$,
$$
v_{n+1} = p_{n+1} - 1 = \frac56 p_n + \frac16 - 1 = \frac56(p_n - 1) = \frac56\,v_n.
$$
La suite $(v_n)_{n\geq 1}$ est géométrique de raison $\frac56$ et de premier terme $v_1 = \frac16 - 1 = -\frac56$. Donc, pour tout $n \geq 1$, $v_n = \left(\frac56\right)^{n-1} \times \left(-\frac56\right) = -\left(\frac56\right)^n$, et
$$
p_n = 1 - \left(\frac56\right)^n.
$$
Contrôle : $p_1 = 1 - \frac56 = \frac16$ et $p_2 = 1 - \frac{25}{36} = \frac{11}{36} = \frac56 \times \frac16 + \frac16$.

**2.** Comme $0 < \frac56 < 1$, $\left(\frac56\right)^n \to 0$, donc $p_n \to 1$ : la probabilité qu'un dé donné ait obtenu $6$ tend vers $1$ quand le nombre de lancers augmente.

**3.** Le dé n'a pas encore donné $6$ après $n$ lancers lorsque ses $n$ lancers, indépendants, ont chacun donné un résultat autre que $6$, ce qui a pour probabilité $\left(\frac56\right)^n$. Par passage à l'événement contraire, $p_n = 1 - \left(\frac56\right)^n$.

## Erreurs fréquentes
- Écrire $v_n = \left(\frac56\right)^n v_1$ en oubliant que la suite commence au rang $1$ (le rapport du jury signale des erreurs d'exposant).
- Exhiber $v_2 = \frac56 v_1$ et $v_3 = \frac56 v_2$ au lieu de démontrer la relation pour tout $n$.
- Annoncer la limite $1$ en résolvant $\ell = \frac56\ell + \frac16$, sans avoir montré la convergence.
