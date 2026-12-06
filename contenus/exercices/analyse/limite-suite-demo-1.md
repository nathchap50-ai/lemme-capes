---
id: limite-suite-demo-1
type: demonstration
titre: "Unicité de la limite et suites convergentes bornées"
notions: [limite-suite]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [bornee-donc-convergente]
origine: lemme
relecture: a-relire
---

## Énoncé
Dans tout l'exercice, on utilise uniquement la définition : $u_n \to \ell$ si $\forall \varepsilon > 0,\ \exists N\in\mathbb{N},\ \forall n \geq N,\ |u_n - \ell| \leq \varepsilon$.

1. Démontre que si $(u_n)$ converge vers $\ell$ et vers $\ell'$, alors $\ell = \ell'$.
2. Démontre que toute suite réelle convergente est bornée.
3. La réciproque de 2 est-elle vraie ? Justifie.

## Indices
1. Pour 1, raisonne par l'absurde et choisis $\varepsilon$ en fonction de $|\ell - \ell'|$.
2. Pour 2, applique la définition avec $\varepsilon = 1$.
3. La définition ne dit rien des termes d'indice inférieur à $N$ : combien y en a-t-il ?

## Étape clé
Question 2 : construire un majorant de $|u_n|$ valable pour **tous** les $n$, en ajoutant les premiers termes, qui sont en nombre fini.

## Corrigé
**1.** Supposons $\ell \neq \ell'$ et posons $\varepsilon = \frac{|\ell - \ell'|}{3} > 0$. Il existe $N_1$ tel que $|u_n - \ell| \leq \varepsilon$ pour tout $n \geq N_1$, et $N_2$ tel que $|u_n - \ell'| \leq \varepsilon$ pour tout $n \geq N_2$. Pour $n = \max(N_1, N_2)$, par l'inégalité triangulaire,
$$
|\ell - \ell'| \leq |\ell - u_n| + |u_n - \ell'| \leq 2\varepsilon = \tfrac23|\ell - \ell'|.
$$
Comme $|\ell - \ell'| > 0$, on obtient $1 \leq \frac23$, ce qui est absurde. Donc $\ell = \ell'$.

**2.** Soit $(u_n)$ convergeant vers $\ell$. Avec $\varepsilon = 1$, il existe $N$ tel que pour tout $n \geq N$, $|u_n - \ell| \leq 1$, d'où $|u_n| \leq |u_n - \ell| + |\ell| \leq 1 + |\ell|$.

Posons $M = \max\big(|u_0|, |u_1|, \dots, |u_{N-1}|, 1 + |\ell|\big)$ (maximum d'un nombre fini de réels ; si $N = 0$, $M = 1 + |\ell|$). Pour $n < N$, $|u_n| \leq M$ car $|u_n|$ figure dans la liste ; pour $n \geq N$, $|u_n| \leq 1 + |\ell| \leq M$. Donc $|u_n| \leq M$ pour tout $n$ : la suite est bornée.

**3.** Non. La suite $u_n = (-1)^n$ est bornée par $1$. Si elle convergeait vers $\ell$, avec $\varepsilon = \frac12$ il existerait $N$ tel que $|u_n - \ell| \leq \frac12$ pour $n \geq N$, d'où $2 = |u_{N+1} - u_N| \leq |u_{N+1} - \ell| + |\ell - u_N| \leq 1$ : absurde.

## Erreurs fréquentes
- S'arrêter à « $|u_n| \leq 1 + |\ell|$ pour $n \geq N$ » sans traiter les premiers termes (difficulté relevée par le jury bac+5 2026, épreuve 1, question 5).
- Choisir $\varepsilon = |\ell - \ell'|$ : on obtient $|\ell - \ell'| \leq 2|\ell - \ell'|$, qui n'est pas contradictoire.
- Prendre $M = \max_{n\in\mathbb{N}} |u_n|$ : ce maximum d'une infinité de réels n'existe pas forcément.
