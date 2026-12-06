---
id: fonctions-valeurs-complexes-ce-1
type: contre-exemple
titre: "Rolle en défaut pour une fonction complexe"
notions: [fonctions-valeurs-complexes]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [rolle-valeurs-complexes]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne une fonction $f : [0,1] \to \mathbb{C}$ de classe $\mathcal{C}^1$, telle que $f(0) = f(1)$, dont la dérivée ne s'annule en aucun point de $[0,1]$. Explique pourquoi appliquer le théorème de Rolle à $\operatorname{Re} f$ et à $\operatorname{Im} f$ ne donne pas de contradiction.

## Indices
1. Une fonction qui fait un tour complet du cercle unité revient à son point de départ.
2. Essaie $f(t) = e^{2i\pi t}$.
3. Compare les points fournis par Rolle pour $\cos(2\pi t)$ et pour $\sin(2\pi t)$.

## Étape clé
Comprendre que Rolle donne un point pour $u$ et un point pour $v$, sans raison qu'ils coïncident ; or $f'(c) = 0$ exigerait $u'(c) = v'(c) = 0$ au **même** point.

## Corrigé
Soit $f(t) = e^{2i\pi t} = \cos(2\pi t) + i\sin(2\pi t)$ pour $t \in [0,1]$.

- $f$ est de classe $\mathcal{C}^1$ (parties réelle et imaginaire $\mathcal{C}^\infty$), et $f'(t) = 2i\pi\, e^{2i\pi t}$.
- $f(0) = 1 = e^{2i\pi} = f(1)$.
- $|f'(t)| = 2\pi |e^{2i\pi t}| = 2\pi \neq 0$ : $f'$ ne s'annule pas.

Avec $u(t) = \cos(2\pi t)$ et $v(t) = \sin(2\pi t)$ : $u'(t) = -2\pi\sin(2\pi t)$ s'annule sur $]0,1[$ seulement en $t = \frac12$, et $v'(t) = 2\pi\cos(2\pi t)$ seulement en $t = \frac14$ et $t = \frac34$. Rolle s'applique bien à $u$ et à $v$, mais les points obtenus sont différents ; aucun point n'annule à la fois $u'$ et $v'$, donc aucun n'annule $f'$.

## Erreurs fréquentes
- Proposer une fonction réelle : l'énoncé demande précisément de sortir du cadre de Rolle par les valeurs complexes.
- Écrire $f'(t) = 2\pi e^{2i\pi t}$ en oubliant le facteur $i$ (le module reste $2\pi$, mais la direction du vecteur vitesse est fausse).
