---
id: derivees-successives-vf-1
type: vrai-faux
titre: "Classe de x ↦ |x|³"
notions: [derivees-successives]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [derivable-donc-c1]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? La fonction $f : x \mapsto |x|^3$ est de classe $\mathcal{C}^2$ sur $\mathbb{R}$. Est-elle trois fois dérivable sur $\mathbb{R}$ ?

## Indices
1. Écris $f(x) = x^2|x|$ et calcule $f'$ sur $]0,+\infty[$ et sur $]-\infty,0[$.
2. En $0$, utilise le taux d'accroissement (ou le théorème de la limite de la dérivée).
3. Recommence avec $f'$, puis regarde $f''$ en $0$.

## Étape clé
Traiter chaque dérivation en $0$ séparément : une formule établie sur $\mathbb{R}^*$ ne dit rien en $0$ sans argument.

## Corrigé
**Vrai.**

*Dérivée première.* Pour $x > 0$, $f(x) = x^3$ et $f'(x) = 3x^2$ ; pour $x < 0$, $f(x) = -x^3$ et $f'(x) = -3x^2$. Donc $f'(x) = 3x|x|$ pour $x \neq 0$. En $0$, $\frac{f(x) - f(0)}{x} = x|x| \to 0$, donc $f'(0) = 0$ et $f'(x) = 3x|x|$ pour tout réel $x$.

*Dérivée seconde.* Sur $\mathbb{R}^*$, la même méthode donne $f''(x) = 6|x|$. En $0$, $\frac{f'(x) - f'(0)}{x} = 3|x| \to 0$, donc $f''(0) = 0$ et $f''(x) = 6|x|$ pour tout réel $x$.

*Conclusion.* $f'' : x \mapsto 6|x|$ est continue sur $\mathbb{R}$, donc $f$ est de classe $\mathcal{C}^2$ sur $\mathbb{R}$.

*Dérivée troisième.* $\frac{f''(x) - f''(0)}{x} = \frac{6|x|}{x}$ vaut $6$ pour $x > 0$ et $-6$ pour $x < 0$ : pas de limite, donc $f''$ n'est pas dérivable en $0$ et $f$ n'est pas trois fois dérivable sur $\mathbb{R}$. Elle est en revanche de classe $\mathcal{C}^\infty$ sur $\mathbb{R}^*$.

## Erreurs fréquentes
- Répondre « faux » parce que $|x|$ n'est pas dérivable en $0$ : multiplier par $x^2$ régularise.
- Affirmer que $f$ est $\mathcal{C}^\infty$ parce qu'elle est « polynomiale par morceaux ».
