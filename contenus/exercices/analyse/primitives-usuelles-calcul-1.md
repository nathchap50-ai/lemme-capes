---
id: primitives-usuelles-calcul-1
type: calcul
titre: "Un trinôme sans racine au dénominateur"
notions: [primitives-usuelles]
utilise: [fonctions-trigonometriques-reciproques]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [primitive-sans-derivee-interieure]
reponse: '\ln 3 + \frac{2\pi}{3\sqrt{3}}'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule $\displaystyle I=\int_0^1\frac{2x+3}{x^2+x+1}\,\mathrm{d}x$.

## Indices
1. Le trinôme $x^2+x+1$ a-t-il des racines réelles ? Quelle est sa dérivée ?
2. Écris le numérateur sous la forme $(2x+1)+2$ : la première partie donne une forme $\frac{u'}{u}$.
3. Pour $\int_0^1\frac{\mathrm{d}x}{x^2+x+1}$, mets le trinôme sous forme canonique et utilise une primitive de $\frac{1}{a^2+v^2}$.

## Étape clé
Séparer le numérateur en « dérivée du dénominateur » plus une constante, puis traiter $\frac{1}{(x+\frac12)^2+\frac34}$ par $\arctan$, avec le bon facteur d'échelle $\frac{2}{\sqrt3}$.

## Corrigé
Le discriminant de $x^2+x+1$ vaut $-3<0$ : le trinôme est strictement positif sur $\mathbb{R}$ et l'intégrande est continu sur $[0,1]$. Comme $(x^2+x+1)'=2x+1$,
$$
\frac{2x+3}{x^2+x+1}=\frac{2x+1}{x^2+x+1}+\frac{2}{x^2+x+1}.
$$

*Première partie.* C'est $\frac{u'}{u}$ avec $u=x^2+x+1>0$ :
$$
\int_0^1\frac{2x+1}{x^2+x+1}\,\mathrm{d}x=\big[\ln(x^2+x+1)\big]_0^1=\ln3 .
$$

*Seconde partie.* $x^2+x+1=\left(x+\frac12\right)^2+\frac34=\frac34\left(1+\left(\frac{2x+1}{\sqrt3}\right)^2\right)$. Avec $v(x)=\frac{2x+1}{\sqrt3}$, de dérivée $\frac{2}{\sqrt3}$ :
$$
\frac{1}{x^2+x+1}=\frac43\cdot\frac{1}{1+v(x)^2}=\frac{2}{\sqrt3}\cdot\frac{v'(x)}{1+v(x)^2},
$$
qui a pour primitive $\frac{2}{\sqrt3}\arctan\frac{2x+1}{\sqrt3}$. Donc
$$
\int_0^1\frac{\mathrm{d}x}{x^2+x+1}=\frac{2}{\sqrt3}\left(\arctan\sqrt3-\arctan\frac{1}{\sqrt3}\right)=\frac{2}{\sqrt3}\left(\frac\pi3-\frac\pi6\right)=\frac{\pi}{3\sqrt3}.
$$

*Conclusion.*
$$
I=\ln3+\frac{2\pi}{3\sqrt3}\approx1{,}099+1{,}209=2{,}308 .
$$
Contrôle : l'intégrande décroît de $3$ (en $0$) à $\frac53$ (en $1$), donc $\frac53\leq I\leq3$.

## Erreurs fréquentes
- Écrire une primitive $\ln(x^2+x+1)$ pour tout l'intégrande, sans vérifier que le numérateur est exactement la dérivée du dénominateur.
- Oublier le facteur $\frac{2}{\sqrt3}$ en passant à $\arctan$ : la primitive de $\frac{1}{a^2+t^2}$ est $\frac1a\arctan\frac ta$.
- Chercher des racines réelles et tenter une décomposition $\frac{\alpha}{x-x_1}+\frac{\beta}{x-x_2}$ : le discriminant est négatif.
