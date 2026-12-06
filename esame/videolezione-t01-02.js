/* ==========================================================================
   VIDEOLEZIONE MODALITÀ ESAME — MODULO 1A (Teoremi 1 e 2 · Capitolo 1)
   Chiusura di L²(E) rispetto alla somma + Disuguaglianza di Schwarz Integrale
   6 step mirati, spiegati da zero senza abbreviazioni pigre:
   - Voce unica italiana più fluida e naturale tramite videolezione-engine.js
   - Barra temporale slide stile YouTube con anteprima e micro-step
   - Comparsa progressiva delle formule KaTeX + 6 lavagne Canvas 2D animate
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. I 6 STEP MIRATI PER L'ESAME (TEOREMI 1 E 2)
     ------------------------------------------------------------------------ */
  const STEPS = [
    {
      id: 'prerequisiti-lampo',
      topic: '0 · Prerequisiti Lampo (da zero)',
      title: 'I 4 mattoncini minimi per capire i Teoremi 1 e 2 senza bloccarti',
      analogy: 'Prima di montare un mobile ti servono solo 4 viti sul tavolo: qui ti servono solo 4 definizioni brevi, niente di più!',
      canvasTag: 'Area finita L(E) vs Energia finita L²(E)',
      jumpHref: '#sec-prerequisiti',
      jumpLabel: 'Rileggi i 4 prerequisiti ↓',
      tip: '<strong>Regola d’oro di questo percorso esame:</strong> scriveremo SEMPRE $f_1(x)$, $f_2(x)$, $f(x)$, $g(x)$ con la $(x)$ ben visibile, così non devi mai indovinare da dove spuntano i termini!',
      beats: [
        {
          phase: 0,
          label: '1 · Che cosa significano $\\mathcal{L}(E)$ e $\\mathcal{L}^2(E)$?',
          text: 'Quando vedi scritto $f(x) \\in \\mathcal{L}(E)$ significa semplicemente che l’area del modulo $\\int_E |f(x)|\\dd x$ è un numero <strong>finito</strong> (si dice <em>funzione sommabile</em> su $E$). Quando invece vedi scritto <strong>$f(x) \\in \\mathcal{L}^2(E)$</strong> significa che è finito l’integrale del modulo <strong>al quadrato</strong>, cioè $\\int_E |f(x)|^2\\dd x < \\infty$ (si dice <em>a quadrato sommabile</em>). Su $E = \\R = (-\\infty, +\\infty)$, dire $s(t) \\in \\Ltwo$ vuol dire semplicemente che $s(t)$ è un <strong>segnale ad energia finita</strong>!',
          speak: 'Benvenuto nel nuovo percorso Preparazione Esame! Qui andiamo dritti al punto: niente teoria dispersiva, solo i trenta teoremi che il professore chiede all’orale e gli esercizi veri d’esame, spiegati da zero con calma e senza nessuna abbreviazione pigra! Cominciamo con i quattro mattoncini minimi per capire i primi due teoremi. Primo mattoncino: cosa significano L di E ed L due di E? Una funzione sta in L di E, cioè è sommabile, se l’integrale del suo valore assoluto è un numero finito. Una funzione sta invece in L due di E, cioè è a quadrato sommabile, se l’integrale del suo modulo al quadrato è finito! Quando l’insieme E è tutta la retta reale, stare in L due significa esattamente avere energia finita!',
          formula: {
            tex: 'f(x) \\in \\mathcal{L}(E) \\iff \\int_E |f(x)|\\dd x < \\infty, \\qquad f(x) \\in \\mathcal{L}^2(E) \\iff \\int_E |f(x)|^2\\dd x < \\infty',
            meaning: 'Ricorda: in Teoria dei Segnali i segnali possono essere complessi, ecco perché c’è sempre il modulo $|f(x)|$!'
          }
        },
        {
          phase: 1,
          label: '2 · Il trucco dei numeri complessi: $|w|^2 = w \\cdot w^*$',
          text: 'Nel Teorema 1 useremo in continuazione una sola regola sui numeri complessi $w = a + jb \\in \\C$. Il suo complesso coniugato è $w^* = a - jb$ (cambia solo il segno davanti alla $j$). Se moltiplichi $w$ per $w^*$ ottieni $(a+jb)(a-jb) = a^2 + b^2 = |w|^2$, che è <strong>sempre un numero reale maggiore o uguale a zero</strong>! Inoltre il coniugato di una somma o differenza è la somma o differenza dei coniugati: $(w_1 \\pm w_2)^* = w_1^* \\pm w_2^*$.',
          speak: 'Secondo mattoncino, che ti sblocca subito il Teorema uno: per qualunque numero complesso w, il suo modulo al quadrato è uguale al prodotto tra w e il suo complesso coniugato w asterisco, ed è sempre un numero reale maggiore o uguale a zero! E ricordati anche che il coniugato di una somma è la somma dei coniugati, e il coniugato di una differenza è la differenza dei coniugati. Tutto qui!',
          formula: {
            tex: '|w|^2 = w \\cdot w^* \\ge 0, \\qquad (w_1 \\pm w_2)^* = w_1^* \\pm w_2^*',
            meaning: 'Un’altra proprietà comoda: $z + z^* = 2\\operatorname{Re}(z)$ è SEMPRE un numero reale (le parti immaginarie si cancellano!).'
          }
        },
        {
          phase: 2,
          label: '3 · Quasi ovunque (q.o.) ed Energia vs Potenza (per gli esercizi)',
          text: 'Due funzioni si dicono uguali <strong>quasi ovunque (q.o.)</strong> se sono diverse al massimo su un insieme di misura nulla (come un numero finito di punti isolati): nell’integrale di Lebesgue cambiare singoli punti non cambia mai l’area! Infine, per gli esercizi del Capitolo 1 ricorda le due formule gemelle: <strong>Energia</strong> $E_s = \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t$ e <strong>Potenza media</strong> $P_s = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |s(t)|^2\\dd t$. Un segnale di energia ha $E < \\infty, P = 0$; uno di potenza ha $E = \\infty, 0 < P < \\infty$!',
          speak: 'Terzo e quarto mattoncino: due funzioni si dicono uguali quasi ovunque se differiscono solo in punti isolati che hanno misura zero, quindi hanno esattamente lo stesso integrale! Infine, per tutti gli esercizi del Capitolo uno, tieni sempre davanti le due formule di Energia e Potenza media: se l’area del modulo al quadrato su tutto l’asse è finita, il segnale è di energia e la sua potenza media fa zero; se invece il segnale dura all’infinito con una media quadratica finita diversa da zero, come una sinusoide o un gradino, è un segnale di potenza con energia infinita!',
          formula: {
            tex: 'E_s = \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t, \\qquad P_s = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |s(t)|^2\\dd t',
            meaning: 'Ora hai TUTTO ciò che serve per dimostrare i Teoremi 1 e 2 senza un solo dubbio!'
          }
        }
      ],
      draw: drawStep0
    },
    {
      id: 'teorema-1-parte-1',
      topic: 'Teorema 1 (Parte 1) · Idea & Maggiorazione',
      title: '🏆 Teorema 1 — Chiusura di $\\mathcal{L}^2(E)$: perché partiamo da $|f_1(x) - f_2(x)|^2 \\ge 0$',
      analogy: 'Per tenere a bada il prodotto misto tra due segnali, usiamo una mossa da judo: partiamo dalla loro differenza al quadrato che non può mai essere negativa!',
      canvasTag: 'Teorema 1 · Dal quadrato |f₁(x) - f₂(x)|² ≥ 0 alla stima (★)',
      jumpHref: '#sec-th1',
      jumpLabel: 'Segui il Teorema 1 negli appunti ↓',
      tip: '<strong>Cosa NON dimenticare all’orale:</strong> quando sviluppi $|f_1(x) - f_2(x)|^2$, scrivi esplicitamente $f_1(x)f_2^*(x) + f_2(x)f_1^*(x)$: siccome sono complessi coniugati, la loro somma è reale, quindi si può scrivere $\\le$!',
      beats: [
        {
          phase: 0,
          label: '1 · Enunciato del Teorema 1: cosa abbiamo e dove vogliamo arrivare',
          text: '<strong>Ipotesi:</strong> abbiamo due funzioni $f_1(x)$ ed $f_2(x)$ che appartengono a $\\mathcal{L}^2(E)$ (cioè hanno entrambe energia finita su $E$).<br><strong>Tesi:</strong> vogliamo dimostrare che anche la loro somma $f_1(x) + f_2(x)$ appartiene a $\\mathcal{L}^2(E)$, e in particolare che $\\int_E |f_1(x) + f_2(x)|^2\\dd x \\le 2\\int_E |f_1(x)|^2\\dd x + 2\\int_E |f_2(x)|^2\\dd x < \\infty$.',
          speak: 'Passiamo subito al Teorema uno: somma di funzioni a quadrato sommabile! All’orale comincia sempre dicendo bene ipotesi e tesi! Ipotesi: abbiamo due funzioni f uno di x ed f due di x appartenenti ad L due di E, cioè l’integrale del modulo al quadrato di ciascuna è finito. Tesi: vogliamo dimostrare che anche la loro somma f uno di x più f due di x appartiene ad L due di E, e che l’integrale del modulo al quadrato della somma è minore o uguale al doppio della somma dei due integrali singoli!',
          formula: {
            tex: 'f_1(x), f_2(x) \\in \\mathcal{L}^2(E) \\;\\Longrightarrow\\; \\int_E |f_1(x)+f_2(x)|^2\\dd x \\le 2\\int_E |f_1(x)|^2\\dd x + 2\\int_E |f_2(x)|^2\\dd x < \\infty',
            meaning: 'Perché c’è un problema se sviluppi subito $|f_1(x)+f_2(x)|^2$? Perché compaiono i termini misti $f_1(x)f_2^*(x) + f_2(x)f_1^*(x)$ di cui NON sappiamo ancora nulla!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 1: sviluppiamo $0 \\le |f_1(x) - f_2(x)|^2$ in un generico punto $x \\in E$',
          text: 'Ecco il trucco geniale per "domare" i termini misti! Fissiamo un qualsiasi punto $x \\in E$ e scriviamo il modulo al quadrato della <strong>differenza</strong>, che è sempre $\\ge 0$. Poi applichiamo $|w|^2 = w \\cdot w^*$ e moltiplichiamo tutti e 4 i termini uno per uno: $(f_1(x) - f_2(x))(f_1^*(x) - f_2^*(x)) = f_1(x)f_1^*(x) - f_1(x)f_2^*(x) - f_2(x)f_1^*(x) + f_2(x)f_2^*(x)$.',
          speak: 'Perché non possiamo integrare direttamente il quadrato della somma? Perché quando fai il quadrato di una somma escono i termini incrociati tra f uno ed f due, e noi per ipotesi conosciamo solo gli integrali dei quadrati singoli! Allora ecco la mossa furba del Passo uno: fissiamo un punto x qualsiasi in E e partiamo dal modulo al quadrato della differenza, che essendo un modulo al quadrato è sicuramente maggiore o uguale a zero! Scriviamolo come prodotto tra f uno di x meno f due di x e il suo coniugato, poi facciamo tutti e quattro i prodotti con calma: otteniamo modulo di f uno al quadrato, più modulo di f due al quadrato, meno la parentesi coi due termini incrociati!',
          formula: {
            tex: '0 \\le |f_1(x) - f_2(x)|^2 = \\big(f_1(x)-f_2(x)\\big)\\big(f_1^*(x)-f_2^*(x)\\big) = |f_1(x)|^2 + |f_2(x)|^2 - \\Big(f_1(x)f_2^*(x) + f_2(x)f_1^*(x)\\Big)',
            meaning: 'Nota bene: abbiamo usato $f_1(x)f_1^*(x) = |f_1(x)|^2$ e $f_2(x)f_2^*(x) = |f_2(x)|^2$!'
          }
        },
        {
          phase: 2,
          label: '3 · Isoliamo i termini incrociati: nasce la disuguaglianza chiave $(\\star)$!',
          text: 'Adesso portiamo a sinistra della disuguaglianza la parentesi con il segno meno (che cambiando lato diventa positiva!): otteniamo <strong>$f_1(x)f_2^*(x) + f_2(x)f_1^*(x) \\le |f_1(x)|^2 + |f_2(x)|^2$</strong>! Questa disuguaglianza $(\\star)$ è l’arma segreta: ci dice che la somma dei termini incrociati non può MAI superare la somma dei due moduli al quadrato!',
          speak: 'Adesso fai un solo gesto algebrico: prendi la parentesi col segno meno, cioè meno f uno per f due coniugato più f due per f uno coniugato, e portala a sinistra del minore o uguale! Cambiando lato diventa positiva e otteniamo la nostra disuguaglianza stellina: i due termini incrociati insieme sono sempre minori o uguali a modulo di f uno al quadrato più modulo di f due al quadrato! E nota: possiamo usare il simbolo minore o uguale perché quei due termini sono uno il coniugato dell’altro, quindi la loro somma è sempre un numero reale!',
          formula: {
            tex: 'f_1(x)f_2^*(x) + f_2(x)f_1^*(x) \\;\\le\\; |f_1(x)|^2 + |f_2(x)|^2 \\qquad (\\star)',
            meaning: 'Questa singola riga risolve tutto il Teorema 1: ora la infiliamo dentro $|f_1(x) + f_2(x)|^2$!'
          }
        }
      ],
      draw: drawStep1
    },
    {
      id: 'teorema-1-parte-2',
      topic: 'Teorema 1 (Parte 2) · Conclusione & Refuso PDF',
      title: '🏆 Teorema 1 — Sviluppo di $|f_1(x) + f_2(x)|^2$, il fattore 2 e chiusura lineare',
      analogy: 'Sostituisci la stima (★) dentro il quadrato della somma: i quadrati raddoppiano (fattore 2!), integri e hai finito!',
      canvasTag: 'Teorema 1 · |f₁ + f₂|² ≤ 2|f₁|² + 2|f₂|² (mai scordare il 2!)',
      jumpHref: '#sec-th1',
      jumpLabel: 'Controlla i Passi 2–5 del Teorema 1 ↓',
      tip: '<strong>Refuso smascherato in <code>Blocco Teoremi Punti chiave</code> p. 1:</strong> lì manca il fattore $2$ (c’è scritto $|f+g|^2 \\le |f|^2+|g|^2$, falso!). Tu scrivi SEMPRE $2|f_1(x)|^2 + 2|f_2(x)|^2$!',
      beats: [
        {
          phase: 0,
          label: '1 · Passo 2: sviluppiamo $|f_1(x) + f_2(x)|^2$ e sostituiamo $(\\star)$',
          text: 'Adesso scriviamo $|f_1(x) + f_2(x)|^2 = (f_1(x) + f_2(x))(f_1^*(x) + f_2^*(x)) = |f_1(x)|^2 + |f_2(x)|^2 + \\big(f_1(x)f_2^*(x) + f_2(x)f_1^*(x)\\big)$. Al posto della parentesi coi termini incrociati mettiamo la maggiorazione $(\\star)$ appena trovata ($\\le |f_1(x)|^2 + |f_2(x)|^2$)! Otteniamo $|f_1(x)|^2 + |f_2(x)|^2 + |f_1(x)|^2 + |f_2(x)|^2$, cioè esattamente <strong>$2|f_1(x)|^2 + 2|f_2(x)|^2$</strong>!',
          speak: 'Ora chiudiamo il Teorema uno in trenta secondi! Passo due: sviluppiamo il modulo al quadrato della somma f uno di x più f due di x, moltiplicandolo per il suo coniugato esattamente come prima, ma stavolta con il segno più! Otteniamo modulo di f uno al quadrato più modulo di f due al quadrato, più la stessa identica parentesi coi termini incrociati di un attimo fa! Ma grazie alla disuguaglianza stellina sappiamo che quella parentesi è minore o uguale a un’altra copia di modulo di f uno al quadrato più modulo di f due al quadrato! Sommando le due copie uguali esce esattamente due volte modulo di f uno al quadrato più due volte modulo di f due al quadrato!',
          formula: {
            tex: '|f_1(x) + f_2(x)|^2 = |f_1(x)|^2 + |f_2(x)|^2 + \\underbrace{f_1(x)f_2^*(x) + f_2(x)f_1^*(x)}_{\\le\\,|f_1(x)|^2 + |f_2(x)|^2} \\;\\le\\; 2|f_1(x)|^2 + 2|f_2(x)|^2',
            meaning: 'Occhio al refuso di <code>Blocco Teoremi</code> p. 1: senza il fattore $2$ la disuguaglianza è FALSA (es. $f_1=f_2=1 \\Rightarrow 4 \\not\\le 2$)!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 3: integriamo su $E$ e concludiamo con il criterio del confronto!',
          text: 'Integriamo entrambi i membri rispetto a $x$ sull’insieme $E$ (portando fuori la costante $2$ per linearità dell’integrale): $\\int_E |f_1(x) + f_2(x)|^2\\dd x \\le 2\\int_E |f_1(x)|^2\\dd x + 2\\int_E |f_2(x)|^2\\dd x$. Poiché per ipotesi $f_1(x), f_2(x) \\in \\mathcal{L}^2(E)$, i due integrali a destra sono numeri finiti: dunque anche il membro sinistro è finito, e quindi <strong>$f_1(x) + f_2(x) \\in \\mathcal{L}^2(E)$</strong>!',
          speak: 'Passo tre: integriamo entrambi i lati della disuguaglianza rispetto ad x sull’insieme E! A destra il due esce fuori dall’integrale e restano i due integrali dei moduli al quadrati di f uno e di f due, che per ipotesi sono entrambi finiti! Quindi tutta la parte destra è un numero finito, e per il criterio del confronto anche l’integrale a sinistra è finito! Questo dimostra che f uno di x più f due di x appartiene ancora ad L due di E!',
          formula: {
            tex: '\\int_E |f_1(x) + f_2(x)|^2\\dd x \\;\\le\\; 2\\int_E |f_1(x)|^2\\dd x + 2\\int_E |f_2(x)|^2\\dd x < \\infty \\;\\Longrightarrow\\; f_1(x)+f_2(x) \\in \\mathcal{L}^2(E)',
            meaning: 'Dimostrazione completa, rigorosa e senza saltare una virgola!'
          }
        },
        {
          phase: 2,
          label: '3 · Bonus da 30 all’orale: combinazioni lineari $\\alpha f_1(x) + \\beta f_2(x)$',
          text: 'Se il professore ti chiede: <em>"E perché questo dimostra che $\\mathcal{L}^2(E)$ è uno spazio vettoriale?"</em>, aggiungi subito l’ultima riga: per ogni costante complessa $\\alpha \\in \\C$, vale $\\int_E |\\alpha f_1(x)|^2\\dd x = |\\alpha|^2 \\int_E |f_1(x)|^2\\dd x < \\infty$, quindi $\\alpha f_1(x) \\in \\mathcal{L}^2(E)$. Unendo chiusura rispetto al prodotto per scalari e chiusura rispetto alla somma, ogni combinazione lineare $\\alpha f_1(x) + \\beta f_2(x)$ resta dentro $\\mathcal{L}^2(E)$!',
          speak: 'Aggiungi infine questa frase bonus per fare un figurone all’orale: se moltiplichiamo f uno di x per una costante complessa alfa, il modulo al quadrato di alfa esce fuori dall’integrale come numero finito, quindi anche alfa per f uno sta in L due di E! Mettendo insieme somma e prodotto per scalare abbiamo dimostrato che qualunque combinazione lineare resta dentro L due di E, cioè L due di E è a tutti gli effetti uno spazio vettoriale! Teorema uno conquistato!',
          formula: {
            tex: '\\int_E |\\alpha f_1(x)|^2\\dd x = |\\alpha|^2\\int_E |f_1(x)|^2\\dd x < \\infty \\;\\Longrightarrow\\; \\alpha f_1(x) + \\beta f_2(x) \\in \\mathcal{L}^2(E) \\;\\blacksquare',
            meaning: 'Teorema 1 completato! Ora passiamo al Teorema 2 (Disuguaglianza di Schwarz — chiesta 2× agli orali!).'
          }
        }
      ],
      draw: drawStep2
    },
    {
      id: 'teorema-2-parte-1',
      topic: 'Teorema 2 (Parte 1) · Schwarz Integrale 🔥',
      title: '🏆 Teorema 2 (Orale ×2!): Caso Banale e Disuguaglianza $a b \\le \\frac{a^2}{2} + \\frac{b^2}{2}$',
      analogy: 'Prima controlliamo che nessuno dei due denominatori sia zero, poi prepariamo la leva algebrica $ab \\le (a^2 + b^2)/2$!',
      canvasTag: 'Teorema 2 · (a - b)² ≥ 0 ⇒ ab ≤ a²/2 + b²/2 (verso ≤!)',
      jumpHref: '#sec-th2',
      jumpLabel: 'Segui il Teorema 2 negli appunti ↓',
      tip: '<strong>Refuso smascherato in <code>Blocco Teoremi Punti chiave</code> p. 1:</strong> lì c’è scritto $ab \\ge \\frac{a^2}{2} + \\frac{b^2}{2}$ (verso sbagliato!). Controlla sempre con $a=1, b=0$: $0 \\le \\frac{1}{2}$, quindi il verso è <strong>$\\le$</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Enunciato del Teorema 2 (Disuguaglianza di Schwarz integrale)',
          text: '<strong>Ipotesi:</strong> siano $f(x), g(x) \\in \\mathcal{L}^2(E)$ (due segnali di energia finita su $E$).<br><strong>Tesi:</strong> allora il loro prodotto $f(x)\\,g(x)$ è <strong>sommabile</strong> ($f(x)\\,g(x) \\in \\mathcal{L}(E)$) e vale la <strong>Disuguaglianza di Schwarz</strong>: $\\int_E |f(x)\\,g(x)|\\dd x \\le \\left(\\int_E |f(x)|^2\\dd x\\right)^{1/2}\\left(\\int_E |g(x)|^2\\dd x\\right)^{1/2}$.',
          speak: 'Passiamo al Teorema due: la famosissima Disuguaglianza di Schwarz integrale in L due di E, chiesta ben due volte negli appelli d’orale raccolti! Enunciamola con precisione. Ipotesi: abbiamo due funzioni f di x e g di x appartenenti ad L due di E. Tesi: allora il loro prodotto f di x per g di x è sommabile, cioè sta in L di E, e l’integrale del modulo di f di x per g di x è minore o uguale al prodotto delle radici quadrate dei due integrali dei moduli al quadrato!',
          formula: {
            tex: '\\int_E |f(x)\\,g(x)|\\dd x \\;\\le\\; \\left(\\int_E |f(x)|^2\\dd x\\right)^{\\!\\frac{1}{2}}\\left(\\int_E |g(x)|^2\\dd x\\right)^{\\!\\frac{1}{2}} < \\infty',
            meaning: 'Chiesta all’orale il 09/07/2021 e il 17/09/2021! Dimostrazione brevissima ma geniale.'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 1: il caso banale (da dire SEMPRE prima di dividere!)',
          text: 'Tra poco dovremo <strong>dividere</strong> per $\\left(\\int_E |f(y)|^2\\dd y\\right)^{1/2}$ e per $\\left(\\int_E |g(y)|^2\\dd y\\right)^{1/2}$. Ma in matematica non si può mai dividere per zero! Quindi iniziamo dicendo al professore: <em>"Se almeno una tra $f(x)$ e $g(x)$ è nulla quasi ovunque su $E$, allora sia l’integrale a sinistra sia il prodotto a destra valgono $0$, quindi $0 \\le 0$ è banalmente vera!"</em>. Da ora possiamo supporre entrambe non nulle q.o., così i due denominatori sono strettamente positivi ($> 0$) e finiti!',
          speak: 'Ecco il Passo uno che fa capire subito al professore che hai studiato con testa e non a pappagallo: escludi il caso banale! Siccome tra un attimo dovremo dividere per le norme di f e di g, diciamo subito: se almeno una delle due funzioni è nulla quasi ovunque su E, allora sia a sinistra sia a destra viene zero, quindi zero minore o uguale a zero è banalmente vera! Da adesso in poi possiamo quindi assumere che nessuna delle due sia nulla quasi ovunque, così entrambi gli integrali dei quadrati sono numeri finiti e strettamente positivi: dividere per loro è al cento per cento lecito!',
          formula: {
            tex: 'N_f = \\left(\\int_E |f(y)|^2\\dd y\\right)^{\\!\\frac{1}{2}} > 0, \\qquad N_g = \\left(\\int_E |g(y)|^2\\dd y\\right)^{\\!\\frac{1}{2}} > 0',
            meaning: 'Tieni d’occhio quella lettera $y$ al posto di $x$: nel prossimo step vedrai perché è la mossa più chiara del mondo!'
          }
        },
        {
          phase: 2,
          label: '3 · Passo 2: la disuguaglianza elementare $a b \\le \\frac{a^2}{2} + \\frac{b^2}{2}$ (occhio al verso!)',
          text: 'Prendiamo due numeri reali non negativi qualsiasi $a, b \\ge 0$. Il quadrato della loro differenza è sempre $\\ge 0$: $(a - b)^2 \\ge 0 \\implies a^2 - 2ab + b^2 \\ge 0 \\implies 2ab \\le a^2 + b^2$. Dividendo tutto per $2$ otteniamo la nostra leva algebrica: <strong>$a\\,b \\le \\frac{a^2}{2} + \\frac{b^2}{2}$</strong>! Ricordati il verso $\\le$ (nel PDF <code>Blocco Teoremi</code> p. 1 è stampato sbagliato col verso $\\ge$)!',
          speak: 'Passo due: prepariamo una disuguaglianza da scuola media ma potentissima! Presi due numeri reali non negativi a e b, il quadrato di a meno b è maggiore o uguale a zero. Sviluppiamolo: a quadro meno due a b più b quadro maggiore o uguale a zero. Portando due a b a destra e dividendo per due otteniamo: a per b minore o uguale ad a quadro mezzi più b quadro mezzi! Mi raccomando controlla sempre il verso minore o uguale, perché negli appunti sintetici del Blocco Teoremi era stampato al contrario per errore!',
          formula: {
            tex: '(a - b)^2 \\ge 0 \\;\\Longrightarrow\\; 2ab \\le a^2 + b^2 \\;\\Longrightarrow\\; a\\,b \\;\\le\\; \\frac{a^2}{2} + \\frac{b^2}{2}',
            meaning: 'Verifica in 1 secondo con $a = 1, b = 0$: $0 \\le \\frac{1}{2} + 0$ ✓!'
          }
        }
      ],
      draw: drawStep3
    },
    {
      id: 'teorema-2-parte-2',
      topic: 'Teorema 2 (Parte 2) · La Magia del 1/2 + 1/2 = 1',
      title: '🏆 Teorema 2 — La scelta di $a, b$, la variabile muta $y$ e la semplificazione finale!',
      analogy: 'Normalizzi le due curve dividendole per la loro norma costante: quando integri, ogni frazione si semplifica a 1/2, e 1/2 + 1/2 fa esattamente 1!',
      canvasTag: 'Teorema 2 · Integrazione in dx → 1/2 + 1/2 = 1!',
      jumpHref: '#sec-th2',
      jumpLabel: 'Rileggi i Passi 3–6 del Teorema 2 ↓',
      tip: '<strong>Perché la lettera $y$ al denominatore salva dall’errore?</strong> Perché ti ricorda che $\\int_E |f(y)|^2\\dd y$ è una <em>costante numerica</em> già calcolata (non dipende da $x$!), quindi esce fuori dall’integrale in $\\dd x$!',
      beats: [
        {
          phase: 0,
          label: '1 · Passo 3: la scelta furba di $a$ e $b$ (fissato un generico $x \\in E$)',
          text: 'Fissiamo un punto $x \\in E$ e scegliamo $a = \\dfrac{|f(x)|}{\\left(\\int_E |f(y)|^2\\dd y\\right)^{1/2}}$ e $b = \\dfrac{|g(x)|}{\\left(\\int_E |g(y)|^2\\dd y\\right)^{1/2}}$. Entrambi sono numeri reali $\\ge 0$! Inserendoli dentro $ab \\le \\frac{a^2}{2} + \\frac{b^2}{2}$, quando eleviamo al quadrato a destra le radici quadrate ai denominatori spariscono!',
          speak: 'Adesso arriva il colpo di genio del Teorema due! Passo tre: fissato un generico punto x in E, scegliamo a uguale al modulo di f di x diviso la radice dell’integrale su E di modulo di f di y al quadrato in d y, e scegliamo b nello stesso modo per g! Nota perché usiamo la lettera y dentro gli integrali al denominatore: in un integrale definito la variabile è muta, quindi scrivere y oppure x dà esattamente lo stesso numero, ma scrivere y ci ricorda benissimo che quel denominatore è una costante numerica che non dipende da x! Adesso infiliamo a e b dentro a per b minore o uguale ad a quadro mezzi più b quadro mezzi: a destra, elevando al quadrato, le radici ai denominatori spariscono!',
          formula: {
            tex: '\\frac{|f(x)\\,g(x)|}{\\left(\\int_E |f(y)|^2\\dd y\\right)^{\\frac{1}{2}}\\left(\\int_E |g(y)|^2\\dd y\\right)^{\\frac{1}{2}}} \\;\\le\\; \\frac{|f(x)|^2}{2\\int_E |f(y)|^2\\dd y} + \\frac{|g(x)|^2}{2\\int_E |g(y)|^2\\dd y}',
            meaning: 'Guarda i numeratori: dipendono da $x$. Guarda i denominatori: sono COSTANTI (variabile muta $y$)!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 4: integriamo in $\\dd x$ su $E$ → le costanti escono e si semplifica in $\\frac{1}{2} + \\frac{1}{2} = 1$!',
          text: 'Integriamo entrambi i membri rispetto a $x$ su tutto $E$. Poiché i denominatori sono costanti (non dipendono da $x$), escono fuori dagli integrali! A destra ci troviamo $\\frac{\\int_E |f(x)|^2\\dd x}{2\\int_E |f(y)|^2\\dd y} + \\frac{\\int_E |g(x)|^2\\dd x}{2\\int_E |g(y)|^2\\dd y}$. Ma $\\int_E |f(x)|^2\\dd x$ e $\\int_E |f(y)|^2\\dd y$ sono <strong>esattamente lo stesso numero</strong>! Quindi numeratore e denominatore si elidono, lasciando $\\frac{1}{2} + \\frac{1}{2} = \\mathbf{1}$!',
          speak: 'Passo quattro, il momento magico! Integriamo entrambi i membri rispetto ad x sull’insieme E. Siccome tutti i denominatori sono numeri costanti, li portiamo comodamente fuori dagli integrali in d x! Adesso guarda cosa resta a destra: sopra hai l’integrale in d x di modulo di f di x al quadrato, e sotto hai due volte lo stesso identico integrale scritto con la variabile muta y! Sono esattamente lo stesso numero positivo, quindi si semplificano e rimane un mezzo! Identica cosa per la frazione di g: si semplifica e rimane un mezzo! E un mezzo più un mezzo fa esattamente uno!',
          formula: {
            tex: '\\frac{\\int_E |f(x)\\,g(x)|\\dd x}{\\left(\\int_E |f(y)|^2\\dd y\\right)^{\\frac{1}{2}}\\left(\\int_E |g(y)|^2\\dd y\\right)^{\\frac{1}{2}}} \\;\\le\\; \\frac{\\int_E |f(x)|^2\\dd x}{2\\int_E |f(y)|^2\\dd y} + \\frac{\\int_E |g(x)|^2\\dd x}{2\\int_E |g(y)|^2\\dd y} = \\frac{1}{2} + \\frac{1}{2} = 1',
            meaning: 'Pulitissimo! Resta solo un ultimo passo algebrico per isolare $\\int_E |f(x)\\,g(x)|\\dd x$!'
          }
        },
        {
          phase: 2,
          label: '3 · Passo 5: moltiplichiamo per il denominatore positivo e chiudiamo Schwarz!',
          text: 'Moltiplichiamo entrambi i membri per il denominatore positivo di sinistra (il verso $\\le$ resta invariato!) e rinominiamo la variabile muta $y$ in $x$: otteniamo esattamente $\\int_E |f(x)\\,g(x)|\\dd x \\le \\left(\\int_E |f(x)|^2\\dd x\\right)^{1/2}\\left(\\int_E |g(x)|^2\\dd x\\right)^{1/2} < \\infty$! Questo prova sia la Disuguaglianza di Schwarz, sia che il prodotto $f(x)\\,g(x)$ è sommabile ($\\in \\mathcal{L}(E)$)!',
          speak: 'Ultimo passaggio: moltiplichiamo entrambi i membri per il denominatore di sinistra, che è positivo quindi non cambia il verso della disuguaglianza, e rinominiamo la variabile muta y in x! Otteniamo esattamente la tesi della Disuguaglianza di Schwarz, e poiché il membro destro è prodotto di due numeri finiti, abbiamo dimostrato allo stesso tempo che il prodotto f di x per g di x ha area finita, cioè sta in L di E! Dimostrazione completata da trenta e lode!',
          formula: {
            tex: '\\int_E |f(x)\\,g(x)|\\dd x \\;\\le\\; \\left(\\int_E |f(x)|^2\\dd x\\right)^{\\!\\frac{1}{2}}\\left(\\int_E |g(x)|^2\\dd x\\right)^{\\!\\frac{1}{2}} < \\infty \\;\\blacksquare',
            meaning: 'Quando vale l’uguaglianza esatta? Quando $a = b$ q.o., cioè quando $|f(x)|$ e $|g(x)|$ sono proporzionali!'
          }
        }
      ],
      draw: drawStep4
    },
    {
      id: 'schema-orale-esercizi',
      topic: 'Riepilogo Orale & Guida ai 6 Esercizi',
      title: 'Schema Mentale in 30 Secondi + Cosa Ti Chiedono negli Esercizi del Cap. 1',
      analogy: 'Due teoremi brevi, due schemi da 4 righe nella memoria e 6 esercizi mirati: ecco come portare a casa il Capitolo 1 senza stress!',
      canvasTag: 'Mappa Lampo: Teorema 1 + Teorema 2 + Esercizi Cap. 1',
      jumpHref: '#sec-esercizi',
      jumpLabel: 'Allenati subito sui 6 esercizi d’esame ↓',
      tip: '<strong>Prima di chiudere la pagina:</strong> prova i 6 esercizi qui sotto su un foglio bianco, poi spunta le due caselle in fondo per vedere salire il tuo progresso nella Home dei 30 Teoremi!',
      beats: [
        {
          phase: 0,
          label: '1 · Schema anti-blocco per ripetere i Teoremi 1 e 2 all’orale',
          text: '<strong>Teorema 1:</strong> $0 \\le |f_1(x) - f_2(x)|^2$ → ricavi i termini incrociati $\\le |f_1(x)|^2 + |f_2(x)|^2$ → li infili in $|f_1(x) + f_2(x)|^2$ → ottieni il fattore <strong>2</strong> → integri su $E$! <br><strong>Teorema 2 (Schwarz):</strong> caso banale nullo q.o. → $ab \\le \\frac{a^2}{2} + \\frac{b^2}{2}$ → scegli $a = |f(x)|/N_f$ e $b = |g(x)|/N_g$ (con variabile muta $y$!) → integri in $\\dd x$ → $\\frac{1}{2} + \\frac{1}{2} = 1$ → moltiplichi per il denominatore!',
          speak: 'Facciamo un ripasso lampo da trenta secondi così i primi due teoremi ti restano scolpiti in testa! Teorema uno: parti da zero minore o uguale al quadrato della differenza f uno meno f due, isola i termini incrociati, sostituiscili dentro il quadrato della somma ottenendo il fattore due, e integra! Teorema due, Disuguaglianza di Schwarz: escludi prima il caso banale nullo quasi ovunque, parti da a per b minore o uguale ad a quadro mezzi più b quadro mezzi, scegli a e b normalizzati con variabile muta y al denominatore, integra in d x ottenendo un mezzo più un mezzo uguale a uno, e moltiplica per il denominatore!',
          formula: {
            tex: '\\text{Th. 1: } |f_1-f_2|^2 \\ge 0 \\to \\text{fattore } 2 \\qquad|\\qquad \\text{Th. 2: } ab \\le \\frac{a^2+b^2}{2} \\to \\frac{1}{2}+\\frac{1}{2}=1',
            meaning: 'Solo 2 idee centrali da ricordare per entrambi i teoremi!'
          }
        },
        {
          phase: 1,
          label: '2 · Le 3 trappole degli esercizi d’esame del Capitolo 1',
          text: 'Negli esercizi scritti e orali del Capitolo 1 (che trovi qui sotto!), fai sempre attenzione a queste <strong>3 trappole classiche</strong>: (1) una cosinusoide $A\\cos(2\\pi f_0 t + \\varphi)$ ha potenza media $P = \\frac{A^2}{2}$ (NON $A^2$!); (2) una costante $A$ solo su <em>mezzo asse</em> (come $A u(t)$ o $A u(-t)$ in Comitini Es. 01!) ha potenza $P = \\frac{A^2}{2}$, mentre su <em>tutto</em> $\\R$ ha potenza $A^2$; (3) $\\sinc(t) \\in \\Ltwo(\\R)$ (energia finita!) ma $\\sinc(t) \\notin \\Lone(\\R)$ (area assoluta infinita!).',
          speak: 'Infine, prima di buttarti sui sei esercizi veri d’esame qui sotto, ricorda le tre trappole classiche del Capitolo uno! Prima: una cosinusoide di ampiezza A ha potenza media A al quadrato diviso due! Seconda: una costante A che dura solo su metà dell’asse reale, come nei grafici di Comitini, ha anch’essa potenza A quadro diviso due, non A quadro! Terza: la funzione sinc di t è il controesempio famoso dell’orale, perché sta in L due ma non sta in L uno! Ora prova il laboratorio live e i sei esercizi qui sotto, e appena ti senti pronto dimmelo che passiamo ai teoremi successivi!',
          formula: {
            tex: 'P_{A\\cos} = \\frac{A^2}{2}, \\qquad P_{A\\,u(t)} = \\frac{A^2}{2}, \\qquad \\sinc(t) \\in \\Ltwo \\setminus \\Lone',
            meaning: 'Spunta le 2 caselle di autovalutazione in fondo alla pagina quando sai dimostrarli!'
          }
        }
      ],
      draw: drawStep5
    }
  ];

  /* ------------------------------------------------------------------------
     2. ACCESSO ALLE UTILITY GRAFICHE CONDIVISE (videolezione-engine.js)
     ------------------------------------------------------------------------ */
  const gfx = (window.TDSVideoLesson && window.TDSVideoLesson.gfx) || {};
  const COL = gfx.COL || {
    bg: '#060a14', grid: 'rgba(148,163,184,0.11)', axis: 'rgba(148,163,184,0.55)',
    text: '#cbd5e1', muted: '#94a3b8', bright: '#f8fafc',
    cyan: '#38bdf8', cyanSoft: 'rgba(56,189,248,0.22)',
    emerald: '#34d399', emeraldSoft: 'rgba(52,211,153,0.22)',
    violet: '#a78bfa', violetSoft: 'rgba(167,139,250,0.22)',
    amber: '#fbbf24', amberSoft: 'rgba(251,191,36,0.22)',
    coral: '#f87171', coralSoft: 'rgba(248,113,113,0.22)'
  };
  const clamp = gfx.clamp || ((v, a, b) => Math.max(a, Math.min(b, v)));
  const easeOutCubic = gfx.easeOutCubic || ((x) => 1 - Math.pow(1 - clamp(x, 0, 1), 3));
  const clearBoard = gfx.clearBoard || ((ctx, W, H) => { ctx.fillStyle = COL.bg; ctx.fillRect(0, 0, W, H); });
  const drawAxes = gfx.drawAxes || (() => {});
  const drawPill = gfx.drawPill || (() => {});

  /* ------------------------------------------------------------------------
     3. I 6 RENDERER ANIMATI SU CANVAS (Zero sovrapposizioni, HiDPI)
     ------------------------------------------------------------------------ */

  // Step 0: Prerequisiti (Energia finita L² vs Potenza finita)
  function drawStep0(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const midX = W / 2;
    ctx.strokeStyle = 'rgba(148,163,184,0.22)'; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(midX, 46); ctx.lineTo(midX, H - 18); ctx.stroke(); ctx.setLineDash([]);

    const oy = H * 0.72, hA = H * 0.34;
    // Sinistra: Segnale in L² (esponenziale che si spegne, area finita)
    const lOx = midX * 0.36;
    drawAxes(ctx, 18, 52, midX - 14, H - 28, lOx, oy, 't', '|s|²');
    ctx.fillStyle = COL.emeraldSoft; ctx.strokeStyle = COL.emerald; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(lOx, oy);
    for (let i = 0; i <= 100; i++) {
      const u = (i / 100) * 3.5;
      ctx.lineTo(lOx + (u / 3.5) * (midX - 24 - lOx), oy - Math.exp(-1.5 * u) * hA);
    }
    ctx.lineTo(midX - 24, oy); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = COL.emerald; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('L²(R): Energia E < ∞', midX * 0.5, H - 10);

    // Destra: Segnale di Potenza (cos² che dura all'infinito)
    const rOx = midX + midX * 0.5;
    drawAxes(ctx, midX + 14, 52, W - 18, H - 28, rOx, oy, 't', '|s|²');
    ctx.fillStyle = COL.amberSoft; ctx.strokeStyle = COL.amber; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(midX + 20, oy);
    for (let i = 0; i <= 120; i++) {
      const x = midX + 20 + (i / 120) * (W - 38 - midX);
      const u = (i / 120) * Math.PI * 5 - st.time * 1.3;
      const c = Math.cos(u);
      ctx.lineTo(x, oy - c * c * hA * 0.82);
    }
    ctx.lineTo(W - 18, oy); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = COL.amber; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('Potenza P = A²/2 (E = ∞)', rOx, H - 10);

    const msg = st.beat === 0
      ? 'L(E): area |f| finita   ·   L²(E): energia |f|² finita!'
      : (st.beat === 1 ? 'Numeri complessi: |w|² = w · w* ≥ 0  e  (a ± b)* = a* ± b*' : 'Energia finita (E < ∞, P = 0) vs Potenza finita (E = ∞, 0 < P < ∞)');
    drawPill(ctx, W / 2, 12, msg, st.beat === 1 ? COL.violet : COL.cyan, null, { align: 'center', maxWidth: W - 28 });
  }

  // Step 1: Teorema 1 Parte 1 — Dal quadrato |f1 - f2|² >= 0 alla stima (★)
  function drawStep1(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const boxes = [
      { y: 66, title: 'PARTENZA OVVA', formula: '0 ≤ |f₁(x) - f₂(x)|² = (f₁ - f₂)(f₁* - f₂*)', col: COL.cyan },
      { y: 140, title: 'SVILUPPO 4 PRODOTTI', formula: '0 ≤ |f₁(x)|² + |f₂(x)|² - (f₁(x)f₂*(x) + f₂(x)f₁*(x))', col: COL.violet },
      { y: 214, title: 'ARMA SEGRETA (★)', formula: 'f₁(x)f₂*(x) + f₂(x)f₁*(x)  ≤  |f₁(x)|² + |f₂(x)|²', col: COL.emerald }
    ];

    boxes.forEach((b, i) => {
      const active = i <= st.beat;
      const alpha = active ? 1 : 0.22;
      const bw = Math.min(540, W - 48), bh = 54, bx = (W - bw) / 2;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = i === st.beat ? 'rgba(30, 41, 59, 0.96)' : 'rgba(15, 23, 42, 0.82)';
      ctx.strokeStyle = b.col;
      ctx.lineWidth = i === st.beat ? 2.5 : 1.4;
      ctx.beginPath(); ctx.roundRect(bx, b.y, bw, bh, 12); ctx.fill(); ctx.stroke();
      ctx.font = '800 10.5px Inter, sans-serif'; ctx.fillStyle = b.col; ctx.textAlign = 'left';
      ctx.fillText(b.title, bx + 14, b.y + 18);
      ctx.font = '700 12.5px "JetBrains Mono", monospace'; ctx.fillStyle = COL.bright; ctx.textAlign = 'center';
      ctx.fillText(b.formula, W / 2, b.y + 40, bw - 22);
      ctx.restore();

      if (i < boxes.length - 1) {
        ctx.save();
        ctx.globalAlpha = i < st.beat ? 0.9 : 0.2;
        ctx.fillStyle = COL.amber; ctx.font = '700 14px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('↓', W / 2, b.y + bh + 15);
        ctx.restore();
      }
    });

    drawPill(ctx, W / 2, 12, 'Teorema 1 (Passo 1): Come domiamo i termini incrociati!', COL.emerald, null, { align: 'center', maxWidth: W - 28 });
  }

  // Step 2: Teorema 1 Parte 2 — Confronto visivo |f1+f2|² <= 2(|f1|²+|f2|²)
  function drawStep2(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 38, padR = 24, padT = 54, padB = 38;
    const ox = W * 0.22, oy = H - padB;
    drawAxes(ctx, padL, padT, W - padR, H - 14, ox, oy, 'x', 'valore');

    const span = W - padL - padR - 20;
    const f1 = (u) => Math.exp(-Math.pow((u - 0.35) * 2.4, 2));
    const f2 = (u) => 0.85 * Math.exp(-Math.pow((u - 0.58) * 2.4, 2));
    const ySc = (oy - padT - 18) / 4.2;

    // Curva tetto 2(|f1|² + |f2|²) in ambra
    ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
    ctx.strokeStyle = COL.amber; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(padL + 10, oy);
    for (let i = 0; i <= 180; i++) {
      const u = i / 180;
      const val = 2 * (f1(u) * f1(u) + f2(u) * f2(u));
      ctx.lineTo(padL + 10 + u * span, oy - val * ySc);
    }
    ctx.lineTo(padL + 10 + span, oy); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);

    // Curva |f1 + f2|² in ciano (sempre sotto!)
    ctx.fillStyle = COL.cyanSoft; ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(padL + 10, oy);
    for (let i = 0; i <= 180; i++) {
      const u = i / 180;
      const val = Math.pow(f1(u) + f2(u), 2);
      ctx.lineTo(padL + 10 + u * span, oy - val * ySc);
    }
    ctx.lineTo(padL + 10 + span, oy); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Curva SBAGLIATA senza il 2 (solo f1² + f2², rossa) per mostrare il refuso!
    if (st.beat === 0) {
      ctx.strokeStyle = COL.coral; ctx.lineWidth = 1.8; ctx.setLineDash([3, 3]);
      ctx.beginPath();
      for (let i = 0; i <= 180; i++) {
        const u = i / 180;
        const val = f1(u) * f1(u) + f2(u) * f2(u);
        const x = padL + 10 + u * span, y = oy - val * ySc;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke(); ctx.setLineDash([]);
    }

    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.amber; ctx.textAlign = 'right';
    ctx.fillText('--- Tetto vero: 2(|f₁|² + |f₂|²)', W - padR - 8, padT + 14);
    ctx.fillStyle = COL.cyan;
    ctx.fillText('— |f₁(x) + f₂(x)|² (sta sempre sotto!)', W - padR - 8, padT + 32);
    if (st.beat === 0) {
      ctx.fillStyle = COL.coral;
      ctx.fillText('··· |f₁|²+|f₂|² senza il 2: BUCATA!', W - padR - 8, padT + 50);
    }

    drawPill(ctx, W / 2, 12, st.beat === 2 ? 'Chiuso per somma E scalari ⇒ L²(E) è Spazio Vettoriale!' : 'Teorema 1: |f₁(x) + f₂(x)|² ≤ 2|f₁(x)|² + 2|f₂(x)|² ✓', COL.cyan, null, { align: 'center', maxWidth: W - 28 });
  }

  // Step 3: Teorema 2 Parte 1 — Grafico ab <= (a²+b²)/2 (sempre sotto!)
  function drawStep3(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 44, padR = 26, padT = 54, padB = 38;
    const ox = padL + 18, oy = H - padB;
    drawAxes(ctx, padL, padT, W - padR, H - 14, ox, oy, 'a', 'valore');

    const span = W - padR - ox - 16;
    const bFixed = 1.0;
    const maxA = 2.2;
    const ySc = (oy - padT - 18) / 3.2;

    // Parabola (a² + b²)/2 (con b=1)
    ctx.strokeStyle = COL.amber; ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const a = (i / 140) * maxA;
      const x = ox + (a / maxA) * span;
      const y = oy - ((a * a + bFixed * bFixed) / 2) * ySc;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Retta a*b (con b=1) — tangente in a = b = 1!
    ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const a = (i / 140) * maxA;
      const x = ox + (a / maxA) * span;
      const y = oy - (a * bFixed) * ySc;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Punto animato di confronto
    const aCur = 0.25 + 1.75 * (0.5 + 0.5 * Math.sin(st.time * 1.1));
    const xCur = ox + (aCur / maxA) * span;
    const yTop = oy - ((aCur * aCur + bFixed * bFixed) / 2) * ySc;
    const yBot = oy - (aCur * bFixed) * ySc;
    ctx.strokeStyle = COL.emerald; ctx.lineWidth = 2; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(xCur, yTop); ctx.lineTo(xCur, yBot); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = COL.amber; ctx.beginPath(); ctx.arc(xCur, yTop, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = COL.cyan; ctx.beginPath(); ctx.arc(xCur, yBot, 4.5, 0, Math.PI * 2); ctx.fill();

    // Punto di tangenza a = b = 1
    const xEq = ox + (1.0 / maxA) * span, yEq = oy - 1.0 * ySc;
    ctx.fillStyle = COL.emerald; ctx.beginPath(); ctx.arc(xEq, yEq, 5, 0, Math.PI * 2); ctx.fill();
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.emerald; ctx.textAlign = 'left';
    ctx.fillText('Uguaglianza solo se a = b!', xEq + 10, yEq + 14);
    ctx.fillStyle = COL.amber; ctx.fillText('— (a² + b²)/2 (SEMPRE SOPRA!)', ox + 12, padT + 14);
    ctx.fillStyle = COL.cyan; ctx.fillText('— a·b (sempre sotto o uguale)', ox + 12, padT + 32);

    drawPill(ctx, W / 2, 12, 'Teorema 2: a·b ≤ a²/2 + b²/2 (corretto il verso del PDF!)', COL.amber, null, { align: 'center', maxWidth: W - 28 });
  }

  // Step 4: Teorema 2 Parte 2 — La magia della variabile muta y e 1/2 + 1/2 = 1
  function drawStep4(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const steps = [
      { y: 62, tag: 'PASSO 3 · NORMALIZZA', txt: 'a = |f(x)| / (∫|f(y)|²dy)^½   ·   b = |g(x)| / (∫|g(y)|²dy)^½', col: COL.cyan },
      { y: 136, tag: 'PASSO 4 · INTEGRA IN dx', txt: '∫|fg|dx / (N_f·N_g)  ≤  [∫|f(x)|²dx / 2∫|f(y)|²dy] + [idem g]', col: COL.amber },
      { y: 210, tag: 'PASSO 5 · MAGIA = 1!', txt: '∫|f(x)g(x)| dx  ≤  (½ + ½) · N_f · N_g  =  ||f||₂ · ||g||₂  ■', col: COL.emerald }
    ];

    steps.forEach((s, i) => {
      const active = i <= st.beat;
      const bw = Math.min(560, W - 40), bh = 56, bx = (W - bw) / 2;
      ctx.save();
      ctx.globalAlpha = active ? 1 : 0.22;
      ctx.fillStyle = i === st.beat ? 'rgba(30, 41, 59, 0.96)' : 'rgba(15, 23, 42, 0.84)';
      ctx.strokeStyle = s.col;
      ctx.lineWidth = i === st.beat ? 2.5 : 1.4;
      ctx.beginPath(); ctx.roundRect(bx, s.y, bw, bh, 12); ctx.fill(); ctx.stroke();
      ctx.font = '800 10.5px Inter, sans-serif'; ctx.fillStyle = s.col; ctx.textAlign = 'left';
      ctx.fillText(s.tag, bx + 14, s.y + 18);
      ctx.font = '700 12px "JetBrains Mono", monospace'; ctx.fillStyle = COL.bright; ctx.textAlign = 'center';
      ctx.fillText(s.txt, W / 2, s.y + 41, bw - 22);
      ctx.restore();

      if (i < steps.length - 1) {
        ctx.save();
        ctx.globalAlpha = i < st.beat ? 0.9 : 0.2;
        ctx.fillStyle = COL.amber; ctx.font = '700 14px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('↓', W / 2, s.y + bh + 14);
        ctx.restore();
      }
    });

    drawPill(ctx, W / 2, 12, 'Schwarz: variabile muta y costante → semplificazione ½ + ½ = 1!', COL.emerald, null, { align: 'center', maxWidth: W - 28 });
  }

  // Step 5: Mappa finale Schema Orale Th. 1 + Th. 2 + Esercizi Cap. 1
  function drawStep5(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    drawPill(ctx, W / 2, 12, 'Pronto per il Modulo 1A · Teoremi 1–2 + 6 Esercizi d’Esame', COL.cyan, null, { align: 'center', maxWidth: W - 24 });

    const cards = [
      { x: W * 0.25, y: H * 0.36, title: 'TEOREMA 1', sub: '|f₁-f₂|² ≥ 0 → fattore 2', col: COL.cyan },
      { x: W * 0.75, y: H * 0.36, title: 'TEOREMA 2 (×2!)', sub: 'ab ≤ (a²+b²)/2 → ½+½=1', col: COL.emerald },
      { x: W * 0.25, y: H * 0.72, title: 'ENERGIA vs POT.', sub: 'P(A·cos) = P(A·u) = A²/2', col: COL.amber },
      { x: W * 0.75, y: H * 0.72, title: 'CONTROESEMPIO', sub: 'sinc(t) ∈ L² ma ∉ L¹', col: COL.violet }
    ];

    const hi = Math.floor(st.time * 0.85) % cards.length;
    const bw = Math.min(220, W * 0.40), bh = 64;
    cards.forEach((c, idx) => {
      ctx.save();
      ctx.fillStyle = idx === hi ? 'rgba(30,41,59,0.96)' : 'rgba(15,23,42,0.88)';
      ctx.strokeStyle = c.col;
      ctx.lineWidth = idx === hi ? 2.6 : 1.5;
      ctx.beginPath(); ctx.roundRect(c.x - bw / 2, c.y - bh / 2, bw, bh, 12); ctx.fill(); ctx.stroke();
      ctx.font = '800 13px Inter, sans-serif'; ctx.fillStyle = c.col; ctx.textAlign = 'center';
      ctx.fillText(c.title, c.x, c.y - 5, bw - 14);
      ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.fillStyle = COL.text;
      ctx.fillText(c.sub, c.x, c.y + 15, bw - 14);
      ctx.restore();
    });
  }

  /* ------------------------------------------------------------------------
     4. AVVIO TRAMITE MOTORE CONDIVISO (videolezione-engine.js)
     ------------------------------------------------------------------------ */
  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
