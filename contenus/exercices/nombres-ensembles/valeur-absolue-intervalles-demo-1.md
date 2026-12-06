---
id: valeur-absolue-intervalles-demo-1
type: demonstration
titre: "Les deux inégalités triangulaires"
notions: [valeur-absolue-intervalles]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Démontre que, pour tous réels $x$ et $y$ :
1. $|x + y| \leq |x| + |y|$ ;
2. $\big||x| - |y|\big| \leq |x - y|$.

## Indices
1. Encadre $x$ et $y$ : $-|x| \leq x \leq |x|$.
2. Utilise $|t| \leq r \iff -r \leq t \leq r$.
3. Pour la seconde, écris $x = (x - y) + y$.

## Étape clé
Additionner les encadrements $-|x| \leq x \leq |x|$ et $-|y| \leq y \leq |y|$.

## Corrigé
1. Pour tout réel $t$, $-|t| \leq t \leq |t|$. En additionnant les encadrements de $x$ et de $y$,
$$
-(|x| + |y|) \leq x + y \leq |x| + |y| ,
$$
ce qui équivaut à $|x + y| \leq |x| + |y|$, puisque $|x| + |y| \geq 0$.

2. D'après 1, $|x| = |(x - y) + y| \leq |x - y| + |y|$, donc $|x| - |y| \leq |x - y|$. En échangeant $x$ et $y$, $|y| - |x| \leq |y - x| = |x - y|$. Ainsi $-|x - y| \leq |x| - |y| \leq |x - y|$, c'est-à-dire $\big||x| - |y|\big| \leq |x - y|$.

## Erreurs fréquentes
- Élever au carré sans justifier que les deux membres sont positifs.
- Pour la seconde inégalité, n'établir que $|x| - |y| \leq |x - y|$.
