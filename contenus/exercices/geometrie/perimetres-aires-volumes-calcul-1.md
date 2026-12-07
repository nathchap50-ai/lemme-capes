---
id: perimetres-aires-volumes-calcul-1
type: calcul
titre: "Boule inscrite dans un cube, volume de la boule par Cavalieri"
notions: [perimetres-aires-volumes]
utilise: [solides-espace]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '\frac{\pi}{6}\ ;\ \frac{2}{3}\pi R^3'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Une boule est inscrite dans un cube d'arête $6$ (elle est tangente aux six faces). Calcule le rapport $\frac{\text{volume de la boule}}{\text{volume du cube}}$.
2. La formule $\frac43\pi R^3$ utilisée ci-dessus se justifie sans calcul intégral. On pose une demi-boule de rayon $R$ sur sa face plane, et, à côté, un cylindre de rayon $R$ et de hauteur $R$ dont on a retiré le cône de même base, de sommet le centre de la base inférieure. Calcule l'aire de la section de chacun des deux solides par le plan horizontal de hauteur $z \in [0, R]$, puis, en admettant le principe de Cavalieri (deux solides dont les sections à même hauteur ont même aire ont même volume), déduis-en le volume de la demi-boule.

## Indices
1. Quel est le rayon de la boule ?
2. Le résultat ne dépend pas de l'arête : pourquoi ?
3. La section de la demi-boule est un disque de rayon $\sqrt{R^2 - z^2}$ ; celle du second solide est une couronne. Quel est le rayon du disque retiré par le cône à la hauteur $z$ ?

## Étape clé
Le diamètre de la boule est égal à l'arête du cube, donc $R=3$.

## Corrigé
**1.** La boule touche deux faces opposées du cube, distantes de $6$ : son diamètre vaut $6$ et son rayon $R=3$. Alors
$$
V_{\text{boule}}=\frac43\pi\times 3^3=36\pi,\qquad V_{\text{cube}}=6^3=216,\qquad\frac{V_{\text{boule}}}{V_{\text{cube}}}=\frac{36\pi}{216}=\frac{\pi}{6}\approx 0{,}52.
$$
Le rapport ne dépend pas de l'arête : avec une arête $a$, il vaut $\frac{\frac43\pi(a/2)^3}{a^3}=\frac\pi6$, car les deux volumes sont multipliés par $k^3$ dans un agrandissement de rapport $k$.

**2.** À la hauteur $z$, la section de la demi-boule est un disque de rayon $\sqrt{R^2 - z^2}$, d'aire $\pi(R^2 - z^2)$. Le cône a son sommet en bas et sa base (rayon $R$) en haut : par Thalès, sa section à la hauteur $z$ est un disque de rayon $z$. La section du cylindre évidé est donc une couronne d'aire $\pi R^2 - \pi z^2$. Les aires sont égales pour tout $z$, donc les deux solides ont même volume :
$$
V_{\text{demi-boule}} = \pi R^2 \times R - \frac13\pi R^2 \times R = \frac23\pi R^3, \qquad V_{\text{boule}} = \frac43\pi R^3.
$$
C'est l'argument d'Archimède, qui en tirait aussi que la boule occupe les $\frac23$ du cylindre circonscrit.

## Erreurs fréquentes
- Prendre $R=6$ (l'arête) au lieu du rayon.
- Utiliser l'aire de la sphère $4\pi R^2$ au lieu du volume de la boule.
