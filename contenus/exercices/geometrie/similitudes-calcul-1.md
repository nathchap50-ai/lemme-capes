---
id: similitudes-calcul-1
type: calcul
titre: "Les deux similitudes qui envoient deux points sur deux points"
notions: [similitudes]
geste: appliquer
difficulte: 2
duree: 25
profils: []
confusions: []
reponse: '\frac{1+2i}{5}\text{ ; }g(z)=2i\bar z+1,\ \omega''=-\frac{1+2i}{3}'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans le plan complexe, $f$ est la similitude directe qui envoie $A(0)$ sur $A'(1)$ et $B(1)$ sur $B'(1+2i)$.

1. Détermine l'écriture complexe de $f$, son rapport, son angle et l'affixe $\omega$ de son centre.
2. Détermine de même la similitude indirecte $g$ qui envoie $A$ sur $A'$ et $B$ sur $B'$, son centre $\Omega'$, et décris-la comme composée d'une homothétie et d'une réflexion.

## Indices
1. Écris $f(z)=az+b$ et traduis $f(0)=1$ et $f(1)=1+2i$.
2. Le centre vérifie $\omega=a\omega+b$.
3. Pour la question 2, écris $g(z)=a\bar z+b$ ; pour le centre, pose $\omega=x+iy$ et résous $\omega=a\bar\omega+b$.

## Étape clé
$b=1$ et $a=2i$.

## Corrigé
**1.** $f(z)=az+b$ avec $f(0)=b=1$ et $f(1)=a+1=1+2i$, donc $a=2i$ et $f(z)=2iz+1$. Le rapport est $|2i|=2$ et l'angle $\arg(2i)=\frac\pi2$.

Comme $a\neq 1$, $f$ a un unique point fixe :
$$
\omega=2i\omega+1\iff\omega=\frac{1}{1-2i}=\frac{1+2i}{5}.
$$
Vérification : $f\left(\frac{1+2i}{5}\right)=\frac{2i-4}{5}+1=\frac{1+2i}{5}$.

**2.** $g(z)=a\bar z+b$ avec $g(0)=b=1$ et $g(1)=a+1=1+2i$, donc $g(z)=2i\bar z+1$, de rapport $2$. Comme $2\neq 1$, $g$ a un unique point fixe. Avec $\omega=x+iy$ :
$$
x+iy=2i(x-iy)+1=(2y+1)+2ix\iff x=2y+1\ \text{et}\ y=2x\iff x=-\frac13,\ y=-\frac23.
$$
Le centre est $\Omega'\left(-\frac{1+2i}{3}\right)$ ; on vérifie $g(\omega)=2i\left(-\frac13+\frac{2i}{3}\right)+1=-\frac13-\frac{2i}{3}=\omega$.

En retranchant $\omega=2i\bar\omega+1$, on obtient $g(z)-\omega=2\cdot i\,\overline{(z-\omega)}$. Or $z-\omega\mapsto i\,\overline{(z-\omega)}=e^{2i\pi/4}\,\overline{(z-\omega)}$ est la réflexion d'axe la droite passant par $\Omega'$ qui fait l'angle $\frac\pi4$ avec $(Ox)$, c'est-à-dire $y=x-\frac13$. Donc $g$ est la composée (commutative) de cette réflexion et de l'homothétie de centre $\Omega'$ et de rapport $2$.

## Erreurs fréquentes
- Écrire $\omega=\frac{b}{a-1}$ : le signe est faux.
- Oublier de multiplier par le conjugué $1+2i$ du dénominateur.
