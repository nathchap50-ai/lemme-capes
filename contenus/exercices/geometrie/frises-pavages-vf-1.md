---
id: frises-pavages-vf-1
type: vrai-faux
titre: "Une frise invariante par un quart de tour ?"
notions: [frises-pavages]
geste: verifier-hypotheses
difficulte: 3
duree: 12
profils: [capes-ext-bac5-2027]
confusions: [frise-rotation-quelconque]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Une frise $\mathcal{F}$ est invariante par les translations $t_{k\vec u}$, $k\in\mathbb{Z}$, et ce sont les seules translations qui la conservent. Vrai ou faux : $\mathcal{F}$ peut être invariante par une rotation $r$ d'angle $\frac\pi2$.

## Indices
1. Si $r$ et $t_{\vec u}$ conservent $\mathcal{F}$, que dire de $r\circ t_{\vec u}\circ r^{-1}$ ?
2. Calcule cette composée.

## Étape clé
$r\circ t_{\vec u}\circ r^{-1}=t_{\vec r(\vec u)}$, où $\vec r$ est la partie linéaire de $r$.

## Corrigé
**Faux.** Supposons que $r$ conserve $\mathcal{F}$. Alors $r^{-1}$ aussi, et $g=r\circ t_{\vec u}\circ r^{-1}$ conserve $\mathcal{F}$. Pour tout point $M$, en posant $N=r^{-1}(M)$ :
$$
\overrightarrow{M\,g(M)}=\overrightarrow{r(N)\,r(N+\vec u)}=\vec r(\vec u),
$$
donc $g$ est la translation de vecteur $\vec r(\vec u)$. Par hypothèse, $\vec r(\vec u)=k\vec u$ pour un entier $k$. Or $\vec r(\vec u)$ est non nul et orthogonal à $\vec u$, donc non colinéaire à $\vec u$ : contradiction.

Le même argument montre qu'une rotation conservant une frise a un angle $0$ ou $\pi$.

## Erreurs fréquentes
- Se contenter d'un dessin de frise qui « n'a pas » de quart de tour : il faut un argument valable pour toutes les frises.
- Oublier que la conjuguée d'une translation par une isométrie est une translation.
