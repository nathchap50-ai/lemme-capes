---
id: fonctions-valeurs-complexes-demo-1
type: demonstration
titre: "Inégalité des accroissements finis pour une fonction complexe"
notions: [fonctions-valeurs-complexes]
geste: rediger-preuve
difficulte: 3
duree: 25
profils: [capes-ext-bac5-2027]
confusions: [rolle-valeurs-complexes]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $a < b$ et $f : [a,b] \to \mathbb{C}$ continue sur $[a,b]$, dérivable sur $]a,b[$, avec $|f'(t)| \leq k$ pour tout $t \in \,]a,b[$.

1. Explique pourquoi on ne peut pas recopier la preuve du cas réel par l'égalité des accroissements finis.
2. Montre que $|f(b) - f(a)| \leq k(b-a)$.

## Indices
1. Le cas réel passe par $f(b) - f(a) = f'(c)(b-a)$ : est-ce encore vrai ici ?
2. Si $f(b) \neq f(a)$, écris $f(b) - f(a) = re^{i\theta}$ avec $r > 0$.
3. Considère la fonction réelle $g = \operatorname{Re}\left(e^{-i\theta} f\right)$ et calcule $g(b) - g(a)$.
4. Pour majorer $g'$, utilise $|\operatorname{Re} z| \leq |z|$.

## Étape clé
Choisir la bonne fonction réelle : celle dont l'accroissement entre $a$ et $b$ est exactement $|f(b) - f(a)|$, grâce à la rotation d'angle $-\theta$.

## Corrigé
**1.** L'égalité des accroissements finis est fausse pour les fonctions à valeurs complexes : pour $f(t) = e^{it}$ sur $[0, 2\pi]$, $f(2\pi) - f(0) = 0$ alors que $|f'(c)| \cdot 2\pi = 2\pi$ pour tout $c$. On ne peut pas non plus traiter séparément $\operatorname{Re} f$ et $\operatorname{Im} f$ sans perte : on obtiendrait $|f(b) - f(a)| \leq |u(b) - u(a)| + |v(b) - v(a)| \leq 2k(b-a)$.

**2.** Si $f(b) = f(a)$, l'inégalité est évidente. Sinon, soit $r = |f(b) - f(a)| > 0$ et $\theta \in \mathbb{R}$ tel que $f(b) - f(a) = re^{i\theta}$. Posons, pour $t \in [a,b]$,
$$
g(t) = \operatorname{Re}\left(e^{-i\theta} f(t)\right).
$$
- $g$ est à valeurs réelles, continue sur $[a,b]$ et dérivable sur $]a,b[$ (partie réelle de la fonction $e^{-i\theta}f$, qui l'est), avec $g'(t) = \operatorname{Re}\left(e^{-i\theta} f'(t)\right)$.
- Pour $t \in \,]a,b[$, $|g'(t)| \leq \left|e^{-i\theta} f'(t)\right| = |f'(t)| \leq k$.
- $g(b) - g(a) = \operatorname{Re}\left(e^{-i\theta}\big(f(b) - f(a)\big)\right) = \operatorname{Re}(r) = r$.

L'égalité des accroissements finis, valable pour la fonction réelle $g$, donne $c \in \,]a,b[$ tel que $g(b) - g(a) = g'(c)(b-a)$. Donc
$$
|f(b) - f(a)| = r = g'(c)(b-a) \leq |g'(c)|(b-a) \leq k(b-a).
$$

## Erreurs fréquentes
- Appliquer l'égalité des accroissements finis directement à $f$.
- Choisir $\theta$ sans vérifier que $g(b) - g(a)$ vaut exactement $|f(b) - f(a)|$.
- Écrire $|g'(t)| = |f'(t)|$ : on a seulement une inégalité.
