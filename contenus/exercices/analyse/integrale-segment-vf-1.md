---
id: integrale-segment-vf-1
type: vrai-faux
titre: "Carré de l'intégrale et intégrale du carré"
notions: [integrale-segment]
geste: rediger-preuve
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Pour toute fonction $f$ continue sur $[0,1]$,

$$
\left(\int_0^1 f(x)\,\mathrm{d}x\right)^2\leq\int_0^1 f(x)^2\,\mathrm{d}x .
$$

Justifie ta réponse, puis détermine les fonctions pour lesquelles il y a égalité.

## Indices
1. Note $m=\int_0^1 f$ (la valeur moyenne de $f$ sur $[0,1]$) et intéresse-toi à $\int_0^1\big(f(x)-m\big)^2\,\mathrm{d}x$.
2. Développe le carré et utilise la linéarité ; n'oublie pas que $\int_0^1 m^2\,\mathrm{d}x=m^2$.
3. Pour le cas d'égalité, pense à la stricte positivité.

## Étape clé
Écrire $0\leq\int_0^1(f-m)^2=\int_0^1 f^2-2m\int_0^1 f+m^2=\int_0^1 f^2-m^2$.

## Corrigé
**Vrai.** Posons $m=\int_0^1 f(x)\,\mathrm{d}x$. La fonction $(f-m)^2$ est continue et positive sur $[0,1]$, donc par positivité de l'intégrale (les bornes sont dans l'ordre)

$$
0\leq\int_0^1\big(f(x)-m\big)^2\,\mathrm{d}x .
$$

Par linéarité,

$$
\int_0^1\big(f-m\big)^2=\int_0^1 f^2-2m\int_0^1 f+m^2\int_0^1 1=\int_0^1 f^2-2m^2+m^2=\int_0^1 f^2-m^2 .
$$

Donc $m^2\leq\int_0^1 f^2$, ce qui est l'inégalité demandée.

**Cas d'égalité.** Il y a égalité si et seulement si $\int_0^1(f-m)^2=0$. La fonction $(f-m)^2$ étant continue et positive sur $[0,1]$, la stricte positivité donne $f=m$ sur $[0,1]$ : $f$ est constante. Réciproquement, une fonction constante égale à $c$ donne $c^2$ des deux côtés. L'égalité a donc lieu exactement pour les fonctions constantes.

**Remarques.** L'inégalité est fausse sur un segment de longueur différente de $1$ sans adaptation : sur $[0,2]$ avec $f=1$, $\left(\int_0^2 1\right)^2=4>2=\int_0^2 1$. La version générale est $\left(\int_a^b f\right)^2\leq(b-a)\int_a^b f^2$, cas particulier de l'inégalité de Cauchy-Schwarz $\left(\int_a^b fg\right)^2\leq\int_a^b f^2\int_a^b g^2$ avec $g=1$.

## Erreurs fréquentes
- Écrire $\left(\int f\right)^2=\int f^2$ en « passant le carré sous l'intégrale » : c'est faux en général ($f(x)=x$ donne $\frac14$ et $\frac13$).
- Oublier que $\int_0^1 m^2\,\mathrm{d}x=m^2$ uniquement parce que l'intervalle est de longueur $1$.
- Conclure au cas d'égalité sans invoquer la continuité de $(f-m)^2$.
