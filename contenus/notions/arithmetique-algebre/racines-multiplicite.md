---
id: racines-multiplicite
titre: "Racines d'un polynôme et multiplicité"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[division-euclidienne-polynomes]]", "[[derivees-successives]]"]
ouvre_sur: ["[[relations-coefficients-racines]]", "[[theoreme-dalembert-gauss]]", "[[interpolation-lagrange]]", "[[polynome-caracteristique]]"]
voir_aussi: ["[[polynomes-generalites]]", "[[formule-taylor-young]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, $P \in \mathbb{K}[X]$ et $a \in \mathbb{K}$. On dit que $a$ est **racine** de $P$ si $P(a) = 0$, ce qui équivaut à $(X - a) \mid P$ (voir [[division-euclidienne-polynomes]]).

Si $P \neq 0$, la **multiplicité** de $a$ est le plus grand $m \in \mathbb{N}$ tel que $(X - a)^m \mid P$. Ainsi $a$ est racine de multiplicité $m$ si et seulement si $P = (X - a)^m Q$ avec $Q(a) \neq 0$. On parle de racine simple ($m = 1$), double ($m = 2$)…

## Énoncé

1. **Nombre de racines.** Un polynôme non nul de degré $n$ a au plus $n$ racines, comptées avec multiplicité. Si $a_1, \dots, a_k$ sont des racines distinctes de multiplicités $m_1, \dots, m_k$, alors $\prod (X - a_i)^{m_i}$ divise $P$.
2. **Conséquence.** Un polynôme de degré au plus $n$ qui a au moins $n + 1$ racines est nul. Un polynôme qui a une infinité de racines est nul ; deux polynômes égaux en une infinité de points sont égaux.
3. **Caractérisation par les dérivées.** $a$ est racine de multiplicité **au moins** $m \geq 1$ si et seulement si $P(a) = P'(a) = \cdots = P^{(m-1)}(a) = 0$ ; elle est exactement $m$ si de plus $P^{(m)}(a) \neq 0$. Cela découle de la formule de Taylor pour les polynômes : $P = \sum_{k=0}^{\deg P} \frac{P^{(k)}(a)}{k!} (X - a)^k$.

## Exemples et contre-exemples

- $P = X^3 - 3X + 2$ : $P(1) = 0$, $P' = 3X^2 - 3$, $P'(1) = 0$, $P''(1) = 6 \neq 0$ ; $1$ est racine double et $P = (X - 1)^2(X + 2)$.
- $X^2 + 1$ n'a pas de racine dans $\mathbb{R}$, deux racines simples $\pm i$ dans $\mathbb{C}$ : l'existence de racines dépend du corps.
- Le point 3 utilise $k!$ inversible : il vaut dans $\mathbb{R}$ et $\mathbb{C}$, pas dans $\mathbb{Z}/p\mathbb{Z}$ ($X^p$ y a une dérivée nulle).

## Erreurs classiques

- Conclure que $a$ est racine double de $P(a) = P'(a) = 0$ sans vérifier $P''(a) \neq 0$ : on sait seulement que la multiplicité est au moins $2$.
- Compter les racines sans multiplicité et croire qu'un polynôme de degré $n$ a exactement $n$ racines réelles.
- Oublier l'hypothèse $P \neq 0$ dans « au plus $n$ racines ».

## À l'oral

Bac+3 et bac+5 : au programme (« Racines »). Les racines multiples interviennent dans le second degré (racine double quand $\Delta = 0$, leçon 27) et en analyse : en une racine de multiplicité au moins $2$, la courbe de $x \mapsto P(x)$ est tangente à l'axe des abscisses. Ouvre sur [[relations-coefficients-racines]], [[theoreme-dalembert-gauss]] et [[interpolation-lagrange]].
