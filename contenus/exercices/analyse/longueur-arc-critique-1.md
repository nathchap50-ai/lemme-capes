---
id: longueur-arc-critique-1
type: critique
titre: "Un changement de paramètre qui n'en est pas un"
notions: [longueur-arc]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat calcule la longueur de l'arc $\delta(u) = (\cos u^2, \sin u^2)$, $u \in \left[-\sqrt{2\pi}, \sqrt{2\pi}\right]$. Trouve la ligne fautive, explique l'erreur et donne la longueur correcte.

## Raisonnement
1. Soit $\gamma(t) = (\cos t, \sin t)$ pour $t \in [0, 2\pi]$ : c'est le cercle unité, de longueur $L(\gamma) = 2\pi$.
2. Soit $\varphi(u) = u^2$ : $\varphi$ est de classe $C^1$ et envoie $\left[-\sqrt{2\pi}, \sqrt{2\pi}\right]$ sur $[0, 2\pi]$.
3. On a $\delta = \gamma \circ \varphi$, et $\delta$ a la même image que $\gamma$ : le cercle unité.
4. La longueur étant invariante par changement de paramètre, $L(\delta) = L(\gamma) = 2\pi$.

## Indices
1. Relis les hypothèses du théorème d'invariance : quelle propriété de $\varphi$ est demandée ?
2. Calcule directement $\|\delta'(u)\|$ et intègre.
3. Décris le mouvement du point $\delta(u)$ quand $u$ va de $-\sqrt{2\pi}$ à $0$, puis de $0$ à $\sqrt{2\pi}$.

## Étape clé
$\varphi(u) = u^2$ n'est pas injective sur $\left[-\sqrt{2\pi}, \sqrt{2\pi}\right]$ : le cercle est parcouru une fois dans un sens, puis une fois dans l'autre, et $L(\delta) = \int 2\lvert u\rvert\,\mathrm{d}u = 4\pi$.

## Corrigé
Les lignes 1 à 3 sont justes. **La ligne 4 est fausse.** Le théorème d'invariance suppose que $\varphi$ est une **bijection** de classe $C^1$ entre les deux segments. Ici $\varphi$ n'est pas injective : $\varphi(-u) = \varphi(u)$.

**Calcul correct.** $\delta'(u) = 2u\,(-\sin u^2, \cos u^2)$, donc $\|\delta'(u)\| = 2\lvert u\rvert$ et
$$
L(\delta) = \int_{-\sqrt{2\pi}}^{\sqrt{2\pi}} 2\lvert u\rvert\,\mathrm{d}u = 2\int_0^{\sqrt{2\pi}} 2u\,\mathrm{d}u = 2 \cdot 2\pi = 4\pi .
$$

**Interprétation.** Quand $u$ va de $-\sqrt{2\pi}$ à $0$, $u^2$ décroît de $2\pi$ à $0$ : le point parcourt le cercle une fois dans le sens indirect. Quand $u$ va de $0$ à $\sqrt{2\pi}$, il le reparcourt dans le sens direct. La longueur d'un arc paramétré compte chaque passage : elle ne dépend pas que de l'image. Sur $\left[0, \sqrt{2\pi}\right]$ seul, $\varphi$ est une bijection $C^1$ sur $[0, 2\pi]$ et l'on retrouve bien $2\pi$.

## Erreurs fréquentes
- Accuser la ligne 3 : deux arcs peuvent avoir la même image et des longueurs différentes, c'est justement le point.
- Écrire $\|\delta'(u)\| = 2u$ sans valeur absolue, ce qui donne une longueur nulle.
- Croire que la longueur est une propriété de l'ensemble des points parcourus.
