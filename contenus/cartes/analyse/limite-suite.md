---
notions: [limite-suite]
origine: lemme
relecture: a-relire
---

## Définir « $(u_n)$ converge vers le réel $\ell$ » {#definition-convergence}
$\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \geq N,\ |u_n - \ell| \leq \varepsilon$. Le rang $N$ dépend de $\varepsilon$.

## Définir « $(u_n)$ tend vers $+\infty$ » {#definition-infini}
$\forall A \in \mathbb{R},\ \exists N \in \mathbb{N},\ \forall n \geq N,\ u_n \geq A$.

## Définition de terminale de la convergence vers $\ell$ {#definition-lycee}
Tout intervalle ouvert contenant $\ell$ contient tous les termes de la suite à partir d'un certain rang.

## Que décrit « $\exists N,\ \forall \varepsilon > 0,\ \forall n \geq N,\ |u_n - \ell| \leq \varepsilon$ » ? {#quantificateurs-inverses}
Une suite stationnaire : $u_n = \ell$ pour tout $n \geq N$. L'ordre des quantificateurs compte.

## Une suite convergente est-elle bornée ? Et la réciproque ? {#convergente-bornee}
Oui (avec $\varepsilon = 1$, puis on traite à part les termes d'indice $< N$, en nombre fini). Réciproque fausse : $(-1)^n$.

## Si $u_n \to \ell > 0$, que dire du signe de $u_n$ ? {#limite-positive}
$u_n > 0$ à partir d'un certain rang (prendre $\varepsilon = \frac\ell2$). Faux si $\ell = 0$ : $\frac{(-1)^n}{n}$.

## Une suite à signes alternés peut-elle converger ? {#alternee}
Oui, mais seulement vers $0$ : $\frac{(-1)^n}{n} \to 0$.

## « Divergente » veut-il dire « tend vers l'infini » ? {#divergente}
Non : divergente signifie non convergente. $(-1)^n$ diverge sans avoir de limite.
