---
id: fonctions-valeurs-complexes-calcul-1
type: calcul
titre: "Intégrale de exp × cos par les complexes"
notions: [fonctions-valeurs-complexes]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '-\frac{e^{\pi}+1}{2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule $I = \displaystyle\int_0^{\pi} e^{x}\cos x \,\mathrm{d}x$ en passant par l'exponentielle complexe. Déduis-en, sans calcul supplémentaire, $J = \displaystyle\int_0^{\pi} e^{x}\sin x \,\mathrm{d}x$.

## Indices
1. $e^x\cos x = \operatorname{Re}\left(e^{(1+i)x}\right)$ et $e^x\sin x = \operatorname{Im}\left(e^{(1+i)x}\right)$.
2. Une primitive de $x \mapsto e^{(1+i)x}$ est $x \mapsto \frac{e^{(1+i)x}}{1+i}$.
3. $\frac{1}{1+i} = \frac{1-i}{2}$ et $e^{i\pi} = -1$.

## Étape clé
Justifier l'échange entre partie réelle et intégrale : par définition, l'intégrale d'une fonction complexe est $\int \operatorname{Re} f + i \int \operatorname{Im} f$.

## Corrigé
Posons $K = \int_0^{\pi} e^{(1+i)x}\,\mathrm{d}x$. Par définition de l'intégrale d'une fonction à valeurs complexes, $K = I + iJ$.

La fonction $F(x) = \frac{e^{(1+i)x}}{1+i}$ est dérivable de dérivée $e^{(1+i)x}$ (dérivée de $e^{\lambda x}$ avec $\lambda = 1 + i$). Donc
$$
K = F(\pi) - F(0) = \frac{e^{\pi}e^{i\pi} - 1}{1+i} = \frac{-(e^{\pi} + 1)}{1+i} = -(e^{\pi}+1)\,\frac{1-i}{2} = -\frac{e^{\pi}+1}{2} + i\,\frac{e^{\pi}+1}{2}.
$$
En identifiant parties réelle et imaginaire ($I$ et $J$ sont réels) :
$$
I = -\frac{e^{\pi}+1}{2}, \qquad J = \frac{e^{\pi}+1}{2}.
$$
*Contrôle.* Une primitive de $e^x\cos x$ est $\frac{e^x(\cos x + \sin x)}{2}$ (on le vérifie en dérivant), qui donne $\frac{e^{\pi}(-1)}{2} - \frac12$. Le signe négatif de $I$ est cohérent : sur $[\frac{\pi}{2}, \pi]$, le cosinus est négatif et $e^x$ y est plus grand.

## Erreurs fréquentes
- Oublier de multiplier par le conjugué : $\frac{1}{1+i} \neq 1 - i$.
- Écrire $e^{i\pi} = 1$.
- Prendre la partie réelle de $\frac{e^{(1+i)x}}{1+i}$ en gardant seulement $\frac{e^x\cos x}{1+i}$ : il faut d'abord écrire le quotient sous forme algébrique.
