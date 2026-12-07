---
id: courbes-polaires-vf-1
type: vrai-faux
titre: "ρ tend vers l'infini : y a-t-il toujours une asymptote ?"
notions: [courbes-polaires]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\rho$ continue sur $]0, \theta_1[$ et $\mathcal{C}$ la courbe d'équation polaire $\rho = \rho(\theta)$.

Assertion : « si $\lvert\rho(\theta)\rvert \to +\infty$ quand $\theta \to 0^+$, alors $\mathcal{C}$ admet une asymptote quand $\theta \to 0^+$ ». Vrai ou faux ? Justifie.

## Indices
1. Compare avec la spirale hyperbolique $\rho = \frac1\theta$ de la fiche : que vaut $Y(\theta) = \rho(\theta)\sin\theta$ ?
2. Essaie $\rho = \frac{1}{\theta^2}$.
3. Pour montrer qu'aucune droite n'est asymptote, distingue les droites horizontales des autres.

## Étape clé
La direction asymptotique est celle de $\vec u(0) = \vec\imath$ ; une asymptote ne pourrait être qu'horizontale, et il faudrait que $y(\theta) = \rho(\theta)\sin\theta$ ait une limite finie. Pour $\rho = \frac{1}{\theta^2}$, $y(\theta) \sim \frac1\theta \to +\infty$.

## Corrigé
**Faux.** Soit $\rho(\theta) = \dfrac{1}{\theta^2}$ sur $\left]0, \frac\pi2\right[$. Alors $\rho(\theta) \to +\infty$ quand $\theta \to 0^+$, et
$$
x(\theta) = \frac{\cos\theta}{\theta^2} \to +\infty, \qquad y(\theta) = \frac{\sin\theta}{\theta^2} \to +\infty, \qquad \frac{y(\theta)}{x(\theta)} = \tan\theta \to 0 .
$$
**Aucune droite n'est asymptote.** Soit $D$ une droite d'équation $ax + by = c$, avec $(a,b) \neq (0,0)$. La distance de $M(\theta)$ à $D$ vaut $\dfrac{\lvert ax(\theta) + by(\theta) - c\rvert}{\sqrt{a^2+b^2}}$.

- Si $a \neq 0$ : $ax + by = x(\theta)\,(a + b\tan\theta)$, et $a + b\tan\theta \to a \neq 0$, donc $\lvert ax + by\rvert \to +\infty$.
- Si $a = 0$ : $D$ est horizontale, d'équation $y = \frac cb$, et $\lvert y(\theta) - \frac cb\rvert \to +\infty$.

Dans les deux cas, la distance tend vers $+\infty$ et non vers $0$. La courbe a une **branche parabolique** de direction $(Ox)$ : elle s'éloigne dans la direction de $\vec\imath$ tout en s'écartant indéfiniment de toute droite horizontale.

**Ce qui est vrai.** Si, de plus, $Y(\theta) = \rho(\theta)\sin(\theta - \theta_0)$ a une limite finie $\ell$ (ici avec $\theta_0 = 0$), la droite $Y = \ell$ est asymptote. Pour $\rho = \frac1\theta$, $Y = \frac{\sin\theta}{\theta} \to 1$ : asymptote $y = 1$. Pour $\rho = \frac{1}{\theta^2}$, $Y = \frac{\sin\theta}{\theta^2} \to +\infty$.

## Erreurs fréquentes
- Confondre direction asymptotique et asymptote : la première existe dès que $\lvert\rho\rvert \to +\infty$ en $\theta_0$, la seconde demande une limite finie de $Y$.
- Ne tester que les droites horizontales sans justifier que les autres sont exclues.
- Conclure que $y \to +\infty$ empêche toute asymptote sans regarder les droites non horizontales.
