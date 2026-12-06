---
id: produit-scalaire-abstrait
titre: "Produit scalaire et norme euclidienne"
domaine: geometrie
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[produit-scalaire-espace]]", "[[espaces-vectoriels]]"]
ouvre_sur: ["[[cauchy-schwarz]]", "[[bases-orthonormees]]"]
voir_aussi: ["[[produit-scalaire-plan]]", "[[matrices-symetriques-reelles]]", "[[integrale-segment]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un espace vectoriel réel. Un **produit scalaire** sur $E$ est une application $\varphi:E\times E\to\mathbb{R}$, notée $\langle x,y\rangle$, qui est :

- **bilinéaire** (linéaire par rapport à chaque variable) ;
- **symétrique** : $\langle y,x\rangle=\langle x,y\rangle$ ;
- **positive** : $\langle x,x\rangle\geq0$ pour tout $x$ ;
- **définie** : $\langle x,x\rangle=0\implies x=0$.

$(E,\langle\cdot,\cdot\rangle)$ est un espace **préhilbertien réel**, **euclidien** s'il est de dimension finie. La **norme associée** est $\|x\|=\sqrt{\langle x,x\rangle}$.

## Énoncé

1. **Identités de polarisation** : $\langle x,y\rangle=\frac12\left(\|x+y\|^2-\|x\|^2-\|y\|^2\right)=\frac14\left(\|x+y\|^2-\|x-y\|^2\right)$. Le produit scalaire est donc déterminé par la norme.
2. **Identité du parallélogramme** : $\|x+y\|^2+\|x-y\|^2=2\|x\|^2+2\|y\|^2$.
3. **Inégalité de Cauchy-Schwarz** $|\langle x,y\rangle|\leq\|x\|\,\|y\|$, d'où l'inégalité triangulaire : $\|\cdot\|$ est une norme (voir [[cauchy-schwarz]]).
4. **Pythagore** : $x\perp y\iff\|x+y\|^2=\|x\|^2+\|y\|^2$.
5. **Écriture matricielle.** Si $\mathcal{B}$ est une base de $E$ de dimension $n$ et $S=(\langle e_i,e_j\rangle)_{i,j}$, alors $\langle x,y\rangle={}^tXSY$ ; $S$ est symétrique et ses valeurs propres sont strictement positives. Dans une base orthonormée, $S=I_n$ (voir [[bases-orthonormees]]).

## Exemples et contre-exemples

- Sur $\mathbb{R}^n$ : $\langle x,y\rangle=\sum_{i=1}^{n}x_iy_i$ (produit scalaire canonique).
- Sur $C([a,b],\mathbb{R})$ avec $a<b$ : $\langle f,g\rangle=\int_a^b f(t)g(t)\,\mathrm{d}t$. Le caractère défini utilise la **continuité** : une fonction continue positive d'intégrale nulle sur $[a,b]$ est nulle. Sur l'espace des fonctions continues par morceaux, cette forme n'est pas définie.
- Sur $\mathcal{M}_n(\mathbb{R})$ : $\langle A,B\rangle=\mathrm{tr}({}^tAB)=\sum_{i,j}a_{ij}b_{ij}$.
- Sur $\mathbb{R}^2$, $\varphi(x,y)=x_1y_1-x_2y_2$ est bilinéaire symétrique mais pas positive : $\varphi((0,1),(0,1))=-1$. Et $\varphi(x,y)=x_1y_1$ est positive mais pas définie : $\varphi((0,1),(0,1))=0$.

## Erreurs classiques

- Oublier de vérifier le caractère **défini**, ou le démontrer sans invoquer la continuité dans le cas intégral.
- Croire que toute norme provient d'un produit scalaire : sur $\mathbb{R}^2$, $\|x\|_\infty=\max(|x_1|,|x_2|)$ ne vérifie pas l'identité du parallélogramme (avec $x=(1,0)$, $y=(0,1)$ : $1+1\neq 2+2$).
- Vérifier la linéarité par rapport à une seule variable sans invoquer la symétrie.

## À l'oral

Programme spécifique bac+5 et programme bac+3 (produit scalaire sur un espace de dimension finie) ; à l'oral bac+3, notion mise en jeu avec Cauchy-Schwarz et Gram-Schmidt.
