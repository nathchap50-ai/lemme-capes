---
id: integrales-absolument-convergentes-calcul-1
type: calcul
titre: "Exponentielle amortie et cosinus"
notions: [integrales-absolument-convergentes]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\frac{2}{13}'
origine: lemme
relecture: a-relire
---

## Énoncé
Montre que $K = \displaystyle\int_0^{+\infty} e^{-2t}\cos(3t)\,\mathrm{d}t$ converge, puis calcule sa valeur.

## Indices
1. Majore $\lvert e^{-2t}\cos(3t)\rvert$ par une fonction positive d'intégrale convergente.
2. Écris $\cos(3t) = \mathrm{Re}(e^{3it})$ et intègre $t \mapsto e^{(-2+3i)t}$ sur $[0,x]$.
3. Que vaut $\lvert e^{(-2+3i)x}\rvert$ ? Et $\frac{1}{2-3i}$ sous forme algébrique ?

## Étape clé
Justifier la convergence par la valeur absolue (la fonction change de signe), puis passer par l'exponentielle complexe pour éviter deux intégrations par parties.

## Corrigé
**Convergence.** La fonction $h : t \mapsto e^{-2t}\cos(3t)$ est continue sur $[0,+\infty[$ et $\lvert h(t)\rvert \leq e^{-2t}$. Comme $\int_0^{+\infty} e^{-2t}\,\mathrm{d}t$ converge (elle vaut $\frac12$), $K$ est absolument convergente, donc convergente.

**Calcul.** Pour $x > 0$, $h(t) = \mathrm{Re}\left(e^{(-2+3i)t}\right)$ et une primitive de $t \mapsto e^{(-2+3i)t}$ est $t \mapsto \frac{e^{(-2+3i)t}}{-2+3i}$. Donc

$$
\int_0^x e^{(-2+3i)t}\,\mathrm{d}t = \frac{e^{(-2+3i)x} - 1}{-2+3i} = \frac{1 - e^{(-2+3i)x}}{2-3i} .
$$

Comme $\lvert e^{(-2+3i)x}\rvert = e^{-2x} \to 0$, ce nombre tend vers $\frac{1}{2-3i} = \frac{2+3i}{13}$. En prenant la partie réelle (qui commute avec l'intégrale et la limite) :

$$
K = \mathrm{Re}\,\frac{2+3i}{13} = \frac{2}{13} .
$$

Au passage, $\int_0^{+\infty} e^{-2t}\sin(3t)\,\mathrm{d}t = \frac{3}{13}$ (partie imaginaire).

**Contrôle.** La formule générale $\int_0^{+\infty} e^{-at}\cos(bt)\,\mathrm{d}t = \frac{a}{a^2+b^2}$ (pour $a > 0$) redonne $\frac{2}{4+9}$.

## Erreurs fréquentes
- Justifier la convergence par « $e^{-2t}\cos(3t) \leq e^{-2t}$ » : sans valeur absolue, la comparaison ne vaut rien (la fonction change de signe).
- Oublier que $\lvert e^{3ix}\rvert = 1$ et croire que $e^{(-2+3i)x}$ n'a pas de limite.
- Se tromper dans $\frac{1}{2-3i}$ : on multiplie par le conjugué, $\frac{2+3i}{4+9}$.
