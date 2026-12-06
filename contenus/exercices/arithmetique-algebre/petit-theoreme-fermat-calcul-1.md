---
id: petit-theoreme-fermat-calcul-1
type: calcul
titre: "Une grande puissance modulo 13"
notions: [petit-theoreme-fermat]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [exposant-reduit-modulo-n]
reponse: '10'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine le reste de la division euclidienne de $2^{2026}$ par $13$.

## Indices
1. Vérifie les hypothèses du petit théorème de Fermat.
2. Divise $2026$ par $12$.
3. Calcule $2^{10}$ modulo $13$.

## Étape clé
Réduire l'exposant modulo $p - 1 = 12$ (et non modulo $13$).

## Corrigé
$13$ est premier et ne divise pas $2$, donc $2^{12} \equiv 1 \pmod{13}$. On a $2026 = 12 \times 168 + 10$, d'où
$$
2^{2026} = (2^{12})^{168} \times 2^{10} \equiv 2^{10} = 1024 \pmod{13}.
$$
Or $1024 = 13 \times 78 + 10$. Le reste est $10$.

## Erreurs fréquentes
- Réduire $2026$ modulo $13$.
- Oublier de citer les hypothèses : $13$ premier, $13 \nmid 2$.
