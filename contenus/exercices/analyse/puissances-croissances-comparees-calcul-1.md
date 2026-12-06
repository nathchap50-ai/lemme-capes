---
id: puissances-croissances-comparees-calcul-1
type: calcul
titre: "Une forme indéterminée 1 puissance infini"
notions: [puissances-croissances-comparees]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [un-puissance-infini]
reponse: 'e^2'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule $\displaystyle \lim_{x \to +\infty} \left(\frac{x+1}{x-1}\right)^x$.

## Indices
1. La base tend vers $1$ et l'exposant vers $+\infty$ : c'est une forme indéterminée. Passe à la forme exponentielle.
2. Écris $\frac{x+1}{x-1} = 1 + \frac{2}{x-1}$.
3. Utilise $\frac{\ln(1+h)}{h} \to 1$ quand $h \to 0$.

## Étape clé
Réécrire $x\ln\left(1 + \frac{2}{x-1}\right)$ comme un produit dont un facteur est $\frac{\ln(1+h)}{h}$ et l'autre a une limite finie.

## Corrigé
Pour $x > 1$, $\frac{x+1}{x-1} > 0$, donc
$$
\left(\frac{x+1}{x-1}\right)^x = \exp\left(x\ln\left(1 + \frac{2}{x-1}\right)\right).
$$
Posons $h = \frac{2}{x-1}$, qui tend vers $0$ quand $x \to +\infty$. Alors
$$
x\ln\left(1 + \frac{2}{x-1}\right) = \frac{2x}{x-1} \cdot \frac{\ln(1+h)}{h}.
$$
Or $\frac{2x}{x-1} \to 2$ et $\frac{\ln(1+h)}{h} \to 1$ (nombre dérivé de $\ln$ en $1$). Le produit tend vers $2$, et par continuité de $\exp$ en $2$, la limite cherchée vaut $e^2$.

## Erreurs fréquentes
- Conclure « $1^{+\infty} = 1$ ».
- Écrire $\ln\left(\frac{x+1}{x-1}\right) \to 0$ puis « $x \times 0 = 0$ » : c'est une forme $\infty \times 0$.
- Oublier de préciser $x > 1$ pour que la base soit strictement positive.
