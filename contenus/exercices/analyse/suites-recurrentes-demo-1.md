---
id: suites-recurrentes-demo-1
type: demonstration
titre: "Point fixe du cosinus et vitesse de convergence"
notions: [suites-recurrentes]
geste: rediger-preuve
difficulte: 3
duree: 30
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
1. Montre que l'équation $\cos x = x$ admet une unique solution $\alpha$ dans $[0, 1]$.
2. On pose $u_0 = 0$ et $u_{n+1} = \cos u_n$. Montre que $u_n \in [0, 1]$ pour tout $n$, puis que $|u_n - \alpha| \leq (\sin 1)^n$.
3. En déduire que $(u_n)$ converge vers $\alpha$, et donne un rang $n$ à partir duquel $u_n$ est une valeur approchée de $\alpha$ à $10^{-3}$ près. On donne $\ln(\sin 1) \approx -0{,}1726$ et $\ln(10^{-3}) \approx -6{,}908$.

## Indices
1. Étudie $g : x \mapsto \cos x - x$ sur $[0, 1]$ : variations et signes aux bornes.
2. Pour la stabilité, $\cos$ est décroissante sur $[0, 1]$, donc $\cos([0, 1]) = [\cos 1, 1]$.
3. Applique l'inégalité des accroissements finis à $\cos$ entre $u_n$ et $\alpha$, sur $[0, 1]$.
4. Pour le seuil, résous $(\sin 1)^n \leq 10^{-3}$ en passant au logarithme, attention au sens de l'inégalité.

## Étape clé
Majorer $|\sin|$ sur l'intervalle stable $[0, 1]$ par $\sin 1 < 1$, et non sur $\mathbb{R}$ par $1$.

## Corrigé
**1.** Soit $g(x) = \cos x - x$ sur $[0, 1]$. $g$ est dérivable et $g'(x) = -\sin x - 1 < 0$ pour $x \in [0, 1]$ (car $\sin x \geq 0$). Donc $g$ est continue et strictement décroissante. $g(0) = 1 > 0$ et $g(1) = \cos 1 - 1 < 0$ (car $\cos 1 < 1$). Par le théorème des valeurs intermédiaires, $g$ s'annule sur $[0, 1]$, et par stricte monotonie elle s'annule une seule fois : il existe un unique $\alpha \in [0, 1]$ tel que $\cos \alpha = \alpha$. De plus $\alpha \neq 0$ et $\alpha \neq 1$.

**2. Stabilité.** $\cos$ est décroissante sur $[0, 1] \subset [0, \pi]$, donc pour $x \in [0, 1]$, $\cos 1 \leq \cos x \leq 1$. Comme $0 < 1 < \frac{\pi}{2}$, $\cos 1 > 0$. Ainsi $\cos([0, 1]) \subset [0, 1]$. Puisque $u_0 = 0 \in [0, 1]$, une récurrence immédiate donne $u_n \in [0, 1]$ pour tout $n$.

**Majoration.** $\cos$ est dérivable sur $[0, 1]$ et $|\cos'(x)| = |\sin x| = \sin x \leq \sin 1$ pour $x \in [0, 1]$ ($\sin$ est croissante sur $[0, \frac{\pi}{2}]$). Par l'inégalité des accroissements finis, pour tous $x, y \in [0, 1]$, $|\cos x - \cos y| \leq \sin 1 \cdot |x - y|$. Avec $x = u_n$ et $y = \alpha$, tous deux dans $[0, 1]$ :
$$
|u_{n+1} - \alpha| = |\cos u_n - \cos \alpha| \leq \sin 1 \cdot |u_n - \alpha|.
$$
Par récurrence, $|u_n - \alpha| \leq (\sin 1)^n |u_0 - \alpha| = (\sin 1)^n \alpha \leq (\sin 1)^n$.

**3.** Comme $0 < \sin 1 < 1$, $(\sin 1)^n \to 0$, donc $u_n \to \alpha$ par encadrement.

Il suffit que $(\sin 1)^n \leq 10^{-3}$, soit $n \ln(\sin 1) \leq \ln(10^{-3})$, c'est-à-dire (en divisant par $\ln(\sin 1) < 0$) $n \geq \frac{\ln(10^{-3})}{\ln(\sin 1)} \approx \frac{-6{,}908}{-0{,}1726} \approx 40{,}02$. Le rang $n = 41$ convient : $u_{41}$ approche $\alpha \approx 0{,}739$ à $10^{-3}$ près. (La majoration est prudente : en pratique, l'erreur devient inférieure à $10^{-3}$ bien plus tôt.)

## Erreurs fréquentes
- Majorer $|\sin x|$ par $1$ : on obtient $|u_n - \alpha| \leq |u_0 - \alpha|$, qui ne prouve rien.
- Appliquer l'inégalité des accroissements finis sans vérifier que $u_n$ et $\alpha$ sont dans l'intervalle où $|\sin| \leq \sin 1$.
- Oublier de changer le sens de l'inégalité en divisant par $\ln(\sin 1) < 0$.
- Utiliser le TVI sans mentionner la continuité de $g$.
