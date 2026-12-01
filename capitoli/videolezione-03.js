/* ==========================================================================
   VIDEOLEZIONE INTERATTIVA — CAPITOLO 03 (Teoria dei Segnali, 9 CFU)
   Segnali Periodici e Serie di Fourier
   12 step approfonditi e spiegati da zero (zero abbreviazioni pigre,
   ogni passaggio algebrico e ogni dimostrazione d'orale spiegati con calma):
   - Voce unica italiana più fluida e naturale tramite videolezione-engine.js
   - Barra temporale slide stile YouTube con anteprima e micro-step
   - Comparsa progressiva delle formule KaTeX + 12 lavagne Canvas 2D animate
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. I 12 STEP APPROFONDITI DELLA VIDEOLEZIONE (CAPITOLO 03)
     ------------------------------------------------------------------------ */
  const STEPS = [
    {
      id: 'periodici-potenza',
      topic: '3.1 · Segnali Periodici e Potenza',
      title: 'Segnali Periodici e dimostrazione della Potenza Media su un Periodo',
      analogy: 'Pensa a un metronomo che ripete all’infinito sempre lo stesso disegno: per sapere quanta potenza consuma al secondo ti basta guardare un solo ciclo!',
      canvasTag: 'Finestra T = k·T₀ + T′ (Dimostrazione §3.1)',
      jumpHref: '#sec-periodici',
      jumpLabel: 'Vai agli appunti §3.1 ↓',
      tip: '<strong>Dizionario rapido dei PDF del corso:</strong> Garbo e Mangione chiamano i coefficienti $S_n$ (e $a_0, A_n, B_n$); Comitini li chiama $C_n$ (e $a_0/2, a_n, b_n$ con $\\omega_0 = 2\\pi/T_0$). Sono esattamente la stessa identica cosa!',
      beats: [
        {
          phase: 0,
          label: '1 · Che cos’è un segnale periodico (e attenzione alle somme!)',
          text: 'Un segnale $s(t)$ è <strong>periodico</strong> se esiste un intervallo positivo $T_0 > 0$ tale che $s(t + T_0) = s(t)$ per ogni $t$ (quasi ovunque). Il più piccolo $T_0 > 0$ con questa proprietà si chiama <strong>periodo principale</strong>, e il suo inverso $f_0 = \\frac{1}{T_0}$ è la <strong>frequenza fondamentale</strong> (con pulsazione $\\omega_0 = 2\\pi f_0 = \\frac{2\\pi}{T_0}$). Attenzione: la somma di due segnali periodici di periodi $T_1$ e $T_2$ è periodica <strong>solo se $\\frac{T_1}{T_2}$ è un numero razionale</strong> (una frazione!), e in tal caso $T_0 = \\operatorname{mcm}(T_1, T_2)$.',
          speak: 'Benvenuto nella videolezione completa del Capitolo tre: Segnali Periodici e Serie di Fourier! Anche qui procediamo con molta calma, partendo davvero da zero e senza saltare nemmeno un passaggio nei teoremi. Cominciamo dalla definizione: un segnale s di t si dice periodico se ripete sempre la stessa forma ogni T con zero secondi, cioè s di t più T con zero è uguale ad s di t. Il più piccolo T con zero positivo è il periodo principale, e il suo inverso f con zero uguale a uno su T con zero è la frequenza fondamentale. Ricorda una prima regola d’oro: se sommi due segnali periodici di periodi T uno e T due, la somma è periodica solo se il rapporto tra T uno e T due è una frazione razionale, e il nuovo periodo è il loro minimo comune multiplo!',
          formula: {
            tex: 's(t + T_0) = s(t) \\;\\text{ q.o.}, \\qquad f_0 = \\frac{1}{T_0}, \\qquad \\omega_0 = 2\\pi f_0 = \\frac{2\\pi}{T_0}',
            meaning: 'Nota sul dizionario del corso: Garbo scrive $S_n$ e $2\\pi n f_0 t$, mentre Comitini scrive $C_n$ e $n\\omega_0 t$ — identici!'
          }
        },
        {
          phase: 1,
          label: '2 · Dimostrazione (Passo 1): scriviamo la finestra $T = k\\,T_0 + T\'$',
          text: 'Poiché un segnale periodico non si spegne mai, ha energia infinita ($E = \\infty$) ed è un segnale a <strong>potenza finita</strong>. Dimostriamo passo-passo (Garbo §3.1) che la sua potenza media su tutto $(-\\infty, +\\infty)$ coincide con la media su <strong>un solo periodo</strong>! Prendiamo una finestra grande $T > 0$ qualsiasi e dividiamola per $T_0$: conterrà esattamente $k = \\lfloor T / T_0 \\rfloor$ periodi interi più un pezzetto di resto $T\'$ con $0 \\le T\' < T_0$. Quindi scriviamo $T = k\\,T_0 + T\'$.',
          speak: 'Siccome un segnale periodico dura all’infinito, è un segnale di potenza. Il buon senso ci suggerisce che la potenza media sull’eternità dovrebbe essere uguale alla potenza media su un solo periodo, ma in matematica va dimostrato! Vediamo la dimostrazione completa di Garbo paragrafo tre punto uno, semplicissima se la guardi sulla lavagna. Prendi una finestra larghissima T e conta quanti periodi interi T con zero ci stanno dentro: chiamiamo k questo numero intero di periodi, e T primo il piccolo pezzetto di resto che avanza, più corto di un periodo. Quindi scriviamo T uguale a k per T con zero più T primo!',
          formula: {
            tex: 'T = k\\,T_0 + T\', \\qquad k = \\left\\lfloor \\frac{T}{T_0} \\right\\rfloor \\in \\N, \\qquad 0 \\le T\' < T_0',
            meaning: 'Quando $T \\to +\\infty$, il numero di periodi $k \\to +\\infty$, mentre il resto $T\'$ resta sempre piccolo ($< T_0$)!'
          }
        },
        {
          phase: 1,
          label: '3 · Dimostrazione (Passo 2): spezziamo l’integrale in $k$ periodi + due codine',
          text: 'Sostituiamo $T = k T_0 + T\'$ nella definizione di potenza media $P = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}|s(t)|^2\\dd t$. Spezziamo l’intervallo $[-\\frac{k T_0 + T\'}{2}, \\frac{k T_0 + T\'}{2}]$ in <strong>tre pezzi</strong> (guardali colorati sulla lavagna!): il blocco centrale $[-k\\frac{T_0}{2}, +k\\frac{T_0}{2}]$ che contiene esattamente $k$ periodi completi (quindi il suo integrale vale $k \\int_{-T_0/2}^{T_0/2}|s(t)|^2\\dd t$!), più le due codine rosse ai bordi, lunghe ciascuna $\\frac{T\'}{2} < \\frac{T_0}{2}$.',
          speak: 'Adesso guarda sulla lavagna come spezziamo l’intervallo di integrazione da meno T mezzi a più T mezzi in tre pezzi: al centro, in verde, mettiamo i k periodi completi da meno k T con zero mezzi a più k T con zero mezzi; siccome il segnale è periodico, il suo quadrato si ripete identico in ogni periodo, quindi l’integrale centrale vale esattamente k volte l’integrale su un solo periodo! Ai due lati avanzano solo due piccole codine rosse, ciascuna lunga T primo mezzi, cioè meno di mezzo periodo.',
          formula: {
            tex: 'P = \\lim_{k\\to\\infty}\\frac{k}{k T_0 + T\'}\\int_{-T_0/2}^{T_0/2}|s(t)|^2\\dd t + \\lim_{k\\to\\infty}\\frac{1}{k T_0 + T\'}\\left(\\int_{-\\frac{kT_0+T\'}{2}}^{-k\\frac{T_0}{2}} |s(t)|^2\\dd t + \\int_{k\\frac{T_0}{2}}^{\\frac{kT_0+T\'}{2}} |s(t)|^2\\dd t\\right)',
            meaning: 'L’ipotesi chiave è che l’energia su un solo periodo sia finita: $0 < \\int_{T_0} |s(t)|^2\\dd t < \\infty$.'
          }
        },
        {
          phase: 2,
          label: '4 · Dimostrazione (Conclusione): le codine vanno a $0$ e resta $\\frac{1}{T_0}$!',
          text: 'Poiché l’energia in un singolo periodo $E_{T_0}$ è finita e ciascuna codina è più corta di un periodo, la somma delle due codine è limitata al massimo da $2 E_{T_0}$ (un numero fisso!). Diviso per $k T_0 + T\' \\to +\\infty$, quel secondo limite fa <strong>esattamente ZERO</strong>! Nel primo pezzo invece raccogliamo $k$ al denominatore: $\\frac{k}{k(T_0 + T\'/k)} = \\frac{1}{T_0 + T\'/k} \\to \\frac{1}{T_0}$. Ecco dimostrato che $P$ è semplicemente l’energia di un periodo divisa per $T_0$!',
          speak: 'Ecco la chiusura in due secondi: ciascuna delle due codine rosse ha un’area finita più piccola dell’energia di un periodo, quindi la loro somma è un numero finito. Quando la dividi per k T con zero più T primo che corre all’infinito, il secondo pezzo sparisce completamente a zero! Nel primo pezzo raccogli k sopra e sotto: T primo diviso k va a zero e rimane esattamente uno su T con zero per l’integrale su un solo periodo! Dimostrazione completata senza saltare nulla!',
          formula: {
            tex: 'P = \\lim_{k\\to\\infty}\\frac{1}{T_0 + \\frac{T\'}{k}}\\int_{-T_0/2}^{T_0/2}|s(t)|^2\\dd t + 0 = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2}|s(t)|^2\\dd t = \\frac{1}{T_0}\\int_{T_0}|s(t)|^2\\dd t \\;\\blacksquare',
            meaning: 'Puoi integrare su <em>qualunque</em> intervallo largo $T_0$: ad esempio $[-T_0/2, T_0/2]$ oppure $[0, T_0]$!'
          }
        }
      ],
      draw: drawStep0
    },
    {
      id: 'troncato-base-ortonormale',
      topic: '3.2 · Ponte dal Capitolo 2 alla Serie di Fourier',
      title: 'Il segnale troncato $s_{T_0}(t)$ e la base ortonormale $\\{u_n(t)\\}$',
      analogy: 'Un treno infinito non entra nel garage di $\\Ltwo$: stacchiamo un solo vagone ($s_{T_0}(t)$), lo studiamo in $\\Ltwo$, e poi riagganciamo tutti i vagoni!',
      canvasTag: 'Taglio di 1 periodo + Base uₙ(t)',
      jumpHref: '#sec-esponenziale',
      jumpLabel: 'Leggi la verifica di ortonormalità ↓',
      tip: '<strong>Dettaglio da 30 all’orale (correzione di <code>Blocco Teoremi</code> p. 1):</strong> la base $\\{u_n(t)\\}$ è una base ortonormale completa del <strong>sottospazio $S_{T_0}$</strong> (segnali nulli fuori da $(-T_0/2, T_0/2)$), NON di tutto $\\Ltwo$!',
      beats: [
        {
          phase: 0,
          label: '1 · Il problema e il trucco geniale del segnale troncato $s_{T_0}(t)$',
          text: 'Nel Capitolo 2 abbiamo imparato a scomporre un segnale su una base ortonormale — ma SOLO se il segnale sta in $\\Ltwo$, cioè se ha <strong>energia finita</strong>! Il nostro segnale periodico $s(t)$ ha energia infinita! Allora Garbo usa un trucco geniale: ritaglia un solo periodo con le forbici rettangolari, definendo il <strong>segnale troncato $s_{T_0}(t) = s(t)\\,\\Pi\\!\\left(\\frac{t}{T_0}\\right)$</strong>. La sua energia è $\\int_{-\\infty}^{+\\infty}|s_{T_0}(t)|^2\\dd t = \\int_{-T_0/2}^{T_0/2}|s(t)|^2\\dd t = T_0 P < \\infty$, quindi <strong>$s_{T_0}(t) \\in S_{T_0} \\subset \\Ltwo$</strong>!',
          speak: 'Adesso costruiamo il ponte diretto tra il Capitolo due e la Serie di Fourier! Il problema è questo: nel Capitolo due tutto funzionava nello spazio di Hilbert elle due dei segnali ad energia finita, mentre un segnale periodico ha energia infinita. Come ne usciamo? Con un trucco geniale: moltiplichiamo s di t per il rettangolo largo T con zero, ritagliando un solo periodo chiamato segnale troncato s con T con zero di t! Guarda sulla lavagna: questo singolo pezzetto ha energia finita uguale a T con zero per P, quindi abita ufficialmente nel sottospazio S con T con zero dentro elle due! E ripetendo questo pezzetto ogni T con zero secondi ricostruiamo tutto il segnale periodico!',
          formula: {
            tex: 's_{T_0}(t) = s(t)\\,\\Pi\\!\\left(\\frac{t}{T_0}\\right) \\in S_{T_0} \\subset \\Ltwo, \\qquad s(t) = \\sum_{m=-\\infty}^{+\\infty} s_{T_0}(t - m T_0) \\;\\text{ q.o.}',
            meaning: 'Vale quasi ovunque (tranne al più i singoli punti di giuntura $t = \\pm T_0/2, \\pm 3T_0/2, \\dots$, che hanno misura zero!).'
          }
        },
        {
          phase: 1,
          label: '2 · La base esponenziale $\\{u_n(t)\\}_{n=-\\infty}^{+\\infty}$ su $(-T_0/2, T_0/2)$',
          text: 'Per scomporre qualsiasi segnale del sottospazio $S_{T_0}$, scegliamo l’insieme infinito numerabile di segnali complessi $u_n(t) = \\frac{1}{\\sqrt{T_0}}\\,e^{j 2\\pi n \\frac{t}{T_0}}\\,\\Pi\\!\\left(\\frac{t}{T_0}\\right)$ al variare di $n \\in \\Z$ ($\\dots, -2, -1, 0, +1, +2, \\dots$). Per il Teorema di Tricomi questo insieme è <strong>completo</strong> in $S_{T_0}$. Ma il libro dice "è ortonormale" senza mostrare i conti: noi qui verifichiamo <strong>ogni singolo passaggio</strong> di $\\inner{u_n}{u_m} = \\delta_{nm}$!',
          speak: 'Quali mattoncini ortonormali scegliamo dentro questo sottospazio S con T con zero? Scegliamo gli esponenziali complessi u con n di t uguali a uno su radice di T con zero, per e elevato a j due pi greco n t diviso T con zero, ritagliati dal rettangolo pi greco di t su T con zero, per ogni numero intero n positivo, zero o negativo. Il libro dà per scontata la verifica che siano ortonormali, ma noi la facciamo insieme riga per riga così vedi da dove esce quel misterioso uno su radice di T con zero!',
          formula: {
            tex: 'u_n(t) = \\frac{1}{\\sqrt{T_0}}\\,e^{j 2\\pi n \\frac{t}{T_0}}\\,\\Pi\\!\\left(\\frac{t}{T_0}\\right), \\qquad n \\in \\Z',
            meaning: 'Il fattore $\\frac{1}{\\sqrt{T_0}}$ serve esattamente a rendere la norma $\\|u_n\\| = 1$!'
          }
        },
        {
          phase: 2,
          label: '3 · Verifica esplicita di normalizzazione ($n = m$) e ortogonalità ($n \\neq m$)!',
          text: 'Calcoliamo $\\inner{u_n}{u_m} = \\int_{-\\infty}^{+\\infty} u_n(t)\\,u_m^*(t)\\dd t = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} e^{j 2\\pi (n-m)\\frac{t}{T_0}}\\dd t$. <strong>Caso $n = m$:</strong> l’esponente è $0$, quindi $e^0 = 1$ e resta $\\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} 1\\dd t = \\frac{T_0}{T_0} = 1$ ✓! <strong>Caso $n \\neq m$:</strong> ponendo l’intero non nullo $k = n - m$, la primitiva è $\\frac{T_0}{j 2\\pi k} e^{j 2\\pi k t/T_0}$: valutata tra $-T_0/2$ e $+T_0/2$, il $T_0$ si semplifica e resta $\\frac{e^{j\\pi k} - e^{-j\\pi k}}{j 2\\pi k} = \\frac{\\sin(\\pi k)}{\\pi k} = 0$ ✓ perché $\\sin(\\pi k) = 0$ per ogni intero $k$!',
          speak: 'Calcoliamo il prodotto scalare tra u con n e u con m! Ricorda il coniugato sul secondo segnale, che cambia il segno dell’esponente di m, così i due esponenziali si fondono in e alla j due pi greco per n meno m per t diviso T con zero, integrato da meno T con zero mezzi a più T con zero mezzi con uno su T con zero davanti. Primo caso: n uguale a m. L’esponente fa zero, e alla zero fa uno, l’integrale vale T con zero, diviso T con zero fa esattamente uno! Secondo caso: n diverso da m. Chiamiamo k l’intero non nullo n meno m. Facendo la primitiva, T con zero sopra e sotto si semplificano e agli estremi compare e alla j pi greco k meno e alla meno j pi greco k diviso due j pi greco k, cioè seno di pi greco k diviso pi greco k! Ma il seno di un multiplo intero di pi greco è sempre zero! Ecco dimostrato che i nostri u con n sono perfettamente ortonormali!',
          formula: {
            tex: '\\inner{u_n}{u_m} = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} e^{j 2\\pi (n-m)\\frac{t}{T_0}}\\dd t = \\begin{cases} 1 & \\text{se } n = m \\\\ \\dfrac{\\sin(\\pi(n-m))}{\\pi(n-m)} = 0 & \\text{se } n \\neq m \\end{cases} = \\delta_{nm} \\;\\checkmark',
            meaning: 'Adesso abbiamo tutti i mattoni pronti per dimostrare il Teorema 6 all’orale!'
          }
        }
      ],
      draw: drawStep1
    },
    {
      id: 'teorema-6-esponenziale',
      topic: '3.2 · ORALE #6 (Blocco Teoremi!)',
      title: 'Teorema 6: Dimostrazione della Serie di Fourier Esponenziale',
      analogy: 'Scomponiamo il vagone singolo $s_{T_0}(t)$, poi lo copiamo all’infinito a destra e a sinistra e vediamo sparire magicamente tutti i rettangoli!',
      canvasTag: 'Teorema 6 · Da sₜ₀(t) alla Serie Esponenziale',
      jumpHref: '#th-6',
      jumpLabel: 'Rileggi il Teorema 6 riga per riga ↓',
      tip: '<strong>Due dettagli che il prof controlla all’orale nel Th. 6:</strong> 1) spiega esplicitamente perché $e^{-j 2\\pi n m} = 1$ (prodotto di interi!); 2) usa $\\tau$ dentro l’integrale di $S_n$ per non confonderla con $t$ fuori!',
      beats: [
        {
          phase: 0,
          label: '1 · Passo 1: sviluppiamo il segnale troncato $s_{T_0}(t)$ nella base $\\{u_n(t)\\}$',
          text: 'Poiché $s_{T_0}(t) \\in S_{T_0}$ e $\\{u_n(t)\\}_{n=-\\infty}^{+\\infty}$ è una base ortonormale completa per $S_{T_0}$, dal Capitolo 2 scriviamo subito $s_{T_0}(t) = \\sum_{n=-\\infty}^{+\\infty} \\alpha_n\\,u_n(t)$, dove ogni coordinata è il prodotto scalare $\\alpha_n = \\inner{s_{T_0}}{u_n}$. Calcoliamolo usando la variabile muta $\\tau$ dentro l’integrale: $\\alpha_n = \\int_{-\\infty}^{+\\infty} s_{T_0}(\\tau)\\,u_n^*(\\tau)\\dd\\tau = \\frac{1}{\\sqrt{T_0}}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\,e^{-j 2\\pi n \\frac{\\tau}{T_0}}\\dd\\tau$.',
          speak: 'Eccoci al Teorema sei, uno dei pilastri del Blocco Teoremi per l’orale: come ricavare la Serie di Fourier in forma esponenziale senza saltare neanche un passaggio! Passo uno: applichiamo il Capitolo due al segnale troncato s con T con zero di t, scrivendolo come somma per n da meno infinito a più infinito di alfa con n per u con n di t. Poiché la base è ortonormale, ogni coordinata alfa con n è il prodotto scalare tra il segnale troncato e u con n, cioè uno su radice di T con zero per l’integrale da meno T con zero mezzi a più T con zero mezzi di s di tau per e elevato a meno j due pi greco n tau diviso T con zero in d tau.',
          formula: {
            tex: 's_{T_0}(t) = \\sum_{n=-\\infty}^{+\\infty} \\alpha_n\\,\\frac{1}{\\sqrt{T_0}}\\,e^{j 2\\pi n \\frac{t}{T_0}}\\,\\Pi\\!\\left(\\frac{t}{T_0}\\right), \\qquad \\alpha_n = \\frac{1}{\\sqrt{T_0}}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\,e^{-j 2\\pi n \\frac{\\tau}{T_0}}\\dd\\tau',
            meaning: 'Usiamo la lettera $\\tau$ dentro l’integrale così non si confonde mai con la $t$ esterna!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 2: sostituiamo in $s(t) = \\sum_{m} s_{T_0}(t - m T_0)$ e semplifichiamo $e^{-j2\\pi n m} = 1$!',
          text: 'Adesso ricostruiamo l’intero segnale periodico sostituendo $t \\leftarrow t - m T_0$ e sommando su tutti gli interi $m \\in \\Z$: compare $e^{j 2\\pi n \\frac{t - m T_0}{T_0}}$. <strong>Passaggio cruciale che i PDF saltano:</strong> spezziamo l’esponente in $e^{j 2\\pi n \\frac{t}{T_0}}\\cdot e^{-j 2\\pi n m}$. Poiché $n$ ed $m$ sono entrambi numeri <em>interi</em>, $nm$ è un intero e per Eulero $e^{-j 2\\pi (nm)} = \\cos(2\\pi nm) - j\\sin(2\\pi nm) = 1 - 0 = \\mathbf{1}$! Dunque l’esponenziale non dipende più da $m$!',
          speak: 'Passo due: sostituiamo questo sviluppo dentro la ripetizione periodica s di t uguale alla somma su m di s troncato calcolato in t meno m T con zero! Guarda cosa capita nell’esponenziale: t meno m T con zero diviso T con zero diventa t diviso T con zero, meno m! Spezzando la potenza otteniamo e alla j due pi greco n t diviso T con zero, moltiplicato per e alla meno j due pi greco n per m. Ma n ed m sono numeri interi! E un esponenziale con esponente due pi greco per un numero intero fa un numero intero di giri completi sul cerchio unitario e vale sempre esattamente uno! Ecco perché m sparisce completamente dall’esponenziale!',
          formula: {
            tex: 'e^{j 2\\pi n \\frac{t - m T_0}{T_0}} = e^{j 2\\pi n \\frac{t}{T_0}}\\cdot \\underbrace{e^{-j 2\\pi n m}}_{=\\,1\\;(\\text{perché } nm \\in \\Z)} = e^{j 2\\pi n \\frac{t}{T_0}}',
            meaning: 'Grazie a questo taglio, tutta la somma su $n$ può uscire fuori dalla somma su $m$!'
          }
        },
        {
          phase: 2,
          label: '3 · Passo 3: i rettangoli pavimentano tutta la retta ($\\sum_m \\Pi = 1$ q.o.)!',
          text: 'Portando fuori la somma su $n$ (che ora non dipende da $m$!), dentro la somma su $m$ rimane solo $\\sum_{m=-\\infty}^{+\\infty} \\Pi\\!\\left(\\frac{t - m T_0}{T_0}\\right)$. Guarda la lavagna: sono tanti mattoni alti $1$ e larghi $T_0$ messi perfettamente uno accanto all’altro lungo tutto l’asse reale! Quindi la loro somma vale <strong>esattamente $1$ quasi ovunque</strong> (eccetto al più i punti isolati di giuntura) e sparisce!',
          speak: 'Passo tre: siccome la somma su n non dipende più da m, la portiamo fuori! Che cosa rimane dentro la somma su m? Soltanto la somma infinita dei rettangoli traslati pi greco di t meno m T con zero diviso T con zero. Guarda sulla lavagna: sono tanti mattoni verdi larghi T con zero e alti uno, incollati uno di fianco all’altro all’infinito senza lasciare buchi! Quindi la loro somma vale esattamente uno quasi ovunque e scompare!',
          formula: {
            tex: 's(t) = \\underbrace{\\left(\\sum_{m=-\\infty}^{+\\infty} \\Pi\\!\\left(\\frac{t - m T_0}{T_0}\\right)\\right)}_{=\\,1\\text{ q.o.}}\\sum_{n=-\\infty}^{+\\infty} \\frac{\\alpha_n}{\\sqrt{T_0}}\\,e^{j 2\\pi n \\frac{t}{T_0}} = \\sum_{n=-\\infty}^{+\\infty} \\frac{\\alpha_n}{\\sqrt{T_0}}\\,e^{j 2\\pi n \\frac{t}{T_0}}',
            meaning: 'Abbiamo liberato lo sviluppo da ogni finestra rettangolare: ora vale su tutto $\\R$!'
          }
        },
        {
          phase: 2,
          label: '4 · Conclusione del Teorema 6: definizione di $S_n$ e convergenza',
          text: 'Ultimo passo: poniamo $f_0 = \\frac{1}{T_0}$ e chiamiamo <strong>$S_n = \\frac{\\alpha_n}{\\sqrt{T_0}}$</strong> i <strong>coefficienti di Fourier</strong>. Moltiplicando $\\frac{1}{\\sqrt{T_0}}$ per il $\\frac{1}{\\sqrt{T_0}}$ che c’era già dentro $\\alpha_n$, le due radici si fondono in $\\mathbf{\\frac{1}{T_0}}$! Otteniamo la coppia celebre della Serie di Fourier Esponenziale (che converge in media quadratica in $\\mathcal{L}^2$, e puntualmente a $s(t)$ nei punti continui e al punto medio $\\frac{s(\\tau^+) + s(\\tau^-)}{2}$ nei salti)!',
          speak: 'Passo finale: poniamo f con zero uguale a uno su T con zero e definiamo i coefficienti di Fourier S con n uguali ad alfa con n diviso radice di T con zero! Siccome dentro alfa con n c’era già un uno su radice di T con zero, i due denominatori si moltiplicano e danno uno su T con zero pulito! Abbiamo così dimostrato completamente il Teorema sei: s di t è la somma per n da meno infinito a più infinito di S con n per e elevato a j due pi greco n f con zero t, dove S con n è uno su T con zero per l’integrale su un periodo di s di tau per e alla meno j due pi greco n f con zero tau!',
          formula: {
            tex: 's(t) = \\sum_{n=-\\infty}^{+\\infty} S_n\\,e^{j 2\\pi n f_0 t}, \\qquad S_n = \\frac{\\alpha_n}{\\sqrt{T_0}} = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\,e^{-j 2\\pi n f_0 \\tau}\\dd\\tau \\;\\blacksquare',
            meaning: 'L’integrale di $S_n$ si può fare su <em>qualunque</em> periodo (es. $[0, T_0]$ o $[-T_0/2, T_0/2]$) perché l’integrando è periodico!'
          }
        }
      ],
      draw: drawStep2
    },
    {
      id: 'teorema-7-trigonometrica',
      topic: '3.3 · ORALE #7 (Blocco Teoremi!)',
      title: 'Teorema 7: Passaggio alla Forma Trigonometrica (senza refusi!)',
      analogy: 'Accoppiamo ogni freccia rotante $+n$ con la sua gemella $-n$ che gira al contrario: le parti immaginarie si combinano e nascono coseni e seni!',
      canvasTag: 'Teorema 7 · Coppie (+n, -n) → cos e sin',
      jumpHref: '#th-7',
      jumpLabel: 'Rileggi il Teorema 7 e il refuso evitato ↓',
      tip: '<strong>ATTENZIONE AL REFUSO NEL PDF <code>Blocco Teoremi Punti chiave</code>:</strong> lì manca il $\\frac{1}{2}$! Ricorda sempre: con $A_n, B_n$ che hanno $\\frac{2}{T_0}$ davanti, vale <strong>$S_n = \\frac{A_n - j B_n}{2}$</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Passo 1: isoliamo $n = 0$ e ribaltiamo gli indici negativi ($n \\to -n$)',
          text: 'Partiamo dalla Serie di Fourier esponenziale $s(t) = \\sum_{n=-\\infty}^{+\\infty} S_n e^{j 2\\pi n f_0 t}$. Primo passo: stacchiamo il termine $n = 0$ (cioè $S_0\\,e^0 = S_0$) e dividiamo il resto in due somme, una per gli $n$ negativi ($-\\infty$ a $-1$) e una per gli $n$ positivi ($1$ a $+\\infty$). Nella somma negativa cambiamo segno all’indice ponendo $n \\to -n$: ora entrambe le somme corrono da $1$ a $+\\infty$ e si uniscono in coppie $(+n, -n)$!',
          speak: 'Adesso dimostriamo il Teorema sette del Blocco Teoremi: passare dalla Serie di Fourier esponenziale alla forma trigonometrica con coseni e seni! Partiamo dalla serie esponenziale. Prima mossa: tira fuori da solo il termine per n uguale a zero, che vale S con zero, e separa la somma degli indici negativi da meno infinito a meno uno dalla somma degli indici positivi da uno a più infinito. Nella prima somma cambia il segno all’indice sostituendo n con meno n: così anche lei corre da uno a più infinito, e possiamo fondere le due somme accoppiando S con n per e alla più j due pi greco n f con zero t con S con meno n per e alla meno j due pi greco n f con zero t!',
          formula: {
            tex: 's(t) = S_0 + \\sum_{n=-\\infty}^{-1} S_n e^{j 2\\pi n f_0 t} + \\sum_{n=1}^{+\\infty} S_n e^{j 2\\pi n f_0 t} = S_0 + \\sum_{n=1}^{+\\infty}\\Big(S_n e^{j 2\\pi n f_0 t} + S_{-n} e^{-j 2\\pi n f_0 t}\\Big)',
            meaning: 'Questa operazione vale per qualunque segnale $s(t)$, sia reale sia complesso!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 2: definiamo $A_n, B_n$ e ricaviamo $S_n = \\frac{A_n - j B_n}{2}$!',
          text: 'Dentro la formula di $S_n$ applichiamo Eulero $e^{-j 2\\pi n f_0 \\tau} = \\cos(2\\pi n f_0 \\tau) - j\\sin(2\\pi n f_0 \\tau)$: esce $\\frac{1}{T_0}\\int_{T_0} s(\\tau)\\cos(2\\pi n f_0 \\tau)\\dd\\tau - j\\frac{1}{T_0}\\int_{T_0} s(\\tau)\\sin(2\\pi n f_0 \\tau)\\dd\\tau$. Definiamo allora $A_n = \\frac{2}{T_0}\\int_{T_0} s(\\tau)\\cos(2\\pi n f_0 \\tau)\\dd\\tau$ e $B_n = \\frac{2}{T_0}\\int_{T_0} s(\\tau)\\sin(2\\pi n f_0 \\tau)\\dd\\tau$. Siccome davanti a $A_n$ e $B_n$ abbiamo messo $\\mathbf{\\frac{2}{T_0}}$ (il doppio di $\\frac{1}{T_0}$!), dobbiamo dividere per $2$: <strong>$S_n = \\frac{A_n - j B_n}{2}$</strong>!',
          speak: 'Passo due, dove molti sbagliano per colpa di un refuso in un riassunto degli studenti: fai bene attenzione! Apri l’esponenziale dentro S con n usando Eulero: coseno meno j seno. Adesso definiamo i coefficienti trigonometrici A con n e B con n mettendo due su T con zero davanti agli integrali del coseno e del seno. Siccome nella formula di S con n c’era uno su T con zero, cioè esattamente la metà, otteniamo S con n uguale ad A con n meno j B con n, tutto diviso due! Non dimenticare mai quel diviso due!',
          formula: {
            tex: 'A_n = \\frac{2}{T_0}\\int_{T_0} s(\\tau)\\cos(2\\pi n f_0 \\tau)\\dd\\tau, \\qquad B_n = \\frac{2}{T_0}\\int_{T_0} s(\\tau)\\sin(2\\pi n f_0 \\tau)\\dd\\tau \\;\\Longrightarrow\\; S_n = \\frac{A_n - j B_n}{2}',
            meaning: 'Invertendo le due equazioni per $+n$ e $-n$ si ricavano anche $A_n = S_n + S_{-n}$ e $B_n = j(S_n - S_{-n})$!'
          }
        },
        {
          phase: 1,
          label: '3 · Passo 3: parità di $A_n$, disparità di $B_n$ e valore medio $a_0$',
          text: 'Adesso controlliamo subito cosa succede quando sostituiamo $n$ con $-n$ oppure con $0$: 1) poiché il coseno è una funzione <strong>pari</strong> ($\\cos(-\\alpha) = \\cos(\\alpha)$), abbiamo <strong>$A_{-n} = A_n$</strong>; 2) poiché il seno è una funzione <strong>dispari</strong> ($\\sin(-\\alpha) = -\\sin(\\alpha)$), abbiamo <strong>$B_{-n} = -B_n$</strong>; 3) per $n = 0$, $\\sin(0) = 0 \\implies B_0 = 0$, quindi $S_0 = \\frac{A_0}{2} \\equiv a_0 = \\frac{1}{T_0}\\int_{T_0} s(\\tau)\\dd\\tau$. Di conseguenza, <strong>$S_{-n} = \\frac{A_{-n} - j B_{-n}}{2} = \\frac{A_n + j B_n}{2}$</strong>!',
          speak: 'Passo tre: guardiamo come si comportano A con n e B con n quando cambiamo il segno all’indice. Poiché il coseno è pari, A con meno n è uguale ad A con n. Poiché il seno è dispari, B con meno n è uguale a meno B con n. E per n uguale a zero, il seno di zero fa zero, quindi B con zero è nullo e S con zero vale A con zero mezzi, chiamato semplicemente a con zero, il valor medio del segnale! Quindi S con meno n diventa A con n più j B con n, tutto diviso due!',
          formula: {
            tex: 'A_{-n} = A_n, \\qquad B_{-n} = -B_n, \\qquad S_0 = \\frac{A_0}{2} \\equiv a_0 \\;\\Longrightarrow\\; S_{-n} = \\frac{A_n + j B_n}{2}',
            meaning: 'Nota che questa relazione $S_{-n} = \\frac{A_n + j B_n}{2}$ vale anche se $s(t)$ è complesso (non abbiamo ancora usato il coniugato!).'
          }
        },
        {
          phase: 2,
          label: '4 · Passo 4: il trucco $-j = \\frac{1}{j}$ e chiusura con le formule di Eulero!',
          text: 'Sostituiamo $S_n = \\frac{A_n - j B_n}{2}$ e $S_{-n} = \\frac{A_n + j B_n}{2}$ nella somma del passo 1 e raccogliamo $A_n$ e $B_n$: davanti ad $A_n$ esce $\\frac{e^{j\\alpha} + e^{-j\\alpha}}{2} = \\cos(\\alpha)$; davanti a $B_n$ esce $-\\frac{j}{2}(e^{j\\alpha} - e^{-j\\alpha})$. Adesso ricordiamo che $j^2 = -1 \\implies \\mathbf{-j = \\frac{1}{j}}$! Sostituendo $-j$ con $\\frac{1}{j}$, compare esattamente $\\frac{e^{j\\alpha} - e^{-j\\alpha}}{2j} = \\sin(\\alpha)$! Teorema 7 dimostrato al 100%!',
          speak: 'Passo finale: sostituisci S con n ed S con meno n dentro la serie del passo uno e raccogli da una parte A con n e dall’altra B con n! Vicino ad A con n spunta subito e alla j alfa più e alla meno j alfa diviso due, che per Eulero è il coseno! Vicino a B con n invece compare meno j mezzi per e alla j alfa meno e alla meno j alfa. Ma ricorda il trucco algebrico dei numeri complessi: siccome j al quadrato fa meno uno, meno j è identico a uno diviso j! Sostituendo meno j con uno su j, ecco spuntare esattamente il seno di due pi greco n f con zero t! Abbiamo dimostrato completamente il Teorema sette!',
          formula: {
            tex: 's(t) = a_0 + \\sum_{n=1}^{+\\infty}\\left[A_n\\underbrace{\\frac{e^{j2\\pi n f_0 t} + e^{-j2\\pi n f_0 t}}{2}}_{\\cos(2\\pi n f_0 t)} + B_n\\underbrace{\\frac{e^{j2\\pi n f_0 t} - e^{-j2\\pi n f_0 t}}{2j}}_{\\sin(2\\pi n f_0 t)}\\right] = a_0 + \\sum_{n=1}^{+\\infty}\\Big[A_n\\cos(2\\pi n f_0 t) + B_n\\sin(2\\pi n f_0 t)\\Big] \\;\\blacksquare',
            meaning: 'Il termine per $n = 1$ è l’<strong>armonica fondamentale</strong>; quello per $n$ generico è l’<strong>armonica di ordine $n$</strong>!'
          }
        }
      ],
      draw: drawStep3
    },
    {
      id: 'reali-simmetrie',
      topic: '3.4 · Segnali Reali e Simmetrie',
      title: 'Simmetria Hermitiana ($S_{-n} = S_n^*$) e scorciatoie Pari / Dispari',
      analogy: 'Guarda lo spettro di un segnale reale allo specchio: le altezze $|S_n|$ sono identiche a destra e a sinistra, le fasi $\\angle S_n$ si ribaltano di segno!',
      canvasTag: 'Spettro Ampiezza PARI · Fase DISPARI',
      jumpHref: '#sec-reali-gibbs',
      jumpLabel: 'Esplora il Laboratorio 2 sugli Spettri ↓',
      tip: '<strong>Controllo anti-errori allo scritto:</strong> hai un segnale reale e hai calcolato $S_n$? Controlla subito che $S_{-n} = S_n^*$! Se non torna, c’è sicuramente un errore di segno nei conti!',
      beats: [
        {
          phase: 0,
          label: '1 · Forma Ampiezza-Fase per segnali reali',
          text: 'Quando il segnale $s(t)$ è <strong>reale</strong>, i coefficienti $A_n$ e $B_n$ sono numeri reali. Possiamo allora fondere $A_n\\cos(2\\pi n f_0 t) + B_n\\sin(2\\pi n f_0 t)$ in un <strong>unico coseno sfasato</strong> $C_n\\cos(2\\pi n f_0 t - \\vartheta_n)$, dove $C_n = \\sqrt{A_n^2 + B_n^2} = 2|S_n|$ è l’ampiezza della $n$-esima armonica e $\\vartheta_n = \\operatorname{arctg}(B_n / A_n)$ è la sua fase propria!',
          speak: 'Quando il nostro segnale periodico s di t è un segnale reale, succedono cose bellissime e super utili per semplificare i calcoli. Prima cosa: i coefficienti A con n e B con n sono numeri reali, quindi possiamo fondere coseno e seno di ciascuna armonica in un unico coseno con ampiezza C con n uguale a radice di A quadro più B quadro, e fase propria teta con n uguale all’arcotangente di B con n diviso A con n.',
          formula: {
            tex: 's(t) = a_0 + \\sum_{n=1}^{+\\infty} C_n\\cos(2\\pi n f_0 t - \\vartheta_n), \\qquad C_n = \\sqrt{A_n^2 + B_n^2} = 2|S_n|, \\quad \\vartheta_n = \\operatorname{arctg}\\!\\left(\\frac{B_n}{A_n}\\right)',
            meaning: 'Questa forma ti dice subito quanto è "forte" ($C_n$) e quanto è "spostata" ($\\vartheta_n$) ogni singola nota armonica!'
          }
        },
        {
          phase: 1,
          label: '2 · La Simmetria Hermitiana: perché $|S_n|$ è PARI e $\\angle S_n$ è DISPARI',
          text: 'Se $s(t)$ è reale ($A_n, B_n \\in \\R$), guarda le due formule trovate nel Teorema 7: $S_n = \\frac{A_n - j B_n}{2}$ e $S_{-n} = \\frac{A_n + j B_n}{2}$. Uno è esattamente il <strong>complesso coniugato</strong> dell’altro: <strong>$S_{-n} = S_n^*$</strong>! In coordinate polari (modulo e fase), fare il coniugato lascia uguale il modulo e cambia segno all’angolo: ecco perché per OGNI segnale reale lo <strong>spettro di ampiezza $|S_n|$ è PARI</strong> ($|S_{-n}| = |S_n|$) e lo <strong>spettro di fase $\\angle S_n$ è DISPARI</strong> ($\\angle S_{-n} = -\\angle S_n$)!',
          speak: 'Seconda conseguenza d’oro: siccome A con n e B con n sono reali, confronta S con n uguale ad A meno j B mezzi con S con meno n uguale ad A più j B mezzi. Sono l’uno il complesso coniugato dell’altro! Questa si chiama Simmetria Hermitiana: S con meno n è uguale a S con n coniugato. Sul grafico dello spettro significa due cose che vedi subito sulla lavagna: le altezze, cioè i moduli di S con n, sono simmetriche e uguali a destra e a sinistra, funzione pari; mentre le fasi cambiano di segno tra indici positivi e negativi, funzione dispari!',
          formula: {
            tex: 's(t) \\in \\R \\;\\Longleftrightarrow\\; S_{-n} = S_n^* \\;\\Longrightarrow\\; |S_{-n}| = |S_n| \\;(\\text{pari}) \\quad\\text{e}\\quad \\angle S_{-n} = -\\angle S_n \\;(\\text{dispari})',
            meaning: 'Ricorda questo come test infallibile: se il segnale è reale, devi sempre trovare $|S_{-n}| = |S_n|$!'
          }
        },
        {
          phase: 2,
          label: '3 · Scorciatoia d’oro allo scritto: segnali Reali PARI vs Reali DISPARI!',
          text: 'Se oltre a essere reale, il segnale ha una simmetria rispetto all’asse verticale $t = 0$, dimezzi subito il lavoro! <strong>Se $s(t)$ è PARI ($s(-t) = s(t)$):</strong> dentro $B_n$ integri $\\text{pari} \\times \\text{dispari} = \\text{dispari}$ su $[-T_0/2, T_0/2]$, che fa ZERO! Quindi $B_n = 0$ (solo coseni!) e i coefficienti $S_n$ sono <strong>puramente reali e pari</strong>. <strong>Se $s(t)$ è DISPARI ($s(-t) = -s(t)$):</strong> $a_0 = 0$ e $A_n = 0$ (solo seni!), e i coefficienti $S_n$ sono <strong>puramente immaginari e dispari</strong>!',
          speak: 'E guarda che scorciatoia fantastica se il segnale reale è anche pari o dispari! Se s di t è pari, cioè speculare rispetto all’asse verticale come un’onda quadra centrata in zero, tutti gli integrali con il seno fanno zero: quindi B con n è zero, restano solo coseni e i coefficienti S con n sono numeri puramente reali e pari! Se invece s di t è dispari, come il dente di sega centrato in zero, il valor medio e tutti gli integrali con il coseno fanno zero: restano solo seni, e i coefficienti S con n sono puramente immaginari e dispari!',
          formula: {
            tex: 's(t) \\text{ reale PARI} \\implies B_n = 0,\\; S_n \\in \\R \\text{ pari} \\qquad\\Big|\\qquad s(t) \\text{ reale DISPARI} \\implies a_0 = A_n = 0,\\; S_n \\in j\\R \\text{ dispari}',
            meaning: 'Prima di fare qualsiasi integrale d’esame, guarda sempre se il segnale è pari o dispari!'
          }
        }
      ],
      draw: drawStep4
    },
    {
      id: 'esempi-garbo-gibbs',
      topic: '3.4 · Esempi Ufficiali di Garbo & Fenomeno di Gibbs',
      title: 'Onda Quadra ($\\sinc$), Dente di Sega e il Fenomeno di Gibbs',
      analogy: 'Provare a disegnare uno spigolo verticale usando solo onde tonde e morbide fa spuntare sempre due "orecchiette" alte il 9% del salto!',
      canvasTag: 'Sintesi Onda Quadra → Fenomeno di Gibbs (~9%)',
      jumpHref: '#lab-sintesi-gibbs',
      jumpLabel: 'Gioca col Laboratorio 1 (Gibbs Live!) ↓',
      tip: '<strong>Regola d’oro regolarità vs velocità di decadimento:</strong> segnale con <strong>salti bruschi</strong> (onda quadra, dente di sega) $\\implies |S_n| = O(1/|n|)$ e compare Gibbs! Segnale <strong>continuo con spigoli</strong> (triangolo, $|\\cos|$) $\\implies |S_n| = O(1/n^2)$ e NIENTE Gibbs!',
      beats: [
        {
          phase: 0,
          label: '1 · Esempio 3.1 di Garbo: Treno di rettangoli e nascita del $\\sinc$',
          text: 'Calcoliamo la serie del treno di impulsi rettangolari di durata $T < T_0$ centrati in $0$: $s(t) = \\sum_{k=-\\infty}^{+\\infty}\\Pi\\!\\left(\\frac{t - k T_0}{T}\\right)$. Su $[-T_0/2, T_0/2]$ il segnale vale $1$ solo su $[-T/2, T/2]$: quindi $S_0 = \\frac{T}{T_0}$ (il <strong>duty cycle</strong>!). Per $n \\neq 0$, integrando $e^{-j 2\\pi n \\tau / T_0}$ tra $-T/2$ e $+T/2$ otteniamo $\\frac{\\sin(\\pi n T / T_0)}{\\pi n} = \\frac{T}{T_0}\\sinc\\!\\left(\\frac{n T}{T_0}\\right)$ — reale e pari, perché il segnale è reale e pari!',
          speak: 'Applichiamo subito tutta la teoria ai due esempi ufficiali del libro di Garbo! Esempio tre punto uno: un treno periodico di impulsi rettangolari larghi T, ripetuti ogni T con zero secondi. Il rapporto T diviso T con zero si chiama duty cycle ed è subito il valor medio S con zero! Per n diverso da zero integriamo l’esponenziale da meno T mezzi a più T mezzi: con la formula di Eulero del seno spunta esattamente T su T con zero per sinc di n T diviso T con zero! Nota che i coefficienti sono tutti reali e pari, proprio perché il rettangolo centrato in zero è reale e pari.',
          formula: {
            tex: 'S_n = \\frac{T}{T_0}\\sinc\\!\\left(\\frac{n T}{T_0}\\right), \\qquad \\text{se } \\frac{T}{T_0} = \\frac{1}{2}: \\quad s(t) = \\frac{1}{2} + \\sum_{n=1}^{+\\infty}\\sinc\\!\\left(\\frac{n}{2}\\right)\\cos\\!\\left(2\\pi n \\frac{t}{T_0}\\right)',
            meaning: 'Con duty cycle $50\\%$ ($T/T_0 = 1/2$), tutte le armoniche pari ($n=2, 4, 6, \\dots$) si annullano perché $\\sinc(\\text{intero}) = 0$!'
          }
        },
        {
          phase: 1,
          label: '2 · Il Fenomeno di Gibbs: perché restano le "orecchiette" del ~9%?',
          text: 'Guarda sulla lavagna cosa succede all’onda quadra man mano che sommi sempre più armoniche ($N = 1, 3, 7, 15, 55\\dots$)! Lontano dai gradini la curva azzurra si incolla perfettamente all’onda quadra, e nei punti esatti di salto passa per il punto medio $\\frac{1}{2}$. Ma appena prima e appena dopo ogni salto compaiono delle <strong>sovraelongazioni alte circa il $9\\%$ del salto</strong>! Anche aumentando $N$ a un milione, queste "orecchiette" si stringono (quindi la loro area/energia va a $0$!), ma la loro <strong>altezza NON sparisce mai</strong>: è il <strong>Fenomeno di Gibbs</strong>!',
          speak: 'Adesso guarda bene l’animazione sulla lavagna: stiamo ricostruendo l’onda quadra aggiungendo sempre più coseni! A prima vista la curva azzurra migliora, e nel punto esatto del gradino passa esattamente a metà altezza, cioè zero virgola cinque. Però guarda quei due cornetti, o orecchiette, che spuntano subito prima e subito dopo ogni salto verticale: sono alti circa il nove per cento del salto! La cosa pazzesca, chiamata Fenomeno di Gibbs, è che anche se sommi diecimila armoniche quelle orecchiette diventano sottilissime, così la loro energia va a zero, ma la loro altezza non scende mai sotto quel nove per cento!',
          formula: {
            tex: '\\lim_{N\\to\\infty}\\norm{s - s_N}_{T_0}^2 = 0, \\qquad \\text{ma vicino a un salto } \\Delta: \\;\\text{overshoot } \\approx 0.0895\\,\\Delta \\;(\\sim 9\\%)',
            meaning: 'Sui segnali <strong>continui</strong> (senza salti, come l’onda triangolare) il Fenomeno di Gibbs NON esiste!'
          }
        },
        {
          phase: 2,
          label: '3 · Esempio 3.2 di Garbo: il Dente di Sega (integrazione per parti)',
          text: 'Secondo esempio ufficiale di Garbo: il <strong>dente di sega</strong>, che su $[-T_0/2, T_0/2]$ è la retta dispari $s(t) = \\frac{2}{T_0}t$ (da $-1$ a $+1$). Poiché è dispari, $S_0 = 0$. Per $n \\neq 0$, integrando per parti $\\frac{2}{T_0^2}\\int_{-T_0/2}^{T_0/2} \\tau\\,e^{-j 2\\pi n \\tau / T_0}\\dd\\tau$, il secondo integrale (l’esponenziale su un periodo intero) vale ZERO, e valutando il termine ai bordi con $e^{\\pm j\\pi n} = (-1)^n$ otteniamo <strong>$S_n = j\\frac{(-1)^n}{\\pi n}$</strong> — puramente immaginario e dispari, con decadimento lento $O(1/|n|)$!',
          speak: 'Secondo esempio classico di Garbo: il segnale a dente di sega, che sale in linea retta da meno uno a più uno sul periodo tra meno T con zero mezzi e più T con zero mezzi. Essendo dispari, il valor medio S con zero è subito zero. Per n diverso da zero si integra per parti: il secondo integrale si annulla perché integra un esponenziale complesso su un periodo intero, e sostituendo gli estremi ricordando che e alla più o meno j pi greco n fa meno uno alla n, esce esattamente j per meno uno alla n diviso pi greco n! Come previsto dalla teoria: puramente immaginario e dispari, e decade lentamente come uno su n perché il dente di sega ha un salto brusco alla fine di ogni periodo!',
          formula: {
            tex: 's(t) = \\frac{2}{T_0}t \\;\\text{ su } \\left[-\\frac{T_0}{2},\\frac{T_0}{2}\\right] \\;\\Longrightarrow\\; S_0 = 0, \\quad S_n = j\\frac{(-1)^n}{\\pi n} \\;(n \\neq 0), \\quad |S_n| = \\frac{1}{\\pi |n|}',
            meaning: 'Anche qui trovi un salto brusco ($+1 \\to -1$): quindi $|S_n| \\sim 1/|n|$ e compare Gibbs!'
          }
        }
      ],
      draw: drawStep5
    },
    {
      id: 'otto-proprieta',
      topic: '3.5 · Le 8 Proprietà della Serie di Fourier',
      title: 'Le 8 Proprietà (Tabella 3.1 di Garbo) e come risparmiare metà conti',
      analogy: 'Invece di rifare la pasta da zero ogni volta, prendi una ricetta base (come il rettangolo) e la sposti, la ribalti o la sommi a una costante!',
      canvasTag: 'Traslazione t₀ · Moduli fermi, Fasi ruotano',
      jumpHref: '#sec-proprieta',
      jumpLabel: 'Studia tutte le 8 dimostrazioni e Tabella 3.1 ↓',
      tip: '<strong>Refuso del libro Garbo (pp. 44 e 46):</strong> nella traslazione temporale $s(t - t_0)$, l’esponente ha SEMPRE il segno meno e il pedice $t_0$: <strong>$e^{-j 2\\pi n f_0 t_0}\\,S_n$</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Linearità, Inversione temporale e Coniugazione (Proprietà 1–4)',
          text: 'Le prime 4 proprietà di Garbo sono immediate! <strong>1) Linearità:</strong> combinazione lineare di segnali con lo <em>stesso periodo $T_0$</em> $\\leftrightarrow$ stessa combinazione lineare dei loro $S_n$. <strong>2) Inversione temporale:</strong> $s(-t) \\leftrightarrow S_{-n}$ (basta sostituire $u = -t$ nell’integrale!). <strong>3) Segnale coniugato:</strong> $s^*(t) \\leftrightarrow S_{-n}^*$ (da cui per $s(t)$ reale segue $S_n = S_{-n}^*$, la simmetria hermitiana!). <strong>4) Coefficienti coniugati:</strong> $S_n^* \\leftrightarrow s^*(-t)$.',
          speak: 'In Garbo paragrafo tre punto cinque trovi otto proprietà potentissime che negli esercizi scritti ti evitano tantissimi integrali noiosi! Le prime quattro sono facilissime: prima, linearità, se sommi segnali con lo stesso periodo sommi semplicemente i loro coefficienti; seconda, se ribalti il tempo s di meno t, si ribalta l’indice in S con meno n; terza, se fai il complesso coniugato del segnale, ottieni S con meno n coniugato; quarta, se coniugi solo i coefficienti S con n, nel tempo ottieni il segnale coniugato e ribaltato s coniugato di meno t.',
          formula: {
            tex: 'a s_1(t) + b s_2(t) \\leftrightarrow a S_{1n} + b S_{2n}, \\qquad s(-t) \\leftrightarrow S_{-n}, \\qquad s^*(t) \\leftrightarrow S_{-n}^*, \\qquad s^*(-t) \\leftrightarrow S_n^*',
            meaning: 'Nota la 4ª proprietà: $S_n$ è reale ($S_n = S_n^*$) se e solo se $s(t) = s^*(-t)$ (in particolare per ogni segnale reale pari!).'
          }
        },
        {
          phase: 1,
          label: '2 · Traslazione nel Tempo ($t - t_0$) e Traslazione in Frequenza (Proprietà 5–6)',
          text: 'Le due proprietà più usate in assoluto agli esercizi! <strong>5) Traslazione nel tempo:</strong> ritardare un segnale in $s(t - t_0)$ moltiplica ogni coefficiente per una pura rotazione di fase: <strong>$\\tilde{S}_n = e^{-j 2\\pi n f_0 t_0}\\,S_n$</strong>! Guarda la lavagna: poiché $|e^{-j 2\\pi n f_0 t_0}| = 1$, lo <strong>spettro di ampiezza $|S_n|$ NON cambia di un millimetro</strong>, cambia solo la fase di $-2\\pi n f_0 t_0$! <strong>6) Modulazione (traslazione in frequenza):</strong> moltiplicare nel tempo per $e^{j 2\\pi p f_0 t}$ ($p \\in \\Z$) fa scorrere i coefficienti di $p$ posti: <strong>$\\tilde{S}_n = S_{n - p}$</strong>!',
          speak: 'Adesso le due proprietà regine degli esercizi scritti! Proprietà cinque, traslazione nel tempo: se sposti un segnale a destra di t con zero, cioè s di t meno t con zero, i suoi coefficienti vengono moltiplicati per e elevato a meno j due pi greco n f con zero t con zero! Guarda bene sulla lavagna l’effetto spettacolare: siccome quell’esponenziale ha modulo uno, spostare il segnale nel tempo non cambia affatto le altezze dello spettro di ampiezza, ma ruota soltanto le fasi! Proprietà sei, traslazione in frequenza: moltiplicare nel tempo per e alla j due pi greco p f con zero t sposta semplicemente tutti i coefficienti di p posizioni, da S con n a S con n meno p!',
          formula: {
            tex: 's(t - t_0) \\;\\longleftrightarrow\\; e^{-j 2\\pi n f_0 t_0}\\,S_n \\qquad\\Big|\\qquad e^{j 2\\pi p f_0 t}\\,s(t) \\;\\longleftrightarrow\\; S_{n - p} \\;(p \\in \\Z)',
            meaning: 'Grazie alla traslazione + linearità, un’onda quadra tra $+A$ e $-B$ su $[0, T]$ si risolve in 2 righe senza integrali!'
          }
        },
        {
          phase: 2,
          label: '3 · Convoluzione Periodica nel Tempo e Prodotto nel Tempo (Proprietà 7–8)',
          text: 'Ultime due proprietà, dal fascino duale! <strong>7) Convoluzione periodica nel tempo:</strong> se combini due segnali di stesso periodo $T_0$ tramite $\\phi(t) = \\frac{1}{T_0}\\int_{T_0} s_1(t - \\tau)\\,s_2(\\tau)\\dd\\tau$, i suoi coefficienti sono semplicemente il <strong>prodotto</strong> $\\Phi_n = S_{1n}\\cdot S_{2n}$! <strong>8) Prodotto nel tempo:</strong> viceversa, il prodotto $s_1(t)\\cdot s_2(t)$ ha come coefficienti la <strong>convoluzione discreta</strong> $\\Phi_n = \\sum_{m=-\\infty}^{+\\infty} S_{1(n-m)}\\,S_{2m}$! Entrambe si dimostrano in 3 righe scambiando somme/integrali e usando le proprietà 5 e 6!',
          speak: 'Infine le proprietà sette e otto, che anticipano il grande principio di dualità di Fourier: una convoluzione periodica nel tempo, cioè uno su T con zero per l’integrale su un periodo di s uno di t meno tau per s due di tau, diventa nei coefficienti un semplicissimo prodotto S uno con n per S due con n! Viceversa, moltiplicare due segnali nel tempo corrisponde alla convoluzione discreta dei loro coefficienti di Fourier! E negli appunti scritti trovi entrambe le dimostrazioni complete in tre righe usando proprio le proprietà di traslazione appena viste.',
          formula: {
            tex: '\\frac{1}{T_0}\\int_{T_0} s_1(t-\\tau)s_2(\\tau)\\dd\\tau \\;\\longleftrightarrow\\; S_{1n}\\cdot S_{2n} \\qquad\\Big|\\qquad s_1(t)\\cdot s_2(t) \\;\\longleftrightarrow\\; \\sum_{m=-\\infty}^{+\\infty} S_{1(n-m)}\\,S_{2m}',
            meaning: 'Ricorda: questa formula di convoluzione con $\\frac{1}{T_0}\\int_{T_0}$ vale specificamente per segnali <strong>periodici dello stesso periodo $T_0$</strong>!'
          }
        }
      ],
      draw: drawStep6
    },
    {
      id: 'parseval-db',
      topic: '3.6 · Parseval ed Errore di Troncamento in dB',
      title: 'Teorema di Parseval per Segnali Periodici e calcolo in deciBel (dB)',
      analogy: 'La potenza totale è una torta intera: ogni armonica $|S_n|^2$ ne mangia una fetta, e la somma di tutte le fette ridà esattamente il 100% della torta!',
      canvasTag: 'Parseval: P = Σ|Sₙ|² · Soglia -30 dB',
      jumpHref: '#sec-parseval-generatore',
      jumpLabel: 'Prova il Laboratorio 3 (Parseval & dB!) ↓',
      tip: '<strong>⚠️ Refuso delle slide di Mangione (pp. 32–33):</strong> la formula ESATTA è <strong>$P = \\sum_{n=-\\infty}^{+\\infty} |S_n|^2$</strong> (SENZA $\\frac{1}{T_0}$!). Verifica lampo: per $s(t) = A$ costante hai $S_0 = A \\implies P = A^2 = |S_0|^2$!',
      beats: [
        {
          phase: 0,
          label: '1 · Dimostrazione di Parseval in 3 righe dal Capitolo 2!',
          text: 'Nel Capitolo 2 abbiamo dimostrato Parseval in $\\Ltwo$: per $s_{T_0}(t)$ sulla base ortonormale $\\{u_n(t)\\}$ vale $\\|s_{T_0}\\|^2 = \\sum_{n=-\\infty}^{+\\infty} |\\alpha_n|^2$. Adesso sostituiamo le due formule che conosciamo benissimo: a sinistra $\\|s_{T_0}\\|^2 = \\int_{-T_0/2}^{T_0/2} |s(t)|^2\\dd t = T_0 P$; a destra $\\alpha_n = \\sqrt{T_0}\\,S_n \\implies |\\alpha_n|^2 = T_0\\,|S_n|^2$. Semplificando $T_0$ da entrambi i lati resta immediatamente <strong>$P = \\sum_{n=-\\infty}^{+\\infty} |S_n|^2$</strong>!',
          speak: 'Eccoci al Teorema di Parseval per i segnali periodici, che si dimostra in tre righe secche partendo dal Capitolo due! Per il segnale troncato sulla nostra base ortonormale, la sua energia è uguale alla somma dei moduli quadri delle coordinate alfa con n. Ma l’energia di un periodo è T con zero per la potenza media P! E dall’altra parte, siccome alfa con n è radice di T con zero per S con n, il suo modulo al quadrato è T con zero per modulo di S con n al quadrato! Taglia T con zero a sinistra e a destra, ed ecco la formula esatta: la potenza media P è uguale alla somma per n da meno infinito a più infinito dei moduli quadri di S con n, senza dividere per T con zero!',
          formula: {
            tex: '\\cancel{T_0}\\,P = \\sum_{n=-\\infty}^{+\\infty} \\cancel{T_0}\\,|S_n|^2 \\;\\Longrightarrow\\; P = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} |s(t)|^2\\dd t = \\sum_{n=-\\infty}^{+\\infty} |S_n|^2',
            meaning: 'In forma trigonometrica reale diventa $P = a_0^2 + \\frac{1}{2}\\sum_{n=1}^{+\\infty}(A_n^2 + B_n^2)$ (poiché $|S_n|^2 + |S_{-n}|^2 = 2\\frac{A_n^2 + B_n^2}{4}$!).'
          }
        },
        {
          phase: 1,
          label: '2 · Che cosa sono i deciBel (dB) e l’errore relativo di troncamento?',
          text: 'Se tronchiamo la serie all’ordine $N$ (tenendo solo $n$ da $-N$ a $+N$), la potenza che ci perdiamo è $P_{e,N} = P - \\sum_{n=-N}^{N} |S_n|^2$. Il rapporto $\\varepsilon_N = \\frac{P_{e,N}}{P}$ è l’<strong>errore relativo di potenza</strong> (tra $0$ e $1$). In ingegneria lo esprimiamo in <strong>deciBel (dB)</strong> facendo $10\\log_{10}(\\varepsilon_N)$! Ricorda a memoria questi 3 valori: <strong>$-10\\text{ dB} = 10\\%$</strong> ($10^{-1}$), <strong>$-20\\text{ dB} = 1\\%$</strong> ($10^{-2}$), <strong>$-30\\text{ dB} = 0.1\\%$</strong> ($10^{-3}$)!',
          speak: 'Negli esercizi di Mangione ti chiedono spesso: quante armoniche servono per avere un errore di troncamento inferiore a meno venti oppure a meno trenta deciBel? Traduciamo subito i deciBel in percentuali semplici! L’errore relativo di potenza è la potenza che lasci fuori divisa per la potenza totale P. Per portarlo in deciBel fai dieci per il logaritmo in base dieci di questo rapporto. Quindi meno dieci deciBel vuol dire errore del dieci per cento; meno venti deciBel vuol dire errore dell’uno per cento; e meno trenta deciBel vuol dire errore dello zero virgola uno per cento, cioè un millesimo!',
          formula: {
            tex: '\\varepsilon_N = \\frac{P - \\sum_{n=-N}^{N}|S_n|^2}{P}, \\qquad (\\varepsilon_N)_{\\text{dB}} = 10\\log_{10}(\\varepsilon_N) \\le -30\\text{ dB} \\iff \\varepsilon_N \\le 10^{-3}',
            meaning: 'Nota: per rapporti di <em>potenze</em> si usa $10\\log_{10}$; per rapporti di <em>tensioni/ampiezze</em> $20\\log_{10}$ (perché $P \\propto V^2$)!'
          }
        },
        {
          phase: 2,
          label: '3 · Esercizio 3.3 di Mangione: il trucco della coda integrale ($N = 405$)!',
          text: 'Per un’onda quadra bipolare ($\\pm 1$, media nulla, $P = 1$), abbiamo $|S_{2r+1}|^2 = \\frac{4}{\\pi^2(2r+1)^2}$, quindi l’errore oltre l’indice $N = 2R + 1$ è $\\varepsilon_N = \\frac{8}{\\pi^2}\\sum_{r=R+1}^{+\\infty}\\frac{1}{(2r+1)^2}$. Come risolvi $\\varepsilon_N \\le 10^{-3}$ allo scritto senza computer? <strong>Trucco geniale:</strong> approssima la coda con l’integrale $\\frac{8}{\\pi^2}\\int_{R+1/2}^{+\\infty}\\frac{\\dd x}{(2x+1)^2} = \\frac{2}{\\pi^2(R+1)} \\le 10^{-3}$! Viene $R + 1 \\ge \\frac{2000}{\\pi^2} \\approx 202.64 \\implies R = 202 \\implies \\mathbf{N = 405}$ armoniche — esatto al singolo intero! Mentre per l’onda triangolare (dove $|S_n|^2 \\sim 1/n^4$) bastano solo <strong>$N = 5$ armoniche</strong>!',
          speak: 'E come risolvi all’esame scritto l’esercizio tre punto tre di Mangione, che chiede quante armoniche servono all’onda quadra bipolare per scendere sotto meno trenta deciBel, senza avere un computer? Con il trucco della coda integrale! Sostituisci la somma da R più uno all’infinito di uno su due r più uno al quadrato con l’integrale da R più un mezzo all’infinito! È un integrale immediato che fa due diviso pi greco quadro per R più uno. Ponendolo minore o uguale a un millesimo, ottieni R più uno maggiore di duemila diviso nove virgola ottantasette, cioè duecentodue virgola sessantaquattro! Quindi R uguale a duecentodue, ovvero N uguale a quattrocentocinque armoniche, esattamente il risultato esatto fino all’unità! Invece per un’onda triangolare continua ne bastano soltanto cinque!',
          formula: {
            tex: '\\varepsilon_N \\approx \\frac{8}{\\pi^2}\\int_{R+1/2}^{+\\infty}\\frac{\\dd x}{(2x+1)^2} = \\frac{2}{\\pi^2(R+1)} \\le 10^{-3} \\implies R = 202,\\; N = 2R + 1 = 405',
            meaning: 'Guarda la differenza abissale nel Laboratorio 3: i salti dell’onda quadra costano tantissime armoniche!'
          }
        }
      ],
      draw: drawStep7
    },
    {
      id: 'segnale-generatore',
      topic: '3.6 · Il Metodo Lampo di Comitini Lez. 07',
      title: 'Serie di Fourier dal Segnale Generatore: $S_n = \\frac{1}{T_0}\\,G\\!\\left(\\frac{n}{T_0}\\right)$',
      analogy: 'La Trasformata $G(f)$ del singolo mattoncino è la curva continua: i coefficienti $S_n$ sono semplicemente delle fotografie scattate a quella curva ogni $\\frac{1}{T_0}$ (e divise per $T_0$)!',
      canvasTag: 'Campionamento di G(f)/T₀ nei punti f = n/T₀',
      jumpHref: '#th-generatore',
      jumpLabel: 'Vedi l’Esercizio 4 ("Casa") e 6 ($e^{-t/T}u(t)$) ↓',
      tip: '<strong>⚠️ TRAPPOLA FATALE (errore presente in <code>Esercizi Garbo</code> p. 103!):</strong> NON dimenticare MAI il fattore <strong>$\\frac{1}{T_0}$</strong> davanti a $G(n/T_0)$! Fai sempre il test istantaneo $S_0 = \\text{area}/T_0$!',
      beats: [
        {
          phase: 0,
          label: '1 · La formula miracolosa e perché funziona ANCHE con code sovrapposte!',
          text: 'Supponi di costruire un segnale periodico di periodo $T_0$ ripetendo all’infinito un segnale generatore ad energia finita $g(t)$: $s(t) = \\sum_{k=-\\infty}^{+\\infty} g(t - k T_0)$. Sorpresa: anche se $g(t)$ è più largo di $T_0$ (come l’esponenziale infinito $g(t) = e^{-t/T}u(t)$!), i suoi coefficienti di Fourier sono sempre dati da <strong>$S_n = \\frac{1}{T_0}\\,G\\!\\left(\\frac{n}{T_0}\\right)$</strong>, dove $G(f) = \\int_{-\\infty}^{+\\infty} g(u)\\,e^{-j 2\\pi f u}\\dd u$ è la Trasformata di Fourier di $g(t)$!',
          speak: 'Adesso impariamo il trucco che negli esami scritti ti fa risparmiare più tempo in assoluto, visto nella Lezione sette di Comitini e nell’Esercizio sei di Mangione: calcolare i coefficienti di Fourier a partire dal segnale generatore g di t! Se il segnale periodico è costruito ripetendo g di t ogni T con zero secondi, anche quando le code delle repliche si sovrappongono tutte tra loro, vale una formula spettacolare: S con n è uguale a uno su T con zero per la Trasformata di Fourier G calcolata nei punti discreti n diviso T con zero!',
          formula: {
            tex: 's(t) = \\sum_{k=-\\infty}^{+\\infty} g(t - k T_0) \\;\\Longrightarrow\\; S_n = \\frac{1}{T_0}\\,G\\!\\left(\\frac{n}{T_0}\\right), \\qquad G(f) = \\int_{-\\infty}^{+\\infty} g(u)\\,e^{-j 2\\pi f u}\\dd u',
            meaning: 'Sul grafico sulla lavagna: la curva azzurra è $\\frac{1}{T_0}G(f)$, e i bastoncini verdi sono i valori esatti $S_n$!'
          }
        },
        {
          phase: 1,
          label: '2 · Dimostrazione in 3 righe (cambio di variabile $u = t - k T_0$)',
          text: 'Sostituiamo $s(t) = \\sum_{k=-\\infty}^{+\\infty} g(t - k T_0)$ dentro $S_n = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} s(t) e^{-j 2\\pi n t/T_0}\\dd t$, portiamo fuori la somma su $k$, e cambiamo variabile ponendo $u = t - k T_0$ (quindi $t = u + k T_0$). Nell’esponente compare di nuovo $e^{-j 2\\pi n k} = \\mathbf{1}$, mentre gli intervalli $[-\\frac{T_0}{2} - k T_0,\\; \\frac{T_0}{2} - k T_0]$ al variare di $k \\in \\Z$ si incollano uno dopo l’altro fino a coprire <strong>tutta la retta $(-\\infty, +\\infty)$</strong>! Resta esattamente $\\frac{1}{T_0} G\\!\\left(\\frac{n}{T_0}\\right)$!',
          speak: 'E la dimostrazione è così pulita che ci vogliono solo tre righe! Sostituisci la somma delle repliche g di t meno k T con zero dentro la formula di S con n, scambia la somma con l’integrale, e fai il cambio di variabile u uguale a t meno k T con zero. Nell’esponente esce di nuovo e alla meno j due pi greco n k, che fa uno! E intanto gli estremi dell’integrale slittano di k T con zero, incollandosi uno dietro l’altro fino a fondersi in un unico integrale da meno infinito a più infinito! Che è esattamente la definizione della Trasformata G calcolata in f uguale a n diviso T con zero, con uno su T con zero davanti!',
          formula: {
            tex: 'S_n = \\frac{1}{T_0}\\sum_{k=-\\infty}^{+\\infty}\\int_{-\\frac{T_0}{2}-kT_0}^{\\frac{T_0}{2}-kT_0} g(u)\\,e^{-j 2\\pi n \\frac{u}{T_0}}\\underbrace{e^{-j 2\\pi n k}}_{=\\,1}\\dd u = \\frac{1}{T_0}\\int_{-\\infty}^{+\\infty} g(u)\\,e^{-j 2\\pi \\left(\\frac{n}{T_0}\\right)u}\\dd u = \\frac{1}{T_0}\\,G\\!\\left(\\frac{n}{T_0}\\right)',
            meaning: 'Ecco perché funziona anche quando $g(t)$ non è contenuto in $[-T_0/2, T_0/2]$!'
          }
        },
        {
          phase: 2,
          label: '3 · Esempio d’esame (Comitini Lez. 07 & Garbo Es. 61 CORRETTO!)',
          text: 'Proviamo sul celebre segnale "casa" su $[-1, 1]$ ($T_0 = 2$): $g(t) = \\Pi(t/2) + \\Lambda(t)$. Usando le due trasformate base $\\Pi(t/2) \\leftrightarrow 2\\sinc(2f)$ e $\\Lambda(t) \\leftrightarrow \\sinc^2(f)$, abbiamo subito $G(f) = 2\\sinc(2f) + \\sinc^2(f)$. Ora <strong>dividiamo per $T_0 = 2$</strong> e mettiamo $f = \\frac{n}{2}$: $S_n = \\frac{1}{2}\\left[2\\sinc(n) + \\sinc^2(n/2)\\right] = \\sinc(n) + \\frac{1}{2}\\sinc^2(n/2)$! Controllo lampo: l’area della "casa" è $2 + 1 = 3$, diviso $T_0 = 2$ fa $\\frac{3}{2}$, e $S_0 = 1 + \\frac{1}{2} = \\frac{3}{2}$ ✓! <em>(In <code>Esercizi Garbo</code> p. 103 avevano dimenticato il $\\frac{1}{2}$!)</em>',
          speak: 'Applichiamolo subito al celebre segnale a forma di casa della Lezione sette di Comitini, che è anche l’Esercizio sessantuno del PDF Garbo: un rettangolo largo due più un triangolo unitario su meno uno uno, periodizzato con T con zero uguale a due. La trasformata del generatore è due sinc di due f più sinc quadro di f. Ora mettiamo f uguale a n mezzi e soprattutto dividiamo per T con zero uguale a due! Otteniamo sinc di n più un mezzo sinc quadro di n mezzi. Controllo anti-errore immediato: l’area del rettangolo è due, quella del triangolo è uno, totale tre; diviso il periodo due fa tre mezzi. Metti n uguale a zero nella nostra formula: uno più un mezzo fa esattamente tre mezzi! Nell’eserciziario manoscritto Garbo a pagina centotrè invece avevano dimenticato quel diviso due: adesso tu non ci cascherai mai!',
          formula: {
            tex: 'g(t) = \\Pi\\!\\left(\\frac{t}{2}\\right) + \\Lambda(t) \\implies G(f) = 2\\sinc(2f) + \\sinc^2(f) \\implies S_n = \\frac{1}{2}G\\!\\left(\\frac{n}{2}\\right) = \\sinc(n) + \\frac{1}{2}\\sinc^2\\!\\left(\\frac{n}{2}\\right)',
            meaning: 'Fai SEMPRE la verifica $S_0 = \\frac{\\text{area di } g(t)}{T_0}$: scopri in 3 secondi se hai dimenticato $\\frac{1}{T_0}$!'
          }
        }
      ],
      draw: drawStep8
    },
    {
      id: 'strategie-scritto',
      topic: '3.8 · Trucchi fulminei per gli Esercizi Scritti',
      title: 'Somme di sinusoidi (Eulero, zero integrali!) e Coseno Raddrizzato',
      analogy: 'Perché scalare la montagna a piedi quando c’è la funivia di Eulero? In 3 righe trovi tutti gli $S_n$ senza fare un solo integrale!',
      canvasTag: 'Sinusoidi → Righe isolate · |cos| → T₀ dimezzato',
      jumpHref: '#sec-esercizi',
      jumpLabel: 'Allenati sui 7 Esercizi Ufficiali Svolti ↓',
      tip: '<strong>Due regole d’oro per non cadere nei trabocchetti:</strong> 1) $\\operatorname{mcm}(a/b, c/d) = \\frac{\\operatorname{mcm}(a,c)}{\\operatorname{MCD}(b,d)}$; 2) il valore assoluto $|\\cos(\\dots)|$ <strong>dimezza sempre il periodo</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Somme di seni e coseni: MAI fare integrali, usa Eulero!',
          text: 'Guarda l’Esercizio 3.1 di Mangione: $s(t) = V_1\\cos\\!\\left(\\frac{3\\pi}{2}t\\right) + V_2\\sin\\!\\left(\\frac{4\\pi}{5}t\\right)$. Prima trova i due periodi: $T_1 = \\frac{2\\pi}{3\\pi/2} = \\frac{4}{3}$ e $T_2 = \\frac{2\\pi}{4\\pi/5} = \\frac{5}{2}$. Il periodo fondamentale è $T_0 = \\operatorname{mcm}\\!\\left(\\frac{4}{3}, \\frac{5}{2}\\right) = \\frac{\\operatorname{mcm}(4,5)}{\\operatorname{MCD}(3,2)} = 20$ ($f_0 = \\frac{1}{20}$)! Quindi $\\frac{3\\pi}{2}t = 2\\pi(\\mathbf{15})f_0 t$ e $\\frac{4\\pi}{5}t = 2\\pi(\\mathbf{8})f_0 t$. Apri coseno e seno con Eulero e leggi direttamente le 4 righe non nulle: $n = \\pm 15$ ($V_1/2$) e $n = \\pm 8$ ($\\mp j V_2/2$)!',
          speak: 'Prima di chiudere, vediamo i due trucchi più furbi per gli esercizi scritti! Primo caso: ti danno una somma di seni e coseni, come l’Esercizio tre punto uno di Mangione, V uno coseno di tre pi greco mezzi t più V due seno di quattro pi greco quinti t. Mai e poi mai fare l’integrale della serie di Fourier! Trova i due periodi, quattro terzi e cinque mezzi, e fai il minimo comune multiplo delle frazioni: minimo comune multiplo dei numeratori diviso massimo comun divisore dei denominatori, che fa venti! Così scopri che il coseno è la quindicesima armonica e il seno è l’ottava armonica. Apri entrambi con Eulero e leggi a vista i quattro coefficienti non nulli in trenta secondi!',
          formula: {
            tex: 'T_0 = \\operatorname{mcm}\\!\\left(\\frac{4}{3}, \\frac{5}{2}\\right) = 20 \\implies S_{\\pm 15} = \\frac{V_1}{2}, \\quad S_{+8} = -j\\frac{V_2}{2}, \\quad S_{-8} = +j\\frac{V_2}{2} \\;(\\text{tutti gli altri } 0!)',
            meaning: 'Ricorda sempre il segno di $\\sin\\theta = \\frac{e^{j\\theta} - e^{-j\\theta}}{2j} = -\\frac{j}{2}e^{j\\theta} + \\frac{j}{2}e^{-j\\theta}$!'
          }
        },
        {
          phase: 1,
          label: '2 · Coseno raddrizzato $|\\cos(2\\pi t / 4T)|$: occhio al periodo DIMEZZATO!',
          text: 'Guarda sulla lavagna il segnale raddrizzato $s(t) = |\\cos(2\\pi t / (4T))|$ (Mangione Es. 4): il coseno dentro ha periodo $4T$, ma il valore assoluto ribalta in su la gobba negativa rendendola identica a quella positiva! Quindi il <strong>vero periodo fondamentale è $T_0 = 2T$</strong> (la metà!). Su $[-T_0/2, T_0/2]$ il coseno è positivo, apri con Eulero $\\cos(\\pi t / T_0) = \\frac{e^{j\\pi t/T_0} + e^{-j\\pi t/T_0}}{2}$, integri i due esponenziali e ottieni subito <strong>$S_n = \\frac{2}{\\pi}\\frac{(-1)^n}{1 - 4n^2}$</strong>!',
          speak: 'Secondo classico d’esame: il coseno raddrizzato, modulo di coseno di due pi greco t diviso quattro T! Qui la trappola è subito alla partenza: il coseno da solo ha periodo quattro T, ma il valore assoluto ribalta verso l’alto la semionda negativa, quindi le gobbe si ripetono uguali ogni due T! Il vero periodo fondamentale è dimezzato: T con zero uguale a due T! Su un periodo il coseno è tutto positivo, quindi togli il modulo, apri il coseno con Eulero, integri senza difficoltà e ottieni due su pi greco per meno uno alla n diviso uno meno quattro n quadro!',
          formula: {
            tex: 's(t) = \\left|\\cos\\!\\left(\\frac{2\\pi}{4T}t\\right)\\right| \\implies T_0 = 2T, \\qquad S_n = \\frac{2}{\\pi}\\cdot\\frac{(-1)^n}{1 - 4n^2}, \\quad S_0 = \\frac{2}{\\pi}',
            meaning: 'Decadimento $O(1/n^2)$ perché il segnale raddrizzato è continuo (ha spigoli, ma nessun salto)!'
          }
        },
        {
          phase: 2,
          label: '3 · Il trucco della fattorizzazione della semifase (usato ovunque!)',
          text: 'Ogni volta che integri un esponenziale su un intervallo non centrato come $[0, T]$, esce una frazione del tipo $\\frac{1 - e^{-j\\alpha}}{j\\alpha}$. Come la trasformi in un $\\sinc$ pulito? <strong>Raccogli sempre metà dell’esponente</strong> ($e^{-j\\alpha/2}$, la cosiddetta <em>semifase</em>!): $1 - e^{-j\\alpha} = e^{-j\\alpha/2}(e^{j\\alpha/2} - e^{-j\\alpha/2}) = e^{-j\\alpha/2}\\cdot 2j\\sin(\\alpha/2)$. Dividendo per $j\\alpha$ il $j$ si semplifica e resta subito $e^{-j\\alpha/2}\\sinc\\!\\left(\\frac{\\alpha}{2\\pi}\\right)$!',
          speak: 'Infine un trucco algebrico piccolissimo che ricorre in quasi tutti i calcoli sui rettangoli non centrati: quando esce uno meno e alla meno j alfa, tutto diviso j alfa, raccogli sempre davanti la metà dell’esponente, cioè e alla meno j alfa mezzi! Dentro la parentesi rimane esattamente e alla più j alfa mezzi meno e alla meno j alfa mezzi, cioè due j per il seno di alfa mezzi! Semplificando la j sopra e sotto, hai trasformato subito l’espressione in un comodissimo sinc moltiplicato per una fase pura!',
          formula: {
            tex: '\\frac{1 - e^{-j\\alpha}}{j\\alpha} = e^{-j\\alpha/2}\\,\\frac{e^{j\\alpha/2} - e^{-j\\alpha/2}}{2j\\,(\\alpha/2)} = e^{-j\\alpha/2}\\,\\frac{\\sin(\\alpha/2)}{\\alpha/2} = e^{-j\\alpha/2}\\sinc\\!\\left(\\frac{\\alpha}{2\\pi}\\right)',
            meaning: 'Questo trucco torna nell’Esercizio 2, nell’Esercizio 3.2 di Mangione e in quasi tutte le Trasformate del Capitolo 5!'
          }
        }
      ],
      draw: drawStep9
    },
    {
      id: 'fourier-2d',
      topic: '3.7 · Segnali Periodici 2D (Garbo §3.6)',
      title: 'Cenni alla Serie di Fourier 2D: Piastrelle e Legge di Reciprocità',
      analogy: 'Immagina una carta da parati che si ripete ogni $X_0$ in orizzontale e ogni $Y_0$ in verticale: la Serie di Fourier 2D è identica a quella 1D, solo fatta su due assi insieme!',
      canvasTag: 'Reticolo 2D (x, y) ↔ Spettro 2D |Sₙₘ|',
      jumpHref: '#sec-fourier-2d',
      jumpLabel: 'Gioca col Laboratorio 4 (Fourier 2D!) ↓',
      tip: '<strong>Refuso di Garbo p. 48 (Esempio 3.4 dei dischi circolari):</strong> nella chiusura dell’integrale con la funzione di Bessel $J_1$, la sostituzione corretta è $x = \\frac{\\rho}{d}$ (non $\\frac{2\\rho}{d}$), e il risultato finale $S_{nm} = \\frac{2\\pi d}{X_0 Y_0}\\frac{J_1(\\gamma_{nm}d)}{\\gamma_{nm}}$ è esatto!',
      beats: [
        {
          phase: 0,
          label: '1 · Estensione naturale da 1D a 2D ($X_0, Y_0$ e frequenze spaziali $f_x, f_y$)',
          text: 'Nel §3.6 del libro, Garbo estende la Serie di Fourier ai segnali <strong>bidimensionali</strong> $s(x, y)$ (come un’immagine periodica ripetuta con periodo $X_0$ lungo $x$ e periodo $Y_0$ lungo $y$: $s(x + X_0, y + Y_0) = s(x, y)$). Basta introdurre le due <strong>frequenze spaziali</strong> $f_x = \\frac{1}{X_0}$ e $f_y = \\frac{1}{Y_0}$, una doppia somma su $(n, m) \\in \\Z^2$ e un integrale doppio su una singola cella $X_0 \\times Y_0$!',
          speak: 'Nell’ultimo paragrafo del Capitolo tre, Garbo mostra in due pagine come la Serie di Fourier si estende subito alle immagini periodiche in due dimensioni, come un pavimento di piastrelle o una carta da parati che si ripete ogni X con zero lungo l’asse x e ogni Y con zero lungo l’asse y. Non c’è nulla di nuovo da imparare: al posto di una frequenza hai due frequenze spaziali f con x uguale a uno su X con zero ed f con y uguale a uno su Y con zero, una doppia somma su n ed m, e un integrale doppio su una singola piastrella!',
          formula: {
            tex: 's(x,y) = \\sum_{n=-\\infty}^{+\\infty}\\sum_{m=-\\infty}^{+\\infty} S_{nm}\\,e^{j 2\\pi(n f_x x + m f_y y)}, \\qquad S_{nm} = \\frac{1}{X_0 Y_0}\\int_{X_0}\\int_{Y_0} s(x,y)\\,e^{-j 2\\pi(n f_x x + m f_y y)}\\dd x\\dd y',
            meaning: 'Il coefficiente centrale $S_{00}$ è sempre la luminosità media dell’immagine su una cella!'
          }
        },
        {
          phase: 1,
          label: '2 · Esempio 3.3 (Piastrelle rettangolari) e Legge di Reciprocità!',
          text: 'Se ogni cella contiene un rettangolo largo $2a$ e alto $2b$, l’integrale doppio si separa nel prodotto di due integrali 1D (identici all’Esempio 3.1!), dando <strong>$S_{nm} = 4\\frac{ab}{X_0 Y_0}\\sinc\\!\\left(\\frac{2na}{X_0}\\right)\\sinc\\!\\left(\\frac{2mb}{Y_0}\\right)$</strong>! Guarda la lavagna animata: più <em>stringi</em> la piastrella nello spazio lungo $x$, più lo spettro si <em>allarga</em> lungo l’asse delle frequenze $n$ (principio di reciprocità tempo/spazio ↔ frequenza)! E per dischi circolari di raggio $d$ (Esempio 3.4), in coordinate polari al posto del $\\sinc$ compare la funzione di Bessel $J_1$!',
          speak: 'Guarda l’Esempio tre punto tre sulla lavagna: un reticolo di piastrelle rettangolari larghe due a e alte due b. Siccome la x e la y si separano, l’integrale doppio diventa semplicemente il prodotto di due integrali monodimensionali identici all’onda quadra! Quindi esce il prodotto di due sinc. E osserva l’animazione che illustra una legge fondamentale di tutta la Teoria dei Segnali: più stringi la piastrella in orizzontale, più il suo spettro si allarga in frequenza! E nel caso di dischi circolari, l’Esempio tre punto quattro passa in coordinate polari e al posto del sinc compare la funzione di Bessel J con uno.',
          formula: {
            tex: '\\text{Rettangoli } 2a\\times 2b: \\; S_{nm} = \\frac{4ab}{X_0 Y_0}\\sinc\\!\\left(\\frac{2na}{X_0}\\right)\\sinc\\!\\left(\\frac{2mb}{Y_0}\\right) \\quad\\Big|\\quad \\text{Dischi } d: \\; S_{nm} = \\frac{2\\pi d}{X_0 Y_0}\\frac{J_1(\\gamma_{nm}d)}{\\gamma_{nm}}',
            meaning: 'Prova subito a variare $2a/X_0$ e $2b/Y_0$ nel Laboratorio 4 qui sotto per vedere la reciprocità dal vivo!'
          }
        }
      ],
      draw: drawStep10
    },
    {
      id: 'riepilogo-cap03',
      topic: '3.9 · Mappa Finale del Capitolo 3',
      title: 'Riepilogo completo per Scritto e Orale (e ponte al Capitolo 4!)',
      analogy: 'Hai completato il cuore dell’analisi dei segnali periodici: ora tutto si collega a catena verso Distribuzioni e Trasformata di Fourier!',
      canvasTag: 'Mappa completa del Capitolo 03',
      jumpHref: '#sec-esercizi',
      jumpLabel: 'Metti in pratica con i 7 Esercizi Svolti ↓',
      tip: '<strong>Piano d’attacco ora:</strong> sperimenta con i <strong>4 Laboratori</strong> qui sotto, risolvi su carta i <strong>7 Esercizi Ufficiali</strong> e spunta tutte le 7 caselle della <strong>Checklist Orale</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · I 4 pilastri pratici per fare il massimo allo scritto',
          text: '1) Per <strong>somme di sinusoidi</strong> calcola $T_0 = \\operatorname{mcm}(T_1, T_2)$ e usa Eulero (zero integrali!). 2) Per <strong>segnali con offset o spostati</strong> usa Linearità + Traslazione ($e^{-j2\\pi n f_0 t_0}S_n$) + semifase. 3) Per <strong>segnali da generatore</strong> usa $S_n = \\frac{1}{T_0}G(n/T_0)$ senza MAI scordare $\\frac{1}{T_0}$ (verifica sempre $S_0 = \\text{area}/T_0$!). 4) Per <strong>Parseval ed errore in dB</strong> ricorda $P = \\sum_{n=-\\infty}^{+\\infty}|S_n|^2$ (senza $\\frac{1}{T_0}$!) e la stima con coda integrale!',
          speak: 'Complimenti davvero, hai completato tutta la videolezione approfondita del Capitolo tre! Mettiamo in fila le quattro armi per lo scritto: prima, somme di sinusoidi sempre con minimo comune multiplo ed Eulero senza fare integrali; seconda, usa linearità, traslazione nel tempo e fattorizzazione della semifase; terza, con il segnale generatore non scordare mai di dividere per T con zero e fai sempre il controllo sul valor medio S con zero; quarta, in Parseval la potenza media è la somma dei moduli quadri di S con n senza dividere per T con zero!',
          formula: {
            tex: 'S_n = \\frac{1}{T_0}G\\!\\left(\\frac{n}{T_0}\\right) \\qquad\\Big|\\qquad s(t-t_0) \\leftrightarrow e^{-j2\\pi n f_0 t_0}S_n \\qquad\\Big|\\qquad P = \\sum_{n=-\\infty}^{+\\infty}|S_n|^2',
            meaning: 'Queste 3 formule + Eulero risolvono quasi il 100% degli esercizi di Mangione Es. 3 e Comitini Lez. 03/07!'
          }
        },
        {
          phase: 1,
          label: '2 · I pilastri per l’Orale (e perché serve il Capitolo 4!)',
          text: 'Per l’orale porta pronti: <strong>1) Potenza su un periodo</strong> ($T = kT_0 + T\'$); <strong>2) Teorema 6 (Esponenziale)</strong> con $s_{T_0}(t)$, ortonormalità di $u_n(t)$, $e^{-j2\\pi nm}=1$ e $\\sum\\Pi=1$ q.o.; <strong>3) Teorema 7 (Trigonometrica)</strong> con $S_n = \\frac{A_n - j B_n}{2}$ e $-j = \\frac{1}{j}$; <strong>4) Simmetria Hermitiana, Gibbs, 8 Proprietà e Parseval</strong>! Nel prossimo <strong>Capitolo 4</strong> impareremo le <strong>Distribuzioni e la Delta di Dirac $\\delta(t)$</strong>, che ci permetteranno di derivare i salti dei segnali e aprire le porte alla <strong>Trasformata di Fourier</strong>!',
          speak: 'E per l’orale porta sempre pronti la dimostrazione della potenza media su un periodo, il Teorema sei della Serie Esponenziale, il Teorema sette della Forma Trigonometrica con il fattore un mezzo, la simmetria hermitiana, il Fenomeno di Gibbs e Parseval! Ora divertiti con i quattro laboratori interattivi e i sette esercizi svolti qui sotto: quando sei pronto passeremo al Capitolo quattro sulla Teoria delle Distribuzioni e la Delta di Dirac!',
          formula: {
            tex: '\\text{Th. 6: } s(t)=\\sum_{n=-\\infty}^{+\\infty} S_n e^{j2\\pi n f_0 t} \\quad\\Big|\\quad \\text{Th. 7: } S_n = \\frac{A_n - j B_n}{2} \\quad\\Big|\\quad s(t)\\in\\R \\iff S_{-n}=S_n^*',
            meaning: 'Nel Capitolo 4 la serie di Fourier ci servirà anche per dimostrare la celebre <strong>Formula di Poisson</strong> (chiesta 6 volte negli orali!)!'
          }
        }
      ],
      draw: drawStep11
    }
  ];

  /* ------------------------------------------------------------------------
     2. ACCESSO ALLE UTILITY DI DISEGNO CONDIVISE (videolezione-engine.js)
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

  function sinc(x) {
    if (Math.abs(x) < 1e-8) return 1;
    return Math.sin(Math.PI * x) / (Math.PI * x);
  }

  /* ------------------------------------------------------------------------
     3. I 12 RENDERER ANIMATI SU CANVAS (Zero sovrapposizioni, HiDPI)
     ------------------------------------------------------------------------ */

  // Step 0: Segnale periodico + finestra T = k*T0 + T' con 2 codine rosse
  function drawStep0(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 34, padR = 24, padT = 50, padB = 42;
    const ox = W / 2, oy = H * 0.66;
    drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 't', '|s(t)|²');

    const T0px = (W - padL - padR) / 4.8;
    const amp = H * 0.34;
    const wave = (u) => {
      const p = ((u + 0.5) % 1 + 1) % 1 - 0.5;
      return 0.25 + 0.72 * Math.exp(-16 * p * p);
    };

    // Finestra animata T = k*T0 + T'
    const kPeriods = st.beat === 0 ? 1 : (st.beat === 1 ? 2 : 3);
    const tailFrac = st.beat >= 1 ? 0.32 + 0.14 * Math.sin(st.time * 1.1) : 0;
    const midHalf = (kPeriods / 2) * T0px;
    const totHalf = midHalf + (tailFrac / 2) * T0px;

    if (st.beat >= 1) {
      // Blocco centrale verde (k periodi)
      ctx.fillStyle = 'rgba(52, 211, 153, 0.14)';
      ctx.fillRect(ox - midHalf, padT + 8, midHalf * 2, oy - padT - 8);
      ctx.strokeStyle = COL.emerald; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5;
      ctx.strokeRect(ox - midHalf, padT + 8, midHalf * 2, oy - padT - 8);
      ctx.setLineDash([]);

      // Codine rosse laterali (T'/2 ciascuna)
      const tailW = totHalf - midHalf;
      ctx.fillStyle = st.beat >= 2 ? 'rgba(248, 113, 113, 0.14)' : 'rgba(248, 113, 113, 0.30)';
      ctx.fillRect(ox - totHalf, padT + 8, tailW, oy - padT - 8);
      ctx.fillRect(ox + midHalf, padT + 8, tailW, oy - padT - 8);
      ctx.strokeStyle = COL.coral; ctx.lineWidth = 1.4;
      ctx.strokeRect(ox - totHalf, padT + 8, tailW, oy - padT - 8);
      ctx.strokeRect(ox + midHalf, padT + 8, tailW, oy - padT - 8);
    }

    // Curva periodica |s(t)|^2
    ctx.beginPath();
    for (let x = padL + 4; x <= W - padR - 4; x += 2) {
      const u = (x - ox) / T0px;
      const y = oy - wave(u) * amp;
      if (x === padL + 4) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.8; ctx.stroke();

    // Tacche periodi
    ctx.fillStyle = COL.muted; ctx.font = '600 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    [-2, -1, 0, 1, 2].forEach((m) => {
      const tx = ox + m * T0px;
      if (tx > padL + 10 && tx < W - padR - 10) {
        ctx.fillText(m === 0 ? '0' : `${m}T₀`, tx, oy + 18);
      }
    });

    const msg = st.beat === 0
      ? 'Segnale periodico: si ripete uguale ogni T₀'
      : (st.beat === 1 ? 'Finestra T = k·T₀ (verde) + due codine T′/2 (rosse)' : 'Per k → ∞ le codine / T → 0: resta P su 1 solo periodo!');
    drawPill(ctx, W / 2, 12, msg, st.beat >= 2 ? COL.emerald : COL.cyan, null, { align: 'center', maxWidth: W - 28 });
  }

  // Step 1: Taglio di 1 periodo s_{T0}(t) + oscillazione complessa u_n(t)
  function drawStep1(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const midX = W / 2;
    ctx.strokeStyle = 'rgba(148,163,184,0.22)'; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(midX, 42); ctx.lineTo(midX, H - 18); ctx.stroke(); ctx.setLineDash([]);

    // Sinistra: segnale troncato s_{T0}(t)
    const lOx = midX * 0.5, oy = H * 0.65, wHalf = midX * 0.28, amp = H * 0.28;
    drawAxes(ctx, 18, 48, midX - 14, H - 30, lOx, oy, 't', 'sₜ₀(t)');
    ctx.fillStyle = COL.emeraldSoft;
    ctx.fillRect(lOx - wHalf, oy - amp * 0.92, wHalf * 2, amp * 0.92);
    ctx.strokeStyle = COL.emerald; ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const u = -0.5 + i / 100;
      const x = lOx + u * wHalf * 2;
      const y = oy - (0.3 + 0.6 * Math.cos(Math.PI * u) * Math.cos(Math.PI * u)) * amp;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = COL.emerald; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('E = T₀·P < ∞ (sta in L²!)', lOx, H - 12);

    // Destra: base u_n(t) (Re e Im)
    const rOx = midX + (W - midX) * 0.5;
    drawAxes(ctx, midX + 14, 48, W - 18, H - 30, rOx, oy, 't', 'uₙ(t)');
    const nHarm = st.beat === 0 ? 1 : (st.beat === 1 ? 2 : 1 + Math.floor(st.time * 0.6) % 3);
    // Re = cos
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const u = -0.5 + i / 120;
      const x = rOx + u * wHalf * 2;
      const y = oy - Math.cos(2 * Math.PI * nHarm * u) * amp * 0.72;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.4; ctx.stroke();
    // Im = sin
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const u = -0.5 + i / 120;
      const x = rOx + u * wHalf * 2;
      const y = oy - Math.sin(2 * Math.PI * nHarm * u) * amp * 0.72;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.violet; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = COL.cyan; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText(`n = ${nHarm}: ⟨uₙ, uₘ⟩ = δₙₘ ✓`, rOx, H - 12);

    drawPill(ctx, lOx, 12, '1. Taglio sₜ₀(t) = s(t)·Π(t/T₀)', COL.emerald, null, { align: 'center', maxWidth: midX - 24 });
    drawPill(ctx, rOx, 12, '2. Base uₙ(t) = (1/√T₀)e^(j2πnt/T₀)', COL.cyan, null, { align: 'center', maxWidth: midX - 24 });
  }

  // Step 2: Teorema 6 — Mattoni Π((t - mT0)/T0) che pavimentano R = 1
  function drawStep2(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 32, padR = 24, oy = H * 0.68;
    const ox = W / 2;
    drawAxes(ctx, padL, 52, W - padR, H - 36, ox, oy, 't', 'Π');

    const tileW = (W - padL - padR) / 5.4;
    const tileH = H * 0.34;
    const prog = st.beat >= 2 ? 1 : easeOutCubic((st.time % 3.2) / 2.2);

    for (let m = -2; m <= 2; m++) {
      const cx = ox + m * tileW;
      const alpha = m === 0 ? 0.34 : 0.14 + 0.18 * prog;
      ctx.fillStyle = `rgba(52, 211, 153, ${alpha.toFixed(2)})`;
      ctx.strokeStyle = m === 0 ? COL.emerald : 'rgba(52, 211, 153, 0.75)';
      ctx.lineWidth = m === 0 ? 2.4 : 1.6;
      ctx.fillRect(cx - tileW / 2 + 1, oy - tileH, tileW - 2, tileH);
      ctx.strokeRect(cx - tileW / 2 + 1, oy - tileH, tileW - 2, tileH);

      ctx.fillStyle = COL.bright; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText(`m=${m}`, cx, oy - tileH / 2 + 4);
    }

    // Linea somma = 1 in alto
    if (st.beat >= 2) {
      ctx.strokeStyle = COL.amber; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(padL + 8, oy - tileH - 12); ctx.lineTo(W - padR - 8, oy - tileH - 12); ctx.stroke();
      ctx.fillStyle = COL.amber; ctx.font = '700 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('Σ Π((t - mT₀)/T₀) = 1 quasi ovunque!', ox, oy - tileH - 22);
    }

    const msg = st.beat === 0
      ? 'Passo 1: sₜ₀(t) = Σ αₙ uₙ(t) dentro [-T₀/2, +T₀/2]'
      : (st.beat === 1 ? 'Passo 2: e^(-j2πnm) = 1 perché n·m è intero!' : 'Passo 3: i mattoni Π sommati fanno 1 → s(t) = Σ Sₙ e^(j2πnf₀t)!');
    drawPill(ctx, W / 2, 12, msg, st.beat >= 2 ? COL.amber : COL.emerald, null, { align: 'center', maxWidth: W - 24 });
  }

  // Step 3: Teorema 7 — Fasori gemelli (+n, -n) che sommati danno cos(2pi n f0 t)
  function drawStep3(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const cx = W * 0.28, cy = H * 0.56, rad = Math.min(W * 0.17, H * 0.28);

    // Cerchio unitario a sinistra
    ctx.strokeStyle = 'rgba(148,163,184,0.28)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - rad - 16, cy); ctx.lineTo(cx + rad + 16, cy);
    ctx.moveTo(cx, cy - rad - 16); ctx.lineTo(cx, cy + rad + 16); ctx.stroke();

    const ang = st.time * 1.4;
    const x1 = cx + rad * Math.cos(ang), y1 = cy - rad * Math.sin(ang);
    const x2 = cx + rad * Math.cos(-ang), y2 = cy - rad * Math.sin(-ang);
    const sumX = cx + rad * Math.cos(ang);

    const drawArrowFn = gfx.drawArrow || ((c, a, b, d, e, col) => { c.strokeStyle = col; c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); });
    drawArrowFn(ctx, cx, cy, x1, y1, COL.cyan, 2.5, '+n');
    drawArrowFn(ctx, cx, cy, x2, y2, COL.violet, 2.5, '-n');
    drawArrowFn(ctx, cx, cy, sumX, cy, COL.emerald, 3.2, '');

    // Destra: onda coseno risultante
    const rx0 = W * 0.54, rx1 = W - 24, rOy = H * 0.56, rAmp = rad * 0.9;
    drawAxes(ctx, rx0, 56, rx1, H - 34, rx0 + 10, rOy, 't', 'cos');
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const u = i / 120;
      const x = rx0 + 10 + u * (rx1 - rx0 - 24);
      const y = rOy - Math.cos(u * Math.PI * 4 - ang) * rAmp;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.emerald; ctx.lineWidth = 2.8; ctx.stroke();

    ctx.fillStyle = COL.amber; ctx.font = '700 11.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('Sₙ = (Aₙ - jBₙ)/2  (mai scordare il /2!)', W / 2, H - 12);

    const msg = st.beat === 0
      ? 'Accoppiamo +n (cyan) e -n (viola) che girano opposti'
      : (st.beat === 1 ? 'A₋ₙ = Aₙ (pari), B₋ₙ = -Bₙ (dispari), S₀ = a₀' : 'Con -j = 1/j ed Eulero → Aₙ cos + Bₙ sin!');
    drawPill(ctx, W / 2, 12, msg, st.beat >= 2 ? COL.emerald : COL.cyan, null, { align: 'center', maxWidth: W - 24 });
  }

  // Step 4: Simmetria Hermitiana (|Sn| pari sopra, ∠Sn dispari sotto)
  function drawStep4(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 44, padR = 24, ox = W / 2;
    const span = W - padL - padR;
    const maxN = 5, stepX = span / (2 * maxN + 2);

    const topOy = H * 0.48, topH = H * 0.28;
    const botOy = H * 0.80, botH = H * 0.14;
    ctx.strokeStyle = COL.axis; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(padL, topOy); ctx.lineTo(W - padR, topOy); ctx.moveTo(ox, 44); ctx.lineTo(ox, topOy + 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(padL, botOy); ctx.lineTo(W - padR, botOy); ctx.moveTo(ox, botOy - botH - 8); ctx.lineTo(ox, botOy + botH + 8); ctx.stroke();

    const mags = [0.85, 0.72, 0.48, 0.30, 0.18, 0.10];
    const phs = [0, 0.55, -0.78, 0.38, -0.45, 0.72];
    const pulse = 0.88 + 0.12 * Math.sin(st.time * 2.2);

    for (let n = -maxN; n <= maxN; n++) {
      const k = Math.abs(n);
      const x = ox + n * stepX;
      const m = mags[k] * (k === 0 ? 1 : pulse);
      ctx.strokeStyle = k === 0 ? COL.emerald : COL.cyan; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x, topOy); ctx.lineTo(x, topOy - m * topH); ctx.stroke();
      ctx.fillStyle = k === 0 ? COL.emerald : COL.cyan;
      ctx.beginPath(); ctx.arc(x, topOy - m * topH, 4, 0, Math.PI * 2); ctx.fill();

      const p = n === 0 ? 0 : (n > 0 ? phs[k] : -phs[k]);
      ctx.strokeStyle = COL.violet; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(x, botOy); ctx.lineTo(x, botOy - p * botH); ctx.stroke();
      ctx.fillStyle = COL.violet;
      ctx.beginPath(); ctx.arc(x, botOy - p * botH, 3.6, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = COL.muted; ctx.font = '600 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText(String(n), x, H - 6);
    }

    ctx.fillStyle = COL.cyan; ctx.font = '700 11px Inter, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('|Sₙ| PARI', padL, 56);
    ctx.fillStyle = COL.violet;
    ctx.fillText('∠Sₙ DISPARI', padL, botOy - botH - 2);

    const msg = st.beat >= 2
      ? 'PARI → solo coseni (Sₙ ∈ ℝ)  |  DISPARI → solo seni (Sₙ ∈ jℝ)'
      : 'Segnale reale s(t) ∈ ℝ  ⇔  Simmetria Hermitiana S₋ₙ = Sₙ*';
    drawPill(ctx, W / 2, 12, msg, COL.cyan, null, { align: 'center', maxWidth: W - 24 });
  }

  // Step 5: Onda quadra + Gibbs animato vs Dente di Sega
  function drawStep5(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 36, padR = 24, padT = 48, padB = 34;
    const ox = W / 2, isSaw = st.beat >= 2;
    const oy = isSaw ? H * 0.54 : H * 0.72;
    const span = W - padL - padR, amp = isSaw ? H * 0.28 : H * 0.44;
    drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 't', 'sₙ(t)');

    const seq = [1, 3, 7, 15, 31];
    const N = st.beat === 0 ? 5 : seq[Math.floor(st.time * 0.75) % seq.length];

    // Target tratteggiato
    ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const u = -0.8 + (1.6 * i) / 240;
      const p = ((u + 0.5) % 1 + 1) % 1 - 0.5;
      const yv = isSaw ? 2 * p : (Math.abs(p) < 0.25 ? 1 : 0);
      const x = ox + (u / 0.8) * (span / 2);
      const y = oy - yv * amp;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.setLineDash([]);

    // Somma parziale
    ctx.beginPath();
    for (let i = 0; i <= 320; i++) {
      const u = -0.8 + (1.6 * i) / 320;
      let yv = isSaw ? 0 : 0.5;
      if (isSaw) {
        for (let n = 1; n <= N; n++) {
          const sgn = n % 2 === 0 ? 1 : -1;
          yv += (-2 * sgn / (Math.PI * n)) * Math.sin(2 * Math.PI * n * u);
        }
      } else {
        for (let n = 1; n <= N; n += 2) yv += sinc(n / 2) * Math.cos(2 * Math.PI * n * u);
      }
      const x = ox + (u / 0.8) * (span / 2);
      const y = oy - yv * amp;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = isSaw ? COL.amber : COL.cyan; ctx.lineWidth = 2.6; ctx.stroke();

    if (!isSaw && st.beat === 1) {
      const yOv = oy - 1.09 * amp;
      ctx.strokeStyle = COL.coral; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(padL, yOv); ctx.lineTo(W - padR, yOv); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = COL.coral; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'right';
      ctx.fillText('Gibbs: +9% del salto!', W - padR - 4, yOv - 5);
    }

    const msg = isSaw
      ? `Dente di Sega (Garbo Es. 3.2) · Sₙ = j(-1)ⁿ/(πn) · N = ${N}`
      : `Onda Quadra 50% (Es. 3.1) · N = ${N} armoniche`;
    drawPill(ctx, W / 2, 12, msg, isSaw ? COL.amber : COL.cyan, null, { align: 'center', maxWidth: W - 24 });
  }

  // Step 6: Traslazione temporale — moduli fermi, fasi ruotano
  function drawStep6(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const midX = W / 2;
    const shift = st.beat >= 1 ? 0.25 * Math.sin(st.time * 0.9) : 0;

    // Sinistra: rettangolo che slitta
    const lOx = midX * 0.5, oy = H * 0.68, wT0 = midX * 0.64, amp = H * 0.32;
    drawAxes(ctx, 18, 52, midX - 14, H - 34, lOx, oy, 't', 's(t-t₀)');
    const rx = lOx + shift * wT0;
    ctx.fillStyle = COL.cyanSoft; ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.4;
    ctx.fillRect(rx - wT0 * 0.22, oy - amp, wT0 * 0.44, amp);
    ctx.strokeRect(rx - wT0 * 0.22, oy - amp, wT0 * 0.44, amp);
    ctx.fillStyle = COL.amber; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText(`t₀/T₀ = ${shift.toFixed(2)}`, lOx, H - 12);

    // Destra: |Sn| fermi + freccette fase che ruotano
    const rOx = midX + (W - midX) * 0.5;
    drawAxes(ctx, midX + 16, 52, W - 18, H - 34, rOx, oy, 'n', '|Sₙ|');
    const step = (W - midX - 54) / 8;
    for (let n = -3; n <= 3; n++) {
      const m = Math.abs(0.44 * sinc(n * 0.44));
      const x = rOx + n * step;
      const topY = oy - m * amp * 1.9;
      ctx.strokeStyle = COL.emerald; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x, oy); ctx.lineTo(x, topY); ctx.stroke();
      // Piccolo fasore rotante in cima
      const ph = -2 * Math.PI * n * shift;
      ctx.strokeStyle = COL.violet; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, topY); ctx.lineTo(x + 12 * Math.cos(ph), topY - 12 * Math.sin(ph)); ctx.stroke();
      ctx.fillStyle = COL.emerald;
      ctx.beginPath(); ctx.arc(x, topY, 3.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = COL.emerald; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('|Sₙ| IMMOBILI · fasi -2πnf₀t₀', rOx, H - 12);

    drawPill(ctx, W / 2, 12, 'Traslazione: s(t - t₀) ↔ e^(-j2πnf₀t₀)·Sₙ', COL.amber, null, { align: 'center', maxWidth: W - 24 });
  }

  // Step 7: Parseval & Soglia -30 dB (barre energia)
  function drawStep7(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 42, padR = 32;
    const barW = W - padL - padR;

    const animN = st.beat === 0 ? 5 : (st.beat === 1 ? 15 : Math.max(1, Math.floor(1 + 404 * easeOutCubic((st.time % 5.5) / 4.2))));
    let pSq = 0;
    for (let n = 1; n <= animN; n += 2) pSq += (8 / (Math.PI * Math.PI)) / (n * n);
    pSq = Math.min(0.9999, pSq);
    const errSqDb = 10 * Math.log10(Math.max(1e-6, 1 - pSq));

    let pTri = 0;
    for (let n = 1; n <= Math.min(animN, 15); n += 2) pTri += (96 / Math.pow(Math.PI, 4)) / Math.pow(n, 4);
    pTri = Math.min(0.99999, pTri);
    const errTriDb = 10 * Math.log10(Math.max(1e-7, 1 - pTri));

    const drawMeter = (y, label, frac, db, col) => {
      ctx.fillStyle = COL.bright; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(label, padL, y - 10);
      ctx.fillStyle = col; ctx.font = '700 12px "JetBrains Mono", monospace'; ctx.textAlign = 'right';
      ctx.fillText(`${(frac * 100).toFixed(2)}%  (err: ${db.toFixed(1)} dB)`, padL + barW, y - 10);

      ctx.fillStyle = 'rgba(30,41,59,0.85)'; ctx.strokeStyle = 'rgba(148,163,184,0.3)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(padL, y, barW, 28, 8); ctx.fill(); ctx.stroke();

      ctx.fillStyle = col;
      ctx.beginPath(); ctx.roundRect(padL, y, Math.max(8, barW * frac), 28, 8); ctx.fill();
    };

    drawMeter(H * 0.34, `Onda Quadra ±1 (N = ${animN} armoniche)`, pSq, errSqDb, COL.cyan);
    drawMeter(H * 0.64, `Onda Triangolare (N = ${Math.min(animN, 15)} armoniche)`, pTri, errTriDb, COL.emerald);

    ctx.fillStyle = COL.amber; ctx.font = '700 11.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('Parseval esatto: P = Σ |Sₙ|²   (Es. 3.3: N = 405 per -30 dB!)', W / 2, H - 16);

    drawPill(ctx, W / 2, 12, 'Parseval & Errore in dB: 10·log₁₀(P_err / P)', COL.emerald, null, { align: 'center', maxWidth: W - 24 });
  }

  // Step 8: Segnale Generatore — G(f)/T0 campionato in f = n/T0
  function drawStep8(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 36, padR = 24, padT = 50, padB = 38;
    const ox = W / 2, oy = H * 0.72, span = W - padL - padR, amp = H * 0.48;
    drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 'f', 'G(f)/T₀');

    const maxF = 3.5;
    // Curva continua G(f)/T0 per segnale "casa": sinc(2f) + 0.5*sinc^2(f)
    const gf = (f) => sinc(2 * f) + 0.5 * sinc(f) * sinc(f);
    ctx.beginPath();
    for (let i = 0; i <= 260; i++) {
      const f = -maxF + (2 * maxF * i) / 260;
      const x = ox + (f / maxF) * (span / 2);
      const y = oy - (gf(f) / 1.5) * amp;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)'; ctx.lineWidth = 2.2; ctx.stroke();

    // Campioni discreti in f = n / 2 (T0 = 2)
    for (let n = -6; n <= 6; n++) {
      const f = n * 0.5;
      const v = gf(f);
      const x = ox + (f / maxF) * (span / 2);
      const y = oy - (v / 1.5) * amp;
      ctx.strokeStyle = n === 0 ? COL.amber : COL.emerald; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(x, oy); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = n === 0 ? COL.amber : COL.emerald;
      ctx.beginPath(); ctx.arc(x, y, 4.2, 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = COL.amber; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('S₀ = G(0)/T₀ = 3/2 (Test anti-errore: MAI dimenticare 1/T₀!)', ox, H - 12);

    drawPill(ctx, W / 2, 12, 'Segnale Generatore: Sₙ = (1/T₀)·G(n/T₀)', COL.emerald, null, { align: 'center', maxWidth: W - 24 });
  }

  // Step 9: Strategie scritto — 4 righe sinusoidi vs coseno raddrizzato
  function drawStep9(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 36, padR = 24, padT = 50, padB = 36;
    const ox = W / 2, oy = H * 0.72, span = W - padL - padR, amp = H * 0.46;

    if (st.beat === 0) {
      drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 'n', '|Sₙ|');
      const lines = [[-15, 0.85, COL.cyan, 'V₁/2'], [-8, 0.65, COL.violet, 'V₂/2'], [8, 0.65, COL.violet, 'V₂/2'], [15, 0.85, COL.cyan, 'V₁/2']];
      lines.forEach(([n, hFrac, col, lbl]) => {
        const x = ox + (n / 18) * (span / 2);
        const y = oy - hFrac * amp;
        ctx.strokeStyle = col; ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.moveTo(x, oy); ctx.lineTo(x, y); ctx.stroke();
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(lbl, x, y - 10);
        ctx.fillText(`n=${n}`, x, oy + 16);
      });
      drawPill(ctx, W / 2, 12, 'Somma di sinusoidi (Es. 3.1): T₀ = 20 → solo 4 righe!', COL.cyan, null, { align: 'center', maxWidth: W - 24 });
    } else {
      drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 't', '|cos|');
      // cos originale tratteggiato (con parte negativa)
      ctx.strokeStyle = 'rgba(248,113,113,0.38)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i <= 200; i++) {
        const u = -1.5 + (3 * i) / 200;
        const x = ox + (u / 1.5) * (span / 2);
        const y = oy - Math.cos(Math.PI * u) * amp * 0.72;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke(); ctx.setLineDash([]);
      // |cos| ribaltato in su!
      ctx.strokeStyle = COL.emerald; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 240; i++) {
        const u = -1.5 + (3 * i) / 240;
        const x = ox + (u / 1.5) * (span / 2);
        const y = oy - Math.abs(Math.cos(Math.PI * u)) * amp * 0.72;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = COL.amber; ctx.font = '700 11.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('Periodo dimezzato: T₀ = 2T  →  Sₙ = (2/π)·(-1)ⁿ/(1 - 4n²)', ox, H - 10);
      drawPill(ctx, W / 2, 12, 'Coseno Raddrizzato |cos(2πt/4T)| → Periodo T₀ = 2T!', COL.emerald, null, { align: 'center', maxWidth: W - 24 });
    }
  }

  // Step 10: Fourier 2D animato (reciprocità piastrella ↔ spettro 2D)
  function drawStep10(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const rx = 0.25 + 0.50 * (0.5 + 0.5 * Math.sin(st.time * 0.85));
    const ry = 0.45;
    const size = Math.min(W * 0.36, H * 0.62);
    const lx0 = W * 0.08, ly0 = H * 0.24;
    const cell = size / 3;

    // Sinistra: reticolo 3x3
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const cx = lx0 + c * cell, cy = ly0 + r * cell;
        ctx.strokeStyle = 'rgba(148,163,184,0.22)'; ctx.strokeRect(cx, cy, cell, cell);
        ctx.fillStyle = (r === 1 && c === 1) ? 'rgba(56,189,248,0.52)' : 'rgba(56,189,248,0.22)';
        ctx.strokeStyle = COL.cyan;
        const rw = cell * rx, rh = cell * ry;
        ctx.fillRect(cx + (cell - rw) / 2, cy + (cell - rh) / 2, rw, rh);
        ctx.strokeRect(cx + (cell - rw) / 2, cy + (cell - rh) / 2, rw, rh);
      }
    }

    // Destra: spettro 2D 9x9
    const rx0 = W * 0.54, ry0 = ly0;
    const maxK = 4, cols = 2 * maxK + 1, cw = size / cols;
    const maxV = rx * ry;
    for (let m = -maxK; m <= maxK; m++) {
      for (let n = -maxK; n <= maxK; n++) {
        const mag = Math.abs(rx * ry * sinc(n * rx) * sinc(m * ry));
        const norm = Math.pow(mag / Math.max(1e-5, maxV), 0.45);
        ctx.fillStyle = `rgba(52, 211, 153, ${(0.06 + 0.92 * norm).toFixed(2)})`;
        ctx.fillRect(rx0 + (n + maxK) * cw + 1, ry0 + (maxK - m) * cw + 1, cw - 2, cw - 2);
      }
    }

    ctx.fillStyle = COL.cyan; ctx.font = '700 11px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`Spazio (2a/X₀ = ${rx.toFixed(2)})`, lx0 + size / 2, ly0 + size + 18);
    ctx.fillStyle = COL.emerald;
    ctx.fillText('Spettro 2D |Sₙₘ| (si allarga se stringi!)', rx0 + size / 2, ly0 + size + 18);

    drawPill(ctx, W / 2, 12, 'Fourier 2D (Garbo §3.6): Reciprocità Spazio ↔ Frequenze', COL.emerald, null, { align: 'center', maxWidth: W - 24 });
  }

  // Step 11: Mappa concettuale finale Capitolo 03
  function drawStep11(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    drawPill(ctx, W / 2, 12, 'Mappa Completa del Capitolo 03 · Serie di Fourier', COL.cyan, null, { align: 'center', maxWidth: W - 24 });

    const nodes = [
      { x: W * 0.22, y: H * 0.34, label: '1. Periodici & P', sub: 'T = k·T₀ + T′', col: COL.cyan },
      { x: W * 0.50, y: H * 0.34, label: '2. Th. 6 (Exp)', sub: 'sₜ₀ → Σ Sₙe^(j2πnf₀t)', col: COL.emerald },
      { x: W * 0.78, y: H * 0.34, label: '3. Th. 7 (Trig)', sub: 'Sₙ = (Aₙ-jBₙ)/2', col: COL.violet },
      { x: W * 0.22, y: H * 0.70, label: '4. Reali & Gibbs', sub: 'S₋ₙ=Sₙ* · ~9% salti', col: COL.coral },
      { x: W * 0.50, y: H * 0.70, label: '5. Parseval & dB', sub: 'P = Σ|Sₙ|²', col: COL.amber },
      { x: W * 0.78, y: H * 0.70, label: '6. Generatore', sub: 'Sₙ = (1/T₀)G(n/T₀)', col: COL.emerald }
    ];

    // Connessioni
    ctx.strokeStyle = 'rgba(56,189,248,0.28)'; ctx.lineWidth = 2;
    [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5]].forEach(([a, b]) => {
      ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke();
    });

    const hi = Math.floor(st.time * 0.9) % nodes.length;
    nodes.forEach((n, idx) => {
      const bw = Math.min(156, W * 0.25), bh = 54;
      ctx.save();
      ctx.fillStyle = idx === hi ? 'rgba(30,41,59,0.96)' : 'rgba(15,23,42,0.88)';
      ctx.strokeStyle = n.col;
      ctx.lineWidth = idx === hi ? 2.6 : 1.5;
      ctx.beginPath(); ctx.roundRect(n.x - bw / 2, n.y - bh / 2, bw, bh, 12); ctx.fill(); ctx.stroke();
      ctx.font = '800 12px Inter, sans-serif'; ctx.fillStyle = n.col; ctx.textAlign = 'center';
      ctx.fillText(n.label, n.x, n.y - 3, bw - 12);
      ctx.font = '600 10px "JetBrains Mono", monospace'; ctx.fillStyle = COL.text;
      ctx.fillText(n.sub, n.x, n.y + 13, bw - 12);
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
