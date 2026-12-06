---
id: edo-variables-separables-calcul-1
type: calcul
titre: "Un problème de Cauchy et son intervalle maximal"
notions: [edo-variables-separables]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [solution-edo-sur-reunion-intervalles]
reponse: 'y(x)=\frac{1}{1-x^2}\ \text{sur}\ ]-1,1['
origine: lemme
relecture: a-relire
---

## Énoncé
Résous le problème $y' = 2x\,y^2$, $y(0) = 1$ : donne la solution et le plus grand intervalle contenant $0$ sur lequel elle est définie.

## Indices
1. Quelles sont les solutions constantes ? La solution cherchée peut-elle s'annuler ?
2. Sur un intervalle où $y$ ne s'annule pas, dérive $x \mapsto -\frac{1}{y(x)}$.
3. Tu dois obtenir $-\frac{1}{y(x)} = x^2 + C$, puis $C$ grâce à $y(0) = 1$.
4. Où le dénominateur $1 - x^2$ s'annule-t-il ? Quel intervalle contient $0$ ?

## Étape clé
Choisir, parmi les intervalles où la formule a un sens, celui qui contient la condition initiale $x = 0$.

## Corrigé
Ici $f(x) = 2x$ et $g(y) = y^2$, de classe $C^1$. La seule solution constante est la fonction nulle, qui ne vérifie pas $y(0) = 1$. Par le théorème de Cauchy-Lipschitz (admis), une solution qui s'annulerait en un point serait la fonction nulle ; la solution cherchée ne s'annule donc pas, et, étant continue sur un intervalle avec $y(0) = 1 > 0$, elle reste strictement positive.

Sur son intervalle $K$, $\left(-\frac1y\right)' = \frac{y'}{y^2} = 2x$, donc il existe $C$ tel que $-\frac{1}{y(x)} = x^2 + C$ pour tout $x \in K$. En $x = 0$ : $C = -1$. Ainsi

$$
y(x) = \frac{1}{1 - x^2} .
$$

Cette expression n'a de sens que pour $x \neq \pm1$, et elle est positive exactement sur $]-1,1[$. Le plus grand intervalle contenant $0$ est $]-1,1[$ ; la solution tend vers $+\infty$ en $\pm1$ et ne se prolonge pas.

**Vérification.** Sur $]-1,1[$, $y'(x) = \frac{2x}{(1-x^2)^2} = 2x\,y(x)^2$ et $y(0) = 1$.

## Erreurs fréquentes
- Donner la solution sur $\mathbb{R}\setminus\{-1,1\}$ : les morceaux $]-\infty,-1[$ et $]1,+\infty[$ ne sont pas reliés à la condition en $0$ (et la formule y donne des valeurs négatives, sans contradiction, mais sans rapport avec le problème posé).
- Oublier la constante d'intégration et écrire $-\frac1y = x^2$.
- Diviser par $y^2$ sans dire pourquoi $y$ ne s'annule pas.
