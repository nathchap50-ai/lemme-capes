---
id: fonction-exponentielle-vf-1
type: vrai-faux
titre: "La relation fonctionnelle caractérise-t-elle exp ?"
notions: [fonction-exponentielle]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Justifie.

« Si $f$ est une fonction dérivable sur $\mathbb{R}$, telle que $f(0) = 1$ et $f(a+b) = f(a)f(b)$ pour tous réels $a$ et $b$, alors $f = \exp$. »

## Indices
1. Cherche une autre fonction « de type puissance » qui transforme les sommes en produits.
2. Pense à $x \mapsto 2^x = e^{x\ln 2}$.
3. Que vaut la dérivée en $0$ d'une telle fonction ? C'est le seul paramètre libre.

## Étape clé
Comprendre que la relation fonctionnelle fixe la forme $x \mapsto e^{kx}$ mais pas la constante $k = f'(0)$.

## Corrigé
**Faux.** Soit $f : x \mapsto 2^x = e^{x \ln 2}$. Elle est dérivable sur $\mathbb{R}$, $f(0) = e^0 = 1$, et $f(a+b) = e^{(a+b)\ln 2} = e^{a\ln 2}e^{b \ln 2} = f(a)f(b)$. Pourtant $f(1) = 2 \neq e = \exp(1)$, donc $f \neq \exp$.

**Ce qui est vrai.** Si $f$ est dérivable, vérifie la relation et $f(0) = 1$, on dérive $b \mapsto f(a+b) = f(a)f(b)$ en $b = 0$ : $f'(a) = f(a)f'(0)$. Donc $f' = kf$ avec $k = f'(0)$, et $f(x) = e^{kx}$. On a $f = \exp$ si et seulement si $f'(0) = 1$.

## Erreurs fréquentes
- Vérifier seulement que $\exp$ satisfait la relation : cela montre que l'hypothèse est compatible avec $f = \exp$, pas qu'elle l'impose.
- Dériver la relation, obtenir $f' = f'(0)\,f$, puis supposer sans raison que $f'(0) = 1$.
- La fonction constante égale à $1$ est aussi un contre-exemple valable ($k = 0$) ; ne pas le rejeter sous prétexte qu'il est « trop simple ».
