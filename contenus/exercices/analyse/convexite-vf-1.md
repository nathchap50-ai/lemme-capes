---
id: convexite-vf-1
type: vrai-faux
titre: "Fonction convexe et majorée sur R"
notions: [convexite]
geste: verifier-hypotheses
difficulte: 3
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Toute fonction convexe et majorée sur $\mathbb{R}$ est constante.

## Indices
1. Fais un dessin : si la fonction n'est pas constante, une corde a une pente non nulle.
2. Utilise l'inégalité des pentes pour prolonger cette corde au-delà de ses extrémités.
3. Attention : $f$ n'est pas supposée dérivable.

## Étape clé
Montrer que la courbe est au-dessus de la droite qui prolonge une corde, en dehors de cette corde ; c'est l'inégalité des pentes qui le donne, sans dérivabilité.

## Corrigé
**Vrai.** Soit $f$ convexe sur $\mathbb{R}$ et majorée par $M$. Supposons par l'absurde qu'il existe $x < y$ avec $f(x) \neq f(y)$, et notons $p = \frac{f(y) - f(x)}{y - x} \neq 0$.

*Cas $p > 0$.* Pour $z > y$, l'inégalité des pentes appliquée à $x < y < z$ donne $\frac{f(z) - f(y)}{z - y} \geq p$, donc $f(z) \geq f(y) + p(z - y)$, qui tend vers $+\infty$ quand $z \to +\infty$. Cela contredit $f \leq M$.

*Cas $p < 0$.* Pour $z < x$, l'inégalité des pentes appliquée à $z < x < y$ donne $\frac{f(x) - f(z)}{x - z} \leq p$, donc $f(z) \geq f(x) - p(x - z) = f(x) + |p|(x - z)$, qui tend vers $+\infty$ quand $z \to -\infty$. Contradiction.

Donc $f(x) = f(y)$ pour tous $x, y$ : $f$ est constante.

**Remarque.** Le résultat est faux sur une demi-droite : $x \mapsto e^{-x}$ est convexe, majorée par $1$ sur $[0, +\infty[$, et non constante.

## Erreurs fréquentes
- Supposer $f$ dérivable, voire deux fois dérivable : l'énoncé ne le dit pas.
- Ne traiter que le cas $p > 0$ : le cas $p < 0$ demande de partir vers $-\infty$.
- Répondre « faux » avec $e^{-x}$ : elle n'est pas majorée sur $\mathbb{R}$.
