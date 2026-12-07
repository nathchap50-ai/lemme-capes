---
id: derivee-reciproque-demo-1
type: demonstration
titre: "Dérivées de arc tangente et arc sinus"
notions: [fonctions-trigonometriques-reciproques, derivee-reciproque]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: [reciproque-derivee-mauvais-point]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Montre que $\tan$ réalise une bijection de $\left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$ sur $\mathbb{R}$, puis que $\arctan$ est dérivable sur $\mathbb{R}$ avec $\arctan'(y) = \frac{1}{1 + y^2}$.
2. Montre que $\sin$ réalise une bijection de $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ sur $[-1,1]$, puis que $\arcsin$ est dérivable sur $]-1,1[$ avec $\arcsin'(y) = \frac{1}{\sqrt{1 - y^2}}$.
3. $\arcsin$ est-elle dérivable en $1$ ?

## Indices
1. $\tan' = 1 + \tan^2$ ; quelles sont les limites de $\tan$ en $\pm\frac{\pi}{2}$ ?
2. Pour $\arcsin$, il faut exprimer $\cos(\arcsin y)$ en fonction de $y$ : utilise $\cos^2 + \sin^2 = 1$ et le signe de $\cos$ sur $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
3. Pour la question 3, que vaut $\sin'\left(\frac{\pi}{2}\right)$ ?

## Étape clé
Déterminer le signe de $\cos(\arcsin y)$ : comme $\arcsin y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, le cosinus est positif, d'où $\cos(\arcsin y) = \sqrt{1 - y^2}$.

## Corrigé
**1.** $\tan$ est dérivable sur $\left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$ et $\tan' = 1 + \tan^2 \geq 1 > 0$ : elle est continue et strictement croissante sur cet intervalle. De plus $\lim_{x \to -\pi/2^+} \tan x = -\infty$ et $\lim_{x \to \pi/2^-} \tan x = +\infty$. Par le théorème de la bijection, $\tan$ est une bijection de $\left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$ sur $\mathbb{R}$ ; on note $\arctan$ sa réciproque. Comme $\tan'$ ne s'annule pas, $\arctan$ est dérivable sur $\mathbb{R}$ et, pour tout réel $y$ :
$$
\arctan'(y) = \frac{1}{\tan'(\arctan y)} = \frac{1}{1 + \tan^2(\arctan y)} = \frac{1}{1 + y^2}.
$$

**2.** $\sin$ est continue sur $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, dérivable, de dérivée $\cos$, strictement positive sur $\left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$ et nulle seulement aux bornes : $\sin$ est strictement croissante sur ce segment, et $\sin\left(\pm\frac{\pi}{2}\right) = \pm 1$. Par le théorème de la bijection, c'est une bijection de $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ sur $[-1,1]$ ; on note $\arcsin$ sa réciproque.

Soit $y \in \,]-1,1[$ et $x = \arcsin y \in \left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$. Alors $\sin'(x) = \cos x > 0$, donc $\arcsin$ est dérivable en $y$ et $\arcsin'(y) = \frac{1}{\cos x}$. Or $\cos^2 x = 1 - \sin^2 x = 1 - y^2$ et $\cos x > 0$, donc $\cos x = \sqrt{1 - y^2}$ et
$$
\arcsin'(y) = \frac{1}{\sqrt{1 - y^2}}.
$$

**3.** Non : $1 = \sin\frac{\pi}{2}$ et $\sin'\left(\frac{\pi}{2}\right) = \cos\frac{\pi}{2} = 0$. D'après le théorème, $\arcsin$ n'est pas dérivable en $1$ (tangente verticale). On le voit aussi sur la formule : $\frac{1}{\sqrt{1 - y^2}} \to +\infty$ quand $y \to 1^-$.

## Erreurs fréquentes
- Écrire $\cos(\arcsin y) = \pm\sqrt{1 - y^2}$ sans trancher le signe.
- Affirmer que $\arcsin$ est dérivable sur $[-1,1]$.
- Écrire $\arctan'(y) = \frac{1}{\tan'(y)} = \frac{1}{1 + \tan^2 y}$ : $\tan'$ doit être évaluée en $\arctan y$.
