---
id: isometries-affines-plan-calcul-1
type: calcul
titre: "Une rotation en écriture complexe, puis comme composée de deux réflexions"
notions: [isometries-affines-plan]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '\omega=1+i\text{ ; }\mathcal{D}''\colon y=x'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans le plan complexe (repère orthonormé direct), $f(z)=iz+2$.

1. Justifie que $f$ est une rotation, donne son angle et l'affixe $\omega$ de son centre.
2. Soit $\mathcal{D}$ la droite d'équation $y=1$. Détermine la droite $\mathcal{D}'$ telle que $f=s_{\mathcal{D}'}\circ s_{\mathcal{D}}$, puis vérifie cette égalité en écriture complexe.

## Indices
1. $f$ est de la forme $z\mapsto az+b$ avec $|a|=1$ et $a\neq 1$.
2. Le centre est l'unique point fixe.
3. Pour la question 2, $\mathcal{D}'$ passe par le centre de $f$, et l'angle de $\mathcal{D}$ à $\mathcal{D}'$ vaut la moitié de l'angle de $f$.

## Étape clé
$\omega=i\omega+2\iff\omega=\frac{2}{1-i}$.

## Corrigé
**1.** $f(z)=az+b$ avec $a=i$, $|a|=1$ et $a\neq 1$ : $f$ est une rotation d'angle $\arg i=\frac\pi2$. Son centre est son unique point fixe :
$$
\omega=i\omega+2\iff\omega(1-i)=2\iff\omega=\frac{2}{1-i}=\frac{2(1+i)}{2}=1+i.
$$
Vérification : $f(1+i)=i(1+i)+2=i-1+2=1+i$.

**2.** $\mathcal{D}$ passe par $\Omega(1+i)$. La composée $s_{\mathcal{D}'}\circ s_{\mathcal{D}}$ est la rotation de centre $\Omega$ et d'angle $\frac\pi2$ si et seulement si $\mathcal{D}'$ passe par $\Omega$ et $2(\mathcal{D},\mathcal{D}')\equiv\frac\pi2\pmod{2\pi}$, soit $(\mathcal{D},\mathcal{D}')\equiv\frac\pi4\pmod\pi$. Comme $\mathcal{D}$ est horizontale, $\mathcal{D}'$ est la droite passant par $\Omega$ de pente $1$ : $y=x$.

Vérification. La réflexion d'axe $y=1$ s'écrit $x+iy\mapsto x+i(2-y)$, soit $s_{\mathcal{D}}(z)=\bar z+2i$. La réflexion d'axe $y=x$ échange les coordonnées : $s_{\mathcal{D}'}(z)=i\bar z$. Alors
$$
s_{\mathcal{D}'}\big(s_{\mathcal{D}}(z)\big)=i\,\overline{\bar z+2i}=i(z-2i)=iz+2=f(z).
$$
Dans l'autre ordre, $s_{\mathcal{D}}\circ s_{\mathcal{D}'}$ est la rotation de centre $\Omega$ et d'angle $-\frac\pi2$, c'est-à-dire $f^{-1}$.

## Erreurs fréquentes
- Prendre $\omega=b=2$ : c'est l'image de $0$, pas le centre.
- Oublier de multiplier par le conjugué pour obtenir la forme algébrique.
