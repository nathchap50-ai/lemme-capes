---
id: integration-par-parties
titre: "Intégration par parties"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[theoreme-fondamental-analyse]]"]
ouvre_sur: ["[[taylor-reste-integral]]"]
voir_aussi: ["[[primitives-usuelles]]", "[[changement-de-variable]]", "[[integrales-generalisees]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $u$ et $v$ deux fonctions **de classe $C^1$** sur le segment $[a,b]$. Alors

$$
\int_a^bu'(t)\,v(t)\,\mathrm{d}t=\big[u(t)\,v(t)\big]_a^b-\int_a^bu(t)\,v'(t)\,\mathrm{d}t ,
$$

où $\big[uv\big]_a^b=u(b)v(b)-u(a)v(a)$.

Version primitives : si $u$ et $v$ sont de classe $C^1$ sur un intervalle $I$, et si $H$ est une primitive de $uv'$ sur $I$, alors $uv-H$ est une primitive de $u'v$ sur $I$.

## Hypothèses à vérifier

- **$u$ et $v$ de classe $C^1$ sur le segment** : c'est ce qui garantit que $u'v$ et $uv'$ sont continues, donc que les deux intégrales existent, et que $(uv)'$ est continue, ce qui permet d'appliquer le théorème fondamental. Les rapports du jury (2025, épreuve 2, question B.21.a ; bac+5 2026, épreuve 1, question 22) sanctionnent l'oubli de cette vérification.
- **Le segment est fermé et borné** : avec $u(t)=\sqrt t$ sur $[0,1]$, $u'(t)=\frac1{2\sqrt t}$ n'est pas définie en $0$ ; on travaille sur $[\varepsilon,1]$ puis on fait tendre $\varepsilon$ vers $0$ en justifiant chaque limite. Sur un intervalle non borné, même précaution : l'intégration par parties pour une intégrale généralisée demande que le crochet ait une limite finie ([[integrales-generalisees]]).
- **Continuité par morceaux** : si $u$ et $v$ sont seulement continues et $C^1$ par morceaux, la formule reste vraie en découpant par la relation de Chasles aux points de raccord.

## Démonstration

La fonction $uv$ est de classe $C^1$ sur $[a,b]$, de dérivée $(uv)'=u'v+uv'$, continue. Par le [[theoreme-fondamental-analyse]],

$$
\int_a^b\big(u'(t)v(t)+u(t)v'(t)\big)\,\mathrm{d}t=\big[u(t)v(t)\big]_a^b .
$$

Les fonctions $u'v$ et $uv'$ sont continues sur $[a,b]$ ; par linéarité de l'intégrale, on obtient la formule.

## Exemples et contre-exemples

- $\int_0^1t\,\mathrm{e}^t\,\mathrm{d}t$ : avec $v(t)=t$ et $u'(t)=\mathrm{e}^t$, on obtient $\big[t\,\mathrm{e}^t\big]_0^1-\int_0^1\mathrm{e}^t\,\mathrm{d}t=\mathrm{e}-(\mathrm{e}-1)=1$.
- $\int_1^{\mathrm{e}}\ln t\,\mathrm{d}t$ : avec $u'=1$, $u(t)=t$, $v=\ln$, on obtient $\big[t\ln t\big]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}1\,\mathrm{d}t=\mathrm{e}-(\mathrm{e}-1)=1$.
- Intégrales de Wallis $W_n=\int_0^{\pi/2}\sin^nt\,\mathrm{d}t$ : une intégration par parties donne $(n+2)W_{n+2}=(n+1)W_n$ pour $n\in\mathbb{N}$.
- Relation de récurrence (sujet bac+5 2026, épreuve 1, partie III) : $I_n=\int_0^1\frac{(1-t)^n}{n!}\mathrm{e}^t\,\mathrm{d}t$ vérifie $I_{n+1}=I_n-\frac1{(n+1)!}$ ; comme $I_0=\mathrm{e}-1$, on obtient $\mathrm{e}=\sum_{k=0}^n\frac1{k!}+I_n$, c'est la formule de [[taylor-reste-integral|Taylor avec reste intégral]] pour $\exp$ en $0$.
- Double intégration par parties : $\int_0^\pi\mathrm{e}^t\sin t\,\mathrm{d}t=\frac{\mathrm{e}^\pi+1}2$.

## Erreurs classiques

- Ne pas énoncer les fonctions $u$, $v$ choisies ni leur caractère $C^1$.
- Erreur de signe : le terme $-\int uv'$ est oublié ou compté avec $+$ (vrai-faux 17 du sujet 2025, épreuve 1, construit sur cette erreur).
- Mauvais choix : pour $\int t\,\mathrm{e}^t$, dériver $\mathrm{e}^t$ et intégrer $t$ fait apparaître $\int\frac{t^2}2\mathrm{e}^t$, plus compliqué. On dérive en général le facteur qui se simplifie (polynôme, $\ln$, $\arctan$).
- Appliquer la formule sur un intervalle non borné ou ouvert sans vérifier que le crochet a une limite finie.

## À l'oral

- **Leçons bac+5** : 37 (intégrales, primitives), 38 (calculs d'intégrales), 28 et 29 (suites d'intégrales définies par récurrence), 33 (approximation de $\mathrm{e}$). L'intégration par parties figure au programme de terminale spécialité ; on la place après le théorème fondamental, avec une suite d'intégrales comme application.
- **Développement possible** : intégrales de Wallis (relation de récurrence, $W_nW_{n+1}=\frac\pi{2(n+1)}$, équivalent $W_n\sim\sqrt{\frac\pi{2n}}$) ; ou la convergence $\sum_{k=0}^n\frac1{k!}\to\mathrm{e}$ par la suite $I_n$ ci-dessus ; ou l'irrationalité de $\mathrm{e}$ (exercice de terminale proposé en annexe du sujet 2025, épreuve 2).
- **Oral 1 bac+3** : énoncer avec les hypothèses $C^1$, démontrer en deux lignes, montrer un exemple où le choix de $u$ et $v$ compte.

## Pour aller plus loin

Intégrations par parties successives : si $f$ est de classe $C^{n+1}$ sur $[a,x]$, $f(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k+\int_a^x\frac{(x-t)^n}{n!}f^{(n+1)}(t)\,\mathrm{d}t$ ([[taylor-reste-integral]]).
