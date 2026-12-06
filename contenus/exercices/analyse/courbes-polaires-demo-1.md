---
id: courbes-polaires-demo-1
type: demonstration
titre: "Repère mobile et spirales d'angle constant"
notions: [courbes-polaires]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
On note $\vec u(\theta) = (\cos\theta, \sin\theta)$ et $\vec v(\theta) = (-\sin\theta, \cos\theta)$. Soit $\rho : \mathbb{R} \to \,]0,+\infty[$ de classe $C^1$ et $\mathcal{C}$ la courbe d'équation polaire $\rho = \rho(\theta)$.

1. Montre que $\dfrac{d\overrightarrow{OM}}{d\theta} = \rho'\,\vec u + \rho\,\vec v$, puis que tout point de $\mathcal{C}$ est régulier.
2. On note $V(\theta)$ une mesure de l'angle orienté $(\vec u(\theta), \frac{d\overrightarrow{OM}}{d\theta})$. Exprime $\cos V$ et $\sin V$, et montre que $\tan V = \rho/\rho'$ lorsque $\rho' \neq 0$.
3. Soit $k \in \mathbb{R}^*$. Montre que la spirale $\rho = \mathrm{e}^{k\theta}$ coupe toutes les demi-droites issues de $O$ sous un angle constant.
4. Réciproquement, on suppose qu'il existe $\alpha \in \,]0,\pi[$ tel que $V(\theta) \equiv \alpha \pmod{2\pi}$ pour tout $\theta$. Montre qu'il existe $k \in \mathbb{R}$ tel que $\rho(\theta) = \rho(0)\,\mathrm{e}^{k\theta}$ pour tout $\theta$, et exprime $k$ en fonction de $\alpha$.

## Indices
1. $\vec u\,' = \vec v$ ; dérive le produit $\rho\vec u$.
2. Dans la base orthonormée directe $(\vec u, \vec v)$, le vecteur vitesse a pour coordonnées $(\rho', \rho)$.
3. Les vecteurs $(\rho', \rho)$ et $(\cos\alpha, \sin\alpha)$ sont positivement colinéaires : traduis-le par un déterminant nul.
4. Tu obtiens une équation différentielle linéaire du premier ordre $\rho' = k\rho$.

## Étape clé
La question 4 : traduire « angle constant » par la relation $\rho'\sin\alpha = \rho\cos\alpha$, valable même là où $\rho'$ s'annulerait, puis diviser par $\sin\alpha \neq 0$.

## Corrigé
**1.** $\vec u\,'(\theta) = (-\sin\theta, \cos\theta) = \vec v(\theta)$. Comme $\overrightarrow{OM}(\theta) = \rho(\theta)\vec u(\theta)$ avec $\rho$ et $\vec u$ dérivables, $\frac{d\overrightarrow{OM}}{d\theta} = \rho'\vec u + \rho\vec u\,' = \rho'\vec u + \rho\vec v$. La base $(\vec u, \vec v)$ étant orthonormée, $\left\|\frac{d\overrightarrow{OM}}{d\theta}\right\|^2 = \rho'^2 + \rho^2 \geq \rho^2 > 0$ : tout point est régulier.

**2.** Notons $N = \sqrt{\rho^2 + \rho'^2} > 0$. Dans la base orthonormée directe $(\vec u, \vec v)$, le vecteur vitesse a pour coordonnées $(\rho', \rho)$, donc
$$
\cos V = \frac{\rho'}{N}, \qquad \sin V = \frac{\rho}{N}.
$$
Si $\rho' \neq 0$, $\cos V \neq 0$ et $\tan V = \frac{\sin V}{\cos V} = \frac{\rho}{\rho'}$.

**3.** Pour $\rho = \mathrm{e}^{k\theta}$, $\rho' = k\mathrm{e}^{k\theta}$, donc $N = \sqrt{1+k^2}\,\mathrm{e}^{k\theta}$ et $\cos V = \frac{k}{\sqrt{1+k^2}}$, $\sin V = \frac{1}{\sqrt{1+k^2}}$ : ces valeurs ne dépendent pas de $\theta$. L'angle $V$ est constant (modulo $2\pi$), avec $\tan V = \frac1k$. La demi-droite issue de $O$ passant par $M(\theta)$ est dirigée par $\vec u(\theta)$ : la spirale la coupe sous l'angle $V$.

**4.** Par hypothèse, $\cos V = \cos\alpha$ et $\sin V = \sin\alpha$, donc $(\rho', \rho) = N(\cos\alpha, \sin\alpha)$. On en déduit $\rho'\sin\alpha - \rho\cos\alpha = N(\cos\alpha\sin\alpha - \sin\alpha\cos\alpha) = 0$. Comme $\alpha \in \,]0,\pi[$, $\sin\alpha \neq 0$ et
$$
\rho' = k\rho \quad \text{avec} \quad k = \frac{\cos\alpha}{\sin\alpha}.
$$
Les solutions sur $\mathbb{R}$ de l'équation différentielle linéaire $y' = ky$ sont les fonctions $\theta \mapsto C\mathrm{e}^{k\theta}$ ([[edo-lineaire-ordre-1]]) ; avec $\theta = 0$, $C = \rho(0)$. Donc $\rho(\theta) = \rho(0)\,\mathrm{e}^{k\theta}$. Si $\alpha = \frac\pi2$, $k = 0$ et la courbe est un cercle de centre $O$ ; sinon c'est une spirale logarithmique.

On remarque que $\alpha \in \,]0,\pi[$ n'est pas une restriction : $\sin V = \rho/N > 0$ impose déjà $V \in \,]0,\pi[$ modulo $2\pi$.

## Erreurs fréquentes
- Écrire $\tan V = \rho'/\rho$ : les coordonnées du vecteur vitesse sont $(\rho', \rho)$ dans cet ordre.
- En question 4, écrire directement $\rho/\rho' = \tan\alpha$ sans vérifier que $\rho'$ ne s'annule pas (et sans traiter $\alpha = \frac\pi2$).
- Oublier de citer le résultat sur l'équation $y' = ky$, ou le démontrer sans la condition initiale.
