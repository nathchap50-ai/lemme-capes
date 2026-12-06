---
id: nombres-irrationnels
titre: "Nombres irrationnels"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[construction-z-q]]"]
ouvre_sur: []
voir_aussi: ["[[lemme-de-gauss]]", "[[types-de-raisonnement]]", "[[histoire-des-mathematiques]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un réel est **irrationnel** s'il n'appartient pas à $\mathbb{Q}$, c'est-à-dire s'il ne s'écrit pas $\frac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$. L'ensemble des irrationnels est $\mathbb{R} \setminus \mathbb{Q}$ ; il est dense dans $\mathbb{R}$ (voir [[densite-dans-r]]).

## Énoncé

1. $\sqrt{2}$ est irrationnel. Plus généralement, pour $n \in \mathbb{N}$, $\sqrt{n}$ est rationnel si et seulement si $n$ est le carré d'un entier.
2. **Racines rationnelles d'un polynôme.** Si $P = \sum_{k=0}^{d} c_k X^k$ est à coefficients entiers, $c_d \neq 0$, et si $\frac{s}{t}$ (forme irréductible, $t \geq 1$) est racine de $P$, alors $s \mid c_0$ et $t \mid c_d$. En particulier une racine rationnelle d'un polynôme unitaire à coefficients entiers est un entier.
3. Si $r \in \mathbb{Q}$ et $x \notin \mathbb{Q}$, alors $r + x \notin \mathbb{Q}$, et si de plus $r \neq 0$, $rx \notin \mathbb{Q}$.
4. $e$ et $\pi$ sont irrationnels ($\pi$ : Lambert, 1761 ; preuve hors programme).

**Preuve de $\sqrt{2} \notin \mathbb{Q}$.** Par l'absurde, $\sqrt{2} = \frac{a}{b}$ avec $a, b \in \mathbb{N}^*$ premiers entre eux. Alors $a^2 = 2b^2$, donc $a^2$ est pair, donc $a$ est pair (contraposée : le carré d'un impair est impair). Avec $a = 2a'$, on obtient $b^2 = 2a'^2$, donc $b$ est pair : $2$ divise $a$ et $b$, contradiction.

## Exemples et contre-exemples

- La somme ou le produit de deux irrationnels peut être rationnel : $\sqrt{2} + (-\sqrt{2}) = 0$, $\sqrt{2} \times \sqrt{2} = 2$.
- $8X^3 - 6X + 1$ n'a pas de racine rationnelle : par le point 2, une telle racine $\frac{s}{t}$ vérifierait $s \mid 1$ et $t \mid 8$, et aucun des nombres $\pm 1, \pm\frac{1}{2}, \pm\frac{1}{4}, \pm\frac{1}{8}$ n'est racine. Donc $\sin\frac{\pi}{18}$, qui en est racine, est irrationnel (épreuve 1 bac+5 2026, partie IV).
- L'épreuve 1 bac+5 2026 propose aussi des preuves géométriques de l'irrationalité de $\sqrt{2}$ et $\sqrt{3}$, et une preuve de celle de $e$ par emboîtement d'intervalles $\left]S_n, S_n + \frac{1}{n!}\right[$ avec $S_n = \sum_{k=0}^{n} \frac{1}{k!}$.

## Erreurs classiques

- Affirmer « $\sqrt{2}$ est irrationnel car son écriture décimale est infinie » : $\frac{1}{3}$ a aussi une écriture décimale illimitée. C'est la non-périodicité qui caractérise les irrationnels.
- Oublier l'hypothèse « fraction irréductible » (ou l'argument de minimalité), sans laquelle on n'obtient pas de contradiction.
- Déduire « $a$ pair » de « $a^2$ pair » sans justification (contraposée, ou [[lemme-de-gauss]] avec $2$ premier).
- Croire que « irrationnel + irrationnel » est irrationnel.

## À l'oral

Bac+5 : leçons 42 (types de raisonnement : l'absurde), 43 (approche historique, découverte des grandeurs incommensurables) et 06 (nombres premiers). Bac+3 : exemple naturel de raisonnement par l'absurde dans l'échange avec le jury.
