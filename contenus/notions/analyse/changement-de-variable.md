---
id: changement-de-variable
titre: "Changement de variable"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[theoreme-fondamental-analyse]]"]
ouvre_sur: ["[[primitives-fractions-rationnelles]]"]
voir_aussi: ["[[primitives-usuelles]]", "[[integration-par-parties]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $\varphi:[\alpha,\beta]\to\mathbb{R}$ de classe $C^1$, et $f$ continue sur un intervalle $I$ qui contient $\varphi([\alpha,\beta])$. Alors

$$
\int_{\varphi(\alpha)}^{\varphi(\beta)}f(x)\,\mathrm{d}x=\int_\alpha^\beta f\big(\varphi(t)\big)\,\varphi'(t)\,\mathrm{d}t .
$$

On retient l'écriture « $x=\varphi(t)$, $\mathrm{d}x=\varphi'(t)\,\mathrm{d}t$, et on change les bornes ».

- **Sens « on reconnaît $\varphi$ »** (de droite à gauche) : on lit dans l'intégrande une forme $f(\varphi(t))\varphi'(t)$. Aucune bijectivité n'est demandée.
- **Sens « on pose $x=\varphi(t)$ »** (de gauche à droite) : pour calculer $\int_a^bf(x)\,\mathrm{d}x$, il faut trouver $\alpha$, $\beta$ avec $\varphi(\alpha)=a$, $\varphi(\beta)=b$ ; on choisit en pratique $\varphi$ bijective de classe $C^1$ entre $[\alpha,\beta]$ et $[a,b]$.

Version primitives : si $F$ est une primitive de $f$ sur $I$, alors $F\circ\varphi$ est une primitive de $(f\circ\varphi)\,\varphi'$ sur $[\alpha,\beta]$.

## Hypothèses à vérifier

- **$\varphi$ de classe $C^1$ sur tout le segment $[\alpha,\beta]$** : poser $x=\frac1t$ dans $\int_{-1}^1\frac{\mathrm{d}x}{1+x^2}$ donne, par un calcul formel, $I=-I$, donc $I=0$ ; or $I=\frac\pi2$. La fonction $t\mapsto\frac1t$ n'est pas définie en $0\in[-1,1]$.
- **$f$ continue sur un intervalle contenant $\varphi([\alpha,\beta])$**, et pas seulement entre $\varphi(\alpha)$ et $\varphi(\beta)$ : $\varphi$ peut sortir de $[\varphi(\alpha),\varphi(\beta)]$. Par exemple $\varphi=\sin$ sur $[0,\pi]$ a $\varphi(0)=\varphi(\pi)=0$ mais prend toutes les valeurs de $[0,1]$.
- **Bijectivité non requise** dans l'énoncé : $\int_0^{2\pi}\sin^2t\cos t\,\mathrm{d}t=\int_{\sin 0}^{\sin2\pi}x^2\,\mathrm{d}x=0$, ce que confirme la primitive $\frac{\sin^3t}3$.

## Démonstration

La fonction $f$ est continue sur l'intervalle $I$ ; par le [[theoreme-fondamental-analyse]], elle admet une primitive $F$ sur $I$. La fonction $F\circ\varphi$ est définie sur $[\alpha,\beta]$ (car $\varphi([\alpha,\beta])\subset I$), dérivable, de dérivée $(F\circ\varphi)'=(f\circ\varphi)\,\varphi'$, continue comme produit et composée de fonctions continues. Donc

$$
\int_\alpha^\beta f\big(\varphi(t)\big)\varphi'(t)\,\mathrm{d}t=\big[F(\varphi(t))\big]_\alpha^\beta=F(\varphi(\beta))-F(\varphi(\alpha))=\int_{\varphi(\alpha)}^{\varphi(\beta)}f(x)\,\mathrm{d}x .
$$

## Exemples et contre-exemples

- **Quart de disque** : $\int_0^1\sqrt{1-x^2}\,\mathrm{d}x$, avec $x=\sin t$, $t\in\left[0,\frac\pi2\right]$, $\mathrm{d}x=\cos t\,\mathrm{d}t$ et $\sqrt{1-\sin^2t}=|\cos t|=\cos t$ sur cet intervalle : $\int_0^{\pi/2}\cos^2t\,\mathrm{d}t=\frac\pi4$.
- **Parité** : si $f$ est continue et impaire sur $[-a,a]$, $\int_{-a}^af=0$ ; si elle est paire, $\int_{-a}^af=2\int_0^af$ (changement $x=-t$ sur $[-a,0]$).
- **Périodicité** : si $f$ est continue sur $\mathbb{R}$ et $T$-périodique, $\int_a^{a+T}f$ ne dépend pas de $a$.
- **Exponentielle** : $\int_0^1\frac{\mathrm{d}x}{1+\mathrm{e}^x}$ avec $t=\mathrm{e}^x$ devient $\int_1^{\mathrm{e}}\frac{\mathrm{d}t}{t(1+t)}=1+\ln2-\ln(1+\mathrm{e})$.
- **Symétrie** $x=\pi-t$ : $\int_0^\pi\frac{x\sin x}{1+\cos^2x}\,\mathrm{d}x=\frac\pi2\int_0^\pi\frac{\sin x}{1+\cos^2x}\,\mathrm{d}x=\frac{\pi^2}4$.

## Erreurs classiques

- Oublier de changer les bornes, ou revenir à la variable $x$ après les avoir changées.
- Oublier le facteur $\varphi'(t)$ (« $\mathrm{d}x=\mathrm{d}t$ »).
- Écrire $\sqrt{\cos^2t}=\cos t$ sans vérifier le signe de $\cos$ sur l'intervalle.
- Utiliser une fonction $\varphi$ non définie ou non $C^1$ sur tout le segment (comme $t\mapsto\frac1t$ sur $[-1,1]$, ou $t\mapsto\tan t$ sur un intervalle contenant $\frac\pi2$).

## À l'oral

- **Hors programme du lycée** dans sa forme générale : en terminale, on rencontre seulement des cas affines ($\int f(ax+b)$) et les primitives de $(v'\circ u)\,u'$, qui en sont la version « primitive ». Il est utile de faire ce lien devant le jury.
- **Leçons bac+5** : 38 (calculs d'intégrales), 37, 17 (aire du disque), 16 (volumes), 4 (densités : changement affine pour standardiser une loi). Développement possible : l'aire d'un disque de rayon $r$, $\int_{-r}^r2\sqrt{r^2-x^2}\,\mathrm{d}x=\pi r^2$ ; ou le calcul de $\int_0^\pi\frac{x\sin x}{1+\cos^2x}\,\mathrm{d}x$ par symétrie.
- **Oral 1 bac+3** : énoncer avec $\varphi$ de classe $C^1$ et $f$ continue sur un intervalle contenant l'image de $\varphi$ ; démontrer par les primitives ; présenter le contre-exemple $x=\frac1t$.

## Pour aller plus loin

Changements de variable classiques : $t=\tan\frac x2$ pour les fractions rationnelles en $\sin$ et $\cos$ (règles de Bioche) ; $t=\mathrm{e}^x$ pour les fractions rationnelles en $\mathrm{e}^x$ ; $t=\sqrt{\frac{ax+b}{cx+d}}$ pour certaines racines. Ils ramènent à des [[primitives-fractions-rationnelles]].
