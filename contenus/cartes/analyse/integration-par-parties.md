---
notions: [integration-par-parties]
origine: lemme
relecture: a-relire
---

## Énoncer la formule d'intégration par parties {#enonce}
Si $u$ et $v$ sont de classe $C^1$ sur $[a,b]$ : $\int_a^bu'v=\big[uv\big]_a^b-\int_a^buv'$.

## Quelle hypothèse faut-il vérifier, et pourquoi ? {#hypothese}
$u$ et $v$ de classe $C^1$ sur le segment : $u'v$, $uv'$ et $(uv)'$ sont alors continues, les intégrales existent et le théorème fondamental s'applique.

## D'où vient la formule ? {#preuve}
De $(uv)'=u'v+uv'$, intégrée sur $[a,b]$ par le théorème fondamental, puis de la linéarité.

## $\int_1^{\mathrm{e}}\ln t\,\mathrm{d}t$ {#ln}
$u'=1$, $v=\ln$ : $\big[t\ln t\big]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}1\,\mathrm{d}t=1$.

## Quel facteur dériver en général ? {#choix}
Celui qui se simplifie en dérivant : polynôme, $\ln$, $\arctan$. On intègre l'exponentielle, $\sin$, $\cos$.

## Relation de récurrence des intégrales de Wallis {#wallis}
$W_n=\int_0^{\pi/2}\sin^nt\,\mathrm{d}t$ : $(n+2)W_{n+2}=(n+1)W_n$, avec $W_0=\frac\pi2$, $W_1=1$.

## $\int_0^\pi\mathrm{e}^t\sin t\,\mathrm{d}t$ {#double}
Deux intégrations par parties (ou une primitive $\frac{\mathrm{e}^t(\sin t-\cos t)}2$) : $\frac{\mathrm{e}^\pi+1}2$.

## Intégration par parties sur $]0,1]$ ou $[1,+\infty[$ {#generalisee}
Travailler sur un segment $[\varepsilon,1]$ ou $[1,X]$, puis passer à la limite en vérifiant que le crochet et les intégrales ont des limites finies.
