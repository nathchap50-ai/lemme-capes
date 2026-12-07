---
id: integration-par-parties-demo-1
type: demonstration
titre: "Intégrales de Wallis"
notions: [integration-par-parties]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: [ipp-sans-verifier-c1]
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n\in\mathbb{N}$, on pose $W_n=\displaystyle\int_0^{\pi/2}\sin^nt\,\mathrm{d}t$.

1. Calcule $W_0$ et $W_1$.
2. Montre que pour tout $n\in\mathbb{N}$, $(n+2)W_{n+2}=(n+1)W_n$.
3. Montre que la suite $\big((n+1)W_nW_{n+1}\big)_{n\in\mathbb{N}}$ est constante et donne sa valeur.
4. Montre que $(W_n)$ est décroissante et strictement positive, puis que $\frac{W_{n+1}}{W_n}\to1$. En déduire la limite de $\sqrt n\,W_n$.

## Indices
1. Pour 2, écris $\sin^{n+2}t=\sin^{n+1}t\cdot\sin t$ et intègre $\sin t$.
2. Utilise $\cos^2t=1-\sin^2t$ pour faire réapparaître $W_n$ et $W_{n+2}$.
3. Pour 4, sur $\left[0,\frac\pi2\right]$, $0\leq\sin t\leq1$ ; encadre $\frac{W_{n+1}}{W_n}$ entre $\frac{W_{n+2}}{W_n}$ et $1$.

## Étape clé
L'intégration par parties de la question 2, avec ses hypothèses et le crochet nul aux deux bornes.

## Corrigé
**1.** $W_0=\frac\pi2$ et $W_1=\big[-\cos t\big]_0^{\pi/2}=1$.

**2.** Soit $n\in\mathbb{N}$. Posons $v(t)=\sin^{n+1}t$ et $u(t)=-\cos t$ ; ces fonctions sont de classe $C^1$ sur $\left[0,\frac\pi2\right]$, avec $v'(t)=(n+1)\sin^nt\cos t$ et $u'(t)=\sin t$. Par intégration par parties,

$$
W_{n+2}=\int_0^{\pi/2}u'v=\big[-\cos t\sin^{n+1}t\big]_0^{\pi/2}+(n+1)\int_0^{\pi/2}\sin^nt\cos^2t\,\mathrm{d}t .
$$

Le crochet est nul ($\cos\frac\pi2=0$ et $\sin0=0$). Avec $\cos^2=1-\sin^2$ : $W_{n+2}=(n+1)(W_n-W_{n+2})$, d'où $(n+2)W_{n+2}=(n+1)W_n$.

**3.** Posons $a_n=(n+1)W_nW_{n+1}$. Par 2, $a_{n+1}=(n+2)W_{n+1}W_{n+2}=W_{n+1}\cdot(n+1)W_n=a_n$. Donc $a_n=a_0=W_0W_1=\frac\pi2$ : $W_nW_{n+1}=\frac{\pi}{2(n+1)}$.

**4.** Sur $\left[0,\frac\pi2\right]$, $0\leq\sin t\leq1$ donc $\sin^{n+1}t\leq\sin^nt$, et par croissance de l'intégrale ($0\leq\frac\pi2$), $W_{n+1}\leq W_n$. De plus $\sin^n$ est continue, positive et non nulle (elle vaut $1$ en $\frac\pi2$), donc $W_n>0$ par stricte positivité. Alors

$$
\frac{n+1}{n+2}=\frac{W_{n+2}}{W_n}\leq\frac{W_{n+1}}{W_n}\leq1 ,
$$

donc $\frac{W_{n+1}}{W_n}\to1$ par encadrement. Par 3, $W_n^2\cdot\frac{W_{n+1}}{W_n}=W_nW_{n+1}=\frac\pi{2(n+1)}$, d'où

$$
n\,W_n^2=\frac{n\pi}{2(n+1)}\cdot\frac{W_n}{W_{n+1}}\longrightarrow\frac\pi2 .
$$

Comme $W_n>0$ et que la racine carrée est continue, $\sqrt n\,W_n\to\sqrt{\frac\pi2}$ (on dira plus tard que $W_n$ est équivalent à $\sqrt{\frac{\pi}{2n}}$).

## Erreurs fréquentes
- Oublier de justifier que le crochet est nul aux deux bornes.
- Ne pas mentionner la classe $C^1$ des fonctions choisies.
- Passer de $n\,W_n^2\to\frac\pi2$ à $\sqrt n\,W_n\to\sqrt{\frac\pi2}$ sans signaler la positivité de $W_n$.
