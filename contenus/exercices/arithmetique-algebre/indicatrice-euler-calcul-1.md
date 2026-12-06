---
id: indicatrice-euler-calcul-1
type: calcul
titre: "Les deux derniers chiffres de 3 puissance 2026"
notions: [indicatrice-euler]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [exposant-donne-ordre]
reponse: '29'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine les deux derniers chiffres de l'écriture décimale de $3^{2026}$.

## Indices
1. Les deux derniers chiffres de $N$ sont donnés par le reste de $N$ modulo $100$.
2. Calcule $\varphi(100)$ et vérifie l'hypothèse du théorème d'Euler.
3. Tu peux aussi chercher directement une petite puissance de $3$ congrue à $1$ modulo $100$ : calcule $3^{10}$ puis $3^{20}$.

## Étape clé
Réduire l'exposant modulo un exposant $k$ tel que $3^k \equiv 1 \pmod{100}$ : $\varphi(100) = 40$ convient, $20$ aussi.

## Corrigé
$\operatorname{pgcd}(3, 100) = 1$ et $\varphi(100) = 100 \times \frac12 \times \frac45 = 40$, donc $3^{40} \equiv 1 \pmod{100}$ (théorème d'Euler). Comme $2026 = 40 \times 50 + 26$,
$$
3^{2026} \equiv 3^{26} \pmod{100}.
$$
Calculons : $3^5 = 243 \equiv 43$, $3^{10} \equiv 43^2 = 1849 \equiv 49$, $3^{20} \equiv 49^2 = 2401 \equiv 1 \pmod{100}$. Donc $3^{26} = 3^{20} \times 3^6 \equiv 3^6 = 729 \equiv 29 \pmod{100}$.

Les deux derniers chiffres de $3^{2026}$ sont $2$ et $9$ : le nombre se termine par $29$.

On remarque que l'ordre de $3$ modulo $100$ est $20$, diviseur strict de $\varphi(100) = 40$.

## Erreurs fréquentes
- Oublier de vérifier $\operatorname{pgcd}(3, 100) = 1$.
- Croire que $\varphi(100)$ est le plus petit exposant $k$ tel que $3^k \equiv 1$.
