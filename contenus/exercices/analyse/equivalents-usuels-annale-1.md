---
id: equivalents-usuels-annale-1
type: annale-question
titre: "Équivalent de la série harmonique et conséquence"
notions: [equivalents-usuels, relations-comparaison]
geste: appliquer
difficulte: 2
duree: 25
profils: []
confusions: [composer-un-equivalent]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+3, première épreuve écrite, exercice 2, questions 5 et 7"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19731/download
page: 4
---

## Énoncé
Pour $n \geq 1$, on note $H_n = \sum_{k=1}^{n} \frac1k$ et $u_n = H_n - \ln n$. On considère une suite $(I_n)_{n \geq 1}$ de réels strictement positifs dont on sait que $I_n \sim \dfrac{1}{n!\,H_n}$.

1. Montre que, pour tout $n \geq 1$, $u_n = \dfrac1n + \displaystyle\sum_{k=1}^{n-1}\left(\frac1k - \int_k^{k+1}\frac{\mathrm{d}t}{t}\right)$.
2. En déduire que $(u_n)$ est décroissante et à valeurs positives, puis qu'elle converge. On note $\gamma$ sa limite.
3. Montre que $H_n \sim \ln n$, puis que $I_n \sim \dfrac{1}{n!\,\ln n}$.
4. A-t-on $e^{H_n} \sim n$ ? Justifie.

## Indices
1. $\sum_{k=1}^{n-1} \int_k^{k+1} \frac{\mathrm{d}t}{t} = \int_1^n \frac{\mathrm{d}t}{t}$ (relation de Chasles).
2. Pour $t \in [k, k+1]$, compare $\frac1t$ à $\frac1k$ et à $\frac1{k+1}$.
3. Écris $\frac{H_n}{\ln n} = 1 + \frac{u_n}{\ln n}$.
4. Calcule $\frac{e^{H_n}}{n} = e^{u_n}$.

## Étape clé
Question 4 : $H_n \sim \ln n$ mais $H_n - \ln n \to \gamma \neq 0$, donc les exponentielles ne sont pas équivalentes. On ne compose pas un équivalent par $\exp$.

## Corrigé
**1.** Par la relation de Chasles, $\sum_{k=1}^{n-1}\int_k^{k+1}\frac{\mathrm{d}t}{t} = \int_1^n \frac{\mathrm{d}t}{t} = \ln n$, et $\sum_{k=1}^{n-1}\frac1k = H_n - \frac1n$. Le membre de droite vaut donc $\frac1n + H_n - \frac1n - \ln n = u_n$ (pour $n = 1$, les sommes sont vides et $u_1 = 1$).

**2.** Pour $k \geq 1$ et $t \in [k, k+1]$, on a $\frac{1}{k+1} \leq \frac1t \leq \frac1k$. Par croissance de l'intégrale sur un segment de longueur $1$ :

$$
\frac{1}{k+1} \leq \int_k^{k+1} \frac{\mathrm{d}t}{t} \leq \frac1k.
$$

- *Positivité.* Chaque terme $\frac1k - \int_k^{k+1}\frac{\mathrm{d}t}{t}$ est positif, donc $u_n \geq \frac1n > 0$.
- *Décroissance.* $u_{n+1} - u_n = \frac{1}{n+1} - \ln(n+1) + \ln n = \frac{1}{n+1} - \int_n^{n+1}\frac{\mathrm{d}t}{t} \leq 0$.

La suite $(u_n)$ est décroissante et minorée par $0$ : elle converge vers un réel $\gamma \geq 0$.

**3.** Pour $n \geq 2$, $\ln n > 0$ et

$$
\frac{H_n}{\ln n} = 1 + \frac{u_n}{\ln n} \to 1,
$$

car $(u_n)$ converge et $\ln n \to +\infty$. Donc $H_n \sim \ln n$. Le quotient d'équivalents étant licite, $\frac{1}{n!\,H_n} \sim \frac{1}{n!\,\ln n}$ ; par transitivité, $I_n \sim \frac{1}{n!\,\ln n}$.

**4.** $\frac{e^{H_n}}{n} = e^{H_n - \ln n} = e^{u_n} \to e^{\gamma}$ par continuité de $\exp$. Il reste à voir que $\gamma \neq 0$. Pour $k \geq 1$, posons $d_k = \frac1k - \int_k^{k+1}\frac{\mathrm{d}t}{t}$, qui est positif d'après la question 2. Par la question 1, pour $n \geq 2$, $u_n = \frac1n + \sum_{k=1}^{n-1} d_k \geq d_1 = 1 - \ln 2$. En passant à la limite, $\gamma \geq 1 - \ln 2 > 0$, donc $e^\gamma > 1$.

Ainsi $e^{H_n} \sim e^{\gamma}\, n$ et **non** $e^{H_n} \sim n$ : bien que $H_n \sim \ln n$, les exponentielles ne sont pas équivalentes, faute d'avoir $H_n - \ln n \to 0$.

## Erreurs fréquentes
- À la question 2, conclure à la convergence de $(u_n)$ en montrant seulement que $u_{n+1} - u_n \to 0$.
- Oublier de mentionner la croissance de l'intégrale pour encadrer $\int_k^{k+1}\frac{\mathrm{d}t}{t}$ (le rapport du jury 2026 insiste sur ce point).
- Répondre oui à la question 4 en « appliquant $\exp$ » à l'équivalent $H_n \sim \ln n$.
