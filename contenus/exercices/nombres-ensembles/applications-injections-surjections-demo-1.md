---
id: applications-injections-surjections-demo-1
type: demonstration
titre: "Injectivité et surjectivité d'une composée"
notions: [applications-injections-surjections]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $f : E \to F$ et $g : F \to G$ deux applications.

1. Montre que si $g \circ f$ est injective, alors $f$ est injective.
2. Montre que si $g \circ f$ est surjective, alors $g$ est surjective.
3. On suppose qu'il existe $h : F \to E$ telle que $h \circ f = \mathrm{id}_E$. Que peut-on dire de $f$ et de $h$ ? Donne un exemple où $f$ n'est pas bijective.

## Indices
1. Pour 1, pars de $f(x) = f(x')$ et applique $g$.
2. Pour 2, fixe $z \in G$ ; il a un antécédent $x$ par $g \circ f$. Que dire de $f(x)$ ?
3. Pour 3, l'identité $\mathrm{id}_E$ est bijective : applique 1 et 2 avec le couple $(f, h)$.
4. Pour l'exemple, essaie $E = \{0\}$ et $F = \{0, 1\}$.

## Étape clé
Dans la question 2, voir que l'antécédent cherché pour $z$ par $g$ est $f(x)$, et non $x$.

## Corrigé
**1.** Soient $x, x' \in E$ tels que $f(x) = f(x')$. En appliquant $g$, $(g \circ f)(x) = (g \circ f)(x')$. Comme $g \circ f$ est injective, $x = x'$. Donc $f$ est injective.

**2.** Soit $z \in G$. Comme $g \circ f$ est surjective, il existe $x \in E$ tel que $g(f(x)) = z$. Posons $y = f(x) \in F$ : alors $g(y) = z$. Tout élément de $G$ a donc un antécédent par $g$ : $g$ est surjective.

**3.** L'application $h \circ f = \mathrm{id}_E$ est injective et surjective. D'après 1 (avec $h$ à la place de $g$), $f$ est injective ; d'après 2, $h$ est surjective.

Exemple où $f$ n'est pas bijective : $E = \{0\}$, $F = \{0, 1\}$, $f(0) = 0$, et $h : F \to E$ l'application constante égale à $0$. Alors $h \circ f = \mathrm{id}_E$, mais $f$ n'est pas surjective ($1$ n'a pas d'antécédent) et $h$ n'est pas injective ($h(0) = h(1)$).

## Erreurs fréquentes
- Conclure aussi que $g$ est injective dans la question 1, ou que $f$ est surjective dans la question 2.
- Écrire « $h$ est la réciproque de $f$ » : il faudrait aussi $f \circ h = \mathrm{id}_F$.
- Dans la question 2, chercher un antécédent dans $E$ au lieu de $F$.
