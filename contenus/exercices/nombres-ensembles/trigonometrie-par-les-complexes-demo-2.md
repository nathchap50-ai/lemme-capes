---
id: trigonometrie-par-les-complexes-demo-2
type: demonstration
titre: "sin(π/18) racine d'un polynôme de degré 3"
notions: [trigonometrie-par-les-complexes]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques (bac+5), épreuve d'admissibilité 1 (idée reprise et réécrite)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
---

## Énoncé
1. À l'aide de la formule de Moivre, exprime $\sin 3x$ en fonction de $\sin x$.
2. En déduis que $\sin\frac{\pi}{18}$ est racine du polynôme $8X^3 - 6X + 1$.

## Indices
1. Développe $(\cos x + i\sin x)^3$ et prends la partie imaginaire.
2. Remplace $\cos^2 x$ par $1 - \sin^2 x$.
3. Que vaut $3 \cdot \frac{\pi}{18}$ ?

## Étape clé
Obtenir $\sin 3x = 3\sin x - 4\sin^3 x$, puis l'appliquer en $x = \frac{\pi}{18}$, où $\sin 3x = \sin\frac{\pi}{6} = \frac{1}{2}$.

## Corrigé
1. Par la formule de Moivre, $\cos 3x + i\sin 3x = (\cos x + i\sin x)^3$. Avec $c = \cos x$ et $s = \sin x$,
$$
(c + is)^3 = c^3 + 3ic^2 s - 3cs^2 - is^3 ,
$$
donc $\sin 3x = 3c^2 s - s^3 = 3(1 - s^2)s - s^3 = 3\sin x - 4\sin^3 x$.

2. Posons $s = \sin\frac{\pi}{18}$. Comme $3 \cdot \frac{\pi}{18} = \frac{\pi}{6}$, on a $\frac{1}{2} = 3s - 4s^3$, soit $8s^3 - 6s + 1 = 0$ après multiplication par $2$ et changement de signe. Donc $\sin\frac{\pi}{18}$ est racine de $8X^3 - 6X + 1$.

## Erreurs fréquentes
- Confondre parties réelle et imaginaire : la partie réelle donne $\cos 3x = 4\cos^3 x - 3\cos x$.
- Oublier le signe de $(is)^3 = -is^3$.
