---
id: changement-de-variable-demo-1
type: demonstration
titre: "La symétrie x ↦ π - x"
notions: [changement-de-variable]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [changement-variable-mal-pose]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ une fonction continue sur $[0,1]$.

1. Montre que $\displaystyle\int_0^\pi x\,f(\sin x)\,\mathrm{d}x=\frac\pi2\int_0^\pi f(\sin x)\,\mathrm{d}x$.
2. En déduire la valeur de $\displaystyle\int_0^\pi\frac{x\sin x}{1+\cos^2x}\,\mathrm{d}x$.

## Indices
1. Justifie d'abord l'existence des intégrales : $\sin$ envoie $[0,\pi]$ dans $[0,1]$.
2. Pose $x=\pi-t$ et utilise $\sin(\pi-t)=\sin t$.
3. Tu obtiens une équation $I=\pi J-I$.
4. Pour 2, exprime $1+\cos^2x$ en fonction de $\sin x$, puis reconnais $\frac{-u'}{1+u^2}$ avec $u=\cos$.

## Étape clé
Le changement de variable $x=\pi-t$ fait réapparaître l'intégrale de départ, avec un signe moins.

## Corrigé
**1.** Pour $x\in[0,\pi]$, $\sin x\in[0,1]$, donc $x\mapsto f(\sin x)$ et $x\mapsto xf(\sin x)$ sont continues sur $[0,\pi]$ : les intégrales $I=\int_0^\pi xf(\sin x)\,\mathrm{d}x$ et $J=\int_0^\pi f(\sin x)\,\mathrm{d}x$ existent.

Soit $\varphi:t\mapsto\pi-t$, de classe $C^1$ sur $[0,\pi]$, avec $\varphi(\pi)=0$, $\varphi(0)=\pi$, $\varphi'(t)=-1$. La fonction $g:x\mapsto xf(\sin x)$ est continue sur $[0,\pi]$, qui contient $\varphi([0,\pi])$. Par la formule du changement de variable,

$$
I=\int_{\varphi(\pi)}^{\varphi(0)}g(x)\,\mathrm{d}x=\int_\pi^0(\pi-t)f(\sin(\pi-t))\cdot(-1)\,\mathrm{d}t=\int_0^\pi(\pi-t)f(\sin t)\,\mathrm{d}t ,
$$

car $\sin(\pi-t)=\sin t$. Par linéarité, $I=\pi J-I$, d'où $I=\frac\pi2J$.

**2.** Pour tout $x$, $1+\cos^2x=2-\sin^2x$. Soit $f:s\mapsto\frac{s}{2-s^2}$, continue sur $[0,1]$ (le dénominateur y est au moins $1$). Alors $\frac{x\sin x}{1+\cos^2x}=xf(\sin x)$, et par 1 :

$$
\int_0^\pi\frac{x\sin x}{1+\cos^2x}\,\mathrm{d}x=\frac\pi2\int_0^\pi\frac{\sin x}{1+\cos^2x}\,\mathrm{d}x=\frac\pi2\big[-\arctan(\cos x)\big]_0^\pi=\frac\pi2\left(\frac\pi4+\frac\pi4\right)=\frac{\pi^2}4 .
$$

## Erreurs fréquentes
- Oublier le facteur $\varphi'(t)=-1$, ou oublier d'inverser les bornes : les deux erreurs se compensent si elles sont commises ensemble, mais une seule fausse le signe.
- Ne pas justifier l'existence des intégrales.
- Écrire $\big[\arctan(\cos x)\big]_0^\pi$ sans le signe moins, ce qui donne une valeur négative.
