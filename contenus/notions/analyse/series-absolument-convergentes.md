---
id: series-absolument-convergentes
titre: "Séries absolument convergentes"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[series-termes-positifs]]"]
ouvre_sur: ["[[series-de-fonctions]]", "[[series-entieres-rayon]]", "[[variables-discretes]]"]
voir_aussi: ["[[series-alternees]]", "[[suites-complexes]]", "[[integrales-absolument-convergentes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $(u_n)$ une suite de nombres réels ou complexes. La série $\sum u_n$ est **absolument convergente** si la série à termes positifs $\sum|u_n|$ converge.

Une série convergente qui n'est pas absolument convergente est dite **semi-convergente**.

## Énoncé

1. **Une série absolument convergente converge**, et dans ce cas

$$
\left|\sum_{n=0}^{+\infty}u_n\right|\leq\sum_{n=0}^{+\infty}|u_n| .
$$

2. **Critère pratique.** Si $u_n=O(v_n)$ (en particulier si $u_n=o(v_n)$ ou $|u_n|\leq v_n$), où $(v_n)$ est une suite réelle positive telle que $\sum v_n$ converge, alors $\sum u_n$ converge absolument, donc converge.
3. **Équivalents.** Si $u_n\sim v_n$, alors $|u_n|\sim|v_n|$ : $\sum u_n$ est absolument convergente si et seulement si $\sum v_n$ l'est.
4. Une combinaison linéaire de séries absolument convergentes est absolument convergente.

La réciproque du point 1 est fausse : la convergence absolue est une condition **suffisante** de convergence.

## Hypothèses à vérifier

- **La réciproque est fausse.** La série $\sum_{n\geq1}\frac{(-1)^n}{n}$ converge (voir la démonstration ci-dessous ; sa somme vaut $-\ln2$), mais $\sum\frac1n$ diverge : elle est semi-convergente.
- **L'inégalité triangulaire infinie** n'a de sens qu'une fois la convergence de $\sum|u_n|$ établie.
- **Équivalents et convergence simple.** Le point 3 porte sur la convergence absolue. Pour une série semi-convergente, deux termes généraux équivalents peuvent donner des séries de natures différentes : $\frac{(-1)^n}{\sqrt n}$ et $\frac{(-1)^n}{\sqrt n}+\frac1n$ (voir [[series-alternees]]).

## Démonstration

**Cas réel.** Posons $u_n^+=\max(u_n,0)$ et $u_n^-=\max(-u_n,0)$. Alors $u_n=u_n^+-u_n^-$ et $0\leq u_n^\pm\leq|u_n|$. Par comparaison de [[series-termes-positifs|séries à termes positifs]], $\sum u_n^+$ et $\sum u_n^-$ convergent ; par linéarité, $\sum u_n$ converge.

**Cas complexe.** $|\operatorname{Re}(u_n)|\leq|u_n|$ et $|\operatorname{Im}(u_n)|\leq|u_n|$ : les séries réelles $\sum\operatorname{Re}(u_n)$ et $\sum\operatorname{Im}(u_n)$ sont absolument convergentes, donc convergentes par le cas réel, et $\sum u_n$ converge.

**Inégalité.** Pour tout $n$, $\left|\sum_{k=0}^{n}u_k\right|\leq\sum_{k=0}^{n}|u_k|\leq\sum_{k=0}^{+\infty}|u_k|$ (inégalité triangulaire finie, puis termes positifs). On passe à la limite dans l'inégalité large, le module étant continu.

**Points 2 et 3.** Si $u_n=O(v_n)$, il existe $M$ et $N$ tels que $|u_n|\leq Mv_n$ pour $n\geq N$ : on compare les séries à termes positifs $\sum|u_n|$ et $\sum Mv_n$. Si $u_n\sim v_n$, $\left|\frac{u_n}{v_n}\right|\to1$, donc $|u_n|\sim|v_n|$, termes positifs : même nature.

**Une série semi-convergente.** Soit $S_n=\sum_{k=1}^{n}\frac{(-1)^k}{k}$. On a $S_{2n+2}-S_{2n}=\frac{1}{2n+2}-\frac{1}{2n+1}<0$, $S_{2n+1}-S_{2n-1}=\frac{1}{2n}-\frac{1}{2n+1}>0$ et $S_{2n}-S_{2n+1}=\frac{1}{2n+1}\to0$ : les suites $(S_{2n})$ et $(S_{2n+1})$ sont [[suites-adjacentes|adjacentes]], donc ont une même limite, et $(S_n)$ converge.

## Exemples et contre-exemples

- $\sum_{n\geq1}\frac{\cos n}{n^2}$ converge absolument : $\left|\frac{\cos n}{n^2}\right|\leq\frac1{n^2}$.
- Pour $\theta\in\mathbb{R}$, $\sum\frac{e^{in\theta}}{2^n}$ converge absolument (module $\frac1{2^n}$) ; c'est une série géométrique de raison $\frac{e^{i\theta}}{2}$.
- Pour tout $z\in\mathbb{C}$, $\sum\frac{z^n}{n!}$ converge absolument : pour $n\geq N\geq2|z|$, $\frac{|z|^{n+1}}{(n+1)!}=\frac{|z|}{n+1}\cdot\frac{|z|^n}{n!}\leq\frac12\cdot\frac{|z|^n}{n!}$, donc $\frac{|z|^n}{n!}\leq\frac{|z|^N}{N!}\left(\frac12\right)^{n-N}$, terme d'une série géométrique convergente. C'est l'idée de la [[regle-de-dalembert|règle de d'Alembert]].
- $\sum_{n\geq1}\frac{(-1)^n}{n}$ est semi-convergente ; $\sum_{n\geq1}\frac{i^n}{n}$ aussi (sa partie réelle est $\sum_{m\geq1}\frac{(-1)^m}{2m}$, sa partie imaginaire $\sum_{m\geq0}\frac{(-1)^m}{2m+1}$, et le module du terme vaut $\frac1n$).

