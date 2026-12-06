---
id: second-degre-complexe
titre: "Racines carrées complexes et équation du second degré dans C"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[complexes-module-conjugue]]", "[[trinome-second-degre]]"]
ouvre_sur: ["[[suites-recurrentes-lineaires-ordre-2]]", "[[edo-ordre-2-coefficients-constants]]"]
voir_aussi: ["[[theoreme-dalembert-gauss]]", "[[relations-coefficients-racines]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

1. **Racines carrées.** Tout complexe $w$ non nul a exactement deux racines carrées, opposées. Si $w = re^{i\alpha}$ ($r > 0$), ce sont $\pm\sqrt{r}\,e^{i\alpha/2}$. Sous forme algébrique, pour $w = a + ib$ ($a, b$ réels), $z = x + iy$ ($x, y$ réels) vérifie $z^2 = w$ si et seulement si
   $$
   x^2 - y^2 = a, \qquad 2xy = b, \qquad x^2 + y^2 = \sqrt{a^2 + b^2}
   $$
   (la troisième équation vient de $|z|^2 = |w|$ ; elle rend la résolution immédiate, le signe de $xy$ étant celui de $b$).
2. **Équation du second degré.** Soient $a, b, c \in \mathbb{C}$ avec $a \neq 0$, $\Delta = b^2 - 4ac$ et $\delta$ une racine carrée de $\Delta$. Les solutions de $az^2 + bz + c = 0$ sont $\dfrac{-b - \delta}{2a}$ et $\dfrac{-b + \delta}{2a}$ (une solution double $-\frac{b}{2a}$ si $\Delta = 0$).
3. **Coefficients réels.** Si $a, b, c$ sont réels et $\Delta < 0$, les solutions sont les complexes conjugués $\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$.
4. Dans tous les cas, les solutions $z_1, z_2$ (comptées avec multiplicité) vérifient $z_1 + z_2 = -\frac{b}{a}$ et $z_1 z_2 = \frac{c}{a}$ (voir [[relations-coefficients-racines]]).

La preuve du point 2 repose sur la forme canonique $az^2 + bz + c = a\left[\left(z + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right]$, valable dans $\mathbb{C}$ comme dans $\mathbb{R}$ (voir [[trinome-second-degre]]).

## Exemples et contre-exemples

- $(2 + i)^2 = 3 + 4i$ : les racines carrées de $3 + 4i$ sont $\pm(2 + i)$.
- $z^2 - 3z + (3 - i) = 0$ : $\Delta = 9 - 4(3 - i) = -3 + 4i = (1 + 2i)^2$, d'où les solutions $\frac{3 + 1 + 2i}{2} = 2 + i$ et $\frac{3 - 1 - 2i}{2} = 1 - i$. Contrôle : somme $3$, produit $(2+i)(1-i) = 3 - i$.
- $z^2 + z + 1 = 0$ : $\Delta = -3$, solutions $\frac{-1 \pm i\sqrt{3}}{2}$, c'est-à-dire $j$ et $\bar{j} = j^2$.
- Avec des coefficients non réels, les racines ne sont pas conjuguées en général : $2 + i$ et $1 - i$ ci-dessus.

## Erreurs classiques

- Écrire $\sqrt{\Delta}$ pour un $\Delta$ complexe non réel positif : la notation est réservée aux réels positifs ; on parle d'**une** racine carrée $\delta$.
- Discuter selon « $\Delta > 0$ » ou « $\Delta < 0$ » quand $\Delta$ n'est pas réel.
- Affirmer que les solutions sont toujours conjuguées, sans l'hypothèse de coefficients réels.
- Conclure « pas de solution » quand $\Delta < 0$, sans préciser que l'on cherche les solutions dans $\mathbb{R}$.

## À l'oral

Bac+5 : leçons 27 (second degré), 09 (écritures d'un nombre complexe) et 39 (résolution d'équations). Elle prépare les équations caractéristiques des [[suites-recurrentes-lineaires-ordre-2]] et des [[edo-ordre-2-coefficients-constants]].
