---
id: methodes-approchees-integrales-demo-1
type: demonstration
titre: "Majorer l'erreur de la méthode des trapèzes"
notions: [methodes-approchees-integrales]
geste: rediger-preuve
difficulte: 3
duree: 30
profils: []
confusions: [majoration-erreur-sans-regularite]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ de classe $C^2$ sur $[a,b]$, $a<b$, et $M_2=\max_{[a,b]}|f''|$.

1. Soit $[\alpha,\beta]\subset[a,b]$, $h=\beta-\alpha>0$, et $\psi(t)=\frac{(t-\alpha)(t-\beta)}2$. Montre que
   $$
   \int_\alpha^\beta\psi(t)f''(t)\,\mathrm{d}t=\int_\alpha^\beta f(t)\,\mathrm{d}t-h\,\frac{f(\alpha)+f(\beta)}2 .
   $$
2. En déduire que $\left|\int_\alpha^\beta f-h\frac{f(\alpha)+f(\beta)}2\right|\leq\frac{M_2h^3}{12}$.
3. En déduire la majoration $\left|\int_a^bf-T_n\right|\leq\frac{(b-a)^3M_2}{12n^2}$.
4. Montre que la constante $\frac1{12}$ ne peut pas être améliorée.

## Indices
1. Calcule $\psi(\alpha)$, $\psi(\beta)$, $\psi'$ et $\psi''$.
2. Fais deux intégrations par parties, en dérivant $\psi$ à chaque fois.
3. $\psi\leq0$ sur $[\alpha,\beta]$, et $\int_\alpha^\beta(t-\alpha)(\beta-t)\,\mathrm{d}t=\frac{h^3}6$.
4. Pour 4, teste $f(x)=x^2$ sur $[0,1]$ avec $n=1$.

## Étape clé
Les deux intégrations par parties, licites parce que $\psi$ est polynomiale et $f$ de classe $C^2$, et la nullité de $\psi$ aux bornes.

## Corrigé
**1.** $\psi$ est polynomiale, $\psi(\alpha)=\psi(\beta)=0$, $\psi'(t)=t-\frac{\alpha+\beta}2$, $\psi''=1$ ; en particulier $\psi'(\beta)=\frac h2$ et $\psi'(\alpha)=-\frac h2$. Comme $f'$ et $\psi$ sont de classe $C^1$ sur $[\alpha,\beta]$, une intégration par parties donne

$$
\int_\alpha^\beta\psi f''=\big[\psi f'\big]_\alpha^\beta-\int_\alpha^\beta\psi'f'=-\int_\alpha^\beta\psi'f' .
$$

Comme $f$ et $\psi'$ sont de classe $C^1$, une seconde intégration par parties donne

$$
\int_\alpha^\beta\psi'f'=\big[\psi'f\big]_\alpha^\beta-\int_\alpha^\beta\psi''f=\frac h2f(\beta)+\frac h2f(\alpha)-\int_\alpha^\beta f .
$$

D'où le résultat.

**2.** Pour $t\in[\alpha,\beta]$, $t-\alpha\geq0$ et $t-\beta\leq0$, donc $|\psi(t)|=\frac{(t-\alpha)(\beta-t)}2$. Par l'inégalité triangulaire et la croissance de l'intégrale,

$$
\left|\int_\alpha^\beta\psi f''\right|\leq M_2\int_\alpha^\beta\frac{(t-\alpha)(\beta-t)}2\,\mathrm{d}t=\frac{M_2}2\cdot\frac{h^3}6=\frac{M_2h^3}{12} .
$$

(Calcul : avec $s=t-\alpha$, $\int_0^hs(h-s)\,\mathrm{d}s=\frac{h^3}2-\frac{h^3}3=\frac{h^3}6$.)

**3.** Avec $h=\frac{b-a}n$ et $x_k=a+kh$, on a $T_n=\sum_{k=0}^{n-1}h\frac{f(x_k)+f(x_{k+1})}2$ et, par Chasles, $\int_a^bf=\sum_{k=0}^{n-1}\int_{x_k}^{x_{k+1}}f$. Par l'inégalité triangulaire et 2,

$$
\left|\int_a^bf-T_n\right|\leq\sum_{k=0}^{n-1}\frac{M_2h^3}{12}=n\cdot\frac{M_2(b-a)^3}{12n^3}=\frac{(b-a)^3M_2}{12n^2} .
$$

**4.** Pour $f(x)=x^2$ sur $[0,1]$ et $n=1$ : $M_2=2$, $T_1=\frac{0+1}2=\frac12$ et $\int_0^1x^2\,\mathrm{d}x=\frac13$. L'erreur vaut $\frac16=\frac{1\times2}{12}$ : la majoration est atteinte, aucune constante plus petite que $\frac1{12}$ ne convient.

## Erreurs fréquentes
- Ne pas justifier les intégrations par parties ($f'$ de classe $C^1$ : c'est là qu'intervient l'hypothèse $C^2$).
- Oublier que $\psi$ est négative et écrire $\int\psi f''\leq M_2\int\psi$.
- Sommer les erreurs sans inégalité triangulaire.
