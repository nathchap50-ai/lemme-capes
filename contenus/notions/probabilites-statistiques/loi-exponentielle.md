---
id: loi-exponentielle
titre: "Loi exponentielle"
domaine: probabilites-statistiques
programmes: [licence, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[variables-a-densite]]", "[[fonction-exponentielle]]"]
ouvre_sur: []
voir_aussi: ["[[loi-geometrique]]", "[[integration-par-parties]]", "[[integrales-generalisees]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $\lambda>0$. Une variable aléatoire $X$ suit la **loi exponentielle** de paramètre $\lambda$, noté $X\sim\mathcal{E}(\lambda)$, si elle admet pour densité
$$
f(t)=\begin{cases}\lambda e^{-\lambda t}&\text{si }t\geq 0,\\ 0&\text{si }t<0.\end{cases}
$$

## Énoncé

Soit $X\sim\mathcal{E}(\lambda)$.

1. Pour tout $x\geq 0$, $P(X\leq x)=1-e^{-\lambda x}$ et $P(X>x)=e^{-\lambda x}$ ; $F_X(x)=0$ pour $x<0$.
2. $E(X)=\dfrac1\lambda$ et $V(X)=\dfrac{1}{\lambda^2}$ (intégrations par parties sur $[0,A]$, puis $A\to+\infty$).
3. **Absence de mémoire.** Pour tous $s,t\geq 0$, $P_{(X>s)}(X>s+t)=P(X>t)$.
4. **Caractérisation.** Réciproquement, si $X$ est une variable à densité, à valeurs positives, telle que $P(X>s)>0$ pour tout $s\geq 0$ et vérifiant la propriété 3, alors $X$ suit une loi exponentielle. Preuve : $G(t)=P(X>t)$ vérifie $G(s+t)=G(s)G(t)$, est continue et décroissante, donc $G(t)=e^{-\lambda t}$ avec $\lambda=-\ln G(1)>0$.

## Exemples et contre-exemples

- Durée de vie d'un composant en heures, modélisée par $\mathcal{E}(0{,}001)$ : durée moyenne $1000$ h ; $P(X>1000)=e^{-1}\approx 0{,}37$. La médiane est $\frac{\ln 2}{\lambda}\approx 693$ h, inférieure à la moyenne.
- Si $X\sim\mathcal{E}(\lambda)$, la partie entière supérieure $\lceil X\rceil$ suit la loi géométrique $\mathcal{G}(1-e^{-\lambda})$ sur $\mathbb{N}^*$ : $P(\lceil X\rceil>n)=P(X>n)=(e^{-\lambda})^n$.
- Un composant qui s'use (vieillissement) n'est pas bien modélisé par une loi exponentielle, puisque celle-ci est sans mémoire.

## Erreurs classiques

- Confondre le paramètre et l'espérance : $E(X)=\frac1\lambda$, pas $\lambda$.
- Écrire $V(X)=\frac1\lambda$.
- Oublier que la densité est nulle sur $]-\infty,0[$ dans le calcul de $F_X$.
- Interpréter l'absence de mémoire comme « la probabilité de panne augmente avec l'âge ».

## À l'oral

Leçon 04 (variables à densité) et leçon 40 (modèles d'évolution) ; lien avec la désintégration radioactive (leçon 44). Au lycée, la loi exponentielle figure dans l'option Mathématiques complémentaires de terminale.
