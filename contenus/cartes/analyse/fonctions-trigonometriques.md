---
notions: [fonctions-trigonometriques]
origine: lemme
relecture: a-relire
---

## Résoudre $\cos a = \cos b$ et $\sin a = \sin b$ {#equations}
$\cos a = \cos b \iff a \equiv b$ ou $a \equiv -b \ [2\pi]$. $\sin a = \sin b \iff a \equiv b$ ou $a \equiv \pi - b \ [2\pi]$.

## Dérivée de $\tan$ (deux formes) et son domaine {#derivee-tan}
Sur $\mathbb{R} \setminus \left(\frac{\pi}{2} + \pi\mathbb{Z}\right)$ : $\tan' = 1 + \tan^2 = \frac{1}{\cos^2}$.

## Encadrement géométrique pour $0 < x < \frac{\pi}{2}$ {#encadrement}
$\sin x < x < \tan x$ (aires du triangle, du secteur, du grand triangle), d'où $\cos x < \frac{\sin x}{x} < 1$.

## $\lim_{x \to 0} \frac{\sin x}{x}$ et $\lim_{x \to 0} \frac{1 - \cos x}{x^2}$ {#limites}
$1$ et $\frac12$ (pour la seconde : $1 - \cos x = 2\sin^2\frac x2$).

## Comment obtenir $\sin' = \cos$ sans cercle vicieux ? {#derivee-sin}
Formule d'addition, puis $\frac{\sin h}{h} \to 1$ (encadrement géométrique) et $\frac{\cos h - 1}{h} = -\frac{\sin(h/2)}{h/2}\sin\frac h2 \to 0$.

## Période de $x \mapsto \cos(\omega x)$, $\omega > 0$ {#periode}
$\frac{2\pi}{\omega}$. Et $x \mapsto \cos x + \cos(\sqrt 2 x)$ n'est pas périodique.

## Une définition de $\cos$ et $\sin$ sans géométrie {#definition-analytique}
$\cos x = \mathrm{Re}(e^{ix})$, $\sin x = \mathrm{Im}(e^{ix})$ avec $e^{z} = \sum \frac{z^n}{n!}$ ; $\pi$ est le double du plus petit zéro strictement positif de $\cos$.

## Dérivée de $x \mapsto \sin(x°)$, c'est-à-dire $\sin\left(\frac{\pi x}{180}\right)$ {#degres}
$\frac{\pi}{180}\cos\left(\frac{\pi x}{180}\right)$ : les formules usuelles supposent les radians.
