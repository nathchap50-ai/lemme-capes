---
id: fonctions-python-vf-1
type: vrai-faux
titre: "Un pas trop petit pour le taux d'accroissement"
notions: [fonctions-python]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [egalite-flottants]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
On considère les fonctions suivantes.

```python
def f(x):
    return x ** 2 - 3 * x + 1

def taux(f, a, h):
    return (f(a + h) - f(a)) / h
```

On sait que $f'(1) = -1$ et que `taux(f, 1, 0.001)` vaut environ $-0{,}999$. Vrai ou faux : `taux(f, 1, 1e-20)` donne une valeur encore plus proche de $-1$.

## Indices
1. Les flottants ont environ 16 chiffres significatifs.
2. Que vaut `1 + 1e-20` en flottant ?

## Étape clé
En flottant, `1 + 1e-20` est arrondi à `1.0`.

## Corrigé
**Faux.** Avec environ 16 chiffres significatifs, `1 + 1e-20` est arrondi à `1.0`. Donc `f(a + h) - f(a)` vaut exactement 0 et `taux(f, 1, 1e-20)` renvoie `0.0`, très loin de $-1$.

Mathématiquement, $\frac{f(1 + h) - f(1)}{h} = h - 1$ tend vers $-1$ quand $h \to 0$. Mais en calcul approché, un pas trop petit fait perdre tous les chiffres significatifs de la différence $f(a + h) - f(a)$. Un pas de l'ordre de $10^{-6}$ à $10^{-8}$ est raisonnable ici.

## Erreurs fréquentes
- Transposer sans précaution la limite mathématique au calcul en flottants.
- Penser que l'erreur ne peut venir que de la formule, jamais de l'arrondi.
