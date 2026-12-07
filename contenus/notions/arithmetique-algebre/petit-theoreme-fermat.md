---
id: petit-theoreme-fermat
titre: "Petit théorème de Fermat"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[congruences]]", "[[lemme-de-gauss]]"]
ouvre_sur: []
voir_aussi: ["[[ordre-element-lagrange]]", "[[indicatrice-euler]]", "[[anneaux-z-nz]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $p$ un nombre premier.

1. Pour tout $a \in \mathbb{Z}$, $a^p \equiv a \pmod p$.
2. Pour tout $a \in \mathbb{Z}$ **non divisible par $p$**, $a^{p-1} \equiv 1 \pmod p$.

Les deux formes sont équivalentes : 2 entraîne 1 en multipliant par $a$ (et 1 est évidente si $p \mid a$) ; 1 entraîne 2 car on peut simplifier par $a$, premier avec $p$ ([[lemme-de-gauss]]).

**Trois preuves classiques.**

- **Par le binôme** (niveau terminale) : pour $1 \leq k \leq p-1$, $p \mid \binom{p}{k}$, d'où $(a+1)^p \equiv a^p + 1 \pmod p$ et une récurrence sur $a \in \mathbb{N}$ donne la forme 1 (puis $a \in \mathbb{Z}$ par réduction modulo $p$).
- **Par permutation** : si $p \nmid a$, les restes de $a, 2a, \dots, (p-1)a$ modulo $p$ sont $1, \dots, p-1$ dans un autre ordre ; en faisant le produit, $a^{p-1}(p-1)! \equiv (p-1)! \pmod p$, et $(p-1)!$ est premier avec $p$.
- **Par Lagrange** : les restes non nuls modulo $p$ forment un groupe de cardinal $p-1$ pour la multiplication modulo $p$ (inverses par Bézout), donc l'ordre de $a$ divise $p - 1$ (voir [[ordre-element-lagrange]]) ; plus loin, ce groupe sera noté $(\mathbb{Z}/p\mathbb{Z})^\times$ ([[anneaux-z-nz]]).

## Exemples et contre-exemples

- $2^{100} \bmod 7$ : $2^6 \equiv 1$, $100 = 6 \times 16 + 4$, donc $2^{100} \equiv 2^4 = 16 \equiv 2 \pmod 7$. (Ici l'ordre de $2$ est $3$, plus petit que $6$.)
- L'hypothèse « $p \nmid a$ » est nécessaire pour la forme 2 : $7^6 \equiv 0 \pmod 7$.
- La réciproque est fausse : $341 = 11 \times 31$ n'est pas premier, mais $2^{340} \equiv 1 \pmod{341}$ ($2^{10} = 1024 = 3 \times 341 + 1$).
- Pour $n$ non premier, $a^{n-1} \equiv 1$ n'est pas garanti : $2^3 = 8 \equiv 0 \pmod 4$. La généralisation correcte est le théorème d'Euler (voir [[indicatrice-euler]]).

## Erreurs classiques

- Utiliser la forme 2 sans vérifier que $p \nmid a$, ou avec $p$ non premier.
- Croire que $p - 1$ est l'ordre de $a$ modulo $p$ : c'en est seulement un multiple.
- Dans la preuve par le binôme, oublier de justifier $p \mid \binom{p}{k}$ (Gauss : $p \mid k\binom{p}{k} = p\binom{p-1}{k-1}$ et $p \nmid k$).

## À l'oral

Bac+5 : leçon 08 (congruences), avec les tests de primalité et le chiffrement RSA comme ouverture. Le théorème est au programme de terminale (option mathématiques expertes). L'écrit demande aussi de l'énoncer avec ses hypothèses (par exemple sujet bac+3 2026, première épreuve).
