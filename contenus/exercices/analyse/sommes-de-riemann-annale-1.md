---
id: sommes-de-riemann-annale-1
type: annale-question
titre: "Somme des entiers divisée par n²"
notions: [sommes-de-riemann]
geste: verifier-hypotheses
difficulte: 1
duree: 15
profils: []
confusions: [somme-de-n-termes-tendant-vers-zero]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques (bac+5), session 2026, première épreuve écrite, vrai-faux, question 7 (réécrite et prolongée)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
page: 5
---

## Énoncé
Pour $n\in\mathbb{N}^*$, on pose $u_n=\displaystyle\sum_{k=1}^n\frac{k}{n^2}$.

1. Vrai ou faux : la suite $(u_n)_{n\in\mathbb{N}^*}$ tend vers $0$. Justifie par un calcul exact de $u_n$.
2. Retrouve la limite de $(u_n)$ par un argument de sommes de Riemann.
3. Soit $p\in\mathbb{N}$. Détermine la limite de $v_n=\displaystyle\sum_{k=1}^n\frac{k^p}{n^{p+1}}$.

## Indices
1. Tu connais $\sum_{k=1}^nk$.
2. Écris $\frac{k}{n^2}=\frac1n\cdot\frac kn$.
3. Pour la question 3, écris $\frac{k^p}{n^{p+1}}=\frac1n\left(\frac kn\right)^p$.

## Étape clé
Ne pas conclure « chaque terme $\frac{k}{n^2}$ tend vers $0$, donc la somme aussi » : le nombre de termes croît avec $n$.

## Corrigé
**1.** L'assertion est **fausse**. On a $\sum_{k=1}^nk=\frac{n(n+1)}{2}$, donc

$$
u_n=\frac{1}{n^2}\cdot\frac{n(n+1)}2=\frac{n+1}{2n}\longrightarrow\frac12\neq0 .
$$

**2.** $u_n=\frac1n\sum_{k=1}^nf\!\left(\frac kn\right)$ avec $f:x\mapsto x$, continue sur $[0,1]$. Par le théorème sur les sommes de Riemann, $u_n\to\int_0^1x\,\mathrm{d}x=\frac12$.

**3.** $v_n=\frac1n\sum_{k=1}^n\left(\frac kn\right)^p$ est une somme de Riemann de $x\mapsto x^p$, continue sur $[0,1]$, donc

$$
\lim_{n\to+\infty}v_n=\int_0^1x^p\,\mathrm{d}x=\frac1{p+1}.
$$

(Pour $p=0$ : $v_n=1$ pour tout $n$, ce qui est cohérent.) Autrement dit, $\dfrac{(p+1)\sum_{k=1}^nk^p}{n^{p+1}}\to1$ : la somme $\sum_{k=1}^nk^p$ se comporte comme $\frac{n^{p+1}}{p+1}$ (on dira qu'elle lui est équivalente).

## Erreurs fréquentes
- Passer à la limite terme à terme dans une somme dont le nombre de termes dépend de $n$.
- Répondre « faux » sans calculer la limite : la justification attendue est un calcul.
- Oublier le cas $p=0$ ou écrire $\int_0^1 x^p\,\mathrm{d}x=\frac1p$.
