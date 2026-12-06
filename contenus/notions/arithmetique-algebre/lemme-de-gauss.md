---
id: lemme-de-gauss
titre: "Lemme de Gauss"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[theoreme-bezout]]"]
ouvre_sur: ["[[equations-diophantiennes]]", "[[petit-theoreme-fermat]]"]
voir_aussi: ["[[nombres-premiers]]", "[[decomposition-facteurs-premiers]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Lemme de Gauss.** Soit $a, b, c \in \mathbb{Z}$. Si $a \mid bc$ et $\operatorname{pgcd}(a, b) = 1$, alors $a \mid c$.

**Preuve.** Par le [[theoreme-bezout]], il existe $u, v \in \mathbb{Z}$ avec $au + bv = 1$. Alors $c = acu + bcv$ ; or $a \mid acu$ et $a \mid bcv$, donc $a \mid c$.

## Conséquences

1. **Lemme d'Euclide** : si $p$ est premier et $p \mid bc$, alors $p \mid b$ ou $p \mid c$. C'est la clé de l'unicité dans la [[decomposition-facteurs-premiers]].
2. **Divisibilité par un produit** : si $a \mid n$, $b \mid n$ et $\operatorname{pgcd}(a, b) = 1$, alors $ab \mid n$. (On écrit $n = ak$ ; $b \mid ak$ et $b$ premier avec $a$ donnent $b \mid k$.)
3. **Inversibles modulo $n$** : si $\operatorname{pgcd}(a, n) = 1$ et $ax \equiv ay \pmod n$, alors $x \equiv y \pmod n$ : on peut « simplifier » par $a$.

## Exemples et contre-exemples

- Hypothèse indispensable : $6 \mid 4 \times 3$, mais $6 \nmid 3$ (et $\operatorname{pgcd}(6, 4) = 2$).
- Résolution de $7x = 12y$ dans $\mathbb{Z}^2$ : $7 \mid 12y$ et $\operatorname{pgcd}(7, 12) = 1$ donnent $y = 7k$, puis $x = 12k$, $k \in \mathbb{Z}$ ; réciproquement ces couples conviennent.
- Point 2 en défaut sans l'hypothèse : $4 \mid 12$ et $6 \mid 12$, mais $24 \nmid 12$.

## Erreurs classiques

- Oublier de vérifier (et d'écrire) que $a$ et $b$ sont premiers entre eux.
- Conclure $a \mid c$ de $a \mid bc$ et $a \nmid b$ : c'est faux si $a$ n'est pas premier.
- Simplifier une congruence par un facteur non inversible : $2 \times 1 \equiv 2 \times 4 \pmod 6$ mais $1 \not\equiv 4 \pmod 6$.

## À l'oral

Bac+5 : leçons 07 (PGCD) et 06 ; il prépare les [[equations-diophantiennes]] et le [[petit-theoreme-fermat]]. Au lycée, il est au programme de terminale (option mathématiques expertes), démontré à partir de Bézout. L'analogue dans $\mathbb{K}[X]$ figure dans [[arithmetique-polynomes]].
