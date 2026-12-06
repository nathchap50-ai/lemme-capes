---
id: fonctions-deux-variables-critique-1
type: critique
titre: "Une majoration polaire qui dépend de l'angle"
notions: [fonctions-deux-variables]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: [capes-ext-bac3-2027]
confusions: [majoration-polaire-dependant-de-theta]
ligne_fautive: 6
origine: lemme
relecture: a-relire
---

## Énoncé
On pose $f(x,y) = \dfrac{x^2y}{x^4+y^2}$ pour $(x,y) \neq (0,0)$ et $f(0,0) = 0$. Un candidat rédige la preuve ci-dessous de la continuité de $f$ en $(0,0)$. Trouve la ligne fautive, explique l'erreur et donne la conclusion correcte.

## Raisonnement
1. $f$ est continue sur $\mathbb{R}^2 \setminus \{(0,0)\}$ comme quotient de fonctions polynomiales dont le dénominateur ne s'annule pas.
2. Pour $r > 0$ et $\theta \in \mathbb{R}$, $f(r\cos\theta, r\sin\theta) = \dfrac{r\cos^2\theta\sin\theta}{r^2\cos^4\theta + \sin^2\theta}$.
3. Si $\sin\theta = 0$, cette quantité est nulle.
4. Si $\sin\theta \neq 0$, le dénominateur est supérieur ou égal à $\sin^2\theta$ et le numérateur est majoré en valeur absolue par $r|\sin\theta|$, donc $|f(r\cos\theta, r\sin\theta)| \leq \dfrac{r}{|\sin\theta|}$.
5. Dans les deux cas, $f(r\cos\theta, r\sin\theta) \to 0$ quand $r \to 0$.
6. Donc $f$ tend vers $0$ en $(0,0)$, et $f$ est continue en $(0,0)$.

## Indices
1. Les lignes 1 à 5 sont-elles des calculs justes ? Vérifie-les une par une.
2. Que dit exactement la ligne 5 : une limite pour chaque $\theta$ fixé, ou une majoration valable pour tous les $\theta$ à la fois ?
3. Que vaut $f(x,x^2)$ ?

## Étape clé
Comprendre que la majoration $\frac{r}{|\sin\theta|}$ n'est pas bornée quand $\theta$ s'approche de $0$ : on ne peut pas choisir un $\eta$ qui convienne pour tous les angles.

## Corrigé
Les lignes 1 à 5 sont justes : en ligne 2, $x^2y = r^3\cos^2\theta\sin\theta$ et $x^4 + y^2 = r^2(r^2\cos^4\theta + \sin^2\theta)$ ; en ligne 4, $|\cos^2\theta\sin\theta| \leq |\sin\theta|$.

**La ligne 6 est fausse.** La ligne 5 établit seulement que, pour chaque $\theta$ fixé, $f$ tend vers $0$ le long de la demi-droite d'angle $\theta$. La méthode des coordonnées polaires exige une majoration $|f(r\cos\theta, r\sin\theta)| \leq g(r)$ **indépendante de $\theta$**, avec $g(r) \to 0$. Ici, $\frac{r}{|\sin\theta|}$ n'est majorée par aucune quantité de ce type : pour $r$ fixé, elle n'est pas bornée quand $\sin\theta \to 0$.

**Conclusion correcte : $f$ n'est pas continue en $(0,0)$.** Pour $x \neq 0$, $f(x,x^2) = \dfrac{x^4}{2x^4} = \dfrac12$. La suite $(\frac1n, \frac1{n^2})$ tend vers $(0,0)$ et l'image vaut $\frac12 \neq f(0,0)$.

Le long de la parabole, l'angle polaire du point $(x,x^2)$ tend vers $0$ quand $x \to 0^+$ : c'est précisément la zone où la majoration de la ligne 4 se dégrade.

## Erreurs fréquentes
- Désigner la ligne 4 comme fausse : l'inégalité y est juste, c'est son usage qui ne l'est pas.
- Corriger en « majorant » $\frac{1}{|\sin\theta|}$ par $1$ : l'inégalité est dans le mauvais sens.
- Conclure à la discontinuité sans donner de chemin explicite.
