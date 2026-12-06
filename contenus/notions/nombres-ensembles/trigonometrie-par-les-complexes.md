---
id: trigonometrie-par-les-complexes
titre: "Trigonométrie par les complexes : linéarisation et factorisation"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[exponentielle-complexe]]"]
ouvre_sur: []
voir_aussi: ["[[fonctions-trigonometriques]]", "[[primitives-usuelles]]", "[[formule-du-binome]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Les outils sont les formules d'Euler et de Moivre (voir [[exponentielle-complexe]]) et la [[formule-du-binome]].

1. **Linéarisation** (transformer $\cos^p x \sin^q x$ en combinaison linéaire de $\cos(kx)$ et $\sin(kx)$) : on écrit $\cos x = \frac{e^{ix} + e^{-ix}}{2}$, $\sin x = \frac{e^{ix} - e^{-ix}}{2i}$, on développe, puis on regroupe les termes $e^{ikx}$ et $e^{-ikx}$.
2. **Opération inverse** (exprimer $\cos(nx)$ ou $\sin(nx)$ en fonction de $\cos x$ et $\sin x$) : on prend la partie réelle ou imaginaire de $(\cos x + i\sin x)^n$ développée par la formule du binôme.
3. **Factorisation par l'angle moitié** : pour $p, q$ réels,
   $$
   e^{ip} + e^{iq} = 2\cos\left(\tfrac{p-q}{2}\right) e^{i\frac{p+q}{2}}, \qquad e^{ip} - e^{iq} = 2i\sin\left(\tfrac{p-q}{2}\right) e^{i\frac{p+q}{2}},
   $$
   d'où, en prenant parties réelle et imaginaire, $\cos p + \cos q = 2\cos\frac{p+q}{2}\cos\frac{p-q}{2}$ et les formules analogues.
4. **Sommes trigonométriques** : pour $n \in \mathbb{N}$ et $x \in \mathbb{R} \setminus 2\pi\mathbb{Z}$,
   $$
   \sum_{k=0}^{n} \cos(kx) = \frac{\cos\left(\frac{nx}{2}\right)\sin\left(\frac{(n+1)x}{2}\right)}{\sin\left(\frac{x}{2}\right)},
   $$
   obtenue comme partie réelle de la somme géométrique $\sum_{k=0}^{n} e^{ikx}$, factorisée par l'angle moitié. Pour $x \in 2\pi\mathbb{Z}$, la somme vaut $n + 1$.

## Exemples et contre-exemples

- $\cos^3 x = \frac{1}{8}\left(e^{ix} + e^{-ix}\right)^3 = \frac{1}{8}\left(2\cos 3x + 6\cos x\right) = \frac{\cos 3x + 3\cos x}{4}$, d'où une primitive $\frac{\sin 3x}{12} + \frac{3\sin x}{4}$ (voir [[primitives-usuelles]]).
- $\cos 3x + i\sin 3x = (\cos x + i\sin x)^3$ donne $\cos 3x = 4\cos^3 x - 3\cos x$ et $\sin 3x = 3\sin x - 4\sin^3 x$ (formule utilisée dans l'épreuve 1 bac+5 2026 pour montrer que $\sin\frac{\pi}{18}$ est racine de $8X^3 - 6X + 1$).
- $\sin^2 x = \frac{1 - \cos 2x}{2}$.

## Erreurs classiques

- Oublier le facteur $2i$ dans la formule d'Euler du sinus, ce qui fausse les signes lors de la linéarisation de puissances de $\sin x$.
- Appliquer la formule de la somme géométrique quand la raison $e^{ix}$ vaut $1$ (cas $x \in 2\pi\mathbb{Z}$).
- Confondre $\cos^2 x$ et $\cos(x^2)$, ou $\cos(2x)$ et $2\cos x$.
- Prendre la partie réelle d'un produit comme produit des parties réelles.

## À l'oral

Bac+5 : leçons 11 (trigonométrie), 09 (écritures d'un nombre complexe) et 38 (calculs d'intégrales, via la linéarisation).
