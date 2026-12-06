---
id: exponentielle-complexe
titre: "Exponentielle complexe, formules d'Euler et de Moivre"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[complexes-argument]]"]
ouvre_sur: ["[[trigonometrie-par-les-complexes]]", "[[racines-n-iemes-unite]]", "[[fonctions-valeurs-complexes]]"]
voir_aussi: ["[[fonction-exponentielle]]", "[[fonctions-trigonometriques]]", "[[fonctions-valeurs-complexes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Pour $\theta \in \mathbb{R}$, on pose $e^{i\theta} = \cos\theta + i\sin\theta$. Pour $z = x + iy$ avec $(x,y) \in \mathbb{R}^2$, on définit $e^{z} = e^{x}\,e^{iy} = e^{x}(\cos y + i\sin y)$.

Tout $z \in \mathbb{C}^*$ s'écrit $z = re^{i\theta}$ avec $r = |z| > 0$ et $\theta$ un argument de $z$ : c'est la **forme exponentielle** (voir [[complexes-argument]]).

## Énoncé

1. Pour tous réels $\theta, \theta'$ : $e^{i\theta}e^{i\theta'} = e^{i(\theta + \theta')}$ (formules d'addition de $\cos$ et $\sin$), $|e^{i\theta}| = 1$, $\overline{e^{i\theta}} = e^{-i\theta} = \frac{1}{e^{i\theta}}$.
2. $e^{i\theta} = e^{i\theta'} \iff \theta \equiv \theta' \pmod{2\pi}$, c'est-à-dire $\theta - \theta' \in 2\pi\mathbb{Z}$.
3. **Formules d'Euler** : $\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$ et $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$.
4. **Formule de Moivre** : pour tout $n \in \mathbb{Z}$, $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$, c'est-à-dire $(e^{i\theta})^n = e^{in\theta}$.
5. Pour $z, z' \in \mathbb{C}$ : $e^{z + z'} = e^{z}e^{z'}$ ; $e^{z}$ n'est jamais nul ; $e^{z} = 1 \iff z \in 2i\pi\mathbb{Z}$.
6. La fonction $t \mapsto e^{\lambda t}$ ($\lambda \in \mathbb{C}$) est dérivable sur $\mathbb{R}$, de dérivée $t \mapsto \lambda e^{\lambda t}$ (voir [[fonctions-valeurs-complexes]]).

Au lycée (mathématiques expertes), la notation $e^{i\theta}$ est introduite comme écriture commode justifiée par la relation fonctionnelle du point 1, ainsi que les formules d'Euler et de Moivre.

## Exemples et contre-exemples

- $e^{i\pi} = -1$, $e^{i\pi/2} = i$, $e^{2i\pi} = 1$.
- $(1 + i)^{8} = \left(\sqrt{2}\,e^{i\pi/4}\right)^{8} = 16\,e^{2i\pi} = 16$.
- Le point 2 montre que $\theta \mapsto e^{i\theta}$ n'est pas injective : on ne peut pas définir un « logarithme complexe » par simple réciproque.

## Erreurs classiques

- Écrire $(e^{i\theta})^{x} = e^{ix\theta}$ pour $x$ non entier : par exemple $(e^{2i\pi})^{1/2} = 1^{1/2}$ n'a pas de sens univoque, alors que $e^{i\pi} = -1$.
- Croire que $|e^{z}| = 1$ pour tout $z$ : $|e^{x+iy}| = e^{x}$.
- Oublier le facteur $2i$ (et non $2$) au dénominateur dans la formule d'Euler pour le sinus.
- Conclure $\theta = \theta'$ de $e^{i\theta} = e^{i\theta'}$ sans le « modulo $2\pi$ ».

## À l'oral

Bac+5 : leçons 09 (écritures d'un nombre complexe), 11 (trigonométrie) et 33 (fonctions exponentielles). Elle sert aussi dans la leçon 36 (équations différentielles du second ordre, racines complexes).
