---
id: borne-superieure-calcul-1
type: calcul
titre: "Borne supérieure d'une partie définie par une suite"
notions: [borne-superieure]
geste: appliquer
difficulte: 1
duree: 12
profils: []
confusions: [sup-egal-max]
reponse: '2'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A = \left\{ \dfrac{2n + 1}{n + 2} \;\middle|\; n \in \mathbb{N} \right\}$. Détermine $\sup A$ en justifiant avec la caractérisation par $\varepsilon$. La partie $A$ a-t-elle un plus grand élément ? Détermine aussi $\inf A$.

## Indices
1. Écris $\frac{2n + 1}{n + 2}$ sous la forme $2 - \frac{c}{n + 2}$.
2. Déduis-en un majorant et le sens de variation de $n \mapsto \frac{2n + 1}{n + 2}$.
3. Pour $\varepsilon > 0$, cherche $n$ tel que $\frac{3}{n + 2} < \varepsilon$.

## Étape clé
Prouver que le majorant $2$ est le plus petit : pour tout $\varepsilon > 0$, exhiber un élément de $A$ strictement supérieur à $2 - \varepsilon$.

## Corrigé
Pour $n \in \mathbb{N}$, $\dfrac{2n + 1}{n + 2} = \dfrac{2(n + 2) - 3}{n + 2} = 2 - \dfrac{3}{n + 2}$.

**$2$ majore $A$** : $\frac{3}{n + 2} > 0$, donc chaque élément est strictement inférieur à $2$.

**C'est le plus petit majorant.** Soit $\varepsilon > 0$. Par la propriété d'Archimède, il existe $n \in \mathbb{N}$ tel que $n + 2 > \frac{3}{\varepsilon}$, c'est-à-dire $\frac{3}{n + 2} < \varepsilon$. Alors $2 - \frac{3}{n + 2} > 2 - \varepsilon$ : un élément de $A$ dépasse $2 - \varepsilon$. Donc $\sup A = 2$.

**Pas de plus grand élément** : $2 \notin A$, puisque tous les éléments sont strictement inférieurs à $2$.

**Borne inférieure.** La suite $n \mapsto 2 - \frac{3}{n + 2}$ est croissante, donc son plus petit terme est celui de rang $0$ : $\inf A = \min A = \frac{1}{2}$.

## Erreurs fréquentes
- S'arrêter à « $2$ majore $A$ » sans prouver que c'est le plus petit majorant.
- Écrire $\max A = 2$.
- Conclure « $\sup A = 2$ car la suite tend vers $2$ » sans préciser qu'elle est croissante ou que $2$ est un majorant : une suite qui tend vers $2$ peut avoir des termes plus grands que $2$.
