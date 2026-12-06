---
id: complexes-module-conjugue-demo-1
type: demonstration
titre: "Démontrer l'inégalité triangulaire dans C"
notions: [complexes-module-conjugue]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [module-somme]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $z, z' \in \mathbb{C}$.

1. Montre que $|z + z'|^2 = |z|^2 + |z'|^2 + 2\,\mathrm{Re}(z\bar{z'})$.
2. En déduire que $|z + z'| \leq |z| + |z'|$.
3. Montre que, si $z' \neq 0$, il y a égalité si et seulement s'il existe $\lambda \in \mathbb{R}_+$ tel que $z = \lambda z'$.

## Indices
1. Écris $|z + z'|^2 = (z + z')\overline{(z + z')}$ et développe.
2. Utilise $\mathrm{Re}(w) \leq |w|$ et $|z\bar{z'}| = |z|\,|z'|$.
3. Pour le cas d'égalité, regarde quand $\mathrm{Re}(w) = |w|$, avec $w = z\bar{z'}$.

## Étape clé
L'égalité $\mathrm{Re}(w) = |w|$ équivaut à $w \in \mathbb{R}_+$ ; il reste à traduire $z\bar{z'} \in \mathbb{R}_+$ en $z = \lambda z'$.

## Corrigé
**1.** $|z + z'|^2 = (z + z')(\bar{z} + \bar{z'}) = z\bar{z} + z'\bar{z'} + z\bar{z'} + \bar{z}z'$. Or $\bar{z}z' = \overline{z\bar{z'}}$, donc $z\bar{z'} + \overline{z\bar{z'}} = 2\,\mathrm{Re}(z\bar{z'})$. D'où l'égalité.

**2.** Pour tout complexe $w = a + ib$, $\mathrm{Re}(w) = a \leq |a| \leq \sqrt{a^2 + b^2} = |w|$. Avec $w = z\bar{z'}$, $|w| = |z|\,|z'|$, donc
$$
|z + z'|^2 \leq |z|^2 + |z'|^2 + 2|z|\,|z'| = (|z| + |z'|)^2 .
$$
Les deux nombres $|z + z'|$ et $|z| + |z'|$ sont positifs, d'où $|z + z'| \leq |z| + |z'|$.

**3.** Supposons $z' \neq 0$. D'après 1 et 2, il y a égalité si et seulement si $\mathrm{Re}(w) = |w|$ avec $w = z\bar{z'}$. En écrivant $w = a + ib$, cela équivaut à $a \geq 0$ et $a^2 = a^2 + b^2$, c'est-à-dire $w \in \mathbb{R}_+$.

Si $w = z\bar{z'} = \mu \geq 0$, alors en multipliant par $z'$ : $z|z'|^2 = \mu z'$, donc $z = \lambda z'$ avec $\lambda = \frac{\mu}{|z'|^2} \geq 0$. Réciproquement, si $z = \lambda z'$ avec $\lambda \geq 0$, alors $z\bar{z'} = \lambda |z'|^2 \in \mathbb{R}_+$.

## Erreurs fréquentes
- Développer $|z + z'|^2$ en $(z + z')^2$.
- Passer à la racine carrée sans rappeler que les deux membres sont positifs.
- Oublier le cas $z' = 0$ dans l'énoncé du cas d'égalité.
