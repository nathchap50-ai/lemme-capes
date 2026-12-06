---
id: ordre-element-lagrange-demo-1
type: demonstration
titre: "Démontrer le théorème de Lagrange"
notions: [ordre-element-lagrange]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $G$ un groupe fini et $H$ un sous-groupe de $G$. Pour $x \in G$, on note $xH = \{xh,\ h \in H\}$.
1. Montre que $h \mapsto xh$ est une bijection de $H$ sur $xH$.
2. Montre que deux ensembles $xH$ et $yH$ sont égaux ou disjoints.
3. En déduire que $|H|$ divise $|G|$.

## Indices
1. L'injectivité vient de la simplification à gauche par $x$.
2. Si $z \in xH \cap yH$, écris $z = xh = yh'$ et exprime $y$ en fonction de $x$.
3. Les $xH$ recouvrent $G$ car $x = xe \in xH$.

## Étape clé
Montrer que $xH \cap yH \neq \emptyset$ entraîne $yH = xH$ : on obtient $y = xh h'^{-1}$ avec $hh'^{-1} \in H$.

## Corrigé
1. L'application $h \mapsto xh$ est surjective de $H$ sur $xH$ par définition ; si $xh = xh'$, en multipliant à gauche par $x^{-1}$, $h = h'$. Donc $|xH| = |H|$.

2. Supposons $z \in xH \cap yH$ : $z = xh = yh'$ avec $h, h' \in H$. Alors $y = xhh'^{-1}$, et pour tout $k \in H$, $yk = x(hh'^{-1}k) \in xH$ car $hh'^{-1}k \in H$. Donc $yH \subset xH$ ; par symétrie $xH \subset yH$.

3. Tout $x \in G$ appartient à $xH$ (car $e \in H$). Les ensembles $xH$ distincts forment donc une partition de $G$ ; s'il y en a $r$, chacun ayant $|H|$ éléments, $|G| = r|H|$.

**Corollaire.** Pour $x \in G$, le sous-groupe $\langle x \rangle$ a pour cardinal l'ordre de $x$, qui divise donc $|G|$.
