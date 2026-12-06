---
id: formes-lineaires-hyperplans-demo-1
type: demonstration
titre: "Inclusion de noyaux et proportionnalité"
notions: [formes-lineaires-hyperplans]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $\varphi,\psi$ deux formes linéaires sur un $\mathbb{K}$-espace vectoriel $E$ telles que $\operatorname{Ker}\varphi\subset\operatorname{Ker}\psi$. Montre qu'il existe $\lambda\in\mathbb{K}$ tel que $\psi=\lambda\varphi$.

## Indices
1. Traite à part le cas $\varphi=0$.
2. Sinon, fixe $u$ tel que $\varphi(u)\neq 0$ et pose $\lambda=\frac{\psi(u)}{\varphi(u)}$.
3. Pour $x\in E$, que vaut $\varphi\Big(x-\frac{\varphi(x)}{\varphi(u)}u\Big)$ ?

## Étape clé
Tout $x$ s'écrit $x=h+\frac{\varphi(x)}{\varphi(u)}u$ avec $h\in\operatorname{Ker}\varphi$.

## Corrigé
**Cas $\varphi=0$.** Alors $\operatorname{Ker}\varphi=E\subset\operatorname{Ker}\psi$, donc $\psi=0=0\cdot\varphi$.

**Cas $\varphi\neq 0$.** Fixons $u\in E$ tel que $\varphi(u)\neq 0$ et posons $\lambda=\frac{\psi(u)}{\varphi(u)}$. Soit $x\in E$ et $h=x-\frac{\varphi(x)}{\varphi(u)}u$. Par linéarité, $\varphi(h)=\varphi(x)-\varphi(x)=0$, donc $h\in\operatorname{Ker}\varphi\subset\operatorname{Ker}\psi$. Alors
$$
\psi(x)=\psi(h)+\frac{\varphi(x)}{\varphi(u)}\psi(u)=0+\lambda\varphi(x).
$$
Donc $\psi=\lambda\varphi$. La preuve n'utilise pas la dimension de $E$.

## Erreurs fréquentes
- Définir $\lambda$ par $\frac{\psi(x)}{\varphi(x)}$ sans montrer que ce quotient ne dépend pas de $x$.
- Oublier le cas $\varphi=0$, où $u$ n'existe pas.
