---
id: fonctions-trigonometriques-reciproques-vf-1
type: vrai-faux
titre: "La fonction arcsin(sin x) est-elle dérivable ?"
notions: [fonctions-trigonometriques-reciproques]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [reciproque-trigo-composee-identite]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : x \mapsto \arcsin(\sin x)$, définie sur $\mathbb{R}$. Vrai ou faux ? Justifie.

« $f$ est dérivable sur $\mathbb{R}$. »

## Indices
1. Simplifie $f(x)$ sur $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, puis sur $\left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$ en utilisant $\sin(\pi - x) = \sin x$.
2. Regarde ce qui se passe en $\frac{\pi}{2}$, à gauche et à droite.
3. La formule de dérivation d'une composée exige que $\arcsin$ soit dérivable en $\sin x$ : est-ce le cas quand $\sin x = 1$ ?

## Étape clé
Trouver l'expression de $f$ sur $\left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$ : il faut un réel de $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ ayant le même sinus que $x$, et c'est $\pi - x$.

## Corrigé
**Faux.**

- Pour $x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\arcsin(\sin x) = x$ par définition de $\arcsin$.
- Pour $x \in \left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$, le réel $\pi - x$ appartient à $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ et $\sin(\pi - x) = \sin x$, donc $f(x) = \pi - x$.

Au point $\frac{\pi}{2}$ : pour $h < 0$ petit, $\frac{f(\frac{\pi}{2} + h) - f(\frac{\pi}{2})}{h} = \frac{h}{h} = 1$ ; pour $h > 0$ petit, il vaut $\frac{\frac{\pi}{2} - h - \frac{\pi}{2}}{h} = -1$. Les dérivées à gauche et à droite diffèrent ($1$ et $-1$) : $f$ n'est pas dérivable en $\frac{\pi}{2}$.

Plus généralement, $f$ est $2\pi$-périodique, continue, affine par morceaux (fonction « en dents de scie ») et n'est pas dérivable aux points $\frac{\pi}{2} + k\pi$, $k \in \mathbb{Z}$, où $\sin x = \pm 1$ et où $\arcsin$ n'est pas dérivable.

## Erreurs fréquentes
- Écrire $f(x) = x$ pour tout $x$ et conclure « vrai ».
- Appliquer la formule $f'(x) = \frac{\cos x}{\sqrt{1 - \sin^2 x}}$ partout : elle n'a de sens que si $\sin x \neq \pm 1$, et elle se simplifie en $\frac{\cos x}{|\cos x|}$, égal à $\pm 1$.
- Conclure que $f$ n'est pas continue : elle l'est, comme composée de fonctions continues.
