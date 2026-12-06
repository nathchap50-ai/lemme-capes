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
3. Utilise $\mathrm{PGCD}(p, q) = 1$ et le lemme de Gauss.

## Étape clé
Déduire de $q \mid p \times 10^n$ et $p \wedge q = 1$ que $q \mid 10^n$ (lemme de Gauss).

## Corrigé
**Sens réciproque.** Si $q = 2^a 5^b$, posons $n = \max(a, b)$. Alors $10^n = q \times 2^{n - a} 5^{n - b}$, et
$$
\frac{p}{q} = \frac{p \times 2^{n - a} 5^{n - b}}{10^n} \in \mathbb{D}.
$$

**Sens direct.** Supposons $\frac{p}{q} = \frac{k}{10^n}$ avec $k \in \mathbb{Z}$, $n \in \mathbb{N}$. Alors $p \times 10^n = kq$, donc $q$ divise $p \times 10^n$. Comme $q$ est premier avec $p$, le lemme de Gauss donne $q \mid 10^n = 2^n 5^n$. Par unicité de la décomposition en facteurs premiers, les seuls facteurs premiers possibles de $q$ sont $2$ et $5$ : $q = 2^a 5^b$.

**L'irréductibilité est indispensable** : $\frac{3}{6}$ est décimal alors que $6$ a le facteur premier $3$.

## Erreurs fréquentes
- Oublier l'hypothèse d'irréductibilité dans le sens direct.
- Affirmer « $q$ divise $10^n$ » sans citer le lemme de Gauss.
