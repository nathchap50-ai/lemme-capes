---
id: somme-directe-demo-1
type: demonstration
titre: "Fonctions paires et fonctions impaires"
notions: [somme-directe]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Dans $E=\mathcal{F}(\mathbb{R},\mathbb{R})$, on note $\mathcal{P}$ l'ensemble des fonctions paires et $\mathcal{I}$ celui des fonctions impaires. Montre que $\mathcal{P}$ et $\mathcal{I}$ sont des sous-espaces de $E$ et que $E=\mathcal{P}\oplus\mathcal{I}$.

## Indices
1. Pour la somme directe, procède par analyse-synthèse : suppose $f=g+h$ avec $g$ paire et $h$ impaire, et évalue en $-x$.
2. Tu obtiens deux équations en $g(x)$ et $h(x)$ : résous-les.
3. L'analyse donne l'unicité, la synthèse l'existence.

## Étape clé
Écrire $f(-x)=g(x)-h(x)$ à côté de $f(x)=g(x)+h(x)$, ce qui détermine $g$ et $h$.

## Corrigé
**Sous-espaces.** La fonction nulle est paire et impaire. Si $f,g$ sont paires et $\lambda\in\mathbb{R}$, $(\lambda f+g)(-x)=\lambda f(x)+g(x)$ : $\lambda f+g$ est paire. De même pour $\mathcal{I}$.

**Analyse (unicité).** Soit $f\in E$ et supposons $f=g+h$ avec $g\in\mathcal{P}$, $h\in\mathcal{I}$. Pour tout $x$ :
$$
f(x)=g(x)+h(x),\qquad f(-x)=g(x)-h(x).
$$
Donc $g(x)=\dfrac{f(x)+f(-x)}{2}$ et $h(x)=\dfrac{f(x)-f(-x)}{2}$ : $g$ et $h$ sont déterminées par $f$.

**Synthèse (existence).** Pour $f\in E$, posons $g(x)=\frac{f(x)+f(-x)}{2}$ et $h(x)=\frac{f(x)-f(-x)}{2}$. Alors $g(-x)=g(x)$, $h(-x)=-h(x)$ et $g+h=f$.

Tout $f\in E$ s'écrit donc de manière unique comme somme d'une fonction paire et d'une fonction impaire : $E=\mathcal{P}\oplus\mathcal{I}$.

**Variante pour l'unicité.** Si $f\in\mathcal{P}\cap\mathcal{I}$, alors $f(x)=f(-x)=-f(x)$, donc $f(x)=0$ pour tout $x$ : $\mathcal{P}\cap\mathcal{I}=\{0\}$.

Exemple : $\exp=\operatorname{ch}+\operatorname{sh}$.

## Erreurs fréquentes
- Ne montrer que $\mathcal{P}\cap\mathcal{I}=\{0\}$ : il manque $\mathcal{P}+\mathcal{I}=E$, et ici l'argument de dimension n'est pas disponible ($E$ est de dimension infinie).
