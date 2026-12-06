---
id: applications-lineaires-demo-1
type: demonstration
titre: "Linéarité de la réciproque"
notions: [applications-lineaires]
geste: rediger-preuve
difficulte: 1
duree: 10
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f\in\mathcal{L}(E,F)$ bijective. Montre que $f^{-1}:F\to E$ est linéaire. En déduire que la composée de deux isomorphismes est un isomorphisme et donner son inverse.

## Indices
1. Fixe $u,v\in F$, $\lambda\in\mathbb{K}$ et pose $x=f^{-1}(u)$, $y=f^{-1}(v)$.
2. Calcule $f(\lambda x+y)$ et utilise l'injectivité de $f$ (ou applique $f^{-1}$).

## Étape clé
Comparer les images par $f$ des deux vecteurs $f^{-1}(\lambda u+v)$ et $\lambda f^{-1}(u)+f^{-1}(v)$.

## Corrigé
Soient $u,v\in F$ et $\lambda\in\mathbb{K}$ ; posons $x=f^{-1}(u)$ et $y=f^{-1}(v)$. Par linéarité de $f$ :
$$
f(\lambda x+y)=\lambda f(x)+f(y)=\lambda u+v.
$$
En appliquant $f^{-1}$ : $\lambda x+y=f^{-1}(\lambda u+v)$, c'est-à-dire $f^{-1}(\lambda u+v)=\lambda f^{-1}(u)+f^{-1}(v)$. Donc $f^{-1}$ est linéaire.

**Composée.** Si $f\in\mathcal{L}(E,F)$ et $g\in\mathcal{L}(F,G)$ sont des isomorphismes, $g\circ f$ est linéaire (composée d'applications linéaires) et bijective, de réciproque $f^{-1}\circ g^{-1}$ : en effet $(g\circ f)\circ(f^{-1}\circ g^{-1})=\mathrm{id}_G$ et $(f^{-1}\circ g^{-1})\circ(g\circ f)=\mathrm{id}_E$.

## Erreurs fréquentes
- Écrire $(g\circ f)^{-1}=g^{-1}\circ f^{-1}$ : l'ordre s'inverse.
