---
id: indicatrice-euler
titre: "Indicatrice d'Euler et théorème d'Euler"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[anneaux-z-nz]]", "[[groupes-cycliques]]"]
ouvre_sur: []
voir_aussi: ["[[petit-theoreme-fermat]]", "[[theoreme-chinois]]"]
origine: lemme
relecture: a-relire
---

## Définition

Pour $n \in \mathbb{N}^*$, l'**indicatrice d'Euler** $\varphi(n)$ est le nombre d'entiers $k \in \llbracket 1, n \rrbracket$ premiers avec $n$. Ainsi $\varphi(1) = 1$.

D'après [[anneaux-z-nz]] et [[groupes-cycliques]], $\varphi(n)$ est aussi :

- le cardinal du groupe $(\mathbb{Z}/n\mathbb{Z})^\times$ des inversibles de $\mathbb{Z}/n\mathbb{Z}$ ;
- le nombre de générateurs du groupe cyclique $(\mathbb{Z}/n\mathbb{Z}, +)$, ou de $\mathbb{U}_n$ (racines primitives $n$-ièmes de l'unité).

## Énoncé

1. Si $p$ est premier et $\alpha \in \mathbb{N}^*$, $\varphi(p^\alpha) = p^\alpha - p^{\alpha - 1}$ (on retire les $p^{\alpha-1}$ multiples de $p$).
2. **Multiplicativité.** Si $\operatorname{pgcd}(m, n) = 1$, $\varphi(mn) = \varphi(m)\varphi(n)$ (par le [[theoreme-chinois]]).
3. Par conséquent, si $n = \prod_{i=1}^{k} p_i^{\alpha_i}$, alors $\varphi(n) = n \prod_{i=1}^{k} \left(1 - \frac{1}{p_i}\right)$.
4. **Théorème d'Euler.** Si $n \in \mathbb{N}^*$ et $\operatorname{pgcd}(a, n) = 1$, alors $a^{\varphi(n)} \equiv 1 \pmod n$. C'est le théorème de Lagrange dans $(\mathbb{Z}/n\mathbb{Z})^\times$ ; pour $n$ premier, on retrouve le [[petit-theoreme-fermat]].
5. $\sum_{d \mid n} \varphi(d) = n$ (en classant les éléments de $\mathbb{Z}/n\mathbb{Z}$ selon leur ordre).

## Exemples et contre-exemples

- $\varphi(12) = 12 \times \frac{1}{2} \times \frac{2}{3} = 4$ : ce sont $1, 5, 7, 11$.
- Multiplicativité en défaut sans l'hypothèse : $\varphi(4) = 2 \neq \varphi(2)^2 = 1$.
- Les deux derniers chiffres de $7^{2026}$ : $\varphi(100) = 40$ et $2026 = 40 \times 50 + 26$, donc $7^{2026} \equiv 7^{26} \pmod{100}$ ; comme $7^4 = 2401 \equiv 1 \pmod{100}$, $7^{26} \equiv 7^2 = 49$. Les deux derniers chiffres sont $49$.

## Erreurs classiques

- Écrire $\varphi(p^\alpha) = (p-1)^\alpha$.
- Appliquer le théorème d'Euler sans vérifier $\operatorname{pgcd}(a, n) = 1$ : $2^{\varphi(4)} = 4 \equiv 0 \pmod 4$.
- Croire que $\varphi(n)$ est l'ordre de $a$ modulo $n$ (ici $7$ est d'ordre $4$ modulo $100$, et $\varphi(100) = 40$).

## À l'oral

Bac+3 et bac+5 : au programme (« générateurs, indicatrice d'Euler »). À l'oral, le théorème d'Euler prolonge naturellement la leçon 08 ; l'indicatrice n'est pas au programme du lycée.
