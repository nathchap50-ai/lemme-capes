---
id: divisibilite-division-euclidienne-critique-1
type: critique
titre: "Unicité du reste"
notions: [divisibilite-division-euclidienne]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat démontre l'unicité dans la division euclidienne ($a \in \mathbb{Z}$, $b \in \mathbb{N}^*$). Trouve la ligne fautive et corrige-la.

## Raisonnement
1. Supposons $a = bq + r = bq' + r'$ avec $0 \leq r < b$ et $0 \leq r' < b$.
2. Alors $b(q - q') = r' - r$.
3. Donc $b$ divise $r' - r$.
4. Or $0 \leq r' - r < b$.
5. Le seul multiple de $b$ dans $[0, b[$ est $0$, donc $r' = r$, puis $q = q'$ car $b \neq 0$.

## Indices
1. Les lignes 1 à 3 sont justes.
2. Que sait-on du signe de $r' - r$ ?
3. Encadre $r' - r$ à partir des deux encadrements de $r$ et $r'$.

## Étape clé
Soustraire deux encadrements : de $0 \leq r' < b$ et $-b < -r \leq 0$, on tire $-b < r' - r < b$, pas $0 \leq r' - r$.

## Corrigé
**La ligne 4 est fausse** : rien n'indique que $r' \geq r$. En additionnant $0 \leq r' < b$ et $-b < -r \leq 0$, on obtient seulement $-b < r' - r < b$, c'est-à-dire $|r' - r| < b$.

**Réparation.** On peut supposer, quitte à échanger les rôles, que $r' \geq r$ ; alors $0 \leq r' - r < b$ et la ligne 5 s'applique. Ou bien on garde $|r' - r| < b$ : un multiple de $b$ de valeur absolue strictement inférieure à $b$ est nul (si $r' - r = kb$ avec $k \neq 0$, alors $|r' - r| \geq b$). Donc $r' = r$, puis $b(q - q') = 0$ et $q = q'$ car $b \neq 0$.

La conclusion était juste ; c'est la justification qui avait un trou.
