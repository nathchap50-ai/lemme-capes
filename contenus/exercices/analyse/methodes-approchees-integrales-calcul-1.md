---
id: methodes-approchees-integrales-calcul-1
type: calcul
titre: "Approcher π par la méthode des trapèzes"
notions: [methodes-approchees-integrales]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [majoration-erreur-sans-regularite]
reponse: '\frac{31}{40}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f(x)=\dfrac1{1+x^2}$ sur $[0,1]$, de sorte que $\int_0^1f=\frac\pi4$.

1. Calcule l'approximation $T_2$ de $\int_0^1f$ par la méthode des trapèzes à $2$ intervalles.
2. Calcule $f''$ et détermine $M_2=\max_{[0,1]}|f''|$.
3. En déduire un encadrement de $\pi$.

## Indices
1. Avec $h=\frac12$ : $T_2=\frac12\left(\frac{f(0)+f(1)}2+f\left(\frac12\right)\right)$.
2. Tu dois trouver $f''(x)=\frac{6x^2-2}{(1+x^2)^3}$.
3. Pour le maximum de $|f''|$, étudie le signe de $f'''$ sur $[0,1]$.
4. La majoration des trapèzes est $\frac{(b-a)^3M_2}{12n^2}$.

## Étape clé
Déterminer $M_2$ comme un maximum sur tout le segment, par l'étude des variations de $f''$.

## Corrigé
**1.** $f(0)=1$, $f\left(\frac12\right)=\frac45$, $f(1)=\frac12$. Donc

$$
T_2=\frac12\left(\frac{1+\frac12}2+\frac45\right)=\frac12\left(\frac34+\frac45\right)=\frac12\cdot\frac{31}{20}=\frac{31}{40}=0{,}775 .
$$

**2.** $f'(x)=-\frac{2x}{(1+x^2)^2}$, puis

$$
f''(x)=\frac{-2(1+x^2)^2+2x\cdot2(1+x^2)\cdot2x}{(1+x^2)^4}=\frac{-2(1+x^2)+8x^2}{(1+x^2)^3}=\frac{6x^2-2}{(1+x^2)^3}.
$$

En dérivant encore, on obtient $f'''(x)=\frac{24x(1-x^2)}{(1+x^2)^4}\geq0$ sur $[0,1]$. Donc $f''$ croît de $f''(0)=-2$ à $f''(1)=\frac48=\frac12$, et $M_2=\max(|-2|,|\tfrac12|)=2$.

**3.** $f$ est de classe $C^2$ sur $[0,1]$, donc $\left|\frac\pi4-T_2\right|\leq\frac{1^3\times2}{12\times2^2}=\frac1{24}$. Ainsi $\frac{31}{40}-\frac1{24}\leq\frac\pi4\leq\frac{31}{40}+\frac1{24}$, soit, en multipliant par $4$ :

$$
3{,}1-\frac16\leq\pi\leq3{,}1+\frac16,\qquad\text{donc }2{,}93<\pi<3{,}27 .
$$

(L'erreur réelle est $\frac\pi4-\frac{31}{40}\approx0{,}0104$, nettement inférieure à la borne $\frac{1}{24}\approx0{,}0417$.)

## Erreurs fréquentes
- Prendre $M_2=|f''(1)|=\frac12$ : le maximum de $|f''|$ est atteint en $0$.
- Oublier le facteur $\frac12$ devant $f(0)$ et $f(1)$.
- Annoncer « $\pi\approx3{,}1$ à $10^{-2}$ près » : la majoration ne garantit qu'une précision de $\frac16$ sur $\pi$.
