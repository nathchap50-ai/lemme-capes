---
id: familles-libres
titre: "Familles libres"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[familles-generatrices]]"]
ouvre_sur: ["[[bases-dimension]]"]
voir_aussi: ["[[familles-generatrices]]", "[[base-incomplete]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une famille finie $(x_1,\dots,x_n)$ de vecteurs d'un $\mathbb{K}$-espace vectoriel $E$ est **libre** si
$$
\forall (\lambda_1,\dots,\lambda_n)\in\mathbb{K}^n,\quad \sum_{k=1}^{n}\lambda_k x_k=0_E \implies \lambda_1=\dots=\lambda_n=0.
$$
Sinon elle est **liée**. Une famille infinie est libre si toutes ses sous-familles finies le sont. Une famille libre donne au plus une écriture de chaque vecteur comme combinaison linéaire de ses éléments.

## Énoncé

- Une famille contenant le vecteur nul, ou deux fois le même vecteur, est liée. Toute sous-famille d'une famille libre est libre.
- $(x_1,\dots,x_n)$ (avec $n\geq 2$) est liée si et seulement si l'un des $x_k$ est combinaison linéaire des autres. Pour deux vecteurs : liée si et seulement s'ils sont colinéaires.
- Si $(x_1,\dots,x_n)$ est libre et $x_{n+1}\notin\operatorname{Vect}(x_1,\dots,x_n)$, alors $(x_1,\dots,x_{n+1})$ est libre.
- Une famille de fonctions polynomiales non nulles de degrés deux à deux distincts est libre (de même pour les polynômes de $\mathbb{K}[X]$).

## Exemples et contre-exemples

- $(\cos,\sin)$ est libre dans $\mathcal{F}(\mathbb{R},\mathbb{R})$ : si $\lambda\cos+\mu\sin=0$, l'évaluation en $0$ donne $\lambda=0$, puis en $\frac{\pi}{2}$ donne $\mu=0$.
- $\big((1,0),(0,1),(1,1)\big)$ est liée alors que ses vecteurs sont deux à deux non colinéaires.
- $(1,i)$ est libre dans $\mathbb{C}$ vu comme $\mathbb{R}$-espace vectoriel, liée dans $\mathbb{C}$ vu comme $\mathbb{C}$-espace vectoriel ($i\cdot 1-1\cdot i=0$).

## Erreurs classiques

- Conclure qu'une famille d'au moins trois vecteurs est libre parce que ses vecteurs sont deux à deux non colinéaires.
- Vérifier qu'**une** combinaison particulière est non nulle, au lieu de partir d'une combinaison nulle quelconque.
- Pour des fonctions, évaluer en un seul point : on obtient une seule équation pour plusieurs inconnues.
- Oublier le corps de base (exemple de $(1,i)$).

## À l'oral

Notion mise en jeu à l'oral bac+3 (définition, caractérisation, exemples dans les espaces de fonctions). Au lycée, la colinéarité de deux vecteurs et le critère $xy'-x'y=0$ en sont la version élémentaire (leçons 18 et 22).
