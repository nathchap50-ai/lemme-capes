---
id: fractions-et-rationnels-vf-1
type: vrai-faux
titre: "Ajouter 1 au numérateur et au dénominateur"
notions: [fractions-et-rationnels]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour tous entiers $a, b \geq 1$, on a $\dfrac{a + 1}{b + 1} \geq \dfrac{a}{b}$.

## Indices
1. Teste avec $a = 3$, $b = 2$.
2. Calcule $\frac{a + 1}{b + 1} - \frac{a}{b}$ sous forme d'une seule fraction.
3. Le signe dépend de la comparaison de $a$ et $b$.

## Étape clé
Réduire la différence au même dénominateur : $\frac{a + 1}{b + 1} - \frac{a}{b} = \frac{b - a}{b(b + 1)}$.

## Corrigé
**Faux.** Pour $a = 3$, $b = 2$ : $\frac{4}{3} < \frac{3}{2}$.

En général,
$$
\frac{a + 1}{b + 1} - \frac{a}{b} = \frac{b(a + 1) - a(b + 1)}{b(b + 1)} = \frac{b - a}{b(b + 1)},
$$
du signe de $b - a$. L'inégalité est vraie si et seulement si $a \leq b$, c'est-à-dire si $\frac{a}{b} \leq 1$ : ajouter $1$ en haut et en bas rapproche la fraction de $1$.

## Erreurs fréquentes
- Ne tester que des fractions inférieures à $1$ et répondre « vrai ».
- Croire qu'ajouter un même nombre au numérateur et au dénominateur ne change pas la fraction.
