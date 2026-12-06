---
id: continuite-uniforme-critique-1
type: critique
titre: "Une preuve trop rapide du théorème de Heine"
notions: [continuite-uniforme]
geste: rediger-preuve
difficulte: 3
duree: 15
profils: [capes-ext-bac3-2027]
confusions: [continue-donc-uniformement-continue]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat propose la démonstration suivante du théorème de Heine : « si $f$ est continue sur $[a,b]$, alors $f$ est uniformément continue sur $[a,b]$ ». Trouve la ligne fausse, explique pourquoi, et propose une démonstration correcte.

## Raisonnement
1. Soit $\varepsilon > 0$. Pour tout $x \in [a,b]$, par continuité de $f$ en $x$, il existe $\eta_x > 0$ tel que pour tout $y \in [a,b]$, $|x - y| \leq \eta_x \Rightarrow |f(x) - f(y)| \leq \varepsilon$.
2. L'ensemble $\{\eta_x \mid x \in [a,b]\}$ est une partie non vide de $]0,+\infty[$.
3. On pose $\eta = \min_{x \in [a,b]} \eta_x$, qui est strictement positif.
4. Pour tous $x, y \in [a,b]$ tels que $|x - y| \leq \eta$, on a $|x - y| \leq \eta_x$, donc $|f(x) - f(y)| \leq \varepsilon$.
5. Donc $f$ est uniformément continue sur $[a,b]$.

## Indices
1. Une partie infinie de $]0,+\infty[$ a-t-elle toujours un minimum ? Une borne inférieure strictement positive ?
2. Essaie le raisonnement avec $f(x) = \frac1x$ sur $]0,1]$ : où casse-t-il ? Rien dans les lignes 1 à 4 n'utilise que l'intervalle est un segment.
3. Pour une preuve correcte, raisonne par l'absurde et utilise le théorème de Bolzano-Weierstrass.

## Étape clé
Remarquer que le raisonnement n'utilise jamais que $[a,b]$ est un segment ; or le résultat est faux sur $]0,1]$. La ligne qui « fabrique » l'uniformité doit donc être fausse.

## Corrigé
La ligne **3** est fausse. La partie $\{\eta_x\}$ est infinie : elle n'a pas forcément de minimum, et sa borne inférieure peut être nulle. Par exemple, pour $f(x) = \frac1x$ sur $]0,1]$, la continuité en $x$ impose $\eta_x < x$ (sinon $y$ pourrait s'approcher de $0$ et $f(y)$ serait non bornée), donc $\inf_x \eta_x = 0$. Le raisonnement des lignes 1 à 5 « démontrerait » alors que $\frac1x$ est uniformément continue sur $]0,1]$, ce qui est faux.

**Démonstration correcte.** Par l'absurde, supposons $f$ continue sur $[a,b]$ et non uniformément continue. Il existe $\varepsilon_0 > 0$ tel que pour tout $n \geq 1$, il existe $x_n, y_n \in [a,b]$ avec $|x_n - y_n| \leq \frac1n$ et $|f(x_n) - f(y_n)| > \varepsilon_0$.

La suite $(x_n)$ est à valeurs dans $[a,b]$, donc bornée ; par Bolzano-Weierstrass, elle a une suite extraite $(x_{\varphi(n)})$ convergeant vers $\ell$, et $\ell \in [a,b]$ par passage à la limite dans $a \leq x_{\varphi(n)} \leq b$. Comme $|y_{\varphi(n)} - x_{\varphi(n)}| \leq \frac{1}{\varphi(n)} \to 0$, on a aussi $y_{\varphi(n)} \to \ell$. Par continuité de $f$ en $\ell$, $f(x_{\varphi(n)}) - f(y_{\varphi(n)}) \to 0$, ce qui contredit $|f(x_{\varphi(n)}) - f(y_{\varphi(n)})| > \varepsilon_0$ pour tout $n$.

Le segment intervient deux fois : bornitude (pour extraire) et fermeture (pour que $\ell$ soit dans l'ensemble de définition, où $f$ est continue).

## Erreurs fréquentes
- Accepter la ligne 3 parce que chaque $\eta_x$ est strictement positif : la positivité de chaque terme ne passe pas à la borne inférieure d'une famille infinie.
- Désigner la ligne 1 : elle est correcte, c'est la définition de la continuité en chaque point.
- Corriger en remplaçant « min » par « inf » : la borne inférieure peut valoir $0$, le problème reste entier.
