---
id: developpements-limites-critique-1
type: critique
titre: "Un DL composé trop vite"
notions: [developpements-limites]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [dl-compose-sans-limite-nulle]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Une étudiante cherche le DL d'ordre $2$ en $0$ de $x \mapsto e^{\cos x}$. Trouve la ligne fautive, explique l'erreur et donne le bon résultat.

## Raisonnement
1. Quand $x \to 0$, $\cos x = 1 - \dfrac{x^2}{2} + o(x^2)$.
2. Quand $u \to 0$, $e^u = 1 + u + \dfrac{u^2}{2} + o(u^2)$.
3. On remplace $u$ par $\cos x$ : $e^{\cos x} = 1 + \cos x + \dfrac{\cos^2 x}{2} + o(\cos^2 x)$.
4. Avec la ligne 1, $\cos^2 x = 1 - x^2 + o(x^2)$, donc $e^{\cos x} = 1 + 1 - \dfrac{x^2}{2} + \dfrac12 - \dfrac{x^2}{2} + o(x^2)$.
5. Conclusion : $e^{\cos x} = \dfrac52 - x^2 + o(x^2)$.

## Indices
1. Calcule $e^{\cos 0}$ et compare avec la constante trouvée à la ligne 5.
2. La ligne 2 est un énoncé quand $u \to 0$. Vers quoi tend $\cos x$ ?
3. Factorise $e^{\cos x} = e \cdot e^{\cos x - 1}$.

## Étape clé
On ne substitue une expression $u(x)$ dans un DL en $0$ que si $u(x) \to 0$. Ici $\cos x \to 1$, et le reste $o(\cos^2 x)$ ne tend même pas vers $0$.

## Corrigé
**La ligne 3 est fausse.** Le DL de la ligne 2 décrit $e^u$ quand $u \to 0$. Or $\cos x \to 1$ quand $x \to 0$ : on ne peut pas y remplacer $u$ par $\cos x$. D'ailleurs $o(\cos^2 x)$ désigne une quantité négligeable devant $\cos^2 x \to 1$, donc seulement une quantité qui tend vers $0$ : à partir de là, on ne connaît même pas la limite. La ligne 5 donne $e^{\cos 0} = \frac52$, alors que $e^{\cos 0} = e \approx 2{,}718$.

**Correction.** On écrit $e^{\cos x} = e \cdot e^{\cos x - 1}$ et l'on pose $u = \cos x - 1 = -\frac{x^2}{2} + o(x^2)$, qui tend vers $0$. Comme $u = O(x^2)$, on a $u^2 = o(x^2)$ ; il suffit donc de $e^u = 1 + u + o(u)$, avec $o(u) = o(x^2)$ :

$$
e^{\cos x} = e\left(1 - \frac{x^2}{2}\right) + o(x^2) = e - \frac{e}{2}x^2 + o(x^2).
$$

## Erreurs fréquentes
- Repérer une erreur de calcul à la ligne 4 sans voir que la ligne 3 est déjà illégitime.
- Corriger en écrivant $e^{\cos x} = e^{1 - x^2/2} = e - \frac{x^2}{2}$ : le facteur $e$ doit multiplier tout le DL de $e^{-x^2/2}$.
