---
id: suites-complexes-vf-1
type: vrai-faux
titre: "Partie réelle et module convergents"
notions: [suites-complexes]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [module-converge-donc-suite-complexe-converge]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Soit $(z_n)$ une suite complexe. Si les suites réelles $(\operatorname{Re} z_n)$ et $(|z_n|)$ convergent, alors $(z_n)$ converge.

## Indices
1. Connaître $\operatorname{Re} z_n$ et $|z_n|$ détermine $(\operatorname{Im} z_n)^2$, mais pas le signe de $\operatorname{Im} z_n$.
2. Cherche une suite à partie réelle nulle.

## Étape clé
Voir que $(\operatorname{Im} z_n)^2 = |z_n|^2 - (\operatorname{Re} z_n)^2$ converge, mais que cela ne suffit pas pour $(\operatorname{Im} z_n)$.

## Corrigé
**Faux.** Prenons $z_n = (-1)^n i$. Alors $\operatorname{Re} z_n = 0$ et $|z_n| = 1$ pour tout $n$ : les deux suites réelles sont constantes, donc convergent. Mais $\operatorname{Im} z_n = (-1)^n$ n'a pas de limite, donc $(z_n)$ ne converge pas (une suite complexe converge si et seulement si ses parties réelle et imaginaire convergent).

Remarque : l'affirmation devient vraie si l'on ajoute que $\operatorname{Im} z_n \geq 0$ pour tout $n$. En effet $\operatorname{Im} z_n = \sqrt{|z_n|^2 - (\operatorname{Re} z_n)^2}$, qui converge par continuité de la racine carrée sur $[0, +\infty[$.

## Erreurs fréquentes
- Répondre « vrai » en écrivant $\operatorname{Im} z_n = \sqrt{|z_n|^2 - (\operatorname{Re} z_n)^2}$ sans se soucier du signe.
- Donner un contre-exemple où $(|z_n|)$ ne converge pas : il ne vérifie pas les hypothèses.
