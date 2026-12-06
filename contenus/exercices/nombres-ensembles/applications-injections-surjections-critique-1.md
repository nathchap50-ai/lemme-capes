---
id: applications-injections-surjections-critique-1
type: critique
titre: "Une injectivité démontrée à l'envers"
notions: [applications-injections-surjections]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [injectivite-a-l-envers]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
On veut savoir si l'application $f : \mathbb{R} \to \mathbb{R}$, $x \mapsto x^2 + 2x$ est injective. Un élève rédige le raisonnement ci-dessous. Trouve la ligne fautive et conclus correctement.

## Raisonnement
1. Soient $x$ et $x'$ deux réels tels que $x = x'$.
2. Alors $x^2 = x'^2$ et $2x = 2x'$.
3. En ajoutant, $x^2 + 2x = x'^2 + 2x'$, c'est-à-dire $f(x) = f(x')$.
4. Donc $f$ est injective.

## Indices
1. Les lignes 1 à 3 sont-elles vraies pour n'importe quelle application ?
2. Écris la définition de l'injectivité : quelle est l'hypothèse, quelle est la conclusion ?
3. Calcule $f(0)$ et $f(-2)$.

## Étape clé
Reconnaître que les lignes 1 à 3 établissent $x = x' \Rightarrow f(x) = f(x')$, qui est vrai pour toute application, alors que l'injectivité est l'implication réciproque.

## Corrigé
**La ligne 4 est fausse.** Les lignes 1 à 3 sont justes, mais elles démontrent $x = x' \Rightarrow f(x) = f(x')$, ce qui exprime seulement que $f$ est une application (une image par antécédent). L'injectivité est l'implication réciproque : $f(x) = f(x') \Rightarrow x = x'$.

**Conclusion correcte.** $f$ n'est pas injective : $f(0) = 0$ et $f(-2) = 4 - 4 = 0$, avec $0 \neq -2$.

On peut le voir aussi sur la forme canonique $f(x) = (x + 1)^2 - 1$ : $f$ prend la même valeur en $-1 + t$ et en $-1 - t$ pour tout réel $t$. En revanche, la restriction de $f$ à $[-1, +\infty[$ est injective (strictement croissante).

## Erreurs fréquentes
- Ne pas voir d'erreur parce que chaque ligne de calcul est juste : c'est la structure logique qui est fausse.
- Corriger en écrivant l'implication dans le bon sens puis « simplifier » $x^2 + 2x = x'^2 + 2x'$ en $x = x'$, ce qui est faux : on obtient $(x - x')(x + x' + 2) = 0$.
