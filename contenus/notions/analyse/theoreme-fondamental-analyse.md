---
id: theoreme-fondamental-analyse
titre: "Primitives et théorème fondamental de l'analyse"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[integrale-segment]]", "[[derivabilite]]"]
ouvre_sur: ["[[primitives-usuelles]]", "[[integration-par-parties]]", "[[changement-de-variable]]", "[[integrales-generalisees]]"]
voir_aussi: ["[[accroissements-finis]]", "[[fonction-logarithme]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $I$ un **intervalle** de $\mathbb{R}$ et $f:I\to\mathbb{R}$. Une **primitive** de $f$ sur $I$ est une fonction $F$ dérivable sur $I$ telle que $F'=f$ sur $I$.

## Énoncé

**Théorème fondamental de l'analyse.** Soit $f$ **continue** sur un intervalle $I$ et $a\in I$. La fonction

$$
F:x\longmapsto\int_a^xf(t)\,\mathrm{d}t
$$

est dérivable sur $I$, de dérivée $f$. C'est l'unique primitive de $f$ sur $I$ qui s'annule en $a$, et elle est de classe $C^1$.

**Conséquences.**
1. Toute fonction continue sur un intervalle admet des primitives.
2. Si $F$ et $G$ sont deux primitives de $f$ sur l'**intervalle** $I$, il existe une constante $c$ telle que $G=F+c$.
3. Si $f$ est continue sur $I$ et $G$ est une primitive quelconque de $f$ sur $I$, alors pour $a,b\in I$ : $\int_a^bf(t)\,\mathrm{d}t=G(b)-G(a)=\big[G(t)\big]_a^b$.
4. Si $g$ est de classe $C^1$ sur $I$, alors $\int_a^bg'(t)\,\mathrm{d}t=g(b)-g(a)$.
5. Si $u,v:J\to I$ sont dérivables et $f$ continue sur $I$, la fonction $x\mapsto\int_{u(x)}^{v(x)}f(t)\,\mathrm{d}t=F(v(x))-F(u(x))$ a pour dérivée $v'(x)f(v(x))-u'(x)f(u(x))$.

## Hypothèses à vérifier

- **$I$ intervalle** (pour l'unicité à constante près) : sur $\mathbb{R}^*$, la fonction valant $0$ sur $]-\infty,0[$ et $1$ sur $]0,+\infty[$ a une dérivée nulle sans être constante. Les primitives de $x\mapsto\frac1x$ sur $\mathbb{R}^*$ sont les fonctions valant $\ln|x|+c_1$ pour $x<0$ et $\ln|x|+c_2$ pour $x>0$, avec deux constantes indépendantes.
- **$f$ continue** : pour $f$ valant $0$ sur $[-1,0[$ et $1$ sur $[0,1]$, $F(x)=\int_{-1}^xf=\max(x,0)$ n'est pas dérivable en $0$. Cette $f$ n'a d'ailleurs aucune primitive sur $[-1,1]$ : une dérivée vérifie toujours la propriété des valeurs intermédiaires (théorème de Darboux), ce que $f$ ne fait pas.
- **Continuité sur tout le segment $[a,b]$ pour la conséquence 3** : le calcul formel $\int_{-1}^1\frac{\mathrm{d}x}{x^2}=\left[-\frac1x\right]_{-1}^1=-2$ est absurde (intégrande positif) ; $x\mapsto\frac1{x^2}$ n'est pas continue en $0$, et l'intégrale généralisée diverge.

## Démonstration

Soit $x_0\in I$ et $h\neq0$ tel que $x_0+h\in I$. Par Chasles et linéarité ([[integrale-segment]]), et puisque $\int_{x_0}^{x_0+h}f(x_0)\,\mathrm{d}t=hf(x_0)$,

$$
\frac{F(x_0+h)-F(x_0)}{h}-f(x_0)=\frac1h\int_{x_0}^{x_0+h}\big(f(t)-f(x_0)\big)\,\mathrm{d}t .
$$

Soit $\varepsilon>0$. Par continuité de $f$ en $x_0$, il existe $\delta>0$ tel que $|t-x_0|\leq\delta$ et $t\in I$ entraînent $|f(t)-f(x_0)|\leq\varepsilon$. Pour $0<|h|\leq\delta$, tout $t$ entre $x_0$ et $x_0+h$ vérifie $|t-x_0|\leq\delta$, donc par l'inégalité triangulaire

$$
\left|\frac{F(x_0+h)-F(x_0)}{h}-f(x_0)\right|\leq\frac1{|h|}\cdot|h|\,\varepsilon=\varepsilon .
$$

Donc $F'(x_0)=f(x_0)$ ; $F'=f$ est continue, $F$ est $C^1$, et $F(a)=0$.

Unicité à constante près : si $F'=G'=f$ sur l'intervalle $I$, alors $(G-F)'=0$ et $G-F$ est constante par l'[[accroissements-finis|inégalité des accroissements finis]]. On en déduit 3 : $G=F+c$, donc $G(b)-G(a)=F(b)-F(a)=\int_a^bf$.

**Version lycée** (terminale) : pour $f$ continue, **positive et croissante** sur $[a,b]$, et $h>0$, l'aire $F(x_0+h)-F(x_0)$ est encadrée par deux rectangles : $hf(x_0)\leq F(x_0+h)-F(x_0)\leq hf(x_0+h)$ ; on divise par $h$ et on fait tendre $h$ vers $0$ par continuité ; de même pour $h<0$.

## Exemples et contre-exemples

- $G(x)=\int_x^{x^2}\mathrm{e}^{-t^2}\,\mathrm{d}t$ : avec $F$ une primitive de $t\mapsto\mathrm{e}^{-t^2}$ sur $\mathbb{R}$, $G(x)=F(x^2)-F(x)$ et $G'(x)=2x\,\mathrm{e}^{-x^4}-\mathrm{e}^{-x^2}$. On ne connaît pas $F$ par une formule usuelle, mais elle existe.
- $\ln x=\int_1^x\frac{\mathrm{d}t}t$ pour $x>0$ : c'est l'unique primitive de $t\mapsto\frac1t$ sur $]0,+\infty[$ nulle en $1$ ([[fonction-logarithme]]).
- Si $f$ est continue et paire sur $\mathbb{R}$, $x\mapsto\int_0^xf$ est impaire, mais $x\mapsto1+\int_0^xf$ est une primitive qui ne l'est pas ($F(0)=1\neq0$). Si $f$ est continue et impaire, toutes ses primitives sont paires.
- $\arctan x+\arctan\frac1x$ a une dérivée nulle sur $\mathbb{R}^*$ ; elle vaut $\frac\pi2$ sur $]0,+\infty[$ et $-\frac\pi2$ sur $]-\infty,0[$.

## Erreurs classiques

- Parler de « la » primitive, ou affirmer que « toute primitive d'une fonction paire est impaire » (vrai-faux du sujet bac+5 2026, épreuve écrite 1).
- Conclure qu'une fonction de dérivée nulle est constante sur une réunion d'intervalles.
- Appliquer $\int_a^bf=G(b)-G(a)$ alors que $f$ n'est pas continue sur $[a,b]$ tout entier.
- Dériver $x\mapsto\int_a^{u(x)}f$ en oubliant le facteur $u'(x)$.
- Écrire $\int_0^xf(x)\,\mathrm{d}x$ : la variable d'intégration est muette et doit différer de la borne.

## À l'oral

- **Leçons bac+5** : 36 (primitives, équations différentielles), 37 (intégrales, primitives), 38, 34 (logarithme défini comme primitive). Niveau : terminale spécialité. Le programme de terminale fait démontrer le théorème pour $f$ continue, positive et croissante, et admet l'existence de primitives pour toute fonction continue ; il faut l'annoncer ainsi dans le plan.
- **Développement possible** : la démonstration générale par continuité en $x_0$ (ci-dessus), ou la version lycée suivie de l'unicité à constante près sur un intervalle.
- **Oral 1 bac+3** : énoncer avec l'hypothèse d'intervalle, démontrer, donner le contre-exemple sur $\mathbb{R}^*$ et la fonction en escalier sans primitive.

## Pour aller plus loin

Une primitive peut exister sans être de classe $C^1$ : $F(x)=x^2\sin\frac1x$ prolongée par $F(0)=0$ est dérivable sur $\mathbb{R}$, et $F'$ n'est pas continue en $0$. Certaines fonctions continues, comme $t\mapsto\mathrm{e}^{-t^2}$, n'ont pas de primitive s'exprimant avec les fonctions usuelles (théorème de Liouville).
