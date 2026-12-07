/* ==========================================================================
   VIDEOLEZIONE MODALITÀ ESAME — MODULO 1A (Teoremi 1 e 2 · Capitolo 1)
   Chiusura di L²(E) rispetto alla somma + Disuguaglianza di Schwarz Integrale
   Architettura v2: Audio MP3 HD (it-IT-DiegoNeural) + SVG Vettoriale GSAP
   sincronizzato 1-a-1 con audio.currentTime
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    {
      id: 'prerequisiti-lampo',
      topic: '0 · Prerequisiti Lampo (da zero)',
      title: 'I 4 mattoncini minimi per capire i Teoremi 1 e 2 senza bloccarti',
      analogy: 'Prima di montare un mobile ti servono solo 4 viti sul tavolo: qui ti servono solo 4 definizioni brevi, niente di più!',
      canvasTag: 'SVG Vettoriale · Area finita L(E) vs Energia finita L²(E)',
      jumpHref: '#sec-prerequisiti',
      jumpLabel: 'Rileggi i 4 prerequisiti ↓',
      tip: '<strong>Regola d’oro di questo percorso esame:</strong> scriveremo SEMPRE $f_1(x)$, $f_2(x)$, $f(x)$, $g(x)$ con la $(x)$ ben visibile, così non devi mai indovinare da dove spuntano i termini!',
      beats: [
        {
          phase: 0,
          label: '1 · Che cosa significano $\\mathcal{L}(E)$ e $\\mathcal{L}^2(E)$?',
          text: 'Quando vedi scritto $f(x) \\in \\mathcal{L}(E)$ significa semplicemente che l’area del modulo $\\int_E |f(x)|\\dd x$ è un numero <strong>finito</strong> (si dice <em>funzione sommabile</em> su $E$). Quando invece vedi scritto <strong>$f(x) \\in \\mathcal{L}^2(E)$</strong> significa che è finito l’integrale del modulo <strong>al quadrato</strong>, cioè $\\int_E |f(x)|^2\\dd x < \\infty$ (si dice <em>a quadrato sommabile</em>). Su $E = \\R = (-\\infty, +\\infty)$, dire $s(t) \\in \\Ltwo$ vuol dire semplicemente che $s(t)$ è un <strong>segnale ad energia finita</strong>!',
          speak: 'Benvenuto nel percorso Preparazione Esame di Teoria dei Segnali! Qui andiamo dritti al punto: niente teoria dispersiva, solo i trenta teoremi che il professore chiede all’orale e gli esercizi veri d’esame, spiegati da zero con calma e senza nessuna abbreviazione pigra. Cominciamo con i quattro mattoncini minimi per capire i primi due teoremi. Primo mattoncino: cosa significano L di E ed L due di E? Una funzione sta in L di E, cioè è sommabile, se l’integrale su E del suo valore assoluto è un numero finito. Una funzione sta invece in L due di E, cioè è a quadrato sommabile, se l’integrale del suo modulo al quadrato è un numero finito. Quando l’insieme E è tutta la retta reale, stare in L due significa esattamente avere energia finita!',
          formula: {
            tex: 'f(x) \\in \\mathcal{L}(E) \\iff \\int_E |f(x)|\\dd x < \\infty, \\qquad f(x) \\in \\mathcal{L}^2(E) \\iff \\int_E |f(x)|^2\\dd x < \\infty',
            meaning: 'Ricorda: in Teoria dei Segnali i segnali possono essere complessi, ecco perché c’è sempre il modulo $|f(x)|$!'
          }
        },
        {
          phase: 1,
          label: '2 · Il trucco dei numeri complessi: $|w|^2 = w \\cdot w^*$',
          text: 'Nel Teorema 1 useremo in continuazione una sola regola sui numeri complessi $w = a + jb \\in \\C$. Il suo complesso coniugato è $w^* = a - jb$ (cambia solo il segno davanti alla $j$). Se moltiplichi $w$ per $w^*$ ottieni $(a+jb)(a-jb) = a^2 + b^2 = |w|^2$, che è <strong>sempre un numero reale maggiore o uguale a zero</strong>! Inoltre il coniugato di una somma o differenza è la somma o differenza dei coniugati: $(w_1 \\pm w_2)^* = w_1^* \\pm w_2^*$.',
          speak: 'Secondo mattoncino, che ti sblocca subito il Teorema uno: per qualunque numero complesso w, il suo modulo al quadrato è uguale al prodotto tra w e il suo complesso coniugato w asterisco, ed è sempre un numero reale maggiore o uguale a zero. E ricordati anche che il coniugato di una somma è la somma dei coniugati, e il coniugato di una differenza è la differenza dei coniugati. Tutto qui!',
          formula: {
            tex: '|w|^2 = w \\cdot w^* \\ge 0, \\qquad (w_1 \\pm w_2)^* = w_1^* \\pm w_2^*',
            meaning: 'Un’altra proprietà comoda: $z + z^* = 2\\operatorname{Re}(z)$ è SEMPRE un numero reale (le parti immaginarie si cancellano!).'
          }
        },
        {
          phase: 2,
          label: '3 · Quasi ovunque (q.o.) ed Energia vs Potenza (per gli esercizi)',
          text: 'Due funzioni si dicono uguali <strong>quasi ovunque (q.o.)</strong> se sono diverse al massimo su un insieme di misura nulla (come un numero finito di punti isolati): nell’integrale di Lebesgue cambiare singoli punti non cambia mai l’area! Infine, per gli esercizi del Capitolo 1 ricorda le due formule gemelle: <strong>Energia</strong> $E_s = \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t$ e <strong>Potenza media</strong> $P_s = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |s(t)|^2\\dd t$. Un segnale di energia ha $E < \\infty, P = 0$; uno di potenza ha $E = \\infty, 0 < P < \\infty$!',
          speak: 'Terzo e quarto mattoncino: due funzioni si dicono uguali quasi ovunque se differiscono solo in punti isolati che hanno misura zero, quindi hanno esattamente lo stesso integrale. Infine, per tutti gli esercizi del Capitolo uno, tieni sempre davanti le due formule di Energia e Potenza media: se l’area del modulo al quadrato su tutto l’asse dei tempi è finita, il segnale è di energia e la sua potenza media fa zero; se invece il segnale dura all’infinito con una media quadratica finita diversa da zero, come una sinusoide o un gradino, è un segnale di potenza con energia infinita!',
          formula: {
            tex: 'E_s = \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t, \\qquad P_s = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |s(t)|^2\\dd t',
            meaning: 'Ora hai TUTTO ciò che serve per dimostrare i Teoremi 1 e 2 senza un solo dubbio!'
          }
        }
      ],
      buildSvg: buildStep0
    },
    {
      id: 'teorema-1-parte-1',
      topic: 'Teorema 1 (Parte 1) · Idea & Maggiorazione',
      title: '🏆 Teorema 1 — Chiusura di $\\mathcal{L}^2(E)$: perché partiamo da $|f_1(x) - f_2(x)|^2 \\ge 0$',
      analogy: 'Per tenere a bada il prodotto misto tra due segnali, usiamo una mossa da judo: partiamo dalla loro differenza al quadrato che non può mai essere negativa!',
      canvasTag: 'SVG Vettoriale · Dal quadrato |f₁(x) - f₂(x)|² ≥ 0 alla stima (★)',
      jumpHref: '#sec-th1',
      jumpLabel: 'Segui il Teorema 1 negli appunti ↓',
      tip: '<strong>Cosa NON dimenticare all’orale:</strong> quando sviluppi $|f_1(x) - f_2(x)|^2$, scrivi esplicitamente $f_1(x)f_2^*(x) + f_2(x)f_1^*(x)$: siccome sono complessi coniugati, la loro somma è reale, quindi si può scrivere $\\le$!',
      beats: [
        {
          phase: 0,
          label: '1 · Enunciato del Teorema 1: cosa abbiamo e dove vogliamo arrivare',
          text: '<strong>Ipotesi:</strong> abbiamo due funzioni $f_1(x)$ ed $f_2(x)$ che appartengono a $\\mathcal{L}^2(E)$ (cioè hanno entrambe energia finita su $E$).<br><strong>Tesi:</strong> vogliamo dimostrare che anche la loro somma $f_1(x) + f_2(x)$ appartiene a $\\mathcal{L}^2(E)$, e in particolare che $\\int_E |f_1(x) + f_2(x)|^2\\dd x \\le 2\\int_E |f_1(x)|^2\\dd x + 2\\int_E |f_2(x)|^2\\dd x < \\infty$.',
          speak: 'Passiamo subito al Teorema uno: somma di funzioni a quadrato sommabile. All’orale comincia sempre dicendo bene ipotesi e tesi! Ipotesi: abbiamo due funzioni f uno di x ed f due di x appartenenti ad L due di E, cioè l’integrale del modulo al quadrato di ciascuna è finito. Tesi: vogliamo dimostrare che anche la loro somma f uno di x più f due di x appartiene ad L due di E, e che l’integrale del modulo al quadrato della somma è minore o uguale al doppio della somma dei due integrali singoli!',
          formula: {
            tex: 'f_1(x), f_2(x) \\in \\mathcal{L}^2(E) \\;\\Longrightarrow\\; \\int_E |f_1(x)+f_2(x)|^2\\dd x \\le 2\\int_E |f_1(x)|^2\\dd x + 2\\int_E |f_2(x)|^2\\dd x < \\infty',
            meaning: 'Perché c’è un problema se sviluppi subito $|f_1(x)+f_2(x)|^2$? Perché compaiono i termini misti $f_1(x)f_2^*(x) + f_2(x)f_1^*(x)$ di cui NON sappiamo ancora nulla!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 1: sviluppiamo $0 \\le |f_1(x) - f_2(x)|^2$ in un generico punto $x \\in E$',
          text: 'Ecco il trucco geniale per "domare" i termini misti! Fissiamo un qualsiasi punto $x \\in E$ e scriviamo il modulo al quadrato della <strong>differenza</strong>, che è sempre $\\ge 0$. Poi applichiamo $|w|^2 = w \\cdot w^*$ e moltiplichiamo tutti e 4 i termini uno per uno: $(f_1(x) - f_2(x))(f_1^*(x) - f_2^*(x)) = f_1(x)f_1^*(x) - f_1(x)f_2^*(x) - f_2(x)f_1^*(x) + f_2(x)f_2^*(x)$.',
          speak: 'Perché non possiamo integrare direttamente il quadrato della somma? Perché quando fai il quadrato di una somma escono i termini incrociati tra f uno ed f due, e noi per ipotesi conosciamo solo gli integrali dei quadrati singoli. Allora ecco la mossa furba del Passo uno: fissiamo un punto x qualsiasi in E e partiamo dal modulo al quadrato della differenza, che essendo un modulo al quadrato è sicuramente maggiore o uguale a zero! Scriviamolo come prodotto tra f uno di x meno f due di x e il suo coniugato, poi facciamo tutti e quattro i prodotti con calma: otteniamo modulo di f uno al quadrato, più modulo di f due al quadrato, meno la parentesi coi due termini incrociati.',
          formula: {
            tex: '0 \\le |f_1(x) - f_2(x)|^2 = \\big(f_1(x)-f_2(x)\\big)\\big(f_1^*(x)-f_2^*(x)\\big) = |f_1(x)|^2 + |f_2(x)|^2 - \\Big(f_1(x)f_2^*(x) + f_2(x)f_1^*(x)\\Big)',
            meaning: 'Nota bene: abbiamo usato $f_1(x)f_1^*(x) = |f_1(x)|^2$ e $f_2(x)f_2^*(x) = |f_2(x)|^2$!'
          }
        },
        {
          phase: 2,
          label: '3 · Isoliamo i termini incrociati: nasce la disuguaglianza chiave $(\\star)$!',
          text: 'Adesso portiamo a sinistra della disuguaglianza la parentesi con il segno meno (che cambiando lato diventa positiva!): otteniamo <strong>$f_1(x)f_2^*(x) + f_2(x)f_1^*(x) \\le |f_1(x)|^2 + |f_2(x)|^2$</strong>! Questa disuguaglianza $(\\star)$ è l’arma segreta: ci dice che la somma dei termini incrociati non può MAI superare la somma dei due moduli al quadrato!',
          speak: 'Adesso fai un solo gesto algebrico: prendi la parentesi col segno meno, cioè meno f uno per f due coniugato più f due per f uno coniugato, e portala a sinistra del minore o uguale. Cambiando lato diventa positiva e otteniamo la nostra disuguaglianza stellina: i due termini incrociati insieme sono sempre minori o uguali a modulo di f uno al quadrato più modulo di f due al quadrato! E nota: possiamo usare il simbolo minore o uguale perché quei due termini sono uno il coniugato dell’altro, quindi la loro somma è sempre un numero reale!',
          formula: {
            tex: 'f_1(x)f_2^*(x) + f_2(x)f_1^*(x) \\;\\le\\; |f_1(x)|^2 + |f_2(x)|^2 \\qquad (\\star)',
            meaning: 'Questa singola riga risolve tutto il Teorema 1: ora la infiliamo dentro $|f_1(x) + f_2(x)|^2$!'
          }
        }
      ],
      buildSvg: buildStep1
    },
    {
      id: 'teorema-1-parte-2',
      topic: 'Teorema 1 (Parte 2) · Conclusione & Refuso PDF',
      title: '🏆 Teorema 1 — Sviluppo di $|f_1(x) + f_2(x)|^2$, il fattore 2 e chiusura lineare',
      analogy: 'Sostituisci la stima (★) dentro il quadrato della somma: i quadrati raddoppiano (fattore 2!), integri e hai finito!',
      canvasTag: 'SVG Vettoriale · |f₁ + f₂|² ≤ 2|f₁|² + 2|f₂|² (mai scordare il 2!)',
      jumpHref: '#sec-th1',
      jumpLabel: 'Controlla i Passi 2–5 del Teorema 1 ↓',
      tip: '<strong>Refuso smascherato in <code>Blocco Teoremi Punti chiave</code> p. 1:</strong> lì manca il fattore $2$ (c’è scritto $|f+g|^2 \\le |f|^2+|g|^2$, falso!). Tu scrivi SEMPRE $2|f_1(x)|^2 + 2|f_2(x)|^2$!',
      beats: [
        {
          phase: 0,
          label: '1 · Passo 2: sviluppiamo $|f_1(x) + f_2(x)|^2$ e sostituiamo $(\\star)$',
          text: 'Adesso scriviamo $|f_1(x) + f_2(x)|^2 = (f_1(x) + f_2(x))(f_1^*(x) + f_2^*(x)) = |f_1(x)|^2 + |f_2(x)|^2 + \\big(f_1(x)f_2^*(x) + f_2(x)f_1^*(x)\\big)$. Al posto della parentesi coi termini incrociati mettiamo la maggiorazione $(\\star)$ appena trovata ($\\le |f_1(x)|^2 + |f_2(x)|^2$)! Otteniamo $|f_1(x)|^2 + |f_2(x)|^2 + |f_1(x)|^2 + |f_2(x)|^2$, cioè esattamente <strong>$2|f_1(x)|^2 + 2|f_2(x)|^2$</strong>!',
          speak: 'Ora chiudiamo il Teorema uno in trenta secondi! Passo due: sviluppiamo il modulo al quadrato della somma f uno di x più f due di x, moltiplicandolo per il suo coniugato esattamente come prima, ma stavolta con il segno più. Otteniamo modulo di f uno al quadrato più modulo di f due al quadrato, più la stessa identica parentesi coi termini incrociati di un attimo fa. Ma grazie alla disuguaglianza stellina sappiamo che quella parentesi è minore o uguale a un’altra copia di modulo di f uno al quadrato più modulo di f due al quadrato! Sommando le due copie uguali esce esattamente due volte modulo di f uno al quadrato più due volte modulo di f due al quadrato!',
          formula: {
            tex: '|f_1(x) + f_2(x)|^2 = |f_1(x)|^2 + |f_2(x)|^2 + \\underbrace{f_1(x)f_2^*(x) + f_2(x)f_1^*(x)}_{\\le\\,|f_1(x)|^2 + |f_2(x)|^2} \\;\\le\\; 2|f_1(x)|^2 + 2|f_2(x)|^2',
            meaning: 'Occhio al refuso di <code>Blocco Teoremi</code> p. 1: senza il fattore $2$ la disuguaglianza è FALSA (es. $f_1=f_2=1 \\Rightarrow 4 \\not\\le 2$)!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 3: integriamo su $E$ e concludiamo con il criterio del confronto!',
          text: 'Integriamo entrambi i membri rispetto a $x$ sull’insieme $E$ (portando fuori la costante $2$ per linearità dell’integrale): $\\int_E |f_1(x) + f_2(x)|^2\\dd x \\le 2\\int_E |f_1(x)|^2\\dd x + 2\\int_E |f_2(x)|^2\\dd x$. Poiché per ipotesi $f_1(x), f_2(x) \\in \\mathcal{L}^2(E)$, i due integrali a destra sono numeri finiti: dunque anche il membro sinistro è finito, e quindi <strong>$f_1(x) + f_2(x) \\in \\mathcal{L}^2(E)$</strong>!',
          speak: 'Passo tre: integriamo entrambi i lati della disuguaglianza rispetto ad x sull’insieme E. A destra il due esce fuori dall’integrale e restano i due integrali dei moduli al quadrato di f uno e di f due, che per ipotesi sono entrambi finiti! Quindi tutta la parte destra è un numero finito, e per il criterio del confronto anche l’integrale a sinistra è finito. Questo dimostra che f uno di x più f due di x appartiene ancora ad L due di E!',
          formula: {
            tex: '\\int_E |f_1(x) + f_2(x)|^2\\dd x \\;\\le\\; 2\\int_E |f_1(x)|^2\\dd x + 2\\int_E |f_2(x)|^2\\dd x < \\infty \\;\\Longrightarrow\\; f_1(x)+f_2(x) \\in \\mathcal{L}^2(E)',
            meaning: 'Dimostrazione completa, rigorosa e senza saltare una virgola!'
          }
        },
        {
          phase: 2,
          label: '3 · Bonus da 30 all’orale: combinazioni lineari $\\alpha f_1(x) + \\beta f_2(x)$',
          text: 'Se il professore ti chiede: <em>"E perché questo dimostra che $\\mathcal{L}^2(E)$ è uno spazio vettoriale?"</em>, aggiungi subito l’ultima riga: per ogni costante complessa $\\alpha \\in \\C$, vale $\\int_E |\\alpha f_1(x)|^2\\dd x = |\\alpha|^2 \\int_E |f_1(x)|^2\\dd x < \\infty$, quindi $\\alpha f_1(x) \\in \\mathcal{L}^2(E)$. Unendo chiusura rispetto al prodotto per scalari e chiusura rispetto alla somma, ogni combinazione lineare $\\alpha f_1(x) + \\beta f_2(x)$ resta dentro $\\mathcal{L}^2(E)$!',
          speak: 'Aggiungi infine questa frase bonus per fare un figurone all’orale: se moltiplichiamo f uno di x per una costante complessa alfa, il modulo al quadrato di alfa esce fuori dall’integrale come numero finito, quindi anche alfa per f uno sta in L due di E. Mettendo insieme somma e prodotto per scalare abbiamo dimostrato che qualunque combinazione lineare resta dentro L due di E, cioè L due di E è a tutti gli effetti uno spazio vettoriale! Teorema uno conquistato!',
          formula: {
            tex: '\\int_E |\\alpha f_1(x)|^2\\dd x = |\\alpha|^2\\int_E |f_1(x)|^2\\dd x < \\infty \\;\\Longrightarrow\\; \\alpha f_1(x) + \\beta f_2(x) \\in \\mathcal{L}^2(E) \\;\\blacksquare',
            meaning: 'Teorema 1 completato! Ora passiamo al Teorema 2 (Disuguaglianza di Schwarz — chiesta 2× agli orali!).'
          }
        }
      ],
      buildSvg: buildStep2
    },
    {
      id: 'teorema-2-parte-1',
      topic: 'Teorema 2 (Parte 1) · Schwarz Integrale 🔥',
      title: '🏆 Teorema 2 (Orale ×2!): Caso Banale e Disuguaglianza $a b \\le \\frac{a^2}{2} + \\frac{b^2}{2}$',
      analogy: 'Prima controlliamo che nessuno dei due denominatori sia zero, poi prepariamo la leva algebrica $ab \\le (a^2 + b^2)/2$!',
      canvasTag: 'SVG Vettoriale · (a - b)² ≥ 0 ⇒ ab ≤ a²/2 + b²/2 (verso ≤!)',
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
          speak: 'Ecco il Passo uno che fa capire subito al professore che hai studiato con la testa e non a pappagallo: escludi il caso banale! Siccome tra un attimo dovremo dividere per le norme di f e di g, diciamo subito: se almeno una delle due funzioni è nulla quasi ovunque su E, allora sia a sinistra sia a destra viene zero, quindi zero minore o uguale a zero è banalmente vera. Da adesso in poi possiamo quindi assumere che nessuna delle due sia nulla quasi ovunque, così entrambi gli integrali dei quadrati sono numeri finiti e strettamente positivi: dividere per loro è al cento per cento lecito!',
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
      buildSvg: buildStep3
    },
    {
      id: 'teorema-2-parte-2',
      topic: 'Teorema 2 (Parte 2) · La Magia del 1/2 + 1/2 = 1',
      title: '🏆 Teorema 2 — La scelta di $a, b$, la variabile muta $y$ e la semplificazione finale!',
      analogy: 'Normalizzi le due curve dividendole per la loro norma costante: quando integri, ogni frazione si semplifica a 1/2, e 1/2 + 1/2 fa esattamente 1!',
      canvasTag: 'SVG Vettoriale · Integrazione in dx → 1/2 + 1/2 = 1!',
      jumpHref: '#sec-th2',
      jumpLabel: 'Rileggi i Passi 3–6 del Teorema 2 ↓',
      tip: '<strong>Perché la lettera $y$ al denominatore salva dall’errore?</strong> Perché ti ricorda che $\\int_E |f(y)|^2\\dd y$ è una <em>costante numerica</em> già calcolata (non dipende da $x$!), quindi esce fuori dall’integrale in $\\dd x$!',
      beats: [
        {
          phase: 0,
          label: '1 · Passo 3: la scelta furba di $a$ e $b$ (fissato un generico $x \\in E$)',
          text: 'Fissiamo un punto $x \\in E$ e scegliamo $a = \\dfrac{|f(x)|}{\\left(\\int_E |f(y)|^2\\dd y\\right)^{1/2}}$ e $b = \\dfrac{|g(x)|}{\\left(\\int_E |g(y)|^2\\dd y\\right)^{1/2}}$. Entrambi sono numeri reali $\\ge 0$! Inserendoli dentro $ab \\le \\frac{a^2}{2} + \\frac{b^2}{2}$, quando eleviamo al quadrato a destra le radici quadrate ai denominatori spariscono!',
          speak: 'Adesso arriva il colpo di genio del Teorema due! Passo tre: fissato un generico punto x in E, scegliamo a uguale al modulo di f di x diviso la radice dell’integrale su E di modulo di f di y al quadrato in de y, e scegliamo b nello stesso modo per g. Nota perché usiamo la lettera y dentro gli integrali al denominatore: in un integrale definito la variabile è muta, quindi scrivere y oppure x dà esattamente lo stesso numero, ma scrivere y ci ricorda benissimo che quel denominatore è una costante numerica che non dipende da x! Adesso infiliamo a e b dentro a per b minore o uguale ad a quadro mezzi più b quadro mezzi: a destra, elevando al quadrato, le radici ai denominatori spariscono!',
          formula: {
            tex: '\\frac{|f(x)\\,g(x)|}{\\left(\\int_E |f(y)|^2\\dd y\\right)^{\\frac{1}{2}}\\left(\\int_E |g(y)|^2\\dd y\\right)^{\\frac{1}{2}}} \\;\\le\\; \\frac{|f(x)|^2}{2\\int_E |f(y)|^2\\dd y} + \\frac{|g(x)|^2}{2\\int_E |g(y)|^2\\dd y}',
            meaning: 'Guarda i numeratori: dipendono da $x$. Guarda i denominatori: sono COSTANTI (variabile muta $y$)!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 4: integriamo in $\\dd x$ su $E$ → le costanti escono e si semplifica in $\\frac{1}{2} + \\frac{1}{2} = 1$!',
          text: 'Integriamo entrambi i membri rispetto a $x$ su tutto $E$. Poiché i denominatori sono costanti (non dipendono da $x$), escono fuori dagli integrali! A destra ci troviamo $\\frac{\\int_E |f(x)|^2\\dd x}{2\\int_E |f(y)|^2\\dd y} + \\frac{\\int_E |g(x)|^2\\dd x}{2\\int_E |g(y)|^2\\dd y}$. Ma $\\int_E |f(x)|^2\\dd x$ e $\\int_E |f(y)|^2\\dd y$ sono <strong>esattamente lo stesso numero</strong>! Quindi numeratore e denominatore si elidono, lasciando $\\frac{1}{2} + \\frac{1}{2} = \\mathbf{1}$!',
          speak: 'Passo quattro, il momento magico! Integriamo entrambi i membri rispetto ad x sull’insieme E. Siccome tutti i denominatori sono numeri costanti, li portiamo comodamente fuori dagli integrali in de x. Adesso guarda cosa resta a destra: sopra hai l’integrale in de x di modulo di f di x al quadrato, e sotto hai due volte lo stesso identico integrale scritto con la variabile muta y! Sono esattamente lo stesso numero positivo, quindi si semplificano e rimane un mezzo. Identica cosa per la frazione di g: si semplifica e rimane un mezzo. E un mezzo più un mezzo fa esattamente uno!',
          formula: {
            tex: '\\frac{\\int_E |f(x)\\,g(x)|\\dd x}{\\left(\\int_E |f(y)|^2\\dd y\\right)^{\\frac{1}{2}}\\left(\\int_E |g(y)|^2\\dd y\\right)^{\\frac{1}{2}}} \\;\\le\\; \\frac{\\int_E |f(x)|^2\\dd x}{2\\int_E |f(y)|^2\\dd y} + \\frac{\\int_E |g(x)|^2\\dd x}{2\\int_E |g(y)|^2\\dd y} = \\frac{1}{2} + \\frac{1}{2} = 1',
            meaning: 'Pulitissimo! Resta solo un ultimo passo algebrico per isolare $\\int_E |f(x)\\,g(x)|\\dd x$!'
          }
        },
        {
          phase: 2,
          label: '3 · Passo 5: moltiplichiamo per il denominatore positivo e chiudiamo Schwarz!',
          text: 'Moltiplichiamo entrambi i membri per il denominatore positivo di sinistra (il verso $\\le$ resta invariato!) e rinominiamo la variabile muta $y$ in $x$: otteniamo esattamente $\\int_E |f(x)\\,g(x)|\\dd x \\le \\left(\\int_E |f(x)|^2\\dd x\\right)^{1/2}\\left(\\int_E |g(x)|^2\\dd x\\right)^{1/2} < \\infty$! Questo prova sia la Disuguaglianza di Schwarz, sia che il prodotto $f(x)\\,g(x)$ è sommabile ($\\in \\mathcal{L}(E)$)!',
          speak: 'Ultimo passaggio: moltiplichiamo entrambi i membri per il denominatore di sinistra, che è positivo quindi non cambia il verso della disuguaglianza, e rinominiamo la variabile muta y in x. Otteniamo esattamente la tesi della Disuguaglianza di Schwarz, e poiché il membro destro è prodotto di due numeri finiti, abbiamo dimostrato allo stesso tempo che il prodotto f di x per g di x ha area finita, cioè sta in L di E! Dimostrazione completata da trenta e lode!',
          formula: {
            tex: '\\int_E |f(x)\\,g(x)|\\dd x \\;\\le\\; \\left(\\int_E |f(x)|^2\\dd x\\right)^{\\!\\frac{1}{2}}\\left(\\int_E |g(x)|^2\\dd x\\right)^{\\!\\frac{1}{2}} < \\infty \\;\\blacksquare',
            meaning: 'Quando vale l’uguaglianza esatta? Quando $a = b$ q.o., cioè quando $|f(x)|$ e $|g(x)|$ sono proporzionali!'
          }
        }
      ],
      buildSvg: buildStep4
    },
    {
      id: 'schema-orale-esercizi',
      topic: 'Riepilogo Orale & Guida ai 6 Esercizi',
      title: 'Schema Mentale in 30 Secondi + Cosa Ti Chiedono negli Esercizi del Cap. 1',
      analogy: 'Due teoremi brevi, due schemi da 4 righe nella memoria e 6 esercizi mirati: ecco come portare a casa il Capitolo 1 senza stress!',
      canvasTag: 'SVG Vettoriale · Mappa Lampo Teorema 1 + Teorema 2 + Trappole',
      jumpHref: '#sec-esercizi',
      jumpLabel: 'Allenati subito sui 6 esercizi d’esame ↓',
      tip: '<strong>Prima di chiudere la pagina:</strong> prova i 6 esercizi qui sotto su un foglio bianco, poi spunta le due caselle in fondo per vedere salire il tuo progresso nella Home dei 30 Teoremi!',
      beats: [
        {
          phase: 0,
          label: '1 · Schema anti-blocco per ripetere i Teoremi 1 e 2 all’orale',
          text: '<strong>Teorema 1:</strong> $0 \\le |f_1(x) - f_2(x)|^2$ → ricavi i termini incrociati $\\le |f_1(x)|^2 + |f_2(x)|^2$ → li infili in $|f_1(x) + f_2(x)|^2$ → ottieni il fattore <strong>2</strong> → integri su $E$! <br><strong>Teorema 2 (Schwarz):</strong> caso banale nullo q.o. → $ab \\le \\frac{a^2}{2} + \\frac{b^2}{2}$ → scegli $a = |f(x)|/N_f$ e $b = |g(x)|/N_g$ (con variabile muta $y$!) → integri in $\\dd x$ → $\\frac{1}{2} + \\frac{1}{2} = 1$ → moltiplichi per il denominatore!',
          speak: 'Facciamo un ripasso lampo da trenta secondi così i primi due teoremi ti restano scolpiti in testa! Teorema uno: parti da zero minore o uguale al quadrato della differenza f uno meno f due, isola i termini incrociati, sostituiscili dentro il quadrato della somma ottenendo il fattore due, e integra! Teorema due, Disuguaglianza di Schwarz: escludi prima il caso banale nullo quasi ovunque, parti da a per b minore o uguale ad a quadro mezzi più b quadro mezzi, scegli a e b normalizzati con variabile muta y al denominatore, integra in de x ottenendo un mezzo più un mezzo uguale a uno, e moltiplica per il denominatore!',
          formula: {
            tex: '\\text{Th. 1: } |f_1-f_2|^2 \\ge 0 \\to \\text{fattore } 2 \\qquad|\\qquad \\text{Th. 2: } ab \\le \\frac{a^2+b^2}{2} \\to \\frac{1}{2}+\\frac{1}{2}=1',
            meaning: 'Solo 2 idee centrali da ricordare per entrambi i teoremi!'
          }
        },
        {
          phase: 1,
          label: '2 · Le 3 trappole degli esercizi d’esame del Capitolo 1',
          text: 'Negli esercizi scritti e orali del Capitolo 1 (che trovi qui sotto!), fai sempre attenzione a queste <strong>3 trappole classiche</strong>: (1) una cosinusoide $A\\cos(2\\pi f_0 t + \\varphi)$ ha potenza media $P = \\frac{A^2}{2}$ (NON $A^2$!); (2) una costante $A$ solo su <em>mezzo asse</em> (come $A u(t)$ o $A u(-t)$ in Comitini Es. 01!) ha potenza $P = \\frac{A^2}{2}$, mentre su <em>tutto</em> $\\R$ ha potenza $A^2$; (3) $\\sinc(t) \\in \\Ltwo(\\R)$ (energia finita!) ma $\\sinc(t) \\notin \\Lone(\\R)$ (area assoluta infinita!).',
          speak: 'Infine, prima di buttarti sui sei esercizi veri d’esame qui sotto, ricorda le tre trappole classiche del Capitolo uno! Prima: una cosinusoide di ampiezza A ha potenza media A al quadrato diviso due! Seconda: una costante A che dura solo su metà dell’asse reale, come nei grafici di Comitini, ha anch’essa potenza A quadro diviso due, non A quadro! Terza: la funzione sinc di t è il controesempio famoso dell’orale, perché sta in L due ma non sta in L uno! Ora prova il laboratorio live e i sei esercizi qui sotto, e appena ti senti pronto passiamo al Modulo uno B!',
          formula: {
            tex: 'P_{A\\cos} = \\frac{A^2}{2}, \\qquad P_{A\\,u(t)} = \\frac{A^2}{2}, \\qquad \\sinc(t) \\in \\Ltwo \\setminus \\Lone',
            meaning: 'Spunta le 2 caselle di autovalutazione in fondo alla pagina quando sai dimostrarli!'
          }
        }
      ],
      buildSvg: buildStep5
    }
  ];

  /* ------------------------------------------------------------------------
     2. 6 SCENE VETTORIALI SVG + TIMELINE GSAP SINCRONIZZATE AI BEAT MP3
     ------------------------------------------------------------------------ */
  function bt(timing, idx, frac = 0) {
    const b = (timing && timing.beats && timing.beats[idx]) || { start: idx * 8, dur: 8 };
    return b.start + b.dur * frac;
  }

  // Step 0: Prerequisiti (Energia finita L² vs Numeri complessi vs Potenza finita)
  function buildStep0(svg, gsap, timing, S) {
    const { root, W, H } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, '4 Mattoncini: L²(E) Energia finita · |w|² = w·w* · Potenza P', C.cyan);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    // Pannello sinistro: Segnale di Energia L²(R)
    const lAxes = S.addAxes(root, 28, 64, 300, 232, 82, 206, 't', '|s(t)|²');
    const lTx = (u) => 82 + (u / 3.6) * 206;
    const lTy = (y) => 206 - y * 112;
    const expFn = (u) => Math.exp(-1.45 * u);
    const lArea = S.el('path', { d: S.areaPath(expFn, 0, 3.6, 80, lTx, lTy, 206), fill: C.emeraldSoft, opacity: 0 }, root);
    const lCurve = S.el('path', { d: S.curvePath(expFn, 0, 3.6, 80, lTx, lTy), fill: 'none', stroke: C.emerald, 'stroke-width': 3, filter: 'url(#vlGlow)' }, root);
    const lLbl = S.addText(root, 165, 228, 'L²(ℝ): Energia E < ∞  (P = 0)', { fill: C.emerald, size: 11.5, mono: true });

    S.animReveal(tl, lAxes.g, bt(timing, 0, 0.08), 0.55);
    S.animDraw(tl, lCurve, 1.4, bt(timing, 0, 0.25));
    tl.to(lArea, { opacity: 1, duration: 0.9, ease: 'power2.out' }, bt(timing, 0, 0.52));
    S.animReveal(tl, lLbl, bt(timing, 0, 0.65), 0.5);

    // Beat 1: Card Numeri Complessi in basso
    const cCard = S.addCard(root, 38, 256, 564, 96, {
      tag: 'MATTONCINO 2 · NUMERI COMPLESSI (BASE DEL TEOREMA 1)',
      line1: '|w|² = w · w* = a² + b² ≥ 0     |     (w₁ ± w₂)* = w₁* ± w₂*',
      line2: 'E ricorda:  z + z* = 2 Re(z)  è SEMPRE un numero reale!',
      color: C.violet,
      size1: 12.2
    });
    S.animPop(tl, cCard.g, bt(timing, 1, 0.08), 0.65);

    // Beat 2: Pannello destro — Segnale di Potenza (cos² infinito)
    const sep = S.el('line', { x1: 320, y1: 58, x2: 320, y2: 240, stroke: 'rgba(148,163,184,0.24)', 'stroke-dasharray': '4 4' }, root);
    const rAxes = S.addAxes(root, 336, 64, 614, 232, 474, 206, 't', '|s(t)|²');
    const rTx = (u) => 342 + u * 260;
    const rTy = (y) => 206 - y * 102;
    const cos2Fn = (u) => { const c = Math.cos(u * Math.PI * 5); return c * c; };
    const rArea = S.el('path', { d: S.areaPath(cos2Fn, 0, 1, 140, rTx, rTy, 206), fill: C.amberSoft, opacity: 0 }, root);
    const rCurve = S.el('path', { d: S.curvePath(cos2Fn, 0, 1, 140, rTx, rTy), fill: 'none', stroke: C.amber, 'stroke-width': 2.6 }, root);
    const rLbl = S.addText(root, 475, 228, 'Potenza P = A²/2  (E = ∞)', { fill: C.amber, size: 11.5, mono: true });

    S.animReveal(tl, sep, bt(timing, 2, 0.04), 0.35);
    S.animReveal(tl, rAxes.g, bt(timing, 2, 0.08), 0.55);
    S.animDraw(tl, rCurve, 1.5, bt(timing, 2, 0.24));
    tl.to(rArea, { opacity: 1, duration: 0.9, ease: 'power2.out' }, bt(timing, 2, 0.50));
    S.animReveal(tl, rLbl, bt(timing, 2, 0.65), 0.5);

    return tl;
  }

  // Step 1: Teorema 1 (Parte 1) — Flowchart vettoriale animato
  function buildStep1(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 1 (Parte 1): Dal quadrato della differenza alla stima (★)', C.cyan);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const c1 = S.addCard(root, 36, 62, 568, 76, {
      tag: 'IPOTESI & TESI · DOVE VOGLIAMO ARRIVARE',
      line1: 'f₁(x), f₂(x) ∈ L²(E)   ⇒   f₁(x) + f₂(x) ∈ L²(E)',
      line2: 'Problema: in |f₁+f₂|² compaiono i termini incrociati f₁f₂* + f₂f₁*!',
      color: C.cyan
    });
    const a1 = S.addFlowConnector(root, W / 2, 142, 166, 'amber');

    const c2 = S.addCard(root, 36, 170, 568, 76, {
      tag: 'PASSO 1 · PARTIAMO DA 0 ≤ |f₁(x) - f₂(x)|²',
      line1: '0 ≤ (f₁(x) - f₂(x))(f₁*(x) - f₂*(x))',
      line2: '= |f₁(x)|² + |f₂(x)|² - ( f₁(x)f₂*(x) + f₂(x)f₁*(x) )',
      color: C.violet,
      line2Color: C.bright,
      mono2: true
    });
    const a2 = S.addFlowConnector(root, W / 2, 250, 274, 'emerald');

    const c3 = S.addCard(root, 36, 278, 568, 78, {
      tag: 'ARMA SEGRETA (★) · ISOLIAMO I TERMINI INCROCIATI!',
      line1: 'f₁(x)f₂*(x) + f₂(x)f₁*(x)  ≤  |f₁(x)|² + |f₂(x)|²',
      line2: 'Somma di complessi coniugati = numero REALE ⇒ verso ≤ lecito!',
      color: C.emerald,
      size1: 13
    });

    S.animReveal(tl, c1.g, bt(timing, 0, 0.08), 0.65);
    S.animDraw(tl, a1, 0.45, bt(timing, 1, 0.02));
    S.animReveal(tl, c2.g, bt(timing, 1, 0.14), 0.65);
    S.animDraw(tl, a2, 0.45, bt(timing, 2, 0.02));
    S.animPop(tl, c3.g, bt(timing, 2, 0.16), 0.7);

    return tl;
  }

  // Step 2: Teorema 1 (Parte 2) — Fattore 2 + Confronto visivo contro refuso PDF
  function buildStep2(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 1 (Parte 2): Sostituzione (★) → Fattore 2 → Integrazione ■', C.emerald);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const c1 = S.addCard(root, 34, 56, 572, 74, {
      tag: 'PASSO 2 · INFILIAMO (★) DENTRO |f₁(x) + f₂(x)|²',
      line1: '|f₁(x)+f₂(x)|² = |f₁|² + |f₂|² + (f₁f₂* + f₂f₁*)  ≤  2|f₁(x)|² + 2|f₂(x)|²',
      line2: '🚨 Refuso Blocco Teoremi p. 1: lì manca il 2! (es. f₁=f₂=1 ⇒ 4 ≤ 2 FALSO!)',
      color: C.amber,
      line2Color: C.coral
    });

    // Grafico barre confronto per f1 = f2 = 1
    const barsG = S.el('g', {}, root);
    const baseY = 250;
    S.el('line', { x1: 60, y1: baseY, x2: 580, y2: baseY, stroke: C.axis, 'stroke-width': 1.5 }, barsG);
    const b1 = S.el('rect', { x: 96, y: baseY - 82, width: 112, height: 82, rx: 8, fill: C.cyanSoft, stroke: C.cyan, 'stroke-width': 2 }, barsG);
    const b2 = S.el('rect', { x: 264, y: baseY - 41, width: 112, height: 41, rx: 8, fill: C.coralSoft, stroke: C.coral, 'stroke-width': 2 }, barsG);
    const b3 = S.el('rect', { x: 432, y: baseY - 82, width: 112, height: 82, rx: 8, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 2.4 }, barsG);
    S.addText(barsG, 152, baseY - 94, '|1+1|² = 4', { fill: C.cyan, size: 11.5, mono: true });
    S.addText(barsG, 320, baseY - 53, '1²+1² = 2 ✗', { fill: C.coral, size: 11.5, mono: true });
    S.addText(barsG, 488, baseY - 94, '2(1²+1²) = 4 ✓', { fill: C.emerald, size: 11.5, mono: true });
    S.addText(barsG, 152, baseY + 15, 'Valore vero', { fill: C.muted, size: 10.5 });
    S.addText(barsG, 320, baseY + 15, 'Refuso PDF', { fill: C.coral, size: 10.5 });
    S.addText(barsG, 488, baseY + 15, 'Teorema 1', { fill: C.emerald, size: 10.5 });

    const c3 = S.addCard(root, 34, 282, 572, 78, {
      tag: 'PASSI 3–4 · INTEGRAZIONE SU E + SCALARI α ∈ ℂ ⇒ SPAZIO VETTORIALE ■',
      line1: '∫_E |f₁(x)+f₂(x)|² dx ≤ 2∫_E |f₁(x)|² dx + 2∫_E |f₂(x)|² dx < ∞',
      line2: 'E con α ∈ ℂ:  ∫_E |αf₁(x)|² dx = |α|² ∫_E |f₁(x)|² dx < ∞  ⇒  αf₁ + βf₂ ∈ L²(E)',
      color: C.emerald,
      mono2: true,
      line2Color: C.cyan
    });

    S.animReveal(tl, c1.g, bt(timing, 0, 0.08), 0.65);
    S.animReveal(tl, barsG, bt(timing, 1, 0.05), 0.5);
    tl.fromTo([b1, b2, b3], { scaleY: 0, transformOrigin: 'bottom center' }, { scaleY: 1, duration: 0.75, stagger: 0.2, ease: 'power2.out' }, bt(timing, 1, 0.14));
    S.animPop(tl, c3.g, bt(timing, 2, 0.08), 0.7);

    return tl;
  }

  // Step 3: Teorema 2 (Parte 1) — Enunciato, Caso banale, ab <= (a²+b²)/2
  function buildStep3(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 2 (Schwarz · 🔥 2× Orale): Caso Banale + ab ≤ a²/2 + b²/2', C.cyan);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const c1 = S.addCard(root, 34, 58, 572, 76, {
      tag: 'ENUNCIATO · DISUGUAGLIANZA DI SCHWARZ INTEGRALE',
      line1: '∫_E |f(x)g(x)| dx  ≤  (∫_E |f(x)|² dx)^(1/2) · (∫_E |g(x)|² dx)^(1/2) < ∞',
      line2: 'Dimostra sia la stima sia che il prodotto f(x)g(x) ∈ L(E) (sommabile)!',
      color: C.cyan
    });
    const a1 = S.addFlowConnector(root, W / 2, 138, 162, 'amber');

    const c2 = S.addCard(root, 34, 166, 572, 76, {
      tag: 'PASSO 1 · ESCLUDO IL CASO BANALE PRIMA DI DIVIDERE!',
      line1: 'Se f = 0 q.o. oppure g = 0 q.o.  ⇒  0 ≤ 0 (banalmente vera ✓)',
      line2: 'Ora N_f = (∫|f(y)|² dy)^(1/2) > 0  e  N_g = (∫|g(y)|² dy)^(1/2) > 0!',
      color: C.amber,
      line2Color: C.bright,
      mono2: true
    });
    const a2 = S.addFlowConnector(root, W / 2, 246, 270, 'emerald');

    const c3 = S.addCard(root, 34, 274, 572, 84, {
      tag: 'PASSO 2 · LEVA ALGEBRICA (OCCHIO AL VERSO ≤ — REFUSO PDF!)',
      line1: '(a - b)² ≥ 0   ⇒   2ab ≤ a² + b²   ⇒   ab  ≤  a²/2 + b²/2',
      line2: 'Verifica 1 sec (a=1, b=0):  0 ≤ 1/2 ✓   (Blocco Teoremi p.1 scriveva ≥ sbagliato!)',
      color: C.emerald,
      size1: 13,
      line2Color: C.coral
    });

    S.animReveal(tl, c1.g, bt(timing, 0, 0.08), 0.65);
    S.animDraw(tl, a1, 0.4, bt(timing, 1, 0.02));
    S.animReveal(tl, c2.g, bt(timing, 1, 0.14), 0.65);
    S.animDraw(tl, a2, 0.4, bt(timing, 2, 0.02));
    S.animPop(tl, c3.g, bt(timing, 2, 0.16), 0.7);

    return tl;
  }

  // Step 4: Teorema 2 (Parte 2) — Variabile muta y + 1/2 + 1/2 = 1
  function buildStep4(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 2 (Passi 3–5): Variabile muta y  →  1/2 + 1/2 = 1  →  Schwarz ■', C.emerald);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const c1 = S.addCard(root, 32, 58, 576, 80, {
      tag: 'PASSO 3 · SCELTA NORMALIZZATA (VARIABILE MUTA y = COSTANTE!)',
      line1: 'a = |f(x)| / (∫|f(y)|² dy)^(1/2),     b = |g(x)| / (∫|g(y)|² dy)^(1/2)',
      line2: 'Elevando al quadrato in  ab ≤ a²/2 + b²/2  le radici a destra spariscono!',
      color: C.violet
    });
    const a1 = S.addFlowConnector(root, W / 2, 142, 166, 'amber');

    const c2 = S.addCard(root, 32, 170, 576, 84, {
      tag: 'PASSO 4 · INTEGRO IN dx SU E → SEMPLIFICAZIONE MAGICA!',
      line1: '∫|f(x)g(x)|dx / (N_f · N_g)  ≤  ∫|f(x)|²dx / (2∫|f(y)|²dy) + ∫|g(x)|²dx / (2∫|g(y)|²dy)',
      line2: '=  1/2  +  1/2  =  1   (perché ∫|f(x)|²dx e ∫|f(y)|²dy sono lo STESSO numero!)',
      color: C.amber,
      size1: 11.4,
      line2Color: C.emerald,
      mono2: true
    });
    const a2 = S.addFlowConnector(root, W / 2, 258, 282, 'emerald');

    const c3 = S.addCard(root, 32, 286, 576, 74, {
      tag: 'PASSO 5 · MOLTIPLICO PER N_f · N_g > 0  ⇒  SCHWARZ DIMOSTRATA ■',
      line1: '∫_E |f(x)g(x)| dx  ≤  (∫_E |f(x)|² dx)^(1/2) · (∫_E |g(x)|² dx)^(1/2) < ∞',
      color: C.emerald,
      size1: 12.2
    });

    S.animReveal(tl, c1.g, bt(timing, 0, 0.08), 0.65);
    S.animDraw(tl, a1, 0.4, bt(timing, 1, 0.02));
    S.animReveal(tl, c2.g, bt(timing, 1, 0.14), 0.7);
    S.animDraw(tl, a2, 0.4, bt(timing, 2, 0.02));
    S.animPop(tl, c3.g, bt(timing, 2, 0.14), 0.7);

    return tl;
  }

  // Step 5: Mappa Orale 30 sec + 3 Trappole degli esercizi Cap. 1
  function buildStep5(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Mappa Lampo Modulo 1A · 2 Schemi Orale + 3 Trappole Esame', C.cyan);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const th1 = S.addCard(root, 26, 62, 286, 132, {
      tag: 'TEOREMA 1 · CHIUSURA L²(E)',
      line1: '0 ≤ |f₁ - f₂|²  ⇒  stima (★)',
      line2: '|f₁ + f₂|² ≤ 2|f₁|² + 2|f₂|²  ⇒  ∫',
      color: C.cyan,
      mono2: true,
      line2Color: C.emerald
    });
    const th2 = S.addCard(root, 328, 62, 286, 132, {
      tag: 'TEOREMA 2 · SCHWARZ (🔥 2×)',
      line1: 'Caso banale → ab ≤ (a²+b²)/2',
      line2: 'Variabile muta y → 1/2 + 1/2 = 1',
      color: C.violet,
      mono2: true,
      line2Color: C.emerald
    });

    const t1 = S.addCard(root, 26, 224, 186, 124, {
      tag: 'TRAPPOLA 1',
      line1: 'A cos(2πf₀t + φ)',
      line2: 'Potenza P = A²/2!',
      color: C.amber,
      line2Color: C.amber
    });
    const t2 = S.addCard(root, 227, 224, 186, 124, {
      tag: 'TRAPPOLA 2',
      line1: 'A·u(t) (mezzo asse)',
      line2: 'Potenza P = A²/2!',
      color: C.coral,
      line2Color: C.coral
    });
    const t3 = S.addCard(root, 428, 224, 186, 124, {
      tag: 'TRAPPOLA 3 (ORALE)',
      line1: 'sinc(t) = sin(πt)/(πt)',
      line2: 'sta in L² ma NON L¹!',
      color: C.emerald,
      line2Color: C.emerald
    });

    S.animPop(tl, th1.g, bt(timing, 0, 0.08), 0.6);
    S.animPop(tl, th2.g, bt(timing, 0, 0.42), 0.6);
    S.animReveal(tl, t1.g, bt(timing, 1, 0.08), 0.55);
    S.animReveal(tl, t2.g, bt(timing, 1, 0.34), 0.55);
    S.animReveal(tl, t3.g, bt(timing, 1, 0.60), 0.55);

    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
