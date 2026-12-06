---
id: applications-injections-surjections-calcul-1
type: calcul
titre: "Bijection homographique et réciproque"
notions: [applications-injections-surjections]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: 'f^{-1}(y) = \frac{y + 1}{y - 2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : \mathbb{R} \setminus \{1\} \to \mathbb{R} \setminus \{2\}$ définie par $f(x) = \dfrac{2x + 1}{x - 1}$. Vérifie que $f$ est bien à valeurs dans $\mathbb{R} \setminus \{2\}$, montre qu'elle est bijective et donne l'expression de $f^{-1}(y)$.

## Indices
1. Pour savoir si $f(x)$ peut valoir $2$, résous $\frac{2x + 1}{x - 1} = 2$.
2. Fixe $y \in \mathbb{R} \setminus \{2\}$ et résous l'équation $f(x) = y$ d'inconnue $x \in \mathbb{R} \setminus \{1\}$.
3. Une seule solution pour chaque $y$ : c'est exactement la bijectivité. Vérifie que cette solution est différente de $1$.

## Étape clé
Résoudre $f(x) = y$ en tenant compte des deux ensembles : la solution trouvée doit appartenir à l'ensemble de départ, et chaque $y$ de l'ensemble d'arrivée doit en avoir une.

## Corrigé
**$f$ est à valeurs dans $\mathbb{R} \setminus \{2\}$.** Pour $x \neq 1$, $f(x) = 2 \iff 2x + 1 = 2x - 2 \iff 1 = -2$, ce qui est impossible.

**Bijectivité.** Soit $y \in \mathbb{R} \setminus \{2\}$ et $x \in \mathbb{R} \setminus \{1\}$. On a
$$
f(x) = y \iff 2x + 1 = y(x - 1) \iff x(y - 2) = -y - 1 \iff x = \frac{y + 1}{y - 2},
$$
la dernière équivalence utilisant $y \neq 2$. Ce réel est bien différent de $1$ : $\frac{y + 1}{y - 2} = 1$ donnerait $y + 1 = y - 2$, impossible. Ainsi tout $y \in \mathbb{R} \setminus \{2\}$ a exactement un antécédent dans $\mathbb{R} \setminus \{1\}$ : $f$ est bijective et
$$
f^{-1}(y) = \frac{y + 1}{y - 2} \quad \text{pour } y \in \mathbb{R} \setminus \{2\}.
$$

**Contrôle.** $f(2) = 5$ et $f^{-1}(5) = \frac{6}{3} = 2$.

## Erreurs fréquentes
- Oublier de vérifier que $f$ ne prend jamais la valeur $2$, ou que l'antécédent trouvé est différent de $1$.
- Diviser par $y - 2$ sans avoir écarté $y = 2$.
- Donner $f^{-1}(x) = \frac{x - 1}{2x + 1}$, c'est-à-dire l'inverse $\frac{1}{f(x)}$ au lieu de la réciproque.
