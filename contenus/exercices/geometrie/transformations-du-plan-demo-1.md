---
id: transformations-du-plan-demo-1
type: demonstration
titre: "Deux réflexions d'axes parallèles"
notions: [transformations-du-plan]
geste: rediger-preuve
difficulte: 1
duree: 12
profils: []
confusions: [composee-ordre-indifferent]
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un repère orthonormé, $s_a$ et $s_b$ désignent les réflexions d'axes les droites $x=a$ et $x=b$.

1. Donne l'expression de $s_a(x,y)$.
2. Démontre que $s_b\circ s_a$ est la translation de vecteur $2(b-a)\vec\imath$.
3. Que vaut $s_a\circ s_b$ ? La composition est-elle commutative ?

## Indices
1. L'axe $x=a$ est la médiatrice de $[MM']$ : $M$ et $M'$ ont même ordonnée et le milieu de leurs abscisses vaut $a$.
2. Compose les expressions.

## Étape clé
$s_a(x,y)=(2a-x,\ y)$.

## Corrigé
1. Si $M'(x',y')=s_a(M)$, la droite $x=a$ est la médiatrice de $[MM']$, perpendiculaire à l'axe des abscisses : $y'=y$ et $\frac{x+x'}{2}=a$. Donc $s_a(x,y)=(2a-x,\ y)$.

2. $s_b\circ s_a(x,y)=s_b(2a-x,\ y)=\big(2b-(2a-x),\ y\big)=\big(x+2(b-a),\ y\big)$ : c'est la translation de vecteur $2(b-a)\vec\imath$, le double du vecteur qui envoie le premier axe sur le second.

3. Par symétrie des rôles, $s_a\circ s_b$ est la translation de vecteur $2(a-b)\vec\imath$, opposé du précédent. Si $a\neq b$, $s_b\circ s_a\neq s_a\circ s_b$ : la composition n'est pas commutative.

## Erreurs fréquentes
- Écrire $s_a(x,y)=(a-x,y)$, qui ne fixe pas les points de l'axe.
- Annoncer une translation de vecteur $(b-a)\vec\imath$, en oubliant le facteur $2$.
