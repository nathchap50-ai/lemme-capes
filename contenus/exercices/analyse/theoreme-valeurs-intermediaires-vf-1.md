---
id: theoreme-valeurs-intermediaires-vf-1
type: vrai-faux
titre: "Valeurs intermédiaires et continuité"
notions: [theoreme-valeurs-intermediaires]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [valeurs-intermediaires-donc-continue]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : [0,1] \to \mathbb{R}$ une fonction telle que, pour tous $a < b$ dans $[0,1]$, $f$ prend sur $[a,b]$ toutes les valeurs comprises entre $f(a)$ et $f(b)$.

Vrai ou faux : $f$ est continue sur $[0,1]$.

## Indices
1. C'est la réciproque du théorème des valeurs intermédiaires. Cherche une fonction qui oscille beaucoup près d'un point.
2. Pense à $x \mapsto \sin \frac1x$ sur $]0,1]$ : quelles valeurs prend-elle sur $]0,\varepsilon[$ ?
3. Pose $f(0) = 0$ et vérifie la propriété pour un intervalle $[0,b]$, puis montre la discontinuité en $0$ avec une suite.

## Étape clé
Vérifier la propriété des valeurs intermédiaires sur les intervalles $[0,b]$ qui contiennent le point de discontinuité : pour tout $b > 0$, $f$ prend toutes les valeurs de $[-1,1]$ sur $]0,b]$.

## Corrigé
**Faux.** Soit $f$ définie par $f(x) = \sin\frac1x$ pour $x \in \,]0,1]$ et $f(0) = 0$.

*$f$ vérifie l'hypothèse.* Soient $0 \leq a < b \leq 1$.
- Si $a > 0$, $f$ est continue sur $[a,b]$ (composée de fonctions continues) et le théorème des valeurs intermédiaires conclut.
- Si $a = 0$ : pour tout entier $n$ assez grand pour que $\frac{1}{2n\pi} < b$, l'intervalle $\left[\frac{1}{2n\pi + 3\pi/2}, \frac{1}{2n\pi + \pi/2}\right]$ est inclus dans $]0,b]$, et $f$ y est continue avec des valeurs $-1$ et $1$ aux bornes (car $\sin(2n\pi + \frac{3\pi}{2}) = -1$ et $\sin(2n\pi + \frac{\pi}{2}) = 1$). Par le théorème des valeurs intermédiaires, $f$ prend sur $]0,b]$ toutes les valeurs de $[-1,1]$. Or $f(0) = 0$ et $f(b) \in [-1,1]$, donc toute valeur comprise entre $f(0)$ et $f(b)$ est dans $[-1,1]$ et est atteinte sur $[0,b]$.

*$f$ n'est pas continue en $0$.* La suite $x_n = \frac{1}{\pi/2 + 2n\pi}$ ($n \geq 1$) tend vers $0$, et $f(x_n) = 1$ pour tout $n$, donc $f(x_n) \not\to f(0) = 0$. Par la caractérisation séquentielle de la continuité, $f$ n'est pas continue en $0$.

La propriété des valeurs intermédiaires est donc strictement plus faible que la continuité.

## Erreurs fréquentes
- Répondre « vrai » en confondant le théorème et sa réciproque.
- Donner la fonction $\sin\frac1x$ sans définir $f(0)$, ou sans vérifier la propriété sur les intervalles qui contiennent $0$.
- Proposer une fonction en escalier : elle ne vérifie pas la propriété (elle saute des valeurs).
