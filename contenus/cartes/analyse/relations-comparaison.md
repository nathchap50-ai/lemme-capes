---
notions: [relations-comparaison]
origine: lemme
relecture: a-relire
---

## Définir $u_n = o(v_n)$ {#definition-petit-o}
Il existe une suite $(\varepsilon_n)$ de limite $0$ et un rang $N$ tels que $u_n = \varepsilon_n v_n$ pour tout $n \geq N$.

## Définir $u_n \sim v_n$ {#definition-equivalent}
$u_n - v_n = o(v_n)$, autrement dit $u_n = h_n v_n$ à partir d'un certain rang avec $h_n \to 1$.

## Quand peut-on caractériser $u_n \sim v_n$ par $\frac{u_n}{v_n} \to 1$ ? {#quotient}
Quand $v_n \neq 0$ à partir d'un certain rang. De même $u_n = o(v_n) \iff \frac{u_n}{v_n} \to 0$ sous cette hypothèse.

## Que signifie $u_n \sim 0$ ? {#equivalent-zero}
Que $u_n = 0$ à partir d'un certain rang. Ce n'est jamais la bonne façon de dire « $u_n$ tend vers $0$ ».

## Peut-on sommer des équivalents ? {#somme}
Pas en général : $n + 1 \sim n$ et $-n \sim -n$, mais $1 \not\sim 0$. C'est permis si les équivalents sont strictement positifs (ou tous de même signe strict).

## $u_n \sim v_n$ entraîne-t-il $e^{u_n} \sim e^{v_n}$ ? {#exponentielle}
Non : $n+1 \sim n$ mais $\frac{e^{n+1}}{e^n} = e$. On a $e^{u_n} \sim e^{v_n} \iff u_n - v_n \to 0$.

## Deux suites de même limite sont-elles équivalentes ? {#meme-limite}
Seulement si la limite est un réel non nul. Contre-exemples : $n$ et $n^2$ (limite $+\infty$), $\frac1n$ et $\frac1{n^2}$ (limite $0$).

## Une suite dominée par $n$ mais équivalente à aucun $cn$ {#domination-sans-equivalent}
$u_n = (2 + (-1)^n)\,n$ : $\frac{u_n}{n}$ vaut alternativement $1$ et $3$, donc $u_n = O(n)$ sans limite du quotient.