## Erreurs classiques

- **Croire que convergence et convergence absolue sont équivalentes**, ou démontrer la convergence en « passant aux valeurs absolues » puis conclure à la divergence quand $\sum|u_n|$ diverge.
- **Appliquer les théorèmes des séries à termes positifs à $\sum u_n$ au lieu de $\sum|u_n|$.**
- **Écrire $\left|\sum u_n\right|\leq\sum|u_n|$ avant d'avoir prouvé la convergence.**
- Utiliser des équivalents pour conclure à la convergence d'une série de signe variable qui n'est pas absolument convergente.

## À l'oral

**Bac+5.** Notion hors lycée. Elle sert de recul pour la leçon 03 (variables aléatoires discrètes) : dans le cadre infini (licence), l'espérance $\sum x_kP(X=x_k)$ n'est définie que si la série converge absolument, condition qui garantit que la somme ne dépend pas de l'ordre de numérotation des valeurs (voir [[variables-discretes]]). Dans la leçon 43 (approche historique), le théorème de réarrangement de Riemann (une série semi-convergente réelle peut être réordonnée pour avoir n'importe quelle somme) illustre la prudence nécessaire avec les sommes infinies.

**Bac+3.** Comme notion mise en jeu : la définition, la démonstration de « absolument convergente implique convergente » (réel puis complexe), un exemple de série semi-convergente démontré, l'inégalité triangulaire, et le lien avec les [[series-entieres-rayon|séries entières]] (convergence absolue à l'intérieur du disque de convergence).

## Pour aller plus loin

Si $\sum u_n$ converge absolument, toute série obtenue en permutant ses termes converge absolument vers la même somme. Pour $\sum_{n\geq1}\frac{(-1)^{n+1}}{n}=\ln2$, le réarrangement « un terme positif, deux négatifs » donne $\frac{\ln2}{2}$.
