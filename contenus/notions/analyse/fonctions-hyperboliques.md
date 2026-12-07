---
id: fonctions-hyperboliques
titre: "Fonctions hyperboliques"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[fonction-exponentielle]]"]
ouvre_sur: []
voir_aussi: ["[[fonctions-trigonometriques]]", "[[fonctions-trigonometriques-reciproques]]", "[[edo-ordre-2-coefficients-constants]]", "[[longueur-arc]]"]
origine: lemme
relecture: a-relire
---

## Définition

Pour tout réel $x$ :
$$
\operatorname{ch} x = \frac{e^x + e^{-x}}{2}, \qquad \operatorname{sh} x = \frac{e^x - e^{-x}}{2}, \qquad \operatorname{th} x = \frac{\operatorname{sh} x}{\operatorname{ch} x} = \frac{e^{2x} - 1}{e^{2x} + 1}.
$$
$\operatorname{ch}$ et $\operatorname{sh}$ sont la partie paire et la partie impaire de $\exp$ : $e^x = \operatorname{ch} x + \operatorname{sh} x$. ($\operatorname{th}$ est bien définie sur $\mathbb{R}$ car $\operatorname{ch} x > 0$.)

**Réciproques.**
- $\operatorname{sh}$ est une bijection strictement croissante de $\mathbb{R}$ sur $\mathbb{R}$ ; sa réciproque est $\operatorname{argsh} y = \ln\left(y + \sqrt{y^2 + 1}\right)$.
- La **restriction** de $\operatorname{ch}$ à $[0, +\infty[$ est une bijection sur $[1, +\infty[$ ; sa réciproque est $\operatorname{argch} y = \ln\left(y + \sqrt{y^2 - 1}\right)$, à valeurs dans $[0, +\infty[$.
- $\operatorname{th}$ est une bijection de $\mathbb{R}$ sur $]-1, 1[$ ; $\operatorname{argth} y = \frac12 \ln\frac{1+y}{1-y}$.

## Énoncé

- **Relation fondamentale** : $\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$. Ainsi le point $(\operatorname{ch} t, \operatorname{sh} t)$ décrit la branche $x > 0$ de l'hyperbole $x^2 - y^2 = 1$, d'où le nom.
- **Dérivées** : $\operatorname{ch}' = \operatorname{sh}$, $\operatorname{sh}' = \operatorname{ch}$, $\operatorname{th}' = 1 - \operatorname{th}^2 = \dfrac{1}{\operatorname{ch}^2}$. Pas de signe moins, contrairement à $\cos' = -\sin$.
- **Addition** : $\operatorname{ch}(a+b) = \operatorname{ch} a \operatorname{ch} b + \operatorname{sh} a \operatorname{sh} b$, $\operatorname{sh}(a+b) = \operatorname{sh} a \operatorname{ch} b + \operatorname{ch} a \operatorname{sh} b$ ; donc $\operatorname{ch}(2x) = \operatorname{ch}^2 x + \operatorname{sh}^2 x = 1 + 2\operatorname{sh}^2 x$.
- **Variations et limites** : $\operatorname{ch} x \geq 1$ avec égalité seulement en $0$ ; $\operatorname{ch}$ et $\operatorname{sh}$ tendent vers $+\infty$ en $+\infty$, et $\operatorname{ch} x - \frac{e^x}{2} = \frac{e^{-x}}{2} \to 0$, $\operatorname{sh} x - \frac{e^x}{2} = -\frac{e^{-x}}{2} \to 0$ : les deux courbes s'approchent de celle de $x \mapsto \frac{e^x}{2}$ ; $\operatorname{th} x \to \pm 1$ en $\pm\infty$.
- **Dérivées des réciproques** : $\operatorname{argsh}'(y) = \dfrac{1}{\sqrt{y^2 + 1}}$ sur $\mathbb{R}$, $\operatorname{argch}'(y) = \dfrac{1}{\sqrt{y^2 - 1}}$ sur $]1, +\infty[$, $\operatorname{argth}'(y) = \dfrac{1}{1 - y^2}$ sur $]-1, 1[$.

## Hypothèses à vérifier

- **$\operatorname{ch}$ n'est pas injective sur $\mathbb{R}$** ($\operatorname{ch}(-1) = \operatorname{ch} 1$) : $\operatorname{argch}$ est la réciproque de la restriction à $[0, +\infty[$. Ainsi $\operatorname{argch}(\operatorname{ch} x) = |x|$, et non $x$.
- **$\operatorname{argch}$ n'est pas dérivable en $1$** : $\operatorname{ch}'(0) = \operatorname{sh} 0 = 0$, et $\frac{\operatorname{argch} y}{y - 1} \to +\infty$ quand $y \to 1^+$ (tangente verticale).
- **Transposer une formule trigonométrique demande de changer des signes.** $\operatorname{ch}^2 + \operatorname{sh}^2 = 1$ est faux : en $x = 1$, $\operatorname{ch}^2 1 + \operatorname{sh}^2 1 = \operatorname{ch} 2 \approx 3{,}76$.

## Démonstration

**Relation fondamentale.** $(e^x + e^{-x})^2 - (e^x - e^{-x})^2 = 4e^x e^{-x} = 4$ ; on divise par $4$.

**Dérivées.** $\operatorname{ch}'(x) = \frac{e^x - e^{-x}}{2} = \operatorname{sh} x$, de même pour $\operatorname{sh}$ ; puis $\operatorname{th}' = \frac{\operatorname{ch}^2 - \operatorname{sh}^2}{\operatorname{ch}^2} = \frac{1}{\operatorname{ch}^2} = 1 - \operatorname{th}^2$.

**Formule de $\operatorname{argsh}$.** Pour $y$ réel, on cherche $x$ tel que $\frac{e^x - e^{-x}}{2} = y$. En posant $X = e^x > 0$ : $X^2 - 2yX - 1 = 0$, dont les racines ont pour produit $-1$ : une seule est positive, $X = y + \sqrt{y^2 + 1}$. Donc $x = \ln\left(y + \sqrt{y^2+1}\right)$, ce qui prouve à la fois la bijectivité et la formule.

**Dérivée de $\operatorname{argsh}$.** Par [[derivee-reciproque]] ($\operatorname{sh}' = \operatorname{ch} > 0$) : $\operatorname{argsh}'(y) = \frac{1}{\operatorname{ch}(\operatorname{argsh} y)} = \frac{1}{\sqrt{1 + y^2}}$, car $\operatorname{ch} = \sqrt{1 + \operatorname{sh}^2}$ (on prend la racine positive puisque $\operatorname{ch} > 0$).

## Exemples et contre-exemples

- **Primitive** : sur $\mathbb{R}$, $\int_0^x \frac{\mathrm{d}t}{\sqrt{1+t^2}} = \operatorname{argsh} x = \ln\left(x + \sqrt{1 + x^2}\right)$ ; en particulier $\int_0^1 \frac{\mathrm{d}t}{\sqrt{1+t^2}} = \ln\left(1 + \sqrt2\right)$.
- **Équation différentielle** $y'' = y$ : solutions $x \mapsto \lambda \operatorname{ch} x + \mu \operatorname{sh} x$, ou de façon équivalente $\alpha e^x + \beta e^{-x}$ ([[edo-ordre-2-coefficients-constants]]).
- **Chaînette** : un câble pesant suspendu prend la forme $y = a \operatorname{ch}\frac{x}{a}$ ; sa longueur entre les abscisses $0$ et $x_0$ vaut $\int_0^{x_0} \sqrt{1 + \operatorname{sh}^2\frac ta}\,\mathrm{d}t = a\operatorname{sh}\frac{x_0}{a}$ ([[longueur-arc]]).
- **Lien avec la trigonométrie** : $\cos x = \frac{e^{ix} + e^{-ix}}{2}$ et $\operatorname{ch} x = \frac{e^x + e^{-x}}{2}$ ; formellement $\operatorname{ch} x = \cos(ix)$, ce qui explique les changements de signe.

## Erreurs classiques

- **Recopier les formules trigonométriques sans adapter les signes** : « $\operatorname{ch}^2 + \operatorname{sh}^2 = 1$ », « $\operatorname{ch}' = -\operatorname{sh}$ », « $\operatorname{ch}(a+b) = \operatorname{ch} a\operatorname{ch} b - \operatorname{sh} a \operatorname{sh} b$ ». Un test en $0$ ou en $1$ détecte ces erreurs.
- **Écrire $\operatorname{argch}(\operatorname{ch} x) = x$ pour $x < 0$.**
- **Garder la racine négative** $y - \sqrt{y^2+1}$ en résolvant $\operatorname{sh} x = y$ : elle est strictement négative et n'est pas une valeur de $e^x$.
- **Confondre $\operatorname{th}$ et $\frac{1}{\operatorname{ch}}$.**

## À l'oral

Les fonctions hyperboliques sont **hors programme du lycée** sous ce nom. Elles y apparaissent pourtant comme fonctions d'étude :
- **Leçon 33 (fonctions exponentielles)** : l'étude de $x \mapsto \frac{e^x + e^{-x}}{2}$ ou de $x \mapsto \frac{e^{x} - e^{-x}}{e^x + e^{-x}}$ est un exercice classique de terminale (parité, variations, limites, asymptotes) ; la chaînette en est un prolongement concret.
- **Leçons 43 et 44** : histoire de la chaînette (Galilée la pensait parabolique ; Leibniz, Huygens et Jean Bernoulli en donnent l'équation en 1691) ; ponts suspendus, arcs.
- **Oral 1 bac+3** : sache retrouver $\operatorname{ch}^2 - \operatorname{sh}^2 = 1$, les dérivées, et la formule de $\operatorname{argsh}$ en résolvant une équation du second degré en $e^x$.

## Pour aller plus loin

Avec $x = \operatorname{sh} u$, on calcule les primitives de $\sqrt{1 + x^2}$ ou de $\frac{1}{\sqrt{1+x^2}}$, comme on utilise $x = \sin u$ pour $\sqrt{1 - x^2}$ ([[changement-de-variable]]).
