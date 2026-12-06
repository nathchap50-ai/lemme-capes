---
id: developpements-serie-entiere-annale-1
type: annale-question
titre: "Le développement de l'exponentielle et la somme d'une série d'intégrales"
notions: [developpements-serie-entiere]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: [rayon-ensemble-de-convergence]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques (bac+3), session 2026, première épreuve écrite, exercice 2 (une suite d'intégrales), questions 1 et 3b (réécrites et prolongées)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19731/download
page: 2
---

## Énoncé
1. Rappelle le développement en série entière de la fonction exponentielle, en précisant son rayon de convergence.
2. Démontre ce développement à l'aide de la formule de Taylor avec reste intégral.
3. En déduis les valeurs de $\displaystyle\sum_{n=0}^{+\infty} \frac{1}{n!}$ et de $\displaystyle\sum_{n=0}^{+\infty} \frac{1}{(n+1)!}$.
4. Une suite $(I_n)_{n \in \mathbb{N}}$ vérifie, pour tout $n$, $\dfrac{1}{(n+1)!} \leq I_n \leq \dfrac{1}{n!}$. Montre que la série $\sum I_n$ converge et trouve un réel $\alpha$ tel que $\alpha - 1 \leq \displaystyle\sum_{n=0}^{+\infty} I_n \leq \alpha$.

## Indices
1. Le rayon se calcule par la règle de d'Alembert sur les coefficients $\frac{1}{n!}$ ; c'est un nombre.
2. Écris $e^x - \sum_{k=0}^n \frac{x^k}{k!} = \int_0^x \frac{(x-t)^n}{n!} e^t\,\mathrm{d}t$ et majore $e^t$ par $e^{|x|}$.
3. Pour la question 3, change d'indice dans la seconde somme.
4. Pour la question 4, compare des séries à termes positifs, puis somme les inégalités une fois la convergence établie.

## Étape clé
Majorer le reste intégral par $e^{|x|} \frac{|x|^{n+1}}{(n+1)!}$ **pour $x$ de signe quelconque**, puis justifier que ce majorant tend vers $0$.

## Corrigé
**1.** Pour tout réel $x$, $e^x = \displaystyle\sum_{n=0}^{+\infty} \frac{x^n}{n!}$. Le rayon de convergence est $R = +\infty$ : le quotient des coefficients $\frac{1/(n+1)!}{1/n!} = \frac{1}{n+1}$ tend vers $0$.

**2.** $\exp$ est de classe $C^\infty$ sur $\mathbb{R}$ et égale à toutes ses dérivées. Soit $x \in \mathbb{R}$ et $n \in \mathbb{N}$. La formule de Taylor avec reste intégral entre $0$ et $x$ s'écrit
$$
e^x = \sum_{k=0}^{n} \frac{x^k}{k!} + \int_0^x \frac{(x-t)^n}{n!} e^t\,\mathrm{d}t.
$$
Pour $t$ entre $0$ et $x$, $0 < e^t \leq e^{|x|}$ et $|x - t| \leq |x|$. Donc
$$
\left| e^x - \sum_{k=0}^{n} \frac{x^k}{k!} \right| \leq e^{|x|} \left| \int_0^x \frac{|x-t|^n}{n!}\,\mathrm{d}t \right| = e^{|x|} \frac{|x|^{n+1}}{(n+1)!}.
$$
Or $\frac{|x|^{n+1}}{(n+1)!} \to 0$ : c'est le terme général de la série $\sum \frac{|x|^m}{m!}$, convergente par la règle de d'Alembert (quotient $\frac{|x|}{m+1} \to 0$). Les sommes partielles convergent donc vers $e^x$.

**3.** En $x = 1$ : $\sum_{n=0}^{+\infty} \frac{1}{n!} = e$. Avec $m = n + 1$ : $\sum_{n=0}^{+\infty} \frac{1}{(n+1)!} = \sum_{m=1}^{+\infty} \frac{1}{m!} = e - \frac{1}{0!} = e - 1$.

**4.** Les $I_n$ sont positifs (minorés par $\frac{1}{(n+1)!} > 0$) et majorés par $\frac{1}{n!}$, terme général d'une série convergente : par comparaison de séries à termes positifs, $\sum I_n$ converge. Les trois séries convergeant, on peut sommer l'encadrement :
$$
e - 1 = \sum_{n=0}^{+\infty} \frac{1}{(n+1)!} \leq \sum_{n=0}^{+\infty} I_n \leq \sum_{n=0}^{+\infty} \frac{1}{n!} = e.
$$
Le réel $\alpha = e$ convient.

## Barème
Question 1 : formule et rayon (un nombre, $+\infty$), les deux sont attendus. Question 2 : reste intégral, majoration valable pour $x < 0$, limite justifiée. Question 4 : le signe des termes doit être mentionné.

## Erreurs fréquentes
- Donner le rayon sous forme d'intervalle, ou annoncer un rayon égal à $1$ : le rapport du jury 2026 relève ces deux erreurs.
- Confondre développement limité et développement en série entière (écrire un $o(x^n)$).
- Majorer $e^t$ par $e^x$ quand $x < 0$.
- Comparer les séries sans mentionner la positivité, ou manipuler des sommes infinies avant d'avoir établi leur convergence.
