---
id: espaces-vectoriels-demo-1
type: demonstration
titre: "Premières conséquences des axiomes"
notions: [espaces-vectoriels]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [scalaire-nul-vecteur-nul]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $E$ un $\mathbb{K}$-espace vectoriel. En n'utilisant que les axiomes, montre que pour tous $\lambda\in\mathbb{K}$ et $x\in E$ :
1. $0\cdot x=0_E$ ;
2. $\lambda\,0_E=0_E$ ;
3. $(-1)x=-x$ ;
4. $\lambda x=0_E\iff(\lambda=0$ ou $x=0_E)$.

## Indices
1. Pour le point 1, écris $0=0+0$ et utilise la distributivité $(\lambda+\mu)x=\lambda x+\mu x$.
2. Dans le groupe $(E,+)$, si $u+u=u$, alors $u=0_E$ : ajoute $-u$ des deux côtés.
3. Pour le point 3, calcule $x+(-1)x$ en écrivant $x=1\cdot x$.
4. Pour le sens direct du point 4, suppose $\lambda\neq 0$ et multiplie par $\lambda^{-1}$.

## Étape clé
Savoir que l'on doit **démontrer** $0\cdot x=0_E$ : ce n'est pas un axiome. Tout repose sur la remarque « $u+u=u\Rightarrow u=0_E$ » dans un groupe.

## Corrigé
**1.** $0\cdot x=(0+0)\cdot x=0\cdot x+0\cdot x$. En ajoutant $-(0\cdot x)$ aux deux membres, on obtient $0_E=0\cdot x$.

**2.** $\lambda 0_E=\lambda(0_E+0_E)=\lambda 0_E+\lambda 0_E$, d'où de même $\lambda 0_E=0_E$.

**3.** $x+(-1)x=1\cdot x+(-1)x=(1+(-1))x=0\cdot x=0_E$ par le point 1. Comme $(E,+)$ est commutatif, $(-1)x$ est l'opposé de $x$ : $(-1)x=-x$.

**4.** Si $\lambda=0$ ou $x=0_E$, les points 1 et 2 donnent $\lambda x=0_E$. Réciproquement, supposons $\lambda x=0_E$ et $\lambda\neq 0$. Alors, avec l'axiome $\lambda(\mu x)=(\lambda\mu)x$ et le point 2 :
$$
x=1\cdot x=(\lambda^{-1}\lambda)x=\lambda^{-1}(\lambda x)=\lambda^{-1}0_E=0_E.
$$

## Erreurs fréquentes
- Utiliser $0\cdot x=0_E$ comme un axiome dans la preuve du point 1.
- Oublier l'axiome $1\cdot x=x$ au point 4 : c'est lui qui permet d'écrire $x=(\lambda^{-1}\lambda)x$.
