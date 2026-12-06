---
id: oral-exercice-notion-oral-1
type: oral-exercice
titre: "Oral 1 bac+3 : équation 17x + 40y = 1 et théorème de Bézout"
notions: [oral-exercice-notion, theoreme-bezout, lemme-de-gauss, algorithme-euclide]
geste: expliquer-oral
difficulte: 2
duree: 60
profils: [capes-ext-bac3-2027]
confusions: [propriete-non-demontrable]
origine: lemme
relecture: a-relire
---

## Énoncé

Sujet sur le modèle de l'oral 1 bac+3 (exercice, puis notion mise en jeu avec attendus ; rapport du jury bac+3 2026, p. 63-67). Prépare un exposé de 20 minutes qui présente la résolution de l'exercice et la notion, puis entraîne-toi aux questions de l'échange.

**Exercice.**
1. À l'aide de l'algorithme d'Euclide, montre que $17$ et $40$ sont premiers entre eux et détermine un couple $(u, v) \in \mathbb{Z}^2$ tel que $17u + 40v = 1$.
2. Résous dans $\mathbb{Z}^2$ l'équation $17x + 40y = 1$.
3. Déduis-en un inverse de $17$ modulo $40$, puis résous dans $\mathbb{Z}$ la congruence $17x \equiv 5 \pmod{40}$.

**Notion mise en jeu** : théorème de Bézout. Il est attendu que le candidat sache démontrer le théorème de Bézout et le lemme de Gauss, et expliquer le rôle de chacun dans la résolution de l'exercice.

## Indices
1. Remonte l'algorithme d'Euclide en exprimant chaque reste comme combinaison de $17$ et $40$.
2. Pour la question 2, soustrais l'égalité trouvée à la question 1, puis utilise le lemme de Gauss ; n'oublie pas la vérification réciproque.
3. Pour démontrer Bézout, considère le plus petit élément strictement positif de $\{au + bv \mid (u, v) \in \mathbb{Z}^2\}$.

## Étape clé
Dans la question 2, le passage de $17(x + 7) = 40(3 - y)$ à « $40$ divise $x + 7$ » : c'est exactement le lemme de Gauss, qui s'appuie sur Bézout. L'articulation exercice-notion se joue là.

## Corrigé

**1. Algorithme d'Euclide.**
$40 = 2 \times 17 + 6$ ; $17 = 2 \times 6 + 5$ ; $6 = 1 \times 5 + 1$ ; $5 = 5 \times 1 + 0$. Le dernier reste non nul est $1$, donc $\text{pgcd}(17, 40) = 1$.
En remontant : $1 = 6 - 5 = 6 - (17 - 2 \times 6) = 3 \times 6 - 17 = 3 \times (40 - 2 \times 17) - 17 = 3 \times 40 - 7 \times 17$.
Donc $(u, v) = (-7, 3)$ convient : $17 \times (-7) + 40 \times 3 = -119 + 120 = 1$.

**2. Résolution de $17x + 40y = 1$.**
*Analyse.* Si $(x, y)$ est solution, en soustrayant $17 \times (-7) + 40 \times 3 = 1$ on obtient $17(x + 7) = 40(3 - y)$. Donc $40$ divise $17(x + 7)$ ; comme $40$ et $17$ sont premiers entre eux, le lemme de Gauss donne $40 \mid x + 7$ : il existe $k \in \mathbb{Z}$ tel que $x = -7 + 40k$. En reportant, $17 \times 40k = 40(3 - y)$, d'où $y = 3 - 17k$.
*Synthèse.* Pour tout $k \in \mathbb{Z}$, $17(-7 + 40k) + 40(3 - 17k) = -119 + 120 + 680k - 680k = 1$.
Les solutions sont les couples $(-7 + 40k,\ 3 - 17k)$, $k \in \mathbb{Z}$.

**3. Inverse et congruence.**
De $17 \times (-7) + 40 \times 3 = 1$ on tire $17 \times (-7) \equiv 1 \pmod{40}$, et $-7 \equiv 33 \pmod{40}$ : $33$ est un inverse de $17$ modulo $40$ (vérification : $17 \times 33 = 561 = 14 \times 40 + 1$).
Si $17x \equiv 5 \pmod{40}$, en multipliant par $33$ : $x \equiv 165 \equiv 5 \pmod{40}$. Réciproquement, si $x \equiv 5 \pmod{40}$, $17x \equiv 85 \equiv 5 \pmod{40}$. Les solutions sont les entiers $x = 5 + 40k$, $k \in \mathbb{Z}$.

