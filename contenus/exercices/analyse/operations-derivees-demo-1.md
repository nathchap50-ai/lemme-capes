---
id: operations-derivees-demo-1
type: demonstration
titre: "Dérivée d'un produit et dérivée de u^n"
notions: [operations-derivees]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [derivee-produit-produit-des-derivees]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $u$ et $v$ deux fonctions définies sur un intervalle $I$ et dérivables en $a \in I$.

1. Montre que $uv$ est dérivable en $a$ et que $(uv)'(a) = u'(a)v(a) + u(a)v'(a)$.
2. Donne un exemple montrant que $(uv)'$ n'est pas égale à $u'v'$ en général.
3. On suppose $u$ dérivable sur $I$. Montre par récurrence que pour tout $n \in \mathbb{N}^*$, $u^n$ est dérivable sur $I$ et $(u^n)' = n u' u^{n-1}$.

## Indices
1. Ajoute et retranche $u(a)v(x)$ au numérateur du taux d'accroissement de $uv$.
2. Tu auras besoin de la limite de $v(x)$ quand $x \to a$ : quelle propriété de $v$ l'assure ?
3. Pour la question 2, essaie $u(x) = v(x) = x$.
4. Pour l'hérédité, écris $u^{n+1} = u \times u^n$.

## Étape clé
Justifier que $v(x) \to v(a)$ : c'est la continuité de $v$ en $a$, conséquence de sa dérivabilité.

## Corrigé
**1.** Pour $x \in I \setminus \{a\}$ :
$$
\frac{u(x)v(x) - u(a)v(a)}{x - a} = \frac{u(x)v(x) - u(a)v(x) + u(a)v(x) - u(a)v(a)}{x - a} = \frac{u(x) - u(a)}{x - a}\,v(x) + u(a)\,\frac{v(x) - v(a)}{x - a}.
$$
Quand $x \to a$ : $\frac{u(x) - u(a)}{x - a} \to u'(a)$ et $\frac{v(x) - v(a)}{x - a} \to v'(a)$ par dérivabilité ; $v(x) \to v(a)$ car $v$, dérivable en $a$, est continue en $a$. Par opérations sur les limites, le taux tend vers $u'(a)v(a) + u(a)v'(a)$, qui est fini. Donc $uv$ est dérivable en $a$ avec la formule annoncée.

**2.** $u(x) = v(x) = x$ : $(uv)(x) = x^2$, de dérivée $2x$, alors que $u'(x)v'(x) = 1$.

**3.** Notons $\mathcal{P}(n)$ : « $u^n$ est dérivable sur $I$ et $(u^n)' = n u' u^{n-1}$ ».
- *Initialisation.* Pour $n = 1$ : $u^1 = u$ est dérivable et $1 \cdot u' \cdot u^0 = u'$. $\mathcal{P}(1)$ est vraie.
- *Hérédité.* Soit $n \geq 1$ tel que $\mathcal{P}(n)$ soit vraie. $u^{n+1} = u \times u^n$ est un produit de deux fonctions dérivables sur $I$, donc dérivable, et par la question 1 :
  $$
  (u^{n+1})' = u' u^n + u \times n u' u^{n-1} = u' u^n + n u' u^n = (n+1) u' u^n.
  $$
  $\mathcal{P}(n+1)$ est vraie.
- *Conclusion.* Par récurrence, $\mathcal{P}(n)$ est vraie pour tout $n \in \mathbb{N}^*$.

Avec $u(x) = x$, on retrouve $(x^n)' = n x^{n-1}$.

## Erreurs fréquentes
- Ne pas justifier $v(x) \to v(a)$, ou invoquer la continuité de $v'$ (qui n'est pas supposée).
- Dans l'hérédité, supposer $\mathcal{P}(n)$ « pour tout $n$ » : on fixe un $n$.
- Oublier la conclusion de la récurrence.
