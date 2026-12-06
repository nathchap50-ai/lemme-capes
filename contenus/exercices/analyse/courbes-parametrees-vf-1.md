---
id: courbes-parametrees-vf-1
type: vrai-faux
titre: "Point stationnaire et tangente"
notions: [courbes-parametrees]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Justifie.

« Si $f : t \mapsto (x(t), y(t))$ est un arc de classe $C^\infty$ et si $f'(t_0) = \vec 0$, alors la courbe n'admet pas de tangente au point $M(t_0)$. »

## Indices
1. Cherche un exemple simple avec des coordonnées polynomiales en $t$, stationnaire en $t = 0$.
2. Essaie $f(t) = (t^2, t^3)$ et étudie la pente de la sécante $(OM(t))$.

## Étape clé
Revenir à la définition de la tangente comme limite des sécantes $(M(t_0)M(t))$, qui ne fait pas intervenir $f'(t_0)$.

## Corrigé
**Faux.** Soit $f(t) = (t^2, t^3)$, de classe $C^\infty$ sur $\mathbb{R}$. On a $f'(t) = (2t, 3t^2)$, donc $f'(0) = \vec 0$ : le point $O = M(0)$ est stationnaire.

Pour $t \neq 0$, le vecteur $\frac{1}{t^2}\overrightarrow{OM(t)} = (1, t)$ dirige la sécante $(OM(t))$ et tend vers $(1, 0)$ quand $t \to 0$. Les sécantes ont donc pour position limite l'axe des abscisses : la courbe admet une tangente en $O$, la droite $y = 0$.

Avec la méthode générale : $f''(0) = (2, 0) \neq \vec 0$ donc $p = 2$ ; $f'''(0) = (0, 6)$ n'est pas colinéaire à $f''(0)$ donc $q = 3$. La tangente est dirigée par $f''(0)$, et le point est un rebroussement de première espèce.

## Erreurs fréquentes
- Confondre « le vecteur dérivé est nul » et « la tangente n'existe pas » : $f'(t_0)$ ne fait que **diriger** la tangente quand il est non nul.
- Proposer un arc dont toutes les dérivées sont nulles en $t_0$ (comme une fonction constante sur un voisinage) : on ne peut alors rien dire, ce n'est pas un bon contre-exemple.
- Diviser $\overrightarrow{OM(t)}$ par $t$ au lieu de $t^2$ : on obtient $(t, t^2) \to \vec 0$, qui ne donne aucune direction.