**Exposé de la notion (à intégrer à la présentation).**

*Théorème de Bézout.* Soient $a, b \in \mathbb{Z}$ non tous deux nuls. $a$ et $b$ sont premiers entre eux si et seulement s'il existe $(u, v) \in \mathbb{Z}^2$ tel que $au + bv = 1$. Plus généralement, il existe $(u, v)$ tel que $au + bv = \text{pgcd}(a, b)$.

*Démonstration.* Soit $I = \{au + bv \mid (u, v) \in \mathbb{Z}^2\}$. $I$ contient $a^2 + b^2 > 0$, donc $I \cap \mathbb{N}^*$ est une partie non vide de $\mathbb{N}$ ; elle admet un plus petit élément $d = au_0 + bv_0$. Division euclidienne de $a$ par $d$ : $a = dq + r$ avec $0 \leq r < d$ ; alors $r = a(1 - qu_0) + b(-qv_0) \in I$, et $r < d$ impose $r = 0$ par minimalité de $d$. Donc $d \mid a$, et de même $d \mid b$. Tout diviseur commun de $a$ et $b$ divise $au_0 + bv_0 = d$. Ainsi $d = \text{pgcd}(a, b)$. Si $\text{pgcd}(a, b) = 1$, on obtient $au_0 + bv_0 = 1$. Réciproquement, si $au + bv = 1$, tout diviseur commun positif de $a$ et $b$ divise $1$, donc vaut $1$.

*Lemme de Gauss.* Si $a \mid bc$ et $\text{pgcd}(a, b) = 1$, alors $a \mid c$. Preuve : $au + bv = 1$ donne $c = acu + bcv$ ; $a$ divise $acu$ et $bcv$, donc $c$.

*Articulation avec l'exercice.* L'algorithme d'Euclide calcule le PGCD **et** fournit des coefficients de Bézout ([[algorithme-euclide]]) ; le lemme de Gauss ([[lemme-de-gauss]]) donne toutes les solutions de l'équation diophantienne ([[equations-diophantiennes]]) ; Bézout caractérise les éléments inversibles de $\mathbb{Z}/n\mathbb{Z}$ : $a$ est inversible modulo $n$ si et seulement si $\text{pgcd}(a, n) = 1$ ([[anneaux-z-nz]]).

## Questions du jury
1. Pourquoi l'ensemble $I \cap \mathbb{N}^*$ admet-il un plus petit élément ? Quelle propriété de $\mathbb{N}$ utilisez-vous ?
2. Le couple de Bézout est-il unique ? Décrivez tous les couples $(u, v)$ tels que $17u + 40v = 1$.
3. Que pouvez-vous dire de l'ensemble $I$ ? Faites le lien avec les sous-groupes de $\mathbb{Z}$.
4. L'équation $6x + 15y = 4$ a-t-elle des solutions entières ? Donnez une condition nécessaire et suffisante pour que $ax + by = c$ en ait.
5. Le lemme de Gauss reste-t-il vrai sans l'hypothèse $\text{pgcd}(a, b) = 1$ ? Donnez un contre-exemple.
6. Pourquoi l'algorithme d'Euclide termine-t-il ? Justifiez qu'il calcule bien le PGCD.
7. Comment en déduit-on le lemme d'Euclide sur les nombres premiers ? À quoi sert-il ?
8. Écrivez l'algorithme d'Euclide étendu en Python.
9. Pour quels entiers $n$ l'anneau $\mathbb{Z}/n\mathbb{Z}$ est-il un corps ?
10. Comment présenteriez-vous le théorème de Bézout à des élèves de terminale (option mathématiques expertes) ?

## Erreurs fréquentes
- Oublier la synthèse dans la question 2, ou la réciproque dans la question 3.
- Dire « $40$ divise $17(x + 7)$, donc $40$ divise $x + 7$ » sans citer le lemme de Gauss ni l'hypothèse de primalité relative.
- Démontrer Bézout en supposant l'existence du PGCD comme plus grand diviseur sans justifier que $d$ coïncide avec lui.
- Confondre le sens direct de Bézout (existence de $u, v$) et sa réciproque (qui donne la primalité relative), ou croire que $au + bv = d$ implique $d = \text{pgcd}(a, b)$ pour tout $d$.
- Erreurs de signe en remontant l'algorithme d'Euclide, non détectées faute de vérification finale.
