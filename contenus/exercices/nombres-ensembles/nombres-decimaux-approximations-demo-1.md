---
id: nombres-decimaux-approximations-demo-1
type: demonstration
titre: "Critère de décimalité d'un rationnel"
notions: [nombres-decimaux-approximations]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [critere-decimal-non-irreductible]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\frac{p}{q}$ une fraction irréductible, avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$. Montre que $\frac{p}{q}$ est décimal si et seulement si $q$ s'écrit $2^a 5^b$ avec $a, b \in \mathbb{N}$.

## Indices
1. Sens réciproque : multiplie numérateur et dénominateur pour obtenir une puissance de $10$ au dénominateur.
2. Sens direct : si $\frac{p}{q} = \frac{k}{10^n}$, alors $p \times 10^n = kq$.
3. Utilise $\mathrm{PGCD}(p, q) = 1$ et l'unicité de la décomposition en facteurs premiers : où peut aller un facteur premier de $q$ ?

## Étape clé
Comparer les facteurs premiers des deux membres de $p \times 10^n = kq$ : un facteur premier de $q$ autre que $2$ et $5$ devrait diviser $p$.

## Corrigé
**Sens réciproque.** Si $q = 2^a 5^b$, posons $n = \max(a, b)$. Alors $10^n = q \times 2^{n - a} 5^{n - b}$, et
$$
\frac{p}{q} = \frac{p \times 2^{n - a} 5^{n - b}}{10^n} \in \mathbb{D}.
$$

**Sens direct.** Supposons $\frac{p}{q} = \frac{k}{10^n}$ avec $k \in \mathbb{Z}$, $n \in \mathbb{N}$. Alors $p \times 10^n = kq$. Soit $\ell$ un nombre premier qui divise $q$. Il figure dans la décomposition en facteurs premiers de $kq$, donc, par unicité de cette décomposition, dans celle de $p \times 10^n = p \times 2^n 5^n$ : $\ell = 2$, $\ell = 5$, ou $\ell$ divise $p$. Le dernier cas est exclu, puisque $\ell$ diviserait $p$ et $q$, premiers entre eux. Les seuls facteurs premiers de $q$ sont donc $2$ et $5$ : $q = 2^a 5^b$.

*Variante*, une fois connu le [[lemme-de-gauss]] : $q \mid p \times 10^n$ et $q \wedge p = 1$ donnent $q \mid 10^n$.

**L'irréductibilité est indispensable** : $\frac{3}{6}$ est décimal alors que $6$ a le facteur premier $3$.

## Erreurs fréquentes
- Oublier l'hypothèse d'irréductibilité dans le sens direct.
- Affirmer « $q$ divise $10^n$ » sans citer le lemme de Gauss.
