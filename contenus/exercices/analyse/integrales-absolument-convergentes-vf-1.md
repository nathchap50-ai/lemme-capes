---
id: integrales-absolument-convergentes-vf-1
type: vrai-faux
titre: "Dérivée intégrable et intégrale convergente"
notions: [integrales-absolument-convergentes]
geste: rediger-preuve
difficulte: 3
duree: 15
profils: []
confusions: [integrale-converge-donc-f-tend-vers-0]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ de classe $C^1$ sur $[1,+\infty[$. On suppose que $\int_1^{+\infty} f$ converge et que $\int_1^{+\infty}\lvert f'\rvert$ converge.

Assertion : « $f(x) \to 0$ quand $x \to +\infty$ ». Vrai ou faux ? Justifie, puis explique pourquoi la convergence de $\int_1^{+\infty} f$ seule ne suffit pas.

## Indices
1. Écris $f(x) = f(1) + \int_1^x f'(t)\,\mathrm{d}t$.
2. Que dit la convergence absolue de $\int_1^{+\infty} f'$ ?
3. Une fonction qui a une limite $\ell$ en $+\infty$ et dont l'intégrale converge : que vaut $\ell$ ?

## Étape clé
La convergence absolue de $\int_1^{+\infty} f'$ entraîne sa convergence, donc l'existence d'une limite finie $\ell$ pour $f$ ; la convergence de $\int_1^{+\infty} f$ force alors $\ell = 0$.

## Corrigé
**L'assertion est vraie.**

*$f$ a une limite finie.* Comme $\int_1^{+\infty}\lvert f'\rvert$ converge, $\int_1^{+\infty} f'$ est absolument convergente, donc convergente. Par le théorème fondamental de l'analyse ($f'$ continue), $f(x) = f(1) + \int_1^x f'(t)\,\mathrm{d}t$ pour $x \geq 1$, et le membre de droite a une limite finie $\ell$ quand $x \to +\infty$.

*Cette limite est nulle.* Supposons $\ell > 0$. Il existe $A \geq 1$ tel que $f(t) \geq \frac\ell2$ pour $t \geq A$. Pour $x \geq A$,

$$
\int_1^x f = \int_1^A f + \int_A^x f \geq \int_1^A f + \frac\ell2(x - A) \xrightarrow[x\to+\infty]{} +\infty ,
$$

ce qui contredit la convergence de $\int_1^{+\infty} f$. Donc $\ell \leq 0$, et le même raisonnement appliqué à $-f$ donne $\ell \geq 0$. Ainsi $f(x) \to 0$.

**Sans l'hypothèse sur $f'$.** La fonction « triangles » de la fiche [[integrales-generalisees-positives]] est continue et positive, son intégrale sur $[1,+\infty[$ converge, et pourtant elle vaut $1$ en chaque entier $n \geq 2$ : elle ne tend pas vers $0$. Ses pentes, de l'ordre de $\pm n^2$ sur des intervalles de longueur $\frac{1}{n^2}$, donnent $\int_{n - 1/n^2}^{n + 1/n^2}\lvert f'\rvert = 2$ pour chaque triangle : l'intégrale de $\lvert f'\rvert$ diverge. (Cette fonction n'est d'ailleurs pas dérivable aux sommets des triangles ; on peut l'arrondir sans changer la conclusion.)

## Erreurs fréquentes
- Croire que la convergence de $\int_1^{+\infty} f$ suffit à donner $f \to 0$.
- Écrire « $\int_1^{+\infty} f'$ converge donc $f' \to 0$ » : c'est faux en général, et ce n'est pas l'argument. On utilise $f(x) = f(1) + \int_1^x f'$.
- Oublier le cas $\ell < 0$, ou celui où $f$ n'aurait pas de limite : c'est précisément ce que l'hypothèse sur $f'$ exclut.
