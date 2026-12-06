---
id: integration-par-parties-calcul-1
type: calcul
titre: "Double intégration par parties"
notions: [integration-par-parties]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\frac{\mathrm{e}^{\pi}+1}{2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule $J=\displaystyle\int_0^\pi\mathrm{e}^t\sin t\,\mathrm{d}t$.

## Indices
1. Intègre l'exponentielle et dérive le sinus.
2. Une seconde intégration par parties, avec le même choix (exponentielle intégrée), fait réapparaître $J$.
3. Tu obtiens une équation du type $J=A-J$.

## Étape clé
Garder le même rôle à l'exponentielle dans les deux intégrations par parties ; sinon la seconde annule la première.

## Corrigé
Les fonctions $t\mapsto\mathrm{e}^t$, $\sin$ et $\cos$ sont de classe $C^1$ sur $[0,\pi]$.

Première intégration par parties, avec $u'(t)=\mathrm{e}^t$, $u(t)=\mathrm{e}^t$, $v=\sin$ :

$$
J=\big[\mathrm{e}^t\sin t\big]_0^\pi-\int_0^\pi\mathrm{e}^t\cos t\,\mathrm{d}t=0-\int_0^\pi\mathrm{e}^t\cos t\,\mathrm{d}t .
$$

Seconde, avec $u(t)=\mathrm{e}^t$ et $v=\cos$ :

$$
\int_0^\pi\mathrm{e}^t\cos t\,\mathrm{d}t=\big[\mathrm{e}^t\cos t\big]_0^\pi+\int_0^\pi\mathrm{e}^t\sin t\,\mathrm{d}t=(-\mathrm{e}^\pi-1)+J .
$$

Donc $J=\mathrm{e}^\pi+1-J$, et

$$
J=\frac{\mathrm{e}^\pi+1}2\approx12{,}07 .
$$

Contrôle : $t\mapsto\frac{\mathrm{e}^t(\sin t-\cos t)}2$ a pour dérivée $\frac{\mathrm{e}^t(\sin t-\cos t)+\mathrm{e}^t(\cos t+\sin t)}2=\mathrm{e}^t\sin t$, et vaut $\frac{\mathrm{e}^\pi}2$ en $\pi$, $-\frac12$ en $0$. Autre méthode : $J$ est la partie imaginaire de $\int_0^\pi\mathrm{e}^{(1+\mathrm{i})t}\,\mathrm{d}t=\frac{\mathrm{e}^{(1+\mathrm{i})\pi}-1}{1+\mathrm{i}}=\frac{-\mathrm{e}^\pi-1}{1+\mathrm{i}}=\frac{(\mathrm{e}^\pi+1)(\mathrm{i}-1)}{2}$.

## Erreurs fréquentes
- Dans la seconde intégration, intégrer $\cos$ et dériver l'exponentielle : on retrouve l'identité $J=J$.
- Erreur de signe sur $\big[\mathrm{e}^t\cos t\big]_0^\pi=-\mathrm{e}^\pi-1$.
