---
id: construction-z-q-vf-1
type: vrai-faux
titre: "Le signe d'un rationnel ne dépend pas de l'écriture"
notions: [construction-z-q]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [representant-non-verifie]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Sur $\mathbb{Q} = (\mathbb{Z} \times \mathbb{Z}^*)/\sim$, on veut définir « $\frac{p}{q} \geq 0$ » par « $pq \geq 0$ ». Vrai ou faux : cette définition ne dépend pas du représentant choisi.

## Indices
1. Prends $(p, q) \sim (p', q')$, c'est-à-dire $pq' = p'q$. Compare les signes de $pq$ et $p'q'$.
2. Multiplie $pq$ par $q'^2 > 0$.
3. Utilise $pq' = p'q$ pour faire apparaître $p'q'$.

## Étape clé
Établir $pq \cdot q'^2 = p'q' \cdot q^2$, puis utiliser $q^2 > 0$ et $q'^2 > 0$.

## Corrigé
**Vrai.** Soient $(p, q) \sim (p', q')$, avec $q, q' \neq 0$. Alors
$$
pq \cdot q'^2 = (pq')(qq') = (p'q)(qq') = p'q' \cdot q^2 .
$$
Comme $q^2 > 0$ et $q'^2 > 0$, les entiers $pq$ et $p'q'$ ont le même signe : $pq \geq 0 \iff p'q' \geq 0$. La définition est bien indépendante du représentant.

Exemple : $\frac{-1}{-2}$ et $\frac{1}{2}$ représentent le même rationnel, et $(-1)(-2) = 2 \geq 0$ comme $1 \times 2 \geq 0$.

## Erreurs fréquentes
- Définir « $\frac{p}{q} \geq 0$ » par « $p \geq 0$ » : cela dépend du représentant ($\frac{-1}{-2}$).
- Affirmer l'indépendance sans calcul, en invoquant « les règles des signes ».
