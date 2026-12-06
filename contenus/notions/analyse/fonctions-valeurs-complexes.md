---
id: fonctions-valeurs-complexes
titre: "Fonctions d'une variable réelle à valeurs complexes"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[derivabilite]]", "[[exponentielle-complexe]]"]
ouvre_sur: []
voir_aussi: ["[[theoreme-de-rolle]]", "[[accroissements-finis]]", "[[edo-ordre-2-coefficients-constants]]", "[[integration-par-parties]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $I$ un intervalle de $\mathbb{R}$ et $f : I \to \mathbb{C}$. On note $u = \operatorname{Re} f$ et $v = \operatorname{Im} f$, fonctions de $I$ dans $\mathbb{R}$, de sorte que $f = u + iv$.

- $f$ est **continue** en $a \in I$ si $f(x) \to f(a)$ quand $x \to a$, au sens du module : $|f(x) - f(a)| \to 0$.
- $f$ est **dérivable** en $a$ si le taux d'accroissement $\dfrac{f(x) - f(a)}{x - a}$, nombre complexe, admet une limite dans $\mathbb{C}$ quand $x \to a$ ; cette limite est $f'(a)$.
- Les classes $\mathcal{C}^n$ et l'intégrale sur un segment se définissent de la même façon ; $\int_a^b f = \int_a^b u + i\int_a^b v$.

## Énoncé

**Réduction aux parties réelle et imaginaire.** $f$ est continue (resp. dérivable) en $a$ si et seulement si $u$ et $v$ le sont, et alors $f'(a) = u'(a) + iv'(a)$.

**Règles de calcul conservées.** Somme, produit, quotient (si le dénominateur ne s'annule pas), formule de Leibniz, composition $f \circ \varphi$ avec $\varphi$ réelle dérivable : $(f \circ \varphi)' = \varphi' \cdot (f' \circ \varphi)$.

**Exponentielle.** Si $\varphi : I \to \mathbb{C}$ est dérivable, $e^{\varphi}$ est dérivable et $\left(e^{\varphi}\right)' = \varphi' e^{\varphi}$. En particulier, pour $\lambda \in \mathbb{C}$, $\dfrac{\mathrm{d}}{\mathrm{d}t}\, e^{\lambda t} = \lambda e^{\lambda t}$.

**Ce qui reste vrai.** Si $f' = 0$ sur l'intervalle $I$, $f$ est constante. *Inégalité des accroissements finis* : si $f$ est continue sur $[a,b]$, dérivable sur $]a,b[$ et $|f'| \leq k$ sur $]a,b[$, alors $|f(b) - f(a)| \leq k(b-a)$. Pour $f$ continue, $\left|\int_a^b f\right| \leq \int_a^b |f|$ ($a \leq b$).

**Ce qui devient faux.** Le théorème de Rolle et l'égalité des accroissements finis. Plus généralement tout ce qui repose sur l'ordre de $\mathbb{R}$ : valeurs intermédiaires, extremums, monotonie n'ont pas de sens pour des valeurs complexes.

## Hypothèses à vérifier

- **Valeurs réelles pour Rolle.** $f(t) = e^{it}$ sur $[0, 2\pi]$ : $f$ est $\mathcal{C}^\infty$, $f(0) = f(2\pi) = 1$, mais $f'(t) = ie^{it}$ est de module $1$, jamais nul. Appliquer Rolle à $\operatorname{Re} f = \cos$ et à $\operatorname{Im} f = \sin$ séparément donne deux points ($\pi$ pour $\cos$, $\frac{\pi}{2}$ ou $\frac{3\pi}{2}$ pour $\sin$), qui ne coïncident pas.
- **Égalité des accroissements finis.** Même exemple : $f(2\pi) - f(0) = 0 \neq 2\pi f'(c)$ pour tout $c$.
- **Intervalle** pour « $f' = 0$ implique $f$ constante » : comme dans le cas réel.

## Démonstration

**Réduction.** Pour $z \in \mathbb{C}$, $\max(|\operatorname{Re} z|, |\operatorname{Im} z|) \leq |z| \leq |\operatorname{Re} z| + |\operatorname{Im} z|$. Une quantité complexe tend vers $\ell$ si et seulement si ses parties réelle et imaginaire tendent vers celles de $\ell$ ; on l'applique au taux d'accroissement, dont les parties réelle et imaginaire sont les taux de $u$ et $v$.

**Exponentielle.** Écrivons $\varphi = \alpha + i\beta$ avec $\alpha, \beta$ réelles dérivables. Alors $e^{\varphi} = e^{\alpha}(\cos\beta + i\sin\beta)$, de parties réelle et imaginaire dérivables, et
$$
\left(e^{\varphi}\right)' = \alpha' e^{\alpha}(\cos\beta + i\sin\beta) + e^{\alpha}\beta'(-\sin\beta + i\cos\beta) = (\alpha' + i\beta')\, e^{\alpha}(\cos\beta + i\sin\beta) = \varphi' e^{\varphi}.
$$

**Inégalité des accroissements finis.** Si $f(b) = f(a)$, il n'y a rien à montrer. Sinon, écrivons $f(b) - f(a) = r e^{i\theta}$ avec $r = |f(b) - f(a)| > 0$. La fonction réelle $g = \operatorname{Re}\left(e^{-i\theta} f\right)$ est continue sur $[a,b]$, dérivable sur $]a,b[$, avec $g' = \operatorname{Re}\left(e^{-i\theta} f'\right)$, donc $|g'| \leq |f'| \leq k$. L'égalité des [[accroissements-finis]] pour $g$ donne $c \in \,]a,b[$ tel que
$$
r = \operatorname{Re}\left(e^{-i\theta}\big(f(b) - f(a)\big)\right) = g(b) - g(a) = g'(c)(b-a) \leq k(b-a).
$$

**$f' = 0$.** Alors $u' = v' = 0$ sur l'intervalle $I$, donc $u$ et $v$ sont constantes.

## Exemples et contre-exemples

- **Primitive par l'exponentielle complexe.** $\int_0^{\pi} e^{x}\cos x\,\mathrm{d}x = \operatorname{Re}\int_0^{\pi} e^{(1+i)x}\,\mathrm{d}x$. Comme $\frac{e^{(1+i)x}}{1+i}$ est une primitive de $e^{(1+i)x}$,
  $$
  \int_0^{\pi} e^{(1+i)x}\,\mathrm{d}x = \frac{e^{\pi}e^{i\pi} - 1}{1+i} = -\frac{(e^{\pi} + 1)(1-i)}{2},
  $$
  donc $\int_0^{\pi} e^{x}\cos x\,\mathrm{d}x = -\frac{e^{\pi}+1}{2}$ et, avec la partie imaginaire, $\int_0^{\pi} e^{x}\sin x\,\mathrm{d}x = \frac{e^{\pi}+1}{2}$. On évite deux intégrations par parties ([[integration-par-parties]]).
- **Équations différentielles.** Pour $y'' + ay' + by = 0$ à coefficients réels, si l'équation caractéristique a des racines $r \pm i\omega$ ($\omega \neq 0$), les fonctions $t \mapsto e^{(r \pm i\omega)t}$ sont solutions complexes ; leurs parties réelle et imaginaire $e^{rt}\cos(\omega t)$, $e^{rt}\sin(\omega t)$ forment une base des solutions réelles ([[edo-ordre-2-coefficients-constants]]).
- **Courbes.** Une fonction $f : I \to \mathbb{C}$ décrit une courbe paramétrée du plan ; $f'(t)$ est un vecteur vitesse. Pour $f(t) = e^{it}$, le vecteur vitesse $ie^{it}$ est orthogonal au rayon, et la courbe est fermée sans que la vitesse s'annule : c'est l'image géométrique de l'échec de Rolle.

## Erreurs classiques

- **Appliquer Rolle ou l'égalité des accroissements finis** à une fonction à valeurs complexes, ou appliquer Rolle à $u$ et $v$ en croyant obtenir le même point.
- **Écrire des inégalités entre nombres complexes** ($f(x) \leq f(y)$, « $f$ croissante ») : elles n'ont pas de sens.
- **Prouver $\left|\int f\right| \leq \int |f|$ en majorant séparément parties réelle et imaginaire** : on obtient seulement $\left|\int f\right| \leq 2\int|f|$. La bonne preuve utilise la même rotation $e^{-i\theta}$ que pour l'IAF.
- **Oublier que la formule $(e^{\lambda t})' = \lambda e^{\lambda t}$ pour $\lambda$ complexe se démontre** : elle ne découle pas de la formule réelle par simple « analogie ».

## À l'oral

- Au programme spécifique de l'écrit bac+5 (« extension aux fonctions à valeurs complexes ») et au programme bac+3 ; hors programme du lycée sous cette forme.
- **Leçon 09 (écritures d'un nombre complexe)** : la dérivée de $\theta \mapsto e^{i\theta}$ est $ie^{i\theta}$, ce qui éclaire la notation exponentielle ; les formules d'Euler et de Moivre servent à linéariser.
- **Leçon 11 (trigonométrie)** et **leçon 37 (intégrales, primitives)** : linéarisation et primitives de $e^{ax}\cos(bx)$ par passage aux complexes.
- **Leçon 36 (équations différentielles)** : origine des solutions oscillantes.
- **Oral 1 bac+3** : savoir dire précisément ce qui passe aux fonctions complexes et ce qui casse, avec $e^{it}$ comme contre-exemple.
