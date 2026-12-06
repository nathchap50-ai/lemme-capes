---
id: methodes-approchees-integrales
titre: "Calcul approché d'intégrales : rectangles et trapèzes"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[sommes-de-riemann]]"]
ouvre_sur: []
voir_aussi: ["[[integration-par-parties]]", "[[taylor-reste-integral]]", "[[convexite]]", "[[fonctions-python]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $a<b$, $f$ continue sur $[a,b]$, $n\in\mathbb{N}^*$, $h=\frac{b-a}n$ et $x_k=a+kh$ pour $k\in\llbracket0,n\rrbracket$.

- **Rectangles à gauche** : $R_n=h\sum_{k=0}^{n-1}f(x_k)$ ; à droite : $R'_n=h\sum_{k=1}^{n}f(x_k)$.
- **Point milieu** : $M_n=h\sum_{k=0}^{n-1}f\!\left(\frac{x_k+x_{k+1}}2\right)$.
- **Trapèzes** : $T_n=h\left(\frac{f(a)+f(b)}2+\sum_{k=1}^{n-1}f(x_k)\right)=\frac{R_n+R'_n}2$. Sur chaque $[x_k,x_{k+1}]$, on remplace $f$ par la fonction affine qui coïncide avec $f$ aux deux extrémités.

Les trois suites tendent vers $\int_a^bf$ dès que $f$ est continue ([[sommes-de-riemann]]).

## Énoncé

Majorations de l'erreur, avec $M_1=\max_{[a,b]}|f'|$ et $M_2=\max_{[a,b]}|f''|$ :

1. **Rectangles** (à gauche ou à droite), si $f$ est de classe $C^1$ sur $[a,b]$ :
   $$
   \left|\int_a^bf-R_n\right|\leq\frac{(b-a)^2M_1}{2n}.
   $$
2. **Trapèzes**, si $f$ est de classe $C^2$ sur $[a,b]$ :
   $$
   \left|\int_a^bf-T_n\right|\leq\frac{(b-a)^3M_2}{12n^2}.
   $$
3. **Point milieu**, si $f$ est de classe $C^2$ sur $[a,b]$ : $\left|\int_a^bf-M_n\right|\leq\frac{(b-a)^3M_2}{24n^2}$.

Conséquences : doubler $n$ divise la majoration par $2$ pour les rectangles, par $4$ pour les trapèzes et le point milieu. Les trapèzes et le point milieu sont exacts pour les fonctions affines ($M_2=0$) ; les rectangles seulement pour les constantes. Si $f$ est convexe et $C^2$, $M_n\leq\int_a^bf\leq T_n$ ([[convexite]]).

## Hypothèses à vérifier

- **$C^1$ pour la majoration des rectangles** : $f(x)=\sqrt x$ est continue sur $[0,1]$ mais $f'$ n'est pas bornée au voisinage de $0$ ; $M_1$ n'existe pas et la majoration 1 ne s'applique pas. (Ici $f$ est croissante, et la majoration des fonctions monotones, $\frac{(b-a)|f(b)-f(a)|}{n}=\frac1n$, reste valable.)
- **$C^2$ pour les trapèzes** : pour $f(x)=x|x|$ sur $[-1,1]$, de classe $C^1$ mais pas $C^2$ ($f''$ vaut $-2$ à gauche de $0$ et $2$ à droite, sans dérivée seconde en $0$), la majoration 2 n'a pas de sens telle quelle ; il faut découper en $0$.
- **$M_1$, $M_2$ sont des majorants sur tout $[a,b]$**, pas des valeurs en un point : pour $\frac1{1+x^2}$ sur $[0,1]$, $|f''(1)|=\frac12$ mais $M_2=|f''(0)|=2$.

## Démonstration

**Rectangles.** Voir [[sommes-de-riemann]] : sur $[x_k,x_{k+1}]$, l'inégalité des accroissements finis donne $|f(t)-f(x_k)|\leq M_1(t-x_k)$, d'où une erreur au plus $M_1\frac{h^2}2$ par intervalle et $nM_1\frac{h^2}2=\frac{(b-a)^2M_1}{2n}$ au total.

**Trapèzes.** Sur un intervalle $[\alpha,\beta]$ de longueur $h$, posons $\psi(t)=\frac{(t-\alpha)(t-\beta)}2$, de sorte que $\psi(\alpha)=\psi(\beta)=0$, $\psi'(t)=t-\frac{\alpha+\beta}2$ et $\psi\leq0$ sur $[\alpha,\beta]$. Comme $f$ est $C^2$, deux [[integration-par-parties|intégrations par parties]] donnent

$$
\int_\alpha^\beta\psi f''=\big[\psi f'\big]_\alpha^\beta-\int_\alpha^\beta\psi'f'=-\Big[\psi'f\Big]_\alpha^\beta+\int_\alpha^\beta f=\int_\alpha^\beta f-h\,\frac{f(\alpha)+f(\beta)}2 ,
$$

car $\psi'(\beta)=\frac h2$ et $\psi'(\alpha)=-\frac h2$. Donc l'erreur sur $[\alpha,\beta]$ est majorée par $M_2\int_\alpha^\beta|\psi|=\frac{M_2}2\int_\alpha^\beta(t-\alpha)(\beta-t)\,\mathrm{d}t=\frac{M_2h^3}{12}$. En sommant sur les $n$ intervalles : $n\frac{M_2h^3}{12}=\frac{(b-a)^3M_2}{12n^2}$.

**Point milieu.** Avec $m=\frac{\alpha+\beta}2$, l'inégalité de [[taylor-reste-integral|Taylor-Lagrange]] donne $|f(t)-f(m)-f'(m)(t-m)|\leq\frac{M_2(t-m)^2}2$ ; comme $\int_\alpha^\beta(t-m)\,\mathrm{d}t=0$, l'erreur sur $[\alpha,\beta]$ est au plus $\frac{M_2}2\int_\alpha^\beta(t-m)^2\,\mathrm{d}t=\frac{M_2h^3}{24}$.

## Exemples et contre-exemples

- $\ln2=\int_1^2\frac{\mathrm{d}t}t$, $f''(t)=\frac2{t^3}$, $M_2=2$. $T_1=\frac34$, $T_2=\frac{17}{24}\approx0{,}7083$ (erreur $\approx0{,}015\leq\frac1{24}$). Pour garantir une erreur inférieure à $10^{-3}$ : $\frac{1}{6n^2}<10^{-3}$ dès $n\geq13$ par les trapèzes, alors que les rectangles ($M_1=1$, $\frac1{2n}<10^{-3}$) demandent $n\geq501$.
- $\frac\pi4=\int_0^1\frac{\mathrm{d}x}{1+x^2}$ : $T_2=\frac{31}{40}=0{,}775$, avec la garantie $\left|\frac\pi4-T_2\right|\leq\frac2{12\times4}=\frac1{24}$.
- Les trapèzes ne sont pas exacts pour $x^2$ : sur $[0,1]$, $T_1=\frac12$ et $\int_0^1x^2\,\mathrm{d}x=\frac13$ ; l'erreur $\frac16$ atteint exactement la borne $\frac{1\times2}{12}$.

Algorithme (Python) :

```python
def trapezes(f, a, b, n):
    h = (b - a) / n
    s = (f(a) + f(b)) / 2
    for k in range(1, n):
        s = s + f(a + k * h)
    return h * s
```

## Erreurs classiques

- Utiliser $|f'|$ ou $|f''|$ en un point au lieu de son maximum sur $[a,b]$.
- Se tromper de puissance : la majoration des trapèzes est en $\frac1{n^2}$, celle des rectangles en $\frac1n$.
- Oublier le facteur $\frac12$ devant $f(a)$ et $f(b)$ dans $T_n$, ou compter $n+1$ rectangles.
- Confondre « majoration de l'erreur » et « erreur » : la borne garantit une précision, la valeur exacte de l'erreur est inconnue en général.
- Ne pas savoir programmer la méthode : le rapport du jury bac+5 2026 (épreuve 1) note que l'algorithmique et les méthodes d'approximation, au programme, ont été très peu traitées.

## À l'oral

- **Leçons bac+5** : 38 (calculs d'intégrales, méthodes approchées), 41 (problèmes et algorithmes), 37. Au lycée, la méthode des rectangles se programme en Python, souvent pour une fonction monotone avec l'encadrement $R_n\leq\int\leq R'_n$ ; les trapèzes s'y ajoutent naturellement.
- **Développement possible** : majoration de l'erreur de la méthode des trapèzes par la fonction auxiliaire $\psi$ ; ou comparaison des deux méthodes sur $\ln2$ avec le nombre de subdivisions nécessaire pour une précision donnée.
- **Oral 1 bac+3** : énoncer les deux majorations avec leurs hypothèses ($C^1$, $C^2$), démontrer celle des rectangles, savoir expliquer l'ordre $\frac1n$ contre $\frac1{n^2}$.

## Pour aller plus loin

La méthode de Simpson, $\frac h6\big(f(x_k)+4f(m_k)+f(x_{k+1})\big)$ sur chaque intervalle, est exacte pour les polynômes de degré au plus $3$ ; pour $f$ de classe $C^4$, l'erreur est majorée par $\frac{(b-a)^5M_4}{2880n^4}$.
