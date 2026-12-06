---
id: integrale-segment-demo-1
type: demonstration
titre: "Fonction orthogonale à toutes les fonctions continues"
notions: [integrale-segment]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [integrale-nulle-donc-fonction-nulle]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $a<b$ et $f$ une fonction continue sur $[a,b]$.

1. On suppose que $\int_a^b f(t)g(t)\,\mathrm{d}t=0$ pour toute fonction $g$ continue sur $[a,b]$. Montre que $f$ est nulle sur $[a,b]$.
2. On suppose que $\int_a^b f(t)\,\mathrm{d}t=\int_a^b|f(t)|\,\mathrm{d}t$. Montre que $f$ est positive sur $[a,b]$.

## Indices
1. Pour la question 1, choisis une fonction $g$ bien précise.
2. Avec $g=f$, tu obtiens l'intégrale d'une fonction positive.
3. Pour la question 2, regarde la fonction $|f|-f$ : quel est son signe, quelle est son intégrale ?

## Étape clé
Appliquer la stricte positivité de l'intégrale en vérifiant ses trois hypothèses : $a<b$, fonction continue, fonction positive.

## Corrigé
On utilise la propriété suivante (stricte positivité) : si $h$ est continue et positive sur $[a,b]$ avec $a<b$ et $\int_a^b h=0$, alors $h=0$ sur $[a,b]$.

**1.** La fonction $g=f$ est continue sur $[a,b]$, donc par hypothèse $\int_a^b f(t)^2\,\mathrm{d}t=0$. La fonction $h=f^2$ est continue (produit de fonctions continues) et positive sur $[a,b]$, d'intégrale nulle, avec $a<b$. Par stricte positivité, $f^2=0$ sur $[a,b]$, donc $f=0$ sur $[a,b]$.

**2.** Par linéarité, $\int_a^b\big(|f(t)|-f(t)\big)\,\mathrm{d}t=\int_a^b|f|-\int_a^b f=0$. La fonction $h=|f|-f$ est continue (la valeur absolue d'une fonction continue est continue) et positive, puisque $f(t)\leq|f(t)|$ pour tout $t$. Par stricte positivité, $|f|-f=0$ sur $[a,b]$, c'est-à-dire $f=|f|\geq 0$.

## Erreurs fréquentes
- Écrire « $\int_a^b f^2=0$ donc $f^2=0$ » sans mentionner la continuité et la positivité de $f^2$.
- Prendre $g=1$ : on obtient seulement $\int_a^b f=0$, qui ne suffit pas.
- Dans la question 2, conclure « donc $f=|f|$ » directement à partir de l'égalité des intégrales : deux fonctions de même intégrale ne sont pas égales en général ; c'est le signe de $|f|-f$ qui permet de conclure.
