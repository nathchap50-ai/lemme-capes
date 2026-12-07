---
id: developpements-limites-ce-1
type: contre-exemple
titre: "Des DL à tout ordre en 0, et nulle part continue ailleurs"
notions: [developpements-limites]
utilise: [densite-dans-r, caracterisation-sequentielle]
geste: verifier-hypotheses
difficulte: 3
duree: 20
profils: []
confusions: [dl-donc-derivable]
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève pense qu'une fonction qui admet en $0$ un développement limité à **tout** ordre est « très régulière » au voisinage de $0$.

Trouve une fonction $f : \mathbb{R} \to \mathbb{R}$ qui admet en $0$ un DL à tout ordre, mais qui n'est continue en **aucun** point de $\mathbb{R}^*$. Est-elle dérivable en $0$ ? Deux fois dérivable en $0$ ?

## Indices
1. Un DL en $0$ ne regarde que la taille de $f(x)$ quand $x \to 0$ : il suffit de majorer $\lvert f\rvert$ par une fonction plate, comme $x \mapsto e^{-1/x^2}$ de la fiche.
2. Pour détruire la continuité partout ailleurs, fais dépendre $f(x)$ du caractère rationnel ou irrationnel de $x$.
3. Essaie $f(x) = e^{-1/x^2}$ si $x \in \mathbb{Q}^*$, $f(x) = 0$ sinon.

## Étape clé
Séparer les deux rôles : la majoration $0 \leq f(x) \leq e^{-1/x^2}$ donne tous les DL en $0$ ; la densité de $\mathbb{Q}$ et de $\mathbb{R} \setminus \mathbb{Q}$ casse la continuité en tout point non nul.

## Corrigé
Posons $g(x) = e^{-1/x^2}$ pour $x \neq 0$, $g(0) = 0$, et

$$
f(x) = g(x) \text{ si } x \in \mathbb{Q}, \qquad f(x) = 0 \text{ si } x \notin \mathbb{Q} .
$$

**DL à tout ordre en $0$.** Pour tout $x$, $0 \leq f(x) \leq g(x)$. Soit $n \in \mathbb{N}$. Pour $x \neq 0$, avec $y = \frac{1}{x^2}$, $\frac{g(x)}{\lvert x\rvert^n} = y^{n/2}e^{-y}$, qui tend vers $0$ quand $x \to 0$ (donc $y \to +\infty$) par croissances comparées. Par encadrement, $\frac{f(x)}{x^n} \to 0$ : $f(x) = o(x^n)$, c'est-à-dire que $f$ admet en $0$ le DL d'ordre $n$ à coefficients nuls.

**Aucune continuité sur $\mathbb{R}^*$.** Soit $a \neq 0$.

- Si $a \in \mathbb{Q}$, $f(a) = g(a) > 0$. Par densité de $\mathbb{R} \setminus \mathbb{Q}$, il existe une suite d'irrationnels $x_k \to a$, et $f(x_k) = 0 \not\to f(a)$.
- Si $a \notin \mathbb{Q}$, $f(a) = 0$. Par densité de $\mathbb{Q}$, il existe une suite de rationnels non nuls $q_k \to a$, et $f(q_k) = g(q_k) \to g(a) > 0$ par continuité de $g$ en $a$.

Par la caractérisation séquentielle, $f$ n'est pas continue en $a$.

**Dérivabilité en $0$.** Le DL d'ordre $1$, $f(x) = 0 + 0 \cdot x + o(x)$, équivaut à la dérivabilité en $0$ : $f'(0) = 0$.

**Pas deux fois dérivable en $0$.** Être deux fois dérivable en $0$ suppose que $f'$ existe sur un voisinage de $0$. Or $f$ n'est continue, donc pas dérivable, en aucun point de $\mathbb{R}^*$. Ainsi $f$ admet des DL à tout ordre en $0$ sans être deux fois dérivable en $0$.

**Conclusion.** Un DL en un point ne renseigne que sur le comportement de $f(x)$ quand $x$ tend vers ce point ; il ne dit rien de la régularité de $f$ aux points voisins. C'est pourquoi « DL d'ordre $n$ » n'entraîne pas « $n$ fois dérivable » dès $n = 2$.

## Erreurs fréquentes
- Reprendre la fonction plate $g$ : elle admet bien des DL à tout ordre, mais elle est continue (et même de classe $\mathcal{C}^\infty$) sur $\mathbb{R}$.
- Oublier de traiter les deux cas, $a$ rationnel et $a$ irrationnel.
- Conclure « deux fois dérivable en $0$ » à partir du DL d'ordre $2$ : c'est exactement l'implication que l'exemple réfute.
