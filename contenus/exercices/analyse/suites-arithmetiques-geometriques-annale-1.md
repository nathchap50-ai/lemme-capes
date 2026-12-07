---
id: suites-arithmetiques-geometriques-annale-1
type: annale-question
titre: "Inégalité de Bernoulli et limite de q puissance n"
notions: [comparaison-gendarmes, suites-arithmetiques-geometriques]
utilise: [limite-suite]
geste: rediger-preuve
difficulte: 2
duree: 30
profils: []
confusions: [geometrique-toujours-limite]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques 2026, voie bac+5, deuxième épreuve écrite, partie C (le flocon de Koch), question 19"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19856/download
page: 8
---

## Énoncé
*Question inspirée du sujet cité en source, réécrite.*

1. Démontre que pour tout réel $a \geq 0$ et tout entier $n \in \mathbb{N}$, $(1+a)^n \geq 1 + na$.
2. En déduire que $\left(\frac43\right)^n$ tend vers $+\infty$.
3. Un élève affirme : « une suite géométrique a toujours une limite, finie ou infinie ». A-t-il raison ?
4. Rédige, comme dans un cahier d'élève de terminale, l'énoncé et la démonstration du résultat suivant : pour $q \in \,]-1,1[$, la suite $(q^n)$ converge vers $0$. Tu peux admettre le résultat de la question 2 pour toute raison $q > 1$.

## Indices
1. Pour la question 1, raisonne par récurrence sur $n$ et pense au signe de $1 + a$.
2. Pour la question 2, écris $\frac43 = 1 + \frac13$ et utilise une minoration par une suite qui tend vers $+\infty$.
3. Pour la question 3, essaie $q = -1$.
4. Pour la question 4, passe par $|q|$ et par l'inverse $\frac{1}{|q|}$ ; traite $q = 0$ à part.

## Étape clé
Question 4 : se ramener à une raison strictement supérieure à $1$ en posant $Q = \frac{1}{|q|}$, ce qui exige $q \neq 0$.

## Corrigé
**1.** Soit $a \geq 0$. Pour $n \in \mathbb{N}$, notons $P(n)$ : « $(1+a)^n \geq 1 + na$ ».

- $P(0)$ : $(1+a)^0 = 1 \geq 1$.
- Supposons $P(n)$. Comme $1 + a > 0$, on peut multiplier l'inégalité par $1+a$ sans changer son sens : $(1+a)^{n+1} \geq (1+na)(1+a) = 1 + (n+1)a + na^2 \geq 1 + (n+1)a$, car $na^2 \geq 0$. Donc $P(n+1)$.
- Par récurrence, $P(n)$ est vraie pour tout $n\in\mathbb{N}$.

**2.** Avec $a = \frac13$ : pour tout $n$, $\left(\frac43\right)^n \geq 1 + \frac{n}{3}$. Comme $1 + \frac n3 \to +\infty$, le théorème de comparaison donne $\left(\frac43\right)^n \to +\infty$.

**3.** Non. Pour $q = -1$ et $u_0 = 1$, la suite vaut $1, -1, 1, -1, \dots$ Si elle convergeait vers $\ell$, on aurait $|u_{n+1} - u_n| \to 0$ ; or $|u_{n+1} - u_n| = 2$ pour tout $n$. Elle ne tend pas vers $+\infty$ (ses termes d'indice impair valent $-1$) ni vers $-\infty$ (ceux d'indice pair valent $1$). Plus généralement, pour $q \leq -1$ et $u_0 \neq 0$, une suite géométrique de raison $q$ n'a pas de limite.

**4.** *Propriété.* Si $-1 < q < 1$, alors $\lim\limits_{n \to +\infty} q^n = 0$.

*Démonstration.* Si $q = 0$, $q^n = 0$ pour tout $n \geq 1$, et la limite est $0$. Sinon, $0 < |q| < 1$, donc $Q = \frac{1}{|q|} > 1$ et, d'après le résultat admis, $Q^n \to +\infty$. Alors $|q^n| = |q|^n = \frac{1}{Q^n} \to 0$ (l'inverse d'une suite qui tend vers $+\infty$ tend vers $0$). Comme $-|q^n| \leq q^n \leq |q^n|$, le théorème des gendarmes donne $q^n \to 0$.

## Erreurs fréquentes
- Multiplier les inégalités dans l'hérédité sans mentionner que $1 + a > 0$ (remarque générale des rapports de jury sur la manipulation des inégalités).
- Répondre « oui » à la question 3 en pensant seulement aux raisons positives.
- Oublier le cas $q = 0$, pour lequel $\frac{1}{|q|}$ n'existe pas.
- Écrire « $\lim q^n = 0$ car $q < 1$ » : faux pour $q \leq -1$.
