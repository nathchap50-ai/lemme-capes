---
id: series-absolument-convergentes-calcul-1
type: calcul
titre: "Une somme trigonométrique par les complexes"
notions: [series-absolument-convergentes]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\frac{4-2\cos\theta}{5-4\cos\theta}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\theta\in\mathbb{R}$. Justifie la convergence de la série $\sum_{n\geq0}\dfrac{\cos(n\theta)}{2^n}$ et calcule sa somme.

## Indices
1. Majore la valeur absolue du terme général.
2. Écris $\cos(n\theta)=\operatorname{Re}\left(e^{in\theta}\right)$ et reconnais une série géométrique complexe.
3. Pour prendre la partie réelle de $\frac{2}{2-e^{i\theta}}$, multiplie par le conjugué du dénominateur.

## Étape clé
Justifier que la partie réelle de la somme est la somme des parties réelles : cela vient de la convergence de la série complexe et de la continuité de $z\mapsto\operatorname{Re}(z)$.

## Corrigé
**Convergence.** $\left|\frac{\cos(n\theta)}{2^n}\right|\leq\frac{1}{2^n}$ et $\sum\frac1{2^n}$ converge : la série converge absolument, donc converge.

**Calcul.** Posons $q=\frac{e^{i\theta}}{2}$ ; $|q|=\frac12<1$, donc $\sum q^n$ converge et $\sum_{n=0}^{+\infty}q^n=\frac{1}{1-q}=\frac{2}{2-e^{i\theta}}$. Les sommes partielles vérifient $\sum_{k=0}^{n}\frac{\cos(k\theta)}{2^k}=\operatorname{Re}\left(\sum_{k=0}^{n}q^k\right)$ ; par continuité de la partie réelle,

$$
\sum_{n=0}^{+\infty}\frac{\cos(n\theta)}{2^n}=\operatorname{Re}\left(\frac{2}{2-e^{i\theta}}\right).
$$

Avec $2-e^{i\theta}=(2-\cos\theta)-i\sin\theta$ :

$$
\frac{2}{2-e^{i\theta}}=\frac{2\big((2-\cos\theta)+i\sin\theta\big)}{(2-\cos\theta)^2+\sin^2\theta}=\frac{2\big((2-\cos\theta)+i\sin\theta\big)}{5-4\cos\theta}.
$$

Donc

$$
\sum_{n=0}^{+\infty}\frac{\cos(n\theta)}{2^n}=\frac{4-2\cos\theta}{5-4\cos\theta}.
$$

**Vérifications.** Pour $\theta=0$ : $\frac{2}{1}=2=\sum\frac{1}{2^n}$. Pour $\theta=\pi$ : $\frac{6}{9}=\frac23=\sum\left(-\frac12\right)^n$.

## Erreurs fréquentes
- Développer $(2-\cos\theta)^2+\sin^2\theta$ de travers : on obtient $4-4\cos\theta+\cos^2\theta+\sin^2\theta=5-4\cos\theta$.
- Prendre la partie réelle du numérateur et du dénominateur séparément.
- Oublier de vérifier $|q|<1$.
