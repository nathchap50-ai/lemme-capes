---
notions: [fonctions-valeurs-complexes]
origine: lemme
relecture: a-relire
---

## Quand $f = u + iv : I \to \mathbb{C}$ est-elle dérivable en $a$ ? {#derivabilite}
Si et seulement si $u = \operatorname{Re} f$ et $v = \operatorname{Im} f$ le sont ; alors $f'(a) = u'(a) + iv'(a)$.

## Dérivée de $t \mapsto e^{\lambda t}$ pour $\lambda \in \mathbb{C}$ {#exp}
$\lambda e^{\lambda t}$. Plus généralement $(e^{\varphi})' = \varphi' e^{\varphi}$ pour $\varphi : I \to \mathbb{C}$ dérivable.

## Le théorème de Rolle vaut-il pour $f : [a,b] \to \mathbb{C}$ ? {#rolle}
Non : $t \mapsto e^{it}$ sur $[0, 2\pi]$ prend la même valeur aux bornes et $|f'| = 1$.

## Quels résultats restent vrais pour $f : I \to \mathbb{C}$ ? {#restent-vrais}
Règles de calcul, Leibniz, « $f' = 0$ sur un intervalle implique $f$ constante », inégalité des accroissements finis, $\left|\int_a^b f\right| \leq \int_a^b |f|$ pour $a \leq b$.

## Idée de la preuve de l'IAF pour une fonction complexe {#iaf-preuve}
Écrire $f(b) - f(a) = re^{i\theta}$ et appliquer l'égalité des accroissements finis à la fonction réelle $\operatorname{Re}(e^{-i\theta}f)$, dont la dérivée est majorée par $|f'|$.

## Calculer $\int e^{ax}\cos(bx)\,\mathrm{d}x$ rapidement {#primitive}
C'est la partie réelle de $\int e^{(a+ib)x}\,\mathrm{d}x$, et une primitive de $e^{(a+ib)x}$ est $\frac{e^{(a+ib)x}}{a+ib}$ (pour $(a,b) \neq (0,0)$).
