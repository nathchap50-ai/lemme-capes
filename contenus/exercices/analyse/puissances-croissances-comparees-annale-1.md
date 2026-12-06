---
id: puissances-croissances-comparees-annale-1
type: annale-question
titre: "Dérivée d'une exponentielle de base 2"
notions: [puissances-croissances-comparees]
geste: verifier-hypotheses
difficulte: 1
duree: 15
profils: []
confusions: [derivee-exposant-variable]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+5, première épreuve écrite, problème 1 (vrai-faux), item 6"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
page: 1
---

## Énoncé
On considère $f : x \mapsto 2^x$.

1. Justifie que $f$ est définie et dérivable sur $\mathbb{R}$ et calcule $f'(x)$.
2. Vrai ou faux : « pour tout réel $x$, $f'(x) = x\,2^{x-1}$ ». Justifie en exhibant une valeur de $x$ où les deux expressions diffèrent.
3. Compare $2^x$ et $x^{2}$ quand $x \to +\infty$ : détermine $\lim_{x \to +\infty} \frac{2^x}{x^2}$.

## Indices
1. Reviens à la définition : $2^x = e^{x\ln 2}$.
2. Pour la question 2, essaie $x = 0$.
3. Pour la question 3, écris le quotient sous la forme $\frac{e^{\alpha x}}{x^\beta}$.

## Étape clé
Montrer qu'une égalité de fonctions est fausse demande **un** point où elle échoue : calculer la bonne dérivée ne suffit pas, il faut constater que les deux expressions diffèrent.

## Corrigé
**1.** Par définition, $2^x = e^{x\ln 2}$ pour tout réel $x$. La fonction $x \mapsto x\ln 2$ est dérivable sur $\mathbb{R}$ et $\exp$ aussi ; par composition, $f$ est dérivable sur $\mathbb{R}$ et $f'(x) = (\ln 2)\, e^{x\ln 2} = (\ln 2)\,2^x$.

**2. Faux.** En $x = 0$ : $f'(0) = \ln 2 \neq 0$ (car $2 \neq 1$), alors que $0 \times 2^{-1} = 0$. Les deux fonctions diffèrent en $0$, donc l'égalité « pour tout $x$ » est fausse. (La formule proposée applique la règle $(x^n)' = nx^{n-1}$, réservée à un exposant constant.)

**3.** Pour $x > 0$, $\frac{2^x}{x^2} = \frac{e^{x\ln 2}}{x^2}$ avec $\ln 2 > 0$. Par croissance comparée ($\alpha = \ln 2 > 0$, $\beta = 2 > 0$), $\frac{2^x}{x^2} \to +\infty$.

## Erreurs fréquentes
- Calculer $(\ln 2)\,2^x$ et s'arrêter là, sans montrer que l'expression proposée est différente : le rapport du jury 2026 relève cet oubli dans environ un quart des réponses.
- Choisir une valeur de test où les deux expressions coïncident (il en existe : l'équation $\ln 2 = \frac x2$ a la solution $x = 2\ln 2$).
- Écrire $f'(x) = 2^x$.
