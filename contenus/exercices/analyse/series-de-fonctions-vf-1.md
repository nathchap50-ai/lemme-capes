---
id: series-de-fonctions-vf-1
type: vrai-faux
titre: "Somme continue, intégration terme à terme ?"
notions: [series-de-fonctions]
geste: verifier-hypotheses
difficulte: 3
duree: 15
profils: []
confusions: [integrale-limite-simple]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
L'assertion suivante est-elle vraie ou fausse ? Justifie.

« Soit $(f_n)$ une suite de fonctions continues sur $[0,1]$. Si $\sum f_n$ converge simplement sur $[0,1]$ et si sa somme $S$ est continue sur $[0,1]$, alors la série $\sum \int_0^1 f_n$ converge et a pour somme $\int_0^1 S$. »

## Indices
1. Toute suite de fonctions $(g_n)$ est la suite des sommes partielles d'une série : $f_n = g_{n+1} - g_n$.
2. Cherche une suite $(g_n)$ de fonctions continues qui tend simplement vers $0$ sur $[0,1]$, mais dont les intégrales ne tendent pas vers $0$.
3. Essaie $g_n(x) = n x\,e^{-nx^2}$.

## Étape clé
Avec $f_n = g_{n+1} - g_n$ et $g_0 = 0$, les sommes partielles sont $S_N = g_{N+1}$ : une série « télescopique » transforme un contre-exemple sur les suites en contre-exemple sur les séries.

## Corrigé
**Faux.** Pour $n \in \mathbb{N}$ et $x \in [0,1]$, soit $g_n(x) = n x\,e^{-nx^2}$, puis $f_n = g_{n+1} - g_n$. Les $f_n$ sont continues.

*Convergence simple.* Comme $g_0 = 0$, la somme partielle vaut $\sum_{n=0}^{N} f_n = g_{N+1} - g_0 = g_{N+1}$. Or $g_n(0) = 0$ et, pour $x \in \,]0,1]$, $n x\,e^{-nx^2} \to 0$ par croissances comparées ($x$ fixé, $nx^2 \to +\infty$). La série converge simplement vers $S = 0$, continue, et $\int_0^1 S = 0$.

*Intégrales.* $\int_0^1 g_n = \left[-\frac12 e^{-nx^2}\right]_0^1 = \frac{1 - e^{-n}}{2}$, donc
$$
\sum_{n=0}^{N} \int_0^1 f_n = \int_0^1 g_{N+1} = \frac{1 - e^{-(N+1)}}{2} \xrightarrow[N\to+\infty]{} \frac12 \neq 0 .
$$
La série $\sum \int_0^1 f_n$ converge, mais vers $\frac12$, pas vers $\int_0^1 S = 0$.

**Ce qui manque.** La convergence **uniforme** sur $[0,1]$. Ici elle n'a pas lieu : $\sup_{[0,1]} \lvert S_N - S\rvert \geq g_{N+1}\!\left(\frac{1}{\sqrt{N+1}}\right) = \sqrt{N+1}\,e^{-1} \to +\infty$. La continuité de la somme ne remplace pas cette hypothèse.

## Erreurs fréquentes
- Croire que la continuité de $S$ suffit, en confondant avec le théorème de continuité (où c'est la conclusion, pas l'hypothèse).
- Chercher un contre-exemple avec une somme discontinue : l'énoncé l'interdit.
- Oublier de vérifier que $\sum \int_0^1 f_n$ converge : ici elle converge, mais vers une autre valeur.
