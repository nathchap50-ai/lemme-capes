---
id: suites-complexes-calcul-1
type: calcul
titre: "Une somme de cosinus par le détour complexe"
notions: [suites-complexes]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '\frac{4-2\cos\theta}{5-4\cos\theta}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\theta \in \mathbb{R}$. Pour $n \in \mathbb{N}$, on pose
$$
S_n = \sum_{k=0}^{n} \frac{\cos(k\theta)}{2^k}.
$$
Montre que $(S_n)$ converge et calcule sa limite en fonction de $\cos\theta$.

## Indices
1. Écris $\cos(k\theta)$ comme la partie réelle de $e^{ik\theta}$.
2. Tu obtiens la partie réelle d'une somme géométrique de raison $q = \frac{e^{i\theta}}{2}$.
3. Pour la partie réelle de $\frac{1}{1-q}$, multiplie par la quantité conjuguée du dénominateur.

## Étape clé
Justifier le passage à la limite : $|q| = \frac{1}{2} < 1$, donc $q^{n+1} \to 0$, puis la partie réelle d'une suite complexe convergente converge vers la partie réelle de la limite.

## Corrigé
Posons $q = \frac{e^{i\theta}}{2}$. Comme $\cos(k\theta) = \operatorname{Re}(e^{ik\theta})$ et $\frac{1}{2^k}$ est réel,
$$
S_n = \operatorname{Re}\left(\sum_{k=0}^{n} q^k\right) = \operatorname{Re}\left(\frac{1 - q^{n+1}}{1 - q}\right),
$$
la formule étant valable car $q \neq 1$ (puisque $|q| = \frac{1}{2}$).

Comme $|q^{n+1}| = \frac{1}{2^{n+1}} \to 0$, on a $q^{n+1} \to 0$, donc $\frac{1 - q^{n+1}}{1-q} \to \frac{1}{1-q}$. La partie réelle d'une suite complexe convergente converge vers la partie réelle de la limite, donc
$$
S_n \longrightarrow \operatorname{Re}\left(\frac{1}{1-q}\right) = \operatorname{Re}\left(\frac{2}{2 - e^{i\theta}}\right).
$$
Calculons : $2 - e^{i\theta} = (2 - \cos\theta) - i\sin\theta$, donc
$$
\frac{2}{2 - e^{i\theta}} = \frac{2\big((2 - \cos\theta) + i \sin\theta\big)}{(2-\cos\theta)^2 + \sin^2\theta} = \frac{2\big((2 - \cos\theta) + i \sin\theta\big)}{5 - 4\cos\theta},
$$
car $(2 - \cos\theta)^2 + \sin^2\theta = 4 - 4\cos\theta + \cos^2\theta + \sin^2\theta = 5 - 4\cos\theta$, qui est $\geq 1 > 0$.

Conclusion :
$$
\lim_{n\to+\infty} S_n = \frac{4 - 2\cos\theta}{5 - 4\cos\theta}.
$$

**Vérifications.** Pour $\theta = 0$, on trouve $\frac{2}{1} = 2 = \sum_{k\geq 0} \frac{1}{2^k}$. Pour $\theta = \pi$, on trouve $\frac{6}{9} = \frac{2}{3} = \frac{1}{1 + 1/2}$.

## Erreurs fréquentes
- Écrire $\operatorname{Re}\left(\frac{1}{1-q}\right) = \frac{1}{\operatorname{Re}(1-q)}$ : la partie réelle d'un quotient n'est pas le quotient des parties réelles.
- Oublier de justifier $q \neq 1$ avant d'appliquer la formule de la somme géométrique.
- Se tromper dans $|2 - e^{i\theta}|^2$ : il vaut $5 - 4\cos\theta$, pas $4 - \cos^2\theta$.
