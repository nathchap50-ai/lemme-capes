---
id: longueur-arc-critique-1
type: critique
titre: "Une cardioïde de longueur nulle"
notions: [longueur-arc, courbes-polaires]
geste: verifier-hypotheses
difficulte: 1
duree: 12
profils: [capes-ext-bac3-2027]
confusions: [longueur-sans-valeur-absolue]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $a > 0$. Un candidat calcule la longueur de la cardioïde d'équation polaire $\rho = a(1+\cos\theta)$, $\theta \in [0, 2\pi]$, et obtient un résultat absurde. Trouve la ligne fautive, explique l'erreur et donne la longueur correcte.

## Raisonnement
1. $\rho$ est de classe $C^1$ sur $[0,2\pi]$ et $\rho'(\theta) = -a\sin\theta$.
2. $\rho^2 + \rho'^2 = a^2(1 + 2\cos\theta + \cos^2\theta + \sin^2\theta) = 2a^2(1+\cos\theta)$.
3. Comme $1 + \cos\theta = 2\cos^2\frac\theta2$, on a $\rho^2 + \rho'^2 = 4a^2\cos^2\frac\theta2$.
4. Donc $\sqrt{\rho^2 + \rho'^2} = 2a\cos\frac\theta2$.
5. $L = \displaystyle\int_0^{2\pi} 2a\cos\frac\theta2\,d\theta = \left[4a\sin\frac\theta2\right]_0^{2\pi} = 0$.
6. La cardioïde a donc une longueur nulle.

## Indices
1. Une longueur nulle signifierait que la courbe est réduite à un point : il y a donc une erreur.
2. Que vaut $\sqrt{u^2}$ pour un réel $u$ quelconque ?
3. Quel est le signe de $\cos\frac\theta2$ pour $\theta \in \,]\pi, 2\pi]$ ?

## Étape clé
$\sqrt{u^2} = |u|$, et $\cos\frac\theta2 < 0$ pour $\theta \in \,]\pi, 2\pi]$.

## Corrigé
Les lignes 1 à 3 sont justes. **La ligne 4 est fausse** : $\sqrt{4a^2\cos^2\frac\theta2} = 2a\left|\cos\frac\theta2\right|$. Or pour $\theta \in [0,2\pi]$, $\frac\theta2 \in [0,\pi]$ et $\cos\frac\theta2$ est positif sur $[0,\pi]$, négatif sur $]\pi, 2\pi]$. La ligne 5 intègre alors une fonction qui change de signe, et les deux moitiés se compensent.

**Calcul correct.** On découpe en $\pi$ (ou on utilise la symétrie par rapport à $(Ox)$, $\rho$ étant paire) :
$$
L = \int_0^{\pi} 2a\cos\frac\theta2\,d\theta + \int_\pi^{2\pi} \left(-2a\cos\frac\theta2\right)d\theta = \left[4a\sin\frac\theta2\right]_0^\pi - \left[4a\sin\frac\theta2\right]_\pi^{2\pi} = 4a + 4a = 8a.
$$

**Contrôle de vraisemblance.** La cardioïde passe par $(2a, 0)$ et $O$, à distance $2a$ : l'arc de $\theta = 0$ à $\theta = \pi$ mesure $4a \geq 2a$, ce qui est cohérent.

## Erreurs fréquentes
- Désigner la ligne 5 : le calcul de l'intégrale y est juste, c'est l'intégrande qui est faux.
- Corriger en prenant $\int_0^{2\pi}\left|2a\cos\frac\theta2\right|d\theta$ sans dire comment on enlève la valeur absolue.
- Ne pas remarquer qu'un résultat nul est impossible pour une longueur de courbe non réduite à un point.
