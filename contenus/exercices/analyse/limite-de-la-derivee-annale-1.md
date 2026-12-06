---
id: limite-de-la-derivee-annale-1
type: annale-question
titre: "Dérivabilité et classe de x ↦ x|x|"
notions: [limite-de-la-derivee]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [derivable-donc-c1]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+5, première épreuve écrite, problème 1 (vrai-faux), item 8"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
page: 5
---

## Énoncé
Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x|x|$.

1. Vrai ou faux : « $f$ est dérivable sur $\mathbb{R}$ ». Justifie de deux façons : par le taux d'accroissement en $0$, puis par le théorème de la limite de la dérivée.
2. $f$ est-elle de classe $\mathcal{C}^1$ sur $\mathbb{R}$ ? Deux fois dérivable sur $\mathbb{R}$ ?

## Indices
1. Écris $f$ sans valeur absolue sur $]-\infty, 0[$ et sur $]0, +\infty[$.
2. Le taux d'accroissement en $0$ vaut $|x|$.
3. Pour la question 2, regarde la dérivabilité en $0$ de $f' : x \mapsto 2|x|$.

## Étape clé
Ne pas calculer « $f'(0)$ » avec une formule obtenue seulement pour $x \neq 0$ : la valeur en $0$ demande un argument spécifique (taux d'accroissement ou théorème avec continuité vérifiée).

## Corrigé
**1. Vrai.** Pour $x > 0$, $f(x) = x^2$ ; pour $x < 0$, $f(x) = -x^2$. Ainsi $f$ est dérivable sur les ouverts $]0,+\infty[$ et $]-\infty,0[$, avec $f'(x) = 2x$ si $x > 0$ et $f'(x) = -2x$ si $x < 0$, c'est-à-dire $f'(x) = 2|x|$ pour $x \neq 0$.

*Par le taux d'accroissement.* Pour $x \neq 0$, $\frac{f(x) - f(0)}{x - 0} = |x| \to 0$ : $f$ est dérivable en $0$ et $f'(0) = 0$.

*Par le théorème de la limite de la dérivée.* $f$ est continue sur $\mathbb{R}$ (produit de fonctions continues), dérivable sur $\mathbb{R}^*$, et $f'(x) = 2|x| \to 0$ quand $x \to 0$. Donc $f$ est dérivable en $0$ et $f'(0) = 0$.

Finalement $f$ est dérivable sur $\mathbb{R}$ et $f'(x) = 2|x|$ pour tout réel $x$.

**2.** $f' : x \mapsto 2|x|$ est continue sur $\mathbb{R}$, donc $f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}$. En revanche, $\frac{f'(x) - f'(0)}{x} = \frac{2|x|}{x}$ vaut $2$ pour $x > 0$ et $-2$ pour $x < 0$ : $f'$ n'est pas dérivable en $0$, donc $f$ n'est pas deux fois dérivable sur $\mathbb{R}$ (elle l'est sur $\mathbb{R}^*$).

## Erreurs fréquentes
- Affirmer que $f$ n'est pas dérivable en $0$ « à cause de la valeur absolue » : la valeur absolue n'est pas dérivable en $0$, mais son produit par $x$ l'est.
- Appliquer le théorème sans mentionner la continuité de $f$ en $0$.
- Conclure « dérivable, donc $\mathcal{C}^1$, donc deux fois dérivable » : chaque étape demande une vérification.
