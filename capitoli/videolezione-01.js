/* ==========================================================================
   VIDEOLEZIONE INTERATTIVA — CAPITOLO 01 (Teoria dei Segnali, 9 CFU)
   14 step approfonditi e spiegati da zero (zero abbreviazioni pigre,
   ogni passaggio algebrico e ogni notazione spiegati con calma):
   - Voce unica italiana più fluida e naturale tramite videolezione-engine.js
   - Barra temporale slide stile YouTube con anteprima e micro-step
   - Comparsa progressiva delle formule KaTeX + 14 lavagne Canvas 2D animate
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. I 14 STEP APPROFONDITI DELLA VIDEOLEZIONE (CAPITOLO 01)
     ------------------------------------------------------------------------ */
  const STEPS = [
    {
      id: 'intro-segnale',
      topic: '1.1 · Partiamo davvero da zero',
      title: 'Cos’è davvero un segnale e come leggere $s(t)$ senza paura',
      analogy: 'Pensa alla tua voce registrata sul telefono o al termometro che registra la temperatura di casa ora per ora.',
      canvasTag: 'Oscilloscopio live · s(t)',
      jumpHref: '#sec-classificazioni',
      jumpLabel: 'Vai agli appunti §1.1 ↓',
      tip: '<strong>Regola d’oro contro le abbreviazioni:</strong> ogni volta che vedi scritto $s(t)$, leggilo per esteso: "il valore del segnale all’istante $t$". Se sugli appunti stampati vedi solo $s$ o $f$, ricorda che è quasi sempre un’abbreviazione pigra di $s(t)$ o $f(x)$!',
      beats: [
        {
          phase: 0,
          label: '1 · Che cos’è un segnale nella vita reale',
          text: 'Un <strong>segnale</strong> non è nulla di astratto: è una grandezza fisica — per esempio la pressione dell’aria prodotta dalla tua voce, la tensione elettrica in un cavo, o la luminosità di un pixel — che <strong>cambia</strong> al variare del tempo o dello spazio, e proprio cambiando trasporta <strong>informazione</strong>.',
          speak: 'Benvenuto nella videolezione completa del primo capitolo di Teoria dei Segnali! Qui non diamo proprio nulla per scontato e andiamo passo per passo con molta calma. Cominciamo dalla base: che cos’è un segnale? Non è niente di misterioso. È una qualunque grandezza fisica, come la tua voce nel microfono, la corrente elettrica in un circuito, oppure la temperatura in una stanza, che cambia nel tempo e proprio grazie a questi cambiamenti trasporta un’informazione.'
        },
        {
          phase: 1,
          label: '2 · Tradurre il segnale in matematica: perché scriviamo $s(t)$',
          text: 'Per fare calcoli su questa grandezza fisica, la descriviamo come una <strong>funzione matematica $s(t)$</strong>. La lettera dentro parentesi, $t$, è l’istante di tempo sull’asse orizzontale; l’intera scrittura $s(t)$ è l’altezza della curva sull’asse verticale in quel preciso istante. Guarda il punto giallo sull’oscilloscopio: mentre $t$ scorre, $s(t)$ ti dice quanto è alto il segnale.',
          speak: 'Per studiarlo sul quaderno o al computer, traduciamo quella grandezza fisica in una funzione matematica, che indichiamo con s di t. Fai bene attenzione a cosa significa questa scrittura: la lettera t dentro le parentesi rappresenta l’istante di tempo sull’asse orizzontale, mentre l’intera espressione s di t indica il valore, cioè l’altezza del segnale in quel preciso istante. Guarda il puntino giallo che scorre sul grafico: scegli una t in basso, sali fino alla curva azzurra, e leggi subito quanto vale s di t.',
          formula: {
            tex: 't \\in \\R \\;\\longmapsto\\; s(t) \\qquad (\\text{ingresso: istante } t \\;\\longrightarrow\\; \\text{uscita: altezza } s(t))',
            meaning: 'Non staccare mai mentalmente la $(t)$ dalla $s$: il segnale cambia proprio al variare di $t$!'
          }
        },
        {
          phase: 1,
          label: '3 · Occhio alle "pigrizie degli appunti": $s(t)$ vs $s$',
          text: 'Un avvertimento prezioso fin dal minuto uno! Sui quaderni e nei libri universitari capita spesso che per fare in fretta si passi da $f(x)$ a $f$, oppure da $s(t)$ a $s$, lasciando sottintesa la variabile. In questa videolezione e negli appunti scritti <strong>non lo faremo mai per pigrizia</strong>: scriveremo sempre esplicitamente $s(t)$ e $f(x)$, e quando la variabile sparisce apposta (come negli integrali già calcolati) te lo segnaleremo chiaramente!',
          speak: 'Prima di andare avanti ti do un avvertimento utilissimo per studiare senza impazzire. Negli appunti presi a lezione e sui libri, i professori per fare prima spesso tolgono le parentesi e scrivono semplicemente f al posto di f di x, oppure s al posto di s di t. Chi sta imparando da zero giustamente si chiede da dove sia uscita quella lettera nuova! Sappilo subito: è sempre la stessa funzione f di x oppure s di t. Qui scriveremo sempre tutto per esteso, e ogni volta che la variabile sparisce per un motivo matematico preciso te lo spiegherò chiaramente.'
        },
        {
          phase: 2,
          label: '4 · Segnali reali e segnali complessi: perché usiamo i complessi?',
          text: 'Nella realtà fisica le tensioni e le onde sonore sono sempre <strong>numeri reali</strong> ($s: \\R \\to \\R$). Eppure nel corso useremo spesso segnali <strong>complessi</strong> ($s(t) = a(t) + j\\,b(t)$, dove $j$ è l’unità immaginaria con $j^2 = -1$, e mai $i$ perché in ingegneria $i$ è la corrente!). Non perché esistano volt immaginari, ma perché con la formula di Eulero $e^{j\\theta} = \\cos\\theta + j\\sin\\theta$ gestire onde e sfasamenti diventa facilissimo.',
          speak: 'Ultima cosa di questa introduzione: un segnale può essere reale oppure complesso. Nella realtà fisica le grandezze che misuriamo con gli strumenti sono sempre numeri reali. Però in Teoria dei Segnali incontreremo spesso segnali complessi, scritti con la lettera j al posto di i per l’unità immaginaria, perché in ingegneria la lettera i indica la corrente elettrica. Non spaventarti: i segnali complessi sono semplicemente una coppia di segnali reali messi insieme con il trucco di Eulero, che trasforma seni e coseni in comodissimi esponenziali.',
          formula: {
            tex: 's(t) \\in \\R \\;\\text{ (reale)} \\qquad\\Big|\\qquad s(t) = a(t) + j\\,b(t) \\in \\C, \\quad |s(t)| = \\sqrt{a^2(t) + b^2(t)}',
            meaning: 'Il modulo $|s(t)|$ è sempre un numero reale $\\ge 0$: misura l’ampiezza del segnale complesso all’istante $t$.'
          }
        }
      ],
      draw: drawStep0
    },
    {
      id: 'classificazioni',
      topic: '1.1 · Le 4 classificazioni ufficiali',
      title: 'Come classificare un segnale con le 4 domande d’esame',
      analogy: 'È come compilare la carta d’identità di un segnale: 4 domande precise e sai esattamente con chi hai a che fare.',
      canvasTag: '4 mondi a confronto',
      jumpHref: '#sec-classificazioni',
      jumpLabel: 'Approfondisci le 4 classificazioni ↓',
      tip: '<strong>Mappa del corso:</strong> nella <strong>Parte I</strong> (Capitoli 1–7) studiamo segnali <strong>determinati</strong>. Nella <strong>Parte II</strong> (Capitoli 8–10) entreranno i segnali <strong>aleatori</strong> con la Probabilità!',
      beats: [
        {
          phase: 0,
          label: '1 · Classificazione fenomenologica: Determinato vs Aleatorio',
          text: 'Prima domanda: <strong>posso prevedere con certezza il valore del segnale in ogni istante?</strong> Se esiste una formula precisa (come $s(t) = 5\\cos(2\\pi f_0 t)$) e ripetendo l’esperimento ottengo sempre lo stesso identico grafico, il segnale è <strong>determinato</strong>. Se invece è imprevedibile — come il fruscio del rumore termico in una radio — è un segnale <strong>aleatorio</strong> (o casuale), che si studia con la probabilità.',
          speak: 'All’orale il professore potrebbe chiederti come si classificano i segnali. Per ricordarlo senza imparare elenchi a memoria, basta farsi quattro domande molto semplici. Prima domanda, chiamata classificazione fenomenologica: posso prevedere il segnale con certezza? Se ho una formula esatta e ripetendo l’esperimento ottengo sempre la stessa identica curva azzurra, il segnale è determinato. Se invece cambia a caso in modo imprevedibile come la linea rossa del rumore radio, è un segnale aleatorio.'
        },
        {
          phase: 1,
          label: '2 · Classificazione morfologica (asse tempo): Continuo vs Discreto',
          text: 'Seconda domanda: guardiamo l’<strong>asse orizzontale del tempo</strong>. Un segnale è a <strong>tempo continuo</strong> $s(t)$ se è definito in ogni singolo istante reale senza interruzioni (una curva continua verde sul grafico). È invece a <strong>tempo discreto</strong> se lo osserviamo solo in istanti separati, di solito equidistanti $t_n = nT$ (con $n \\in \\Z$, come i fotogrammi di un video): sul grafico compare come tanti bastoncini gialli $s(nT)$ o $s[n]$.',
          speak: 'Seconda domanda, la classificazione morfologica, che guarda prima l’asse orizzontale del tempo e poi l’asse verticale dell’ampiezza. Sull’asse del tempo abbiamo due casi: se il segnale esiste in ogni singolo istante senza stacchi, come la curva verde, è a tempo continuo e lo scriviamo s di t. Se invece prendiamo delle fotografie del segnale solo a intervalli regolari t con n uguale a n per T, otteniamo i bastoncini gialli: è un segnale a tempo discreto, scritto s di n T oppure s tra parentesi quadre n.',
          formula: {
            tex: '\\text{Tempo Continuo: } s(t),\\; t \\in \\R \\qquad\\Big|\\qquad \\text{Tempo Discreto: } s(nT) \\text{ o } s[n],\\; n \\in \\Z',
            meaning: 'Qui $T$ è il periodo di campionamento, cioè la distanza in secondi tra un bastoncino e il successivo.'
          }
        },
        {
          phase: 2,
          label: '3 · Classificazione morfologica (asse ampiezza): Analogico, Quantizzato, Digitale',
          text: 'Adesso guardiamo l’<strong>asse verticale delle altezze</strong>. Se l’ampiezza può assumere qualsiasi numero reale in un intervallo, il segnale è ad <strong>ampiezza continua</strong> (se anche il tempo è continuo si chiama <strong>analogico</strong>). Se invece arrotondiamo le altezze su un numero finito di livelli fissi $\\{q_k\\}$, diventa <strong>quantizzato</strong> (a scalini). Quando un segnale è sia a tempo discreto SIA quantizzato e codificato in bit $0$ e $1$, diventa un segnale <strong>numerico (o digitale)</strong>!',
          speak: 'Ora spostiamo lo sguardo sull’asse verticale delle altezze. Se il segnale può assumere qualunque altezza intermedia si dice ad ampiezza continua; se sia tempo sia ampiezza sono continui, è il classico segnale analogico. Se però costringiamo le altezze su pochi gradini prestabiliti, diventa un segnale quantizzato. E quando combini entrambe le cose, cioè tempo discreto più ampiezza quantizzata tradotta in sequenze di zero e uno, ottieni il segnale numerico o digitale, esattamente quello che viaggia nel tuo smartphone.',
          formula: {
            tex: '\\text{Analogico } (t\\in\\R,\\; y\\in\\R) \\xrightarrow{\\text{campionamento}} \\text{Tempo Discreto} \\xrightarrow{\\text{quantizzazione}} \\text{Digitale } (0, 1)',
            meaning: 'Combinando i 2 casi sul tempo e i 2 casi sull’ampiezza nascono le 4 famiglie disegnate nella Figura 1 del libro di Garbo!'
          }
        },
        {
          phase: 2,
          label: '4 · Classificazione dimensionale (quante variabili?) ed energetica',
          text: 'Le ultime due classificazioni sono rapidissime. La <strong>dimensionale</strong> conta da quante variabili indipendenti dipende il segnale: <strong>1D</strong> come l’audio $s(t)$, <strong>2D</strong> come una foto in bianco e nero $s(x, y)$, <strong>3D</strong> come un video in bianco e nero $s(x, y, t)$, e <strong>vettoriale</strong> come un’immagine a colori RGB (che contiene 3 segnali insieme: rosso, verde e blu). Infine c’è la <strong>classificazione energetica</strong> — la più importante per gli esercizi — che vediamo nel prossimo step!',
          speak: 'Infine ci sono le ultime due etichette. La classificazione dimensionale ti chiede semplicemente da quante variabili dipende il segnale: una sola variabile, il tempo t, per l’audio monodimensionale; due variabili spaziali x e y per una fotografia bidimensionale; tre variabili x, y e t per un video tridimensionale; e se hai più canali insieme come rosso, verde e blu di una foto a colori, parliamo di segnale vettoriale. La quarta e più importante classificazione è quella energetica, che affrontiamo con tutta calma nel prossimo step!'
        }
      ],
      draw: drawStep1
    },
    {
      id: 'energia-potenza',
      topic: '1.1b · Cuore degli esercizi scritti',
      title: 'Energia Specifica vs Potenza Media: il Secchio e il Rubinetto',
      analogy: 'Un battito di mani si spegne subito e riempie un secchio finito (Energia). La corrente di casa scorre per sempre come un rubinetto aperto (Potenza).',
      canvasTag: 'Secchio (E) vs Rubinetto (P)',
      jumpHref: '#sec-energia-potenza',
      jumpLabel: 'Vai alla teoria di Energia e Potenza ↓',
      tip: '<strong>Domanda classica all’orale:</strong> "Un segnale può essere sia di energia finita sia di potenza finita (positiva)?" <strong>NO, mai!</strong> E attenzione: esistono anche segnali che non sono NÉ di energia NÉ di potenza!',
      beats: [
        {
          phase: 0,
          label: '1 · Perché facciamo $|s(t)|^2$ e cosa vuol dire "specifica"?',
          text: 'Prima di scrivere le formule, capiamo perché compare sempre il <strong>modulo al quadrato $|s(t)|^2$</strong>. In fisica elettrica, la potenza istantanea su una resistenza $R$ è $p(t) = R\\,|i(t)|^2$. In Teoria dei Segnali fissiamo convenzionalmente $R = 1\\,\\Omega$ (ecco perché si dice energia e potenza <strong>specifiche</strong>!) così resta solo $|s(t)|^2$. E usiamo il modulo al quadrato — non $s^2(t)$ — perché se $s(t)$ è complesso, $|s(t)|^2 = s(t)\\,s^*(t)$ è comunque garantito <strong>reale e $\\ge 0$</strong>!',
          speak: 'Arriviamo al concetto più importante dell’inizio del corso: distinguere i segnali ad energia finita dai segnali a potenza finita. Prima però chiariamo due parole che spaventano sempre i principianti: perché parliamo di energia specifica e perché mettiamo il modulo al quadrato? In fisica la potenza istantanea su una resistenza è R per la corrente al quadrato. Per non trascinarci dietro la resistenza in ogni formula, fissiamo R uguale a un ohm, e questo si chiama grandezza specifica. E mettiamo il modulo al quadrato, cioè s di t per il suo coniugato, così anche se il segnale è negativo o complesso otteniamo sempre un numero reale maggiore o uguale a zero.'
        },
        {
          phase: 0,
          label: '2 · L’analogia del Secchio: Segnali ad Energia Finita ($E < \\infty$)',
          text: 'Immagina un <strong>battito di mani</strong> o un impulso breve: si accende, fa il suo picco, e poi si spegne a zero. Se raccogli in un <strong>secchio</strong> tutta l’area sotto la curva verde $|s(t)|^2$ da $-\\infty$ a $+\\infty$, il secchio contiene una quantità <strong>finita</strong>. Un segnale con $0 < E < \\infty$ (o semplicemente $E < \\infty$) si dice <strong>segnale ad energia finita</strong>!',
          speak: 'Ora guarda la metà sinistra della lavagna e pensa all’analogia del secchio. Immagina un battito di mani oppure un lampo: dura un istante e poi torna il silenzio. Se raccogli tutta l’area verde sotto modulo di s di t al quadrato, da meno infinito a più infinito, ottieni un numero finito, come un secchio con dieci litri d’acqua. Questo è un segnale ad energia finita.',
          formula: {
            tex: 'E = \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t < \\infty \\qquad (\\text{a tempo discreto: } E = T\\sum_{n=-\\infty}^{+\\infty} |s(nT)|^2)',
            meaning: 'In parole povere: prendi il segnale, elevi il modulo al quadrato, e calcoli tutta l’area totale sull’intera retta del tempo.'
          }
        },
        {
          phase: 1,
          label: '3 · L’analogia del Rubinetto: Segnali a Potenza Finita ($0 < P < \\infty$)',
          text: 'Adesso guarda la metà destra: un’onda sinusoidale o una corrente costante che continua <strong>per tutta l’eternità</strong> senza mai spegnersi! Se provi a calcolare l’energia totale da $-\\infty$ a $+\\infty$, il secchio trabocca: $E = +\\infty$. Ha invece perfettamente senso guardare dentro una finestra temporale larga $T$ (da $-T/2$ a $+T/2$), dividere l’energia raccolta per $T$ (ottenendo l’energia media <em>al secondo</em>) e poi mandare $T \\to +\\infty$. Questa è la <strong>potenza media specifica $P$</strong>!',
          speak: 'Adesso sposta lo sguardo sulla metà destra della lavagna e pensa a un rubinetto lasciato sempre aperto, come la corrente della presa di casa o una sinusoide infinita. Se provi a sommare l’energia su un tempo infinito, il secchio trabocca e l’energia è infinita. Allora cambiamo strategia: prendiamo una finestra di tempo larga T, da meno T mezzi a più T mezzi, misuriamo l’energia dentro quella finestra, e dividiamo per T per sapere quanta energia arriva in media ogni singolo secondo. Facendo il limite per T che tende a più infinito otteniamo la potenza media specifica P.',
          formula: {
            tex: 'P = \\lim_{T \\to +\\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} |s(t)|^2\\dd t \\qquad (\\text{TD: } P = \\lim_{N\\to\\infty}\\frac{1}{2N+1}\\sum_{n=-N}^{N} |s(nT)|^2)',
            meaning: 'Se $0 < P < \\infty$, il segnale si dice <strong>a potenza finita</strong> (es. costanti, sinusoidi, segnali periodici, gradino $u(t)$).'
          }
        },
        {
          phase: 2,
          label: '4 · Dimostrazione in 2 righe: perché $E < \\infty \\implies P = 0$ (Mutua esclusione)',
          text: 'All’orale il professore chiede spesso: <em>"Perché un segnale di energia ha sempre potenza nulla?"</em> Rispondi così: poiché $|s(t)|^2 \\ge 0$, l’integrale su una finestra finita $[-T/2, T/2]$ è sicuramente minore o uguale all’integrale su tutta la retta $E$. Quindi $0 \\le \\frac{1}{T}\\int_{-T/2}^{T/2} |s(t)|^2\\dd t \\le \\frac{E}{T}$. Ma se $E$ è un numero finito (es. $10$) e lo dividi per $T \\to +\\infty$, $\\frac{E}{T} \\to 0$! Per il teorema dei carabinieri, <strong>$P = 0$</strong>!',
          speak: 'Questa è una domanda che esce spessissimo all’orale: perché un segnale di energia finita ha sempre potenza media uguale a zero? La dimostrazione è così semplice che la ricorderai per sempre. Siccome il modulo al quadrato è sempre positivo o nullo, l’energia dentro la finestra da meno T mezzi a più T mezzi è sempre minore o uguale all’energia totale E. Quindi, dividendo per T, la nostra frazione sta schiacciata tra zero ed E diviso T. Quando T va all’infinito, un numero finito diviso infinito fa zero! Per il teorema dei carabinieri, la potenza media è per forza zero. Quindi le due classi si escludono a vicenda.',
          formula: {
            tex: '0 \\le \\frac{1}{T}\\int_{-T/2}^{T/2} |s(t)|^2\\dd t \\le \\frac{E}{T} \\xrightarrow{T\\to\\infty} 0 \\;\\Longrightarrow\\; P = 0',
            meaning: 'Di conseguenza, se $0 < P < \\infty$ allora necessariamente $E = \\infty$. E se un segnale esplode all’infinito? Avrà $E=\\infty$ e $P=\\infty$!'
          }
        }
      ],
      draw: drawStep2
    },
    {
      id: 'esempio-garbo',
      topic: '1.1b · Primo calcolo vero passo-passo',
      title: 'Il segnale "camaleonte" di Garbo: $s(t) = e^{-\\alpha |t|}$',
      analogy: 'Una sola formula che, girando la manopola del parametro $\\alpha$, ti mostra tutti e 3 i destini energetici possibili!',
      canvasTag: 'Animazione di s(t) = exp(-α|t|)',
      jumpHref: '#sec-energia-potenza',
      jumpLabel: 'Prova tu stesso nel Laboratorio 1 ↓',
      tip: '<strong>Trucco d’esame contro il valore assoluto:</strong> ogni volta che un integrale è simmetrico tra $-a$ e $+a$ e la funzione è <strong>pari</strong> ($g(-t) = g(t)$), sostituisci $\\int_{-a}^{a}$ con $2\\int_{0}^{a}$ e togli subito il valore assoluto $|t| = t$!',
      beats: [
        {
          phase: 0,
          label: '1 · Prepariamo il modulo al quadrato $|s(t)|^2$',
          text: 'Studiamo l’esempio ufficiale dell’Introduzione di Garbo: $s(t) = e^{-\\alpha |t|}$, dove $\\alpha \\in \\R$ è un parametro reale fissato. Prima di calcolare energia o potenza, costruiamo $|s(t)|^2$. Poiché l’esponenziale reale è sempre positivo, il modulo non cambia nulla, e per la proprietà delle potenze $(e^A)^2 = e^{2A}$ otteniamo $|s(t)|^2 = e^{-2\\alpha |t|}$. Inoltre, siccome $|{-t}| = |t|$, questa funzione è <strong>pari</strong> (speculare a destra e a sinistra)!',
          speak: 'Applichiamo subito le formule a un esercizio fondamentale tratto direttamente dall’Introduzione del professor Garbo: il segnale s di t uguale a e elevato a meno alfa per valore assoluto di t, al variare del parametro reale alfa. Primo passo, senza saltare nulla: calcoliamo il modulo al quadrato. Siccome un esponenziale reale è sempre positivo, il modulo sparisce e fare il quadrato significa moltiplicare l’esponente per due, ottenendo e elevato a meno due alfa modulo di t. Nota subito che è una funzione pari: identica per t positivo e per t negativo.',
          formula: {
            tex: 's(t) = e^{-\\alpha |t|} \\;\\Longrightarrow\\; |s(t)|^2 = \\left(e^{-\\alpha |t|}\\right)^2 = e^{-2\\alpha |t|} \\quad (\\text{funzione pari!})',
            meaning: 'Essendo pari, integrare da $-T$ a $+T$ equivale a fare $2$ volte l’integrale da $0$ a $+T$, dove $|t| = t$!'
          }
        },
        {
          phase: 0,
          label: '2 · Caso 1 ($\\alpha > 0$): ogni passaggio dell’integrale di energia',
          text: 'Quando $\\alpha > 0$, la curva scende a zero ai lati come una tenda (in verde sul grafico). Calcoliamo l’energia sfruttando la parità: $E = \\lim_{T\\to\\infty} 2\\int_{0}^{T} e^{-2\\alpha t}\\dd t$. La primitiva di $e^{-2\\alpha t}$ è $\\frac{e^{-2\\alpha t}}{-2\\alpha}$: moltiplicata per il $2$ davanti, il $2$ si semplifica lasciando $-\\frac{e^{-2\\alpha t}}{\\alpha}$. Sostituendo $t=T$ e poi $t=0$ (dove $e^0 = 1$) resta $\\frac{1 - e^{-2\\alpha T}}{\\alpha}$. Poiché $\\alpha > 0$, $e^{-2\\alpha T} \\to 0$ e rimane $E = \\frac{1}{\\alpha} < \\infty$!',
          speak: 'Studiamo il primo caso: alfa maggiore di zero. La curva scende verso zero da entrambi i lati come una tenda. Scriviamo l’energia come il limite per T che va a più infinito di due volte l’integrale da zero a T di e alla meno due alfa t in dt. La primitiva di e alla meno due alfa t è e alla meno due alfa t diviso meno due alfa. Il due davanti si semplifica con il due al denominatore! Sostituendo l’estremo superiore T e sottraendo il valore in zero, dove e alla zero fa uno, otteniamo uno meno e alla meno due alfa T, tutto diviso alfa. Siccome alfa è positivo, quando T va all’infinito l’esponenziale sparisce a zero e rimane esattamente uno diviso alfa. Energia finita, e quindi potenza zero!',
          formula: {
            tex: 'E = \\lim_{T\\to\\infty} 2\\left[\\frac{e^{-2\\alpha t}}{-2\\alpha}\\right]_{0}^{T} = \\lim_{T\\to\\infty} \\frac{1 - e^{-2\\alpha T}}{\\alpha} = \\frac{1}{\\alpha} < \\infty \\;\\Longrightarrow\\; P = 0',
            meaning: 'Più $\\alpha$ è grande, più la tenda è stretta e meno energia contiene.'
          }
        },
        {
          phase: 1,
          label: '3 · Caso 2 ($\\alpha = 0$): la retta costante $s(t) = 1$',
          text: 'Adesso mettiamo $\\alpha = 0$ nella formula: $s(t) = e^{0} = 1$ per ogni istante $t \\in \\R$! La curva diventa una retta orizzontale infinita alta $1$. L’area totale da $-\\infty$ a $+\\infty$ è ovviamente $E = +\\infty$. Passiamo allora alla potenza media $P$: dentro $[-T/2, T/2]$ l’integrale di $1$ è la larghezza dell’intervallo, cioè $T/2 - (-T/2) = T$. Dividendo per $T$ abbiamo $\\frac{T}{T} = 1$! Quindi per $\\alpha = 0$ è un <strong>segnale a potenza finita</strong> con $P = 1$.',
          speak: 'Secondo caso: mettiamo alfa esattamente uguale a zero. Allora l’esponente diventa zero e s di t vale e alla zero, cioè uno per ogni istante di tempo, una linea dritta infinita. L’energia totale è chiaramente infinita. Allora calcoliamo la potenza media: integriamo uno da meno T mezzi a più T mezzi, che fa esattamente T, e dividiamo per T. T diviso T fa uno! Quindi per alfa uguale a zero otteniamo un segnale a potenza finita pari a uno.',
          formula: {
            tex: '\\alpha = 0 : \\quad s(t) = 1 \\implies E = +\\infty, \\qquad P = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} 1\\dd t = \\lim_{T\\to\\infty}\\frac{T}{T} = 1',
            meaning: 'In generale, una costante $s(t) = A \\neq 0$ ha sempre energia infinita e potenza media $P = |A|^2$.'
          }
        },
        {
          phase: 2,
          label: '4 · Caso 3 ($\\alpha < 0$): l’esplosione e la sostituzione $\\beta = -\\alpha > 0$',
          text: 'Ultimo caso: $\\alpha < 0$. Per non impazzire coi segni meno, poniamo $\\beta = -\\alpha > 0$, così $|s(t)|^2 = e^{2\\beta |t|}$ che esplode a $+\\infty$ sia a destra sia a sinistra! L’energia è subito $E = +\\infty$. Calcoliamo la potenza media passo-passo: $P = \\lim_{T\\to\\infty} \\frac{2}{T}\\int_{0}^{T/2} e^{2\\beta t}\\dd t = \\lim_{T\\to\\infty} \\frac{2}{T}\\left[\\frac{e^{2\\beta t}}{2\\beta}\\right]_{0}^{T/2} = \\lim_{T\\to\\infty}\\frac{e^{\\beta T} - 1}{\\beta T} = +\\infty$ perché l’esponenziale batte qualunque potenza di $T$!',
          speak: 'Terzo caso, importantissimo: alfa minore di zero. Per evitare errori di segno, chiamiamo beta uguale a meno alfa, così beta è un numero positivo e il modulo al quadrato diventa e elevato a due beta modulo di t. La curva schizza verso l’infinito come un razzo da entrambi i lati! L’energia è ovviamente infinita. Ma proviamo a calcolare la potenza media: due su T per l’integrale da zero a T mezzi di e alla due beta t. La primitiva è e alla due beta t diviso due beta; il due si semplifica e sostituendo T mezzi l’esponente diventa beta per T. Resta il limite di e alla beta T meno uno, tutto diviso beta T. Ma l’esponenziale cresce infinitamente più in fretta della retta al denominatore, quindi anche la potenza va a più infinito!',
          formula: {
            tex: 'P = \\lim_{T\\to\\infty}\\frac{2}{T}\\left[\\frac{e^{2\\beta t}}{2\\beta}\\right]_{0}^{T/2} = \\lim_{T\\to\\infty}\\frac{e^{\\beta T} - 1}{\\beta T} = +\\infty \\qquad (E = \\infty,\\; P = \\infty)',
            meaning: 'Con $\\alpha < 0$ il segnale <strong>non è né ad energia finita né a potenza finita</strong>!'
          }
        },
        {
          phase: 2,
          label: '5 · La trappola famosa negli appunti d’esame',
          text: 'Attento a un errore che circola in vecchi riassunti degli studenti: qualcuno scrive che "ogni segnale è o di energia o di potenza". <strong>È falso!</strong> Come hai appena dimostrato con $s(t) = e^{-\\alpha |t|}$ per $\\alpha < 0$ (oppure semplicemente con la rampa $s(t) = t$), esistono segnali che hanno sia $E = \\infty$ sia $P = \\infty$. Se all’orale ti chiedono un esempio di segnale né di energia né di potenza, rispondi subito questo!',
          speak: 'Chiudiamo questo step con un’allerta d’esame! In alcuni riassunti vecchi si legge che ogni segnale o è di energia o è di potenza. Ecco, questa frase è falsa e all’orale è una trappola classica! Hai appena dimostrato coi tuoi occhi che per alfa negativo questo segnale non appartiene a nessuna delle due categorie. Tienilo sempre pronto in tasca se il professore ti fa la domanda trabocchetto!'
        }
      ],
      draw: drawStep3
    },
    {
      id: 'mattoncini',
      topic: '1.2 · I 4 mattoncini LEGO del corso',
      title: 'I 4 segnali elementari che costruiscono ogni esercizio',
      analogy: 'Imparare $u(t)$, $\\Pi(t)$, $\\Lambda(t)$ e $\\sinc(t)$ è come imparare le vocali prima di saper leggere qualunque frase.',
      canvasTag: 'I 4 mattoncini base',
      jumpHref: '#sec-segnali-notevoli',
      jumpLabel: 'Guarda tutte le schede segnale ↓',
      tip: '<strong>Attenzione al triangolo $\\Lambda(t)$:</strong> nel libro di Garbo la base va da $-1$ a $+1$ (larga $2$). In qualche foglio di esercizi la base è larga $1$: controlla sempre dove il triangolo tocca lo zero!',
      beats: [
        {
          phase: 0,
          label: '1 · Il Gradino Unitario $u(t)$ (l’interruttore che accende a $t=0$)',
          text: 'Il primo mattoncino è il <strong>gradino unitario $u(t)$</strong>: vale $0$ per tutti i tempi negativi ($t < 0$) e salta a $1$ per tutti i tempi positivi ($t > 0$). Immaginalo come un interruttore: se moltiplichi una curva qualsiasi $g(t)$ per $u(t)$, azzeri tutto ciò che accade prima di $t = 0$ e tieni vivo solo il futuro ($t > 0$). Quanto vale la sua potenza? Sta acceso esattamente metà del tempo (da $0$ a $+\\infty$), quindi ha $E = \\infty$ e <strong>$P = \\frac{1}{2}$</strong>!',
          speak: 'Adesso impariamo i quattro mattoncini fondamentali con cui sono costruiti quasi tutti gli esercizi scritti. Il primo è il gradino unitario u di t. Immaginalo come l’interruttore della luce: per tutti i tempi negativi è spento e vale zero; all’istante zero si accende e resta fisso a uno per sempre. A cosa serve? Se moltiplichi qualsiasi funzione per u di t, la spegni per tutti i tempi negativi. Nota anche la sua potenza media: siccome è acceso solo sulla metà positiva della retta, ha energia infinita e potenza media pari esattamente a un mezzo!',
          formula: {
            tex: 'u(t) = \\begin{cases} 1 & \\text{se } t > 0 \\\\ 0 & \\text{se } t < 0 \\end{cases} \\qquad \\Big|\\qquad E = \\infty,\\; P = \\frac{1}{2}',
            meaning: 'Il valore esatto nel singolo punto di salto $t = 0$ (spesso $1/2$) non cambia mai alcun integrale!'
          }
        },
        {
          phase: 1,
          label: '2 · L’Impulso Rettangolare $\\Pi(t)$ (la finestra ritaglia-segnali)',
          text: 'Il secondo mattoncino è il re assoluto degli esercizi: il <strong>rettangolo unitario $\\Pi(t)$</strong> (letto "pi greco di $t$" o "rect di $t$"). Vale $1$ <em>solo</em> quando $|t| < \\frac{1}{2}$ (cioè tra $-\\frac{1}{2}$ e $+\\frac{1}{2}$), e $0$ dappertutto fuori. Ha <strong>centro $0$</strong>, <strong>larghezza $1$</strong>, <strong>altezza $1$</strong> ed energia $E = 1^2 \\cdot 1 = 1$. Puoi anche pensarlo come differenza di due gradini: $\\Pi(t) = u(t + \\frac{1}{2}) - u(t - \\frac{1}{2})$!',
          speak: 'Il secondo mattoncino è il più usato in assoluto: l’impulso rettangolare, scritto con la lettera pi greco maiuscola di t, oppure rect di t. È acceso, cioè vale uno, solamente nell’intervallo compreso tra meno un mezzo e più un mezzo, mentre fuori vale zero. Ricorda queste tre caratteristiche del rettangolo base: è centrato in zero, è largo uno, ed è alto uno, quindi la sua energia è esattamente uno. Inoltre funziona come delle forbici: moltiplicare una curva per un rettangolo significa ritagliarla solo dentro quell’intervallo!',
          formula: {
            tex: '\\Pi(t) = \\begin{cases} 1 & \\text{se } |t| < \\tfrac{1}{2} \\\\ 0 & \\text{se } |t| > \\tfrac{1}{2} \\end{cases} = u\\!\\left(t + \\frac{1}{2}\\right) - u\\!\\left(t - \\frac{1}{2}\\right)',
            meaning: 'Centro $= 0$, base $= 1$, altezza $= 1$, energia $E = 1$, potenza $P = 0$.'
          }
        },
        {
          phase: 2,
          label: '3 · L’Impulso Triangolare $\\Lambda(t)$ (la tenda simmetrica)',
          text: 'Il terzo mattoncino è il <strong>triangolo $\\Lambda(t)$</strong> ("lambda di $t$"): ha il vertice in $(0, 1)$ e scende linearmente a zero nei punti $t = -1$ e $t = +1$. Per questo la sua formula è $(1 - |t|)$ ritagliata dal rettangolo largo $2$, cioè $\\Pi(t/2)$. Calcoliamone l’energia sfruttando la parità: $E = 2\\int_{0}^{1} (1 - t)^2\\dd t = 2\\left[-\\frac{(1-t)^3}{3}\\right]_0^1 = \\frac{2}{3}$!',
          speak: 'Il terzo mattoncino è l’impulso triangolare lambda di t. Vale uno nel centro t uguale a zero, e scende in linea retta fino a toccare lo zero in meno uno e in più uno. Quindi la sua base totale è larga due. La sua formula analitica è uno meno modulo di t, moltiplicato per il rettangolo di t mezzi che lo spegne fuori dall’intervallo tra meno uno e uno. E se calcoli la sua energia integrando il quadrato, viene esattamente due terzi!',
          formula: {
            tex: '\\Lambda(t) = (1 - |t|)\\,\\Pi\\!\\left(\\frac{t}{2}\\right), \\qquad E = 2\\int_{0}^{1} (1-t)^2\\dd t = \\frac{2}{3}',
            meaning: 'Altezza $= 1$ in $t=0$, base totale $= 2$ (da $-1$ a $+1$).'
          }
        },
        {
          phase: 3,
          label: '4 · Il Seno Cardinale $\\sinc(t)$ (il protagonista di Fourier!)',
          text: 'Quarto mattoncino: il <strong>seno cardinale $\\sinc(t) = \\frac{\\sin(\\pi t)}{\\pi t}$</strong>. In $t = 0$ darebbe la forma $0/0$, ma per il limite notevole $\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$, poniamo per continuità $\\sinc(0) = 1$. Poi oscilla attenuandosi come $\\frac{1}{\\pi |t|}$ e si annulla esattamente su tutti gli interi non nulli $t = \\pm 1, \\pm 2, \\pm 3, \\dots$ perché lì $\\sin(\\pi k) = 0$! Nel corso di Garbo il $\\pi$ è <strong>sempre dentro</strong> la definizione di $\\sinc(t)$.',
          speak: 'Quarto e ultimo mattoncino, che diventerà famosissimo quando arriveremo a Fourier: il seno cardinale, scritto sinc di t, definito come seno di pi greco t diviso pi greco t. In t uguale a zero verrebbe zero su zero, ma grazie al celebre limite notevole del seno vale esattamente uno! Poi oscilla diventando sempre più piccolo e taglia l’asse orizzontale su tutti i numeri interi diversi da zero: più o meno uno, più o meno due, più o meno tre. Ricorda sempre che nel nostro corso il pi greco è incluso dentro la definizione di sinc di t!',
          formula: {
            tex: '\\sinc(t) = \\frac{\\sin(\\pi t)}{\\pi t}, \\qquad \\sinc(0) = 1, \\qquad \\sinc(k) = 0 \\;\\text{ per ogni } k \\in \\Z \\setminus \\{0\\}',
            meaning: 'È una funzione pari, con energia finita $E = \\int_{-\\infty}^{+\\infty}\\sinc^2(t)\\dd t = 1$ (come dimostreremo più avanti!).'
          }
        }
      ],
      draw: drawStep4
    },
    {
      id: 'formula-oro-rect',
      topic: '1.2 · Formula d’oro e Trappola #1',
      title: 'Spostare e scalare $\\Pi(t)$ senza mai cadere nella trappola',
      analogy: 'Pensa a una finestra scorrevole: prima leggi la sua larghezza al denominatore, poi leggi dove sta il centro al numeratore.',
      canvasTag: 'Formula d’oro + Trappola d’esame',
      jumpHref: '#sec-lab-trasformazioni',
      jumpLabel: 'Sperimenta nel Laboratorio 2 ↓',
      tip: '<strong>Antidoto salva-voto:</strong> ogni volta che dentro $\\Pi(\\dots)$ vedi una cosa tipo $a\\,t + b$, <strong>raccogli sempre il coefficiente $a$ davanti a $t$</strong> finché sopra non appare $(t - t_0)$ pulito!',
      beats: [
        {
          phase: 0,
          label: '1 · La Formula d’Oro del rettangolo generico',
          text: 'Per ritagliare un intervallo qualunque $[a, b]$ sull’asse dei tempi non devi inventare nulla: usa sempre la <strong>Formula d’Oro</strong> $A\\,\\Pi\\!\\left(\\frac{t - t_0}{T}\\right)$. Controlliamo perché funziona! Il rettangolo è acceso quando l’argomento sta tra $-\\frac{1}{2}$ e $+\\frac{1}{2}$: $-\\frac{1}{2} < \\frac{t - t_0}{T} < \\frac{1}{2}$. Moltiplicando per $T > 0$ e sommando $t_0$ ottieni $t_0 - \\frac{T}{2} < t < t_0 + \\frac{T}{2}$! Dunque <strong>$t_0$ è il centro</strong> e <strong>$|T|$ è la larghezza totale</strong>!',
          speak: 'Adesso impariamo la formula che ti farà guadagnare più punti in assoluto allo scritto: la formula d’oro del rettangolo traslato e scalato, cioè A per pi greco di t meno t con zero tutto diviso T. Vediamo da dove esce, senza impararla a memoria! Il rettangolo base è acceso quando quello che c’è dentro parentesi sta tra meno un mezzo e più un mezzo. Se moltiplichi per T e porti t con zero a destra, scopri subito che t deve stare tra t con zero meno T mezzi e t con zero più T mezzi. Morale facilissima: t con zero è il centro esatto del rettangolo, T è la sua larghezza totale, e A è la sua altezza!',
          formula: {
            tex: 'A\\,\\Pi\\!\\left(\\frac{t - t_0}{T}\\right) : \\quad \\text{centro } t_0 = \\frac{a+b}{2}, \\quad \\text{larghezza } |T| = b - a, \\quad \\text{energia } E = |A|^2\\,|T|',
            meaning: 'Se vuoi ritagliare l’intervallo $[a, b]$, calcola la media $t_0 = \\frac{a+b}{2}$ e la differenza $T = b - a$!'
          }
        },
        {
          phase: 1,
          label: '2 · Esempio pulito: $\\Pi\\!\\left(\\frac{t - 1}{2}\\right)$ (rettangolo verde)',
          text: 'Proviamo subito su $\\Pi\\!\\left(\\frac{t - 1}{2}\\right)$. Qui la $t$ al numeratore ha già coefficiente $1$, quindi leggiamo a colpo d’occhio: il <strong>centro è $t_0 = 1$</strong> (nota il segno: dentro c’è $t - 1$, quindi il centro è $+1$, spostato a destra!), e la <strong>larghezza totale è $T = 2$</strong>. Spostandoti di metà larghezza (cioè $1$) a sinistra e a destra dal centro $1$, ottieni i bordi $1 - 1 = 0$ e $1 + 1 = 2$: il rettangolo verde vive su $[0, 2]$!',
          speak: 'Facciamo subito un esempio pulito: rettangolo di t meno uno, tutto diviso due. Qui la forma è già perfetta perché davanti alla t c’è semplicemente uno. Quindi leggiamo subito i due numeri: il centro t con zero è più uno, attento al segno meno della formula che sposta il grafico a destra, e la larghezza totale T è due. Partendo dal centro uno, ci allarghiamo di metà larghezza a sinistra e di metà a destra, cioè di uno da ogni lato: il rettangolo verde copre esattamente l’intervallo da zero a due!',
          formula: {
            tex: '\\Pi\\!\\left(\\frac{t - 1}{2}\\right) : \\quad t_0 = +1,\\; T = 2 \\;\\Longrightarrow\\; \\text{supporto } [1 - 1,\\; 1 + 1] = [0,\\; 2]',
            meaning: 'Verifica veloce: sostituisci gli estremi $t=0$ e $t=2$ dentro $\\frac{t-1}{2}$ e ottieni proprio $-\\frac{1}{2}$ e $+\\frac{1}{2}$!'
          }
        },
        {
          phase: 2,
          label: '3 · LA TRAPPOLA #1 ALLO SCRITTO: $\\Pi\\!\\left(\\frac{t}{2} - 1\\right)$ (rettangolo rosso!)',
          text: 'Adesso guarda $\\Pi\\!\\left(\\frac{t}{2} - 1\\right)$: moltissimi studenti lo disegnano uguale a quello di prima e perdono tutto l’esercizio! Perché è diverso? Perché qui il $-1$ <strong>NON è diviso per $2$</strong>! Devi fare il denominatore comune (raccogliere $\\frac{1}{2}$): $\\frac{t}{2} - 1 = \\frac{t - 2}{2}$! Ora sì che vedi la verità: la larghezza è sempre $T = 2$, ma il vero centro è <strong>$t_0 = 2$</strong>, quindi il rettangolo rosso vive su $[2-1, 2+1] = [1, 3]$!',
          speak: 'Ora fai massima attenzione alla trappola numero uno dell’esame scritto! Confronta la formula di prima con pi greco di t mezzi meno uno. A prima vista sembrano gemelle, ma sono due segnali completamente diversi! Qui infatti il meno uno è fuori dalla frazione e non è diviso per due. Per non sbagliare, fai sempre il denominatore comune: t mezzi meno uno è uguale a t meno due tutto diviso due. Adesso la forma è pulita e vedi la verità: il vero centro è due, non uno! Quindi il rettangolo rosso slitta sull’intervallo da uno a tre!',
          formula: {
            tex: '\\Pi\\!\\left(\\frac{t}{2} - 1\\right) = \\Pi\\!\\left(\\frac{t - 2}{2}\\right) \\;\\Longrightarrow\\; t_0 = 2,\\; T = 2 \\;\\Longrightarrow\\; [1,\\; 3]',
            meaning: 'Morale: traslazione e scalatura <strong>NON commutano</strong>! Riscrivi sempre tutto nella forma $\\frac{t - t_0}{T}$!'
          }
        },
        {
          phase: 2,
          label: '4 · E se davanti a $t$ c’è un segno meno? (Ribaltamento temporale)',
          text: 'Cosa succede in un segnale come $u(-t - 2)$ oppure $\\Pi\\!\\left(\\frac{-t + 1}{2}\\right)$? Stesso metodo infallibile: raccogli il segno meno! Per $u(-t - 2)$ chiediti quando l’argomento è positivo: $-t - 2 > 0 \\iff -t > 2 \\iff t < -2$ (è un gradino ribaltato verso sinistra che si accende per $t < -2$!). E per il rettangolo $\\Pi$, siccome $\\Pi(-x) = \\Pi(x)$ (è pari!), un segno meno al denominatore sparisce: $\\Pi\\!\\left(\\frac{t - t_0}{-T}\\right) = \\Pi\\!\\left(\\frac{t - t_0}{T}\\right)$!',
          speak: 'E cosa fai se dentro un gradino o un segnale trovi un segno meno davanti alla t, per esempio u di meno t meno due? Non andare a intuito, che è facile sbagliare lato! Scrivi semplicemente la disequazione: l’argomento deve essere maggiore di zero, cioè meno t meno due maggiore di zero, che significa t minore di meno due. Ecco fatto: è un gradino ribaltato che sta acceso per tutti i tempi a sinistra di meno due! E per il rettangolo è ancora più facile, perché il rettangolo è simmetrico e il segno meno davanti al tutto si elimina da solo.'
        }
      ],
      draw: drawStep5
    },
    {
      id: 'scrivere-da-grafico',
      topic: '1.2 · Metodo pratico per lo scritto',
      title: 'Come scrivere la formula analitica partendo da un disegno',
      analogy: 'È come ritagliare due figure geometriche con le forbici e incollarle una accanto all’altra sul foglio.',
      canvasTag: 'Costruzione passo-passo da grafico',
      jumpHref: '#sec-esercizi',
      jumpLabel: 'Fai pratica con gli 8 esercizi svolti ↓',
      tip: '<strong>Trucco salva-calcoli:</strong> se due pezzi hanno <strong>supporti disgiunti</strong> (non si sovrappongono mai), il doppio prodotto nel quadrato vale sempre $0$, quindi $E_{\\text{tot}} = E_1 + E_2$!',
      beats: [
        {
          phase: 0,
          label: '1 · Passo 1: Dividi il grafico in intervalli separati',
          text: 'Negli esercizi di Comitini ti danno un grafico disegnato a pezzi e ti chiedono: <em>"Classificalo e scrivi la sua espressione analitica $s(t)$."</em> Guardiamo l’esempio sulla lavagna: il segnale è $0$ ovunque tranne su $[0, 1]$ (dove sale dritto da $(0,0)$ a $(1,1)$) e su $[1, 2]$ (dove resta piatto a quota $1$). Primo passo: riconosci subito che il supporto $[0, 2]$ è finito e limitato $\\implies$ è un <strong>segnale ad energia finita</strong>, e dividilo nei due intervalli disgiunti $[0, 1]$ e $[1, 2]$.',
          speak: 'Vediamo adesso il metodo passo dopo passo per risolvere il classico esercizio scritto di Comitini: ti danno un grafico e ti chiedono di classificarlo e di scriverne la formula analitica. Guarda la figura sulla lavagna: prima di zero vale zero, tra zero e uno sale in linea retta fino a uno, tra uno e due resta piatto ad altezza uno, e poi torna a zero. Prima cosa: è acceso solo sull’intervallo finito da zero a due, quindi è subito un segnale ad energia finita! Seconda cosa: spezziamo il grafico in due zone che non si sovrappongono mai, cioè da zero a uno e da uno a due.'
        },
        {
          phase: 1,
          label: '2 · Passo 2: Trova la curva di ogni tratto e ritagliala con $\\Pi$',
          text: 'Tratto 1 su $[0, 1]$: la retta che passa per $(0, 0)$ e $(1, 1)$ ha pendenza $m = \\frac{1-0}{1-0} = 1$, quindi è $y_1(t) = t$. Ma la retta $y_1(t) = t$ continuerebbe all’infinito! Per tenerla viva <strong>solo</strong> su $[0, 1]$ la moltiplichiamo per il rettangolo di centro $t_0 = \\frac{0+1}{2} = 0.5$ e larghezza $T = 1 - 0 = 1$, cioè $\\Pi(t - 0.5)$. Tratto 2 su $[1, 2]$: è costante $1$ su $[1, 2]$ (centro $1.5$, larghezza $1$), cioè semplicemente $1\\cdot\\Pi(t - 1.5)$!',
          speak: 'Adesso scriviamo la formula di ciascun pezzo e lo ritagliamo col suo rettangolo. Sul primo tratto, da zero a uno, la curva è la retta y uguale a t. Siccome la retta da sola andrebbe all’infinito, la moltiplichiamo per il rettangolo che vive esattamente su zero uno: centro zero virgola cinque, larghezza uno, cioè pi greco di t meno zero virgola cinque. Sul secondo tratto, da uno a due, il segnale è costante uguale a uno: quindi basta il rettangolo centrato in uno virgola cinque, largo uno. Poi sommiamo i due pezzi!',
          formula: {
            tex: 's(t) = \\underbrace{t\\,\\Pi(t - 0.5)}_{\\text{tratto 1 su } [0, 1]} + \\underbrace{\\Pi(t - 1.5)}_{\\text{tratto 2 su } [1, 2]}',
            meaning: 'Verifica mentale: se metti $t = 0.4$, il secondo $\\Pi$ vale $0$ e resta $0.4$; se metti $t = 1.4$, il primo $\\Pi$ vale $0$ e resta $1$!'
          }
        },
        {
          phase: 2,
          label: '3 · Passo 3: Perché l’energia totale è $E_1 + E_2$ (senza doppio prodotto!)',
          text: 'Quando calcoliamo $|s(t)|^2 = \\big(s_1(t)\\Pi_1(t) + s_2(t)\\Pi_2(t)\\big)^2$, dovremmo fare il quadrato del binomio: $|s_1(t)|^2\\Pi_1^2(t) + |s_2(t)|^2\\Pi_2^2(t) + 2\\operatorname{Re}[s_1(t)s_2^*(t)]\\,\\Pi_1(t)\\Pi_2(t)$. Ma guarda il termine incrociato: i due rettangoli <strong>non sono mai accesi insieme</strong>, quindi $\\Pi_1(t)\\Pi_2(t) = 0$ per ogni $t$! Inoltre $\\Pi^2(t) = \\Pi(t)$ (perché $0^2=0$ e $1^2=1$). Dunque il doppio prodotto scompare e sommi semplicemente le due energie separate!',
          speak: 'Ora calcoliamo l’energia totale usando un trucco che ti farà risparmiare tantissimo tempo e tanti errori di calcolo. Quando elevi al quadrato la somma di due pezzi, in teoria compare il doppio prodotto tra il primo pezzo e il secondo pezzo. Ma qui i due rettangoli vivono su intervalli separati e non sono mai accesi nello stesso istante! Quindi il loro prodotto fa zero dappertutto, e il doppio prodotto svanisce! Inoltre il quadrato di un rettangolo è uguale al rettangolo stesso, perché zero al quadrato fa zero e uno al quadrato fa uno.',
          formula: {
            tex: 'E[s(t)] = E_1 + E_2 = \\int_{0}^{1} t^2\\dd t + \\int_{1}^{2} 1^2\\dd t = \\left[\\frac{t^3}{3}\\right]_{0}^{1} + \\Big[t\\Big]_{1}^{2} = \\frac{1}{3} + 1 = \\frac{4}{3}',
            meaning: 'Questa regola vale per qualsiasi numero di tratti disgiunti: $E_{\\text{tot}} = E_1 + E_2 + \\dots + E_k$!'
          }
        },
        {
          phase: 2,
          label: '4 · Come riconoscere subito rette, parabole e sinusoidi nei grafici d’esame',
          text: 'Negli 8 esercizi qui sotto incontrerai anche <strong>parabole</strong> e <strong>sinusoidi</strong>. Trucco rapido per una parabola con vertice noto $(t_V, y_V)$: scrivi subito $y(t) = a(t - t_V)^2 + y_V$ e trova la costante $a$ imponendo il passaggio per l’altro estremo del tratto! E per una sinusoide o cosinusoide: leggi dal disegno quanto dura un <strong>periodo completo $T_0$</strong>, poi scrivi $\\sin\\!\\left(\\frac{2\\pi}{T_0} t\\right)$ oppure $\\cos\\!\\left(\\frac{2\\pi}{T_0} t\\right)$!',
          speak: 'Un ultimo consiglio pratico prima di passare agli integrali di Lebesgue: nei fogli di esercizi troverai spesso archi di parabola e pezzi di sinusoidi. Per trovare subito la formula di una parabola di cui vedi il vertice nel punto t con V e y con V, scrivi a per t meno t con V tutto al quadrato più y con V, e ricava la costante a sostituendo un altro punto noto del grafico. Per una sinusoide, misura quanto è largo un periodo completo T con zero, e metti due pi greco diviso T con zero dentro il seno o il coseno. Con questi tre trucchi risolvi l’intera prima esercitazione!'
        }
      ],
      draw: drawStep6
    },
    {
      id: 'riemann-lebesgue',
      topic: '1.3 · Integrale di Lebesgue spiegato semplice',
      title: 'Riemann vs Lebesgue: l’analogia del cassiere',
      analogy: 'Due modi diversi di contare le stesse monete sparse sul bancone: da sinistra a destra (Riemann) oppure raggruppandole per valore (Lebesgue).',
      canvasTag: 'Riemann (verticale) vs Lebesgue (orizzontale)',
      jumpHref: '#sec-lebesgue',
      jumpLabel: 'Gioca col Laboratorio 3 (Riemann vs Lebesgue) ↓',
      tip: '<strong>Tranquillizzati per lo scritto:</strong> negli esercizi pratici calcolerai gli integrali con le normali primitive del liceo! Lebesgue serve a rendere solida la teoria quando i segnali hanno salti o infiniti buchi.',
      beats: [
        {
          phase: 0,
          label: '1 · Come ragiona Riemann (fette verticali sull’asse $x$)',
          text: 'Immagina di avere tante monete sparse su un tavolo e di voler sapere quanto hai in totale. <strong>Riemann</strong> (quello di Analisi 1) scorre il tavolo da sinistra a destra e le somma nell’ordine in cui le incontra: 1€ + 50c + 2€ + 1€… Sul grafico della funzione $f(x)$ su $[a, b]$, questo significa tagliare l’<strong>asse orizzontale $x$ (il dominio)</strong> in $N$ fette verticali e costruire le somme inferiori $s_R$ e superiori $S_R$.',
          speak: 'Appena molti studenti sentono nominare l’integrale di Lebesgue vanno nel panico, ma l’idea di base è talmente intuitiva che ti farà sorridere! Immagina un cassiere davanti a un mucchio di monete sparse sul bancone. L’integrale di Riemann, quello che conosci già dal liceo o da Analisi uno, conta le monete una dopo l’altra da sinistra a destra nell’ordine in cui capitano. Sul grafico di f di x significa affettare l’asse orizzontale x, cioè il dominio, in tante strisce verticali sottili.',
          formula: {
            tex: 's_R = \\sum_{i=1}^{N} m_i\\,(x_i - x_{i-1}), \\qquad S_R = \\sum_{i=1}^{N} M_i\\,(x_i - x_{i-1})',
            meaning: 'Qui $m_i$ è l’altezza minima e $M_i$ l’altezza massima di $f(x)$ dentro l’intervallino $[x_{i-1}, x_i]$.'
          }
        },
        {
          phase: 1,
          label: '2 · L’idea geniale di Lebesgue (fasce orizzontali sull’asse $y$)',
          text: '<strong>Lebesgue</strong> è un cassiere molto più organizzato: prima <strong>raggruppa tutte le monete uguali</strong> (tutti i 2€, tutti gli 1€, tutti i 50c) e poi moltiplica ogni valore per quanto è grande il gruppo! Sul grafico significa tagliare l’<strong>asse verticale $y$ (il codominio)</strong> in fasce orizzontali $I_i = ]y_{i-1}, y_i]$ e misurare sull’asse $x$ la lunghezza totale $\\mu(f^{-1}(I_i))$ di tutti i pezzetti $x$ la cui altezza cade dentro quella fascia!',
          speak: 'Lebesgue invece fa una cosa molto più furba: prima raggruppa tutte le monete che hanno lo stesso valore, per esempio tutte quelle da due euro insieme, poi tutte quelle da un euro, e infine moltiplica ogni valore per quante monete ci sono in quel mucchio! Tradotto sul grafico, significa tagliare l’asse verticale y, cioè il codominio, in fasce orizzontali, e poi misurare sull’asse x quanto sono larghi complessivamente tutti gli intervallini dove la funzione raggiunge quell’altezza. Questa larghezza totale si chiama misura di Lebesgue della controimmagine.',
          formula: {
            tex: 's_L = \\sum_{i=1}^{N} y_{i-1}\\,\\mu\\!\\left(f^{-1}(I_i)\\right), \\qquad S_L = \\sum_{i=1}^{N} y_i\\,\\mu\\!\\left(f^{-1}(I_i)\\right)',
            meaning: 'Il simbolo $f^{-1}(I_i) = \\{x : y_{i-1} < f(x) \\le y_i\\}$ è l’insieme dei punti $x$ la cui altezza cade nella fascia $I_i$.'
          }
        },
        {
          phase: 1,
          label: '3 · $\\sigma$-algebra di Borel e misura $\\mu$: solo 2 parole da capire',
          text: 'Per poter applicare la misura $\\mu$ a controimmagini anche molto frastagliate, definiamo quali insiemi sono "misurabili": una famiglia $\\mathcal{F}$ chiusa rispetto al complemento ($U - A$) e all’unione numerabile si chiama <strong>$\\sigma$-algebra</strong> (su $\\R$, la più piccola che contiene tutte le semirette $]-\\infty, x]$ è la <strong>$\\sigma$-algebra di Borel</strong>). E la misura di Lebesgue su $\\R$ assegna semplicemente a ogni intervallo $]a, b[$ la sua lunghezza $b - a$, sommando i pezzi disgiunti ($\\sigma$-additività).',
          speak: 'Negli appunti trovi due parole che sembrano difficili ma hanno un significato molto concreto: sigma algebra di Borel e misura di Lebesgue. Siccome esistono sottoinsiemi matematici mostruosi a cui non si riesce a dare una lunghezza coerente, scegliamo una famiglia ordinata di insiemi buoni, detta sigma algebra, che contiene tutti gli intervalli e rimane chiusa se fai complementi e unioni numerabili. Su questi insiemi buoni, la misura di Lebesgue non è altro che la generalizzazione della lunghezza: per un intervallo da a a b vale semplicemente b meno a.'
        },
        {
          phase: 2,
          label: '4 · La prova del fuoco: la Funzione di Dirichlet!',
          text: 'Guarda perché Lebesgue batte Riemann sulla <strong>funzione di Dirichlet</strong> su $[0, 1]$, che vale $0$ sui numeri razionali $\\mathbb{Q}$ (frazioni) e $1$ sugli irrazionali! Per <strong>Riemann</strong>, in ogni fettina verticale $[x_{i-1}, x_i]$ cadono sempre sia razionali ($m_i = 0$) sia irrazionali ($M_i = 1$): dunque $s_R = 0$ e $S_R = 1$ non si incontrano mai $\\implies$ Riemann fallisce! Per <strong>Lebesgue</strong> invece ci sono solo due valori: $0$ (su $\\mathbb{Q}$, che ha misura $0$) e $1$ (sugli irrazionali, che hanno misura $1$). Risultato istantaneo: $0\\cdot 0 + 1\\cdot 1 = 1$!',
          speak: 'Ecco l’esempio che fa capire subito perché Lebesgue è più potente di Riemann, ed è anche una domanda classica dell’orale: la funzione di Dirichlet su zero uno, che vale zero sui numeri razionali e uno sugli irrazionali. Se provi con Riemann, in qualsiasi fettina verticale microscopica troverai sempre sia razionali sia irrazionali: quindi la somma inferiore rimane bloccata a zero e quella superiore bloccata a uno, e Riemann non riesce a integrarla! Lebesgue invece guarda solo le due altezze: zero sui razionali, che come vedremo subito hanno misura zero, e uno sugli irrazionali, che hanno misura uno. Zero per zero più uno per uno fa esattamente uno!',
          formula: {
            tex: 'h(x) = \\begin{cases} 0 & x \\in \\mathbb{Q}\\cap[0,1] \\\\ 1 & x \\in (\\R-\\mathbb{Q})\\cap[0,1] \\end{cases} \\implies \\int_{[0,1]} h(x)\\dd x = 0\\cdot 0 + 1\\cdot 1 = 1',
            meaning: 'Nota bene: se la funzione ha sia parti positive sia negative, l’integrale di Lebesgue esiste finito solo se $\\int_A |f(x)|\\dd x < \\infty$!'
          }
        }
      ],
      draw: drawStep7
    },
    {
      id: 'misura-nulla-qo',
      topic: '1.3b · Fondamentale per tutto il corso',
      title: 'Misura nulla di un punto e funzioni "uguali quasi ovunque"',
      analogy: 'Un granello di polvere posato su un tavolo ha area zero: non cambia minimamente la superficie del tavolo.',
      canvasTag: 'Punti isolati: ΔArea = 0',
      jumpHref: '#sec-sinc-l1-l2',
      jumpLabel: 'Leggi la dimostrazione di μ({c})=0 ↓',
      tip: '<strong>Domanda trappola all’orale:</strong> se $\\int_{-\\infty}^{+\\infty} |f(t) - g(t)|^2\\dd t = 0$, puoi concludere che $f(t) = g(t)$ per <em>ogni</em> $t$? <strong>NO!</strong> Puoi concludere solo che <strong>$f(t) = g(t)$ quasi ovunque (q.o.)</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Mini-dimostrazione elegante: perché $\\mu(\\{c\\}) = 0$?',
          text: 'Dimostriamo in 3 righe che un singolo punto $\\{c\\}$ ha misura di Lebesgue esattamente zero! Prendi un intervallo aperto $]a, b[$ che contiene $c$ ($a < c < b$) e spezzalo in <strong>tre insiemi disgiunti</strong>: $]a, b[ = ]a, c[ \\cup \\{c\\} \\cup ]c, b[$. Applica l’additività della misura: $b - a = (c - a) + \\mu(\\{c\\}) + (b - c)$. Ma $(c - a) + (b - c)$ fa già esattamente $b - a$! Cancellando $b - a$ da entrambi i lati resta <strong>$\\mu(\\{c\\}) = 0$</strong>!',
          speak: 'Adesso dimostriamo in tre righe un risultato bellissimo che spiega tutto il concetto di misura nulla: perché un singolo punto sulla retta ha misura uguale a zero? Prendi un punto c dentro un intervallo aperto da a a b, e dividilo in tre pezzi che non si toccano: l’intervallo da a a c, il punto c da solo, e l’intervallo da c a b. La lunghezza totale b meno a deve essere la somma delle tre misure, cioè c meno a, più la misura del punto c, più b meno c. Ma c meno a più b meno c fa già esattamente b meno a! Quindi la misura del singolo punto c è per forza zero.',
          formula: {
            tex: ']a, b[ = ]a, c[ \\cup \\{c\\} \\cup ]c, b[ \\implies b - a = (c - a) + \\mu(\\{c\\}) + (b - c) \\implies \\mu(\\{c\\}) = 0',
            meaning: 'E per la $\\sigma$-additività, anche l’unione numerabile di punti (come $\\Z$ o tutte le frazioni $\\mathbb{Q}$!) ha misura $\\sum_{k=1}^{\\infty} 0 = 0$!'
          }
        },
        {
          phase: 1,
          label: '2 · Che cosa vuol dire "uguali quasi ovunque (q.o.)"?',
          text: 'Guarda la curva azzurra $f(t)$ sulla lavagna e immagina di creare una nuova funzione $g(t)$ prendendo $3$ punti isolati e sparandoli in alto (i puntini rossi). Le due funzioni sono uguali in tutti i punti tranne che in quei $3$ istanti. Siccome $3$ punti hanno misura totale $0 + 0 + 0 = 0$, diciamo che <strong>$f(t) = g(t)$ quasi ovunque (abbreviato: q.o.)</strong>! E poiché quei 3 puntini hanno larghezza zero, l’area sotto $g(t)$ è <strong>identica al millesimo</strong> all’area sotto $f(t)$!',
          speak: 'Da questo nasce una delle frasi che leggerai più spesso in tutto il corso: due funzioni sono uguali quasi ovunque, abbreviato q punto o punto. Guarda la lavagna: prendiamo la curva pulita f di t e spostiamo tre punti isolati verso l’alto, quelli rossi. Le due funzioni f di t e g di t sono diverse solo su tre punti, cioè su un insieme di misura zero. Per questo si dicono uguali quasi ovunque. E siccome ciascun puntino ha base larga zero, cambiare il segnale in quei punti non aggiunge nemmeno un atomo all’area dell’integrale!',
          formula: {
            tex: 'f(t) = g(t) \\text{ quasi ovunque (q.o.)} \\iff \\mu\\!\\left(\\{t \\in \\R : f(t) \\neq g(t)\\}\\right) = 0',
            meaning: 'Due funzioni uguali quasi ovunque hanno sempre lo stesso integrale di Lebesgue e la stessa energia!'
          }
        },
        {
          phase: 2,
          label: '3 · Perché questo ci salva la vita negli esercizi e in $\\Ltwo$',
          text: 'Primo vantaggio pratico: nei punti di salto di un rettangolo $\\Pi(t)$ (cioè in $t = -\\frac{1}{2}$ e $t = +\\frac{1}{2}$) o di un gradino $u(t)$ (in $t = 0$) non dobbiamo mai preoccuparci se scrivere $<$ oppure $\\le$, perché cambiare $1$ o $2$ punti non cambia alcun integrale! Secondo vantaggio teorico: se $\\int_{-\\infty}^{+\\infty} |f(t) - g(t)|^2\\dd t = 0$, significa che $f(t) = g(t)$ quasi ovunque — quindi in $\\Ltwo$ consideriamo due segnali uguali q.o. come lo <strong>stesso identico segnale</strong>!',
          speak: 'Questo è un regalo enorme per chi fa gli esercizi. Nei punti di discontinuità di un rettangolo o di un gradino non devi impazzire chiedendoti se nel singolo punto di salto la funzione valga zero, un mezzo oppure uno: è un punto solo, ha misura zero e non cambia mai né l’energia né gli integrali di Fourier. E ricorda bene questa equivalenza per l’orale: l’integrale del modulo quadro della differenza è zero se e solo se i due segnali sono uguali quasi ovunque.',
          formula: {
            tex: '\\int_{-\\infty}^{+\\infty} |f(t) - g(t)|^2\\dd t = 0 \\;\\Longleftrightarrow\\; f(t) = g(t) \\text{ quasi ovunque (q.o.)}',
            meaning: 'È proprio questa identificazione (quoziente rispetto a q.o.) che rende $\\Ltwo$ uno Spazio di Hilbert perfetto!'
          }
        }
      ],
      draw: drawStep8
    },
    {
      id: 'spazi-l1-l2-sinc',
      topic: '1.3b · Dimostrazione classica d’esame',
      title: 'Spazi $\\mathcal{L}^1(\\R)$ e $\\mathcal{L}^2(\\R)$: perché $\\sinc(t) \\in \\mathcal{L}^2$ ma $\\notin \\mathcal{L}^1$',
      analogy: 'Se un numero è piccolo (come $0.1$), elevarlo al quadrato lo schiaccia a un numero minuscolo ($0.01$)!',
      canvasTag: '|sinc(t)| ∉ L¹ vs |sinc(t)|² ∈ L²',
      jumpHref: '#sec-sinc-l1-l2',
      jumpLabel: 'Leggi la dimostrazione grafica di Mangione ↓',
      tip: '<strong>Domanda classica dell’orale:</strong> "Un segnale di energia finita ($\\in \\Ltwo$) è sempre assolutamente integrabile ($\\in \\Lone$)?" <strong>NO!</strong> Controesempio immediato: <strong>$\\sinc(t)$</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Traduciamo $\\mathcal{L}^1(E)$ e $\\mathcal{L}^2(E)$ in italiano semplice',
          text: 'Non lasciarti intimorire dalle lettere calligrafiche! Fissato un insieme $E$ (di solito $E = \\R$), dire che una funzione $s(t)$ appartiene allo spazio $\\mathcal{L}^p(E)$ significa semplicemente che l’integrale di $|s(t)|^p$ su $E$ è un numero finito. In particolare: $s(t) \\in \\Lone(\\R)$ significa che l’area del valore assoluto $|s(t)|$ è finita (funzione <strong>sommabile</strong>); $s(t) \\in \\Ltwo(\\R)$ significa che l’area del quadrato $|s(t)|^2$ è finita — cioè <strong>$\\Ltwo(\\R)$ è esattamente la casa di tutti i segnali ad energia finita</strong>!',
          speak: 'Quando sui libri incontri i simboli elle uno ed elle due, non farti spaventare dal linguaggio formale e traduci subito in italiano semplicissimo. Una funzione s di t sta in elle uno se l’area del suo valore assoluto è un numero finito, cioè se è sommabile. Sta invece in elle due se l’area del suo modulo al quadrato è finita: in pratica, elle due non è altro che l’insieme di tutti i segnali ad energia finita!',
          formula: {
            tex: 's(t) \\in \\Lone(\\R) \\iff \\int_{-\\infty}^{+\\infty} |s(t)|\\dd t < \\infty \\qquad\\Big|\\qquad s(t) \\in \\Ltwo(\\R) \\iff \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t < \\infty',
            meaning: 'Attenzione: su tutta la retta $\\R$, nessuno dei due spazi è contenuto nell’altro!'
          }
        },
        {
          phase: 1,
          label: '2 · Dimostrazione grafica (Mangione): perché $\\sinc(t) \\notin \\Lone(\\R)$',
          text: 'Guardiamo la metà sinistra della lavagna: abbiamo il valore assoluto $|\\sinc(t)| = \\frac{|\\sin(\\pi t)|}{\\pi |t|}$. Su ogni intervallo $[n, n+1]$ (con $n \\ge 1$), al punto medio $t = n + \\frac{1}{2}$ il seno vale $\\pm 1$, quindi il picco della gobba è alto $\\frac{1}{\\pi(n+1/2)}$. Se dentro ogni gobba inscriviamo un <strong>triangolo</strong> di base $1$ e altezza $\\frac{1}{\\pi(n+1/2)}$, la sua area è $\\frac{1}{2\\pi(n+1/2)}$. Sommando tutti questi triangoli otteniamo una serie che si comporta come la <strong>serie armonica $\\sum_{n=1}^{\\infty} \\frac{1}{n} = +\\infty$</strong>!',
          speak: 'Ora dimostriamo il controesempio più famoso del capitolo, spiegato con il metodo grafico dell’esercitazione di Mangione: perché il seno cardinale sinc di t non sta in elle uno, ma sta in elle due? Guarda la metà sinistra con la curva rossa del modulo di sinc di t. In ogni intervallo tra n ed n più uno c’è una gobba alta circa uno diviso pi greco n. Se dentro ogni gobba disegni un triangolino di base uno, la sua area scende lentamente come uno diviso n. Sommando tutte le aree dei triangoli ottieni la serie armonica, che diverge all’infinito! Siccome la curva sta sopra i triangoli, anche l’area di modulo di sinc di t è infinita: quindi sinc di t non appartiene ad elle uno.',
          formula: {
            tex: '\\int_{0}^{+\\infty} |\\sinc(t)|\\dd t \\;\\ge\\; \\sum_{n=1}^{\\infty} \\frac{1}{2\\pi\\left(n + \\frac{1}{2}\\right)} = +\\infty \\;\\Longrightarrow\\; \\sinc(t) \\notin \\Lone(\\R)',
            meaning: 'Anche se $\\sinc(t)$ tende a zero, le sue code $1/t$ scendono troppo piano perché l’area assoluta sia finita!'
          }
        },
        {
          phase: 2,
          label: '3 · Ma elevando al quadrato: perché $\\sinc(t) \\in \\Ltwo(\\R)$!',
          text: 'Adesso guarda la metà destra in verde: eleviamo al quadrato, ottenendo $|\\sinc(t)|^2 = \\frac{\\sin^2(\\pi t)}{\\pi^2 t^2}$. Su $[0, 1]$ sta sotto il rettangolo alto $1$. Su ogni intervallo $[n, n+1]$ ($n \\ge 1$), siccome $\\sin^2(\\pi t) \\le 1$ e $t \\ge n$, tutta la gobba sta <strong>sotto il rettangolo</strong> di base $1$ e altezza $\\frac{1}{\\pi^2 n^2}$! Sommando le aree di tutti i rettangoli (moltiplicati per $2$ per parità) compare la serie $\\sum_{n=1}^{\\infty}\\frac{1}{n^2} = \\frac{\\pi^2}{6} < \\infty$, che converge velocemente! Quindi <strong>$\\sinc(t) \\in \\Ltwo(\\R)$</strong> (e il suo integrale esatto vale $1$)!',
          speak: 'Guarda invece la magia sulla metà destra quando eleviamo al quadrato! Un numero piccolo come un decimo, elevato al quadrato, crolla a un centesimo. Su ogni intervallo da n ad n più uno, sinc al quadrato rimane tutto schiacciato sotto un rettangolo di altezza uno diviso pi greco quadro n quadro. E stavolta la somma dei rettangoli contiene la serie di uno su n al quadrato, che converge a un numero finito! Dunque sinc di t ha energia finita, cioè sta in elle due, e con Parseval scopriremo che la sua energia vale esattamente uno!',
          formula: {
            tex: '\\int_{-\\infty}^{+\\infty} |\\sinc(t)|^2\\dd t \\;\\le\\; 2\\left(1 + \\frac{1}{\\pi^2}\\sum_{n=1}^{\\infty}\\frac{1}{n^2}\\right) < \\infty \\;\\Longrightarrow\\; \\sinc(t) \\in \\Ltwo(\\R)',
            meaning: 'Ricorda anche l’esempio opposto su $(0,1)$: $f(t) = t^{-1/2}\\Pi(t - 0.5)$ sta in $\\Lone$, ma il suo quadrato $1/t$ esplode quindi $\\notin \\Ltwo$!'
          }
        }
      ],
      draw: drawStep9
    },
    {
      id: 'teoremi-l2',
      topic: '1.4 · Teoremi d’Orale 1 e 2 (ogni passaggio!)',
      title: 'Dimostrazioni complete: Chiusura di $\\mathcal{L}^2(E)$ e Schwarz Integrale',
      analogy: 'Due garanzie fondamentali: sommando o moltiplicando due segnali di energia finita non rompi mai la matematica!',
      canvasTag: 'Chiusura di L² + Limite di Schwarz',
      jumpHref: '#sec-spazi-lp',
      jumpLabel: 'Leggi le dimostrazioni complete riga per riga ↓',
      tip: '<strong>Per l’orale non saltare MAI questi due dettagli:</strong> nel Teorema 1 mostra anche $\\alpha f_1(x) \\in \\Ltwo$; nel Teorema 2 cita subito il <strong>caso banale</strong> ($f(x)=0$ o $g(x)=0$ q.o.) prima di dividere per le radici!',
      beats: [
        {
          phase: 0,
          label: '1 · Teorema 1 (Enunciato e occhio alla notazione!)',
          text: '<strong>Teorema 1:</strong> se due funzioni $f_1(x)$ e $f_2(x)$ appartengono a $\\mathcal{L}^2(E)$ (hanno energia finita), allora anche la loro somma $f_1(x) + f_2(x)$ appartiene a $\\mathcal{L}^2(E)$. <em>Occhio alla notazione:</em> nei PDF d’esame spesso qui scrivono $|f_1 - f_2|^2$ togliendo $(x)$ per fretta — ma noi qui scriviamo sempre esplicitamente $f_1(x)$ e $f_2(x)$ in ogni riga, così sai esattamente cosa stai moltiplicando!',
          speak: 'Eccoci ai primi due teoremi che il professore chiede spessissimo all’orale, e qui faremo ogni singolo passaggio senza togliere mai la x dalle funzioni! Partiamo dal Teorema uno: se f uno di x ed f due di x stanno entrambe in elle due di E, allora anche la loro somma f uno di x più f due di x sta ancora in elle due di E. Ricorda che se leggi gli appunti stampati spesso sparisce la x per pigrizia, ma qui la teniamo scritta sempre così non perdi mai il filo.'
        },
        {
          phase: 0,
          label: '2 · Teorema 1 (Passo 1): il trucco di $|f_1(x) - f_2(x)|^2 \\ge 0$',
          text: 'Fissiamo un generico punto $x \\in E$. Poiché il modulo al quadrato di qualunque numero complesso è sempre $\\ge 0$, partiamo da $0 \\le |f_1(x) - f_2(x)|^2$. Ricordando che $|w|^2 = w\\cdot w^*$ e che $(z_1 - z_2)^* = z_1^* - z_2^*$, sviluppiamo il prodotto termine a termine: otteniamo $|f_1(x)|^2 + |f_2(x)|^2 - \\big(f_1(x)f_2^*(x) + f_2(x)f_1^*(x)\\big) \\ge 0$. Spostando la parentesi col segno meno a sinistra, ricaviamo la disuguaglianza chiave!',
          speak: 'Come inizia la dimostrazione? Da una cosa completamente ovvia: fissato un punto x, il modulo al quadrato della differenza tra f uno di x ed f due di x è sempre maggiore o uguale a zero. Sviluppiamolo usando i numeri complessi: il modulo al quadrato è il numero moltiplicato per il suo coniugato. Facendo tutti e quattro i prodotti esce modulo di f uno di x al quadrato, più modulo di f due di x al quadrato, meno la parentesi con i due termini misti f uno per f due coniugato più f due per f uno coniugato. Portando questa parentesi a sinistra abbiamo subito la disuguaglianza chiave!',
          formula: {
            tex: '0 \\le |f_1(x) - f_2(x)|^2 = |f_1(x)|^2 + |f_2(x)|^2 - \\big(f_1(x)f_2^*(x) + f_2(x)f_1^*(x)\\big) \\implies f_1(x)f_2^*(x) + f_2(x)f_1^*(x) \\le |f_1(x)|^2 + |f_2(x)|^2',
            meaning: 'Questa riga serve proprio a liberarci dei prodotti incrociati tra $f_1(x)$ e $f_2(x)$!'
          }
        },
        {
          phase: 1,
          label: '3 · Teorema 1 (Passi 2–4): il "soffitto" $2(|f_1(x)|^2 + |f_2(x)|^2)$ e gli scalari',
          text: 'Adesso sviluppiamo $|f_1(x) + f_2(x)|^2 = |f_1(x)|^2 + |f_2(x)|^2 + \\big(f_1(x)f_2^*(x) + f_2(x)f_1^*(x)\\big)$. Sostituendo ai termini misti la maggiorazione appena trovata, otteniamo $|f_1(x) + f_2(x)|^2 \\le 2\\big(|f_1(x)|^2 + |f_2(x)|^2\\big)$ — il soffitto giallo sul grafico! Integrando su $E$, i due integrali a destra sono finiti per ipotesi, quindi anche l’integrale della somma è finito! E per uno scalare $\\alpha \\in \\C$, $|\\alpha f_1(x)|^2 = |\\alpha|^2|f_1(x)|^2$ ha integrale $|\\alpha|^2\\int_E |f_1(x)|^2\\dd x < \\infty$. Dunque $\\mathcal{L}^2(E)$ è uno <strong>spazio vettoriale</strong>!',
          speak: 'Ora fai la stessa espansione ma con il segno più: modulo di f uno di x più f due di x al quadrato. Compaiono gli stessi identici termini misti, ma col segno più! Li sostituiamo con il limite superiore trovato al passo uno, e otteniamo che il quadrato della somma sta sempre schiacciato sotto il soffitto giallo, cioè due volte modulo di f uno di x al quadrato più modulo di f due di x al quadrato. Integriamo entrambi i lati su E: a destra abbiamo due numeri finiti per ipotesi, quindi anche la somma ha energia finita! E se moltiplichi f uno di x per una costante alfa, il modulo quadro di alfa esce dall’integrale e resta finito. Teorema uno dimostrato al cento per cento!',
          formula: {
            tex: '\\int_E |f_1(x) + f_2(x)|^2\\dd x \\le 2\\int_E |f_1(x)|^2\\dd x + 2\\int_E |f_2(x)|^2\\dd x < \\infty',
            meaning: 'Combinando somma e prodotto per scalare: $\\alpha f_1(x) + \\beta f_2(x) \\in \\mathcal{L}^2(E)$ per ogni $\\alpha, \\beta \\in \\C$!'
          }
        },
        {
          phase: 2,
          label: '4 · Teorema 2 (Schwarz Integrale): Enunciato, caso banale e $ab \\le \\frac{a^2}{2} + \\frac{b^2}{2}$',
          text: 'Passiamo al <strong>Teorema 2 (Disuguaglianza di Schwarz in $\\mathcal{L}^2(E)$)</strong>: se $f(x), g(x) \\in \\mathcal{L}^2(E)$, allora il prodotto $f(x)g(x)$ è sommabile e $\\int_E |f(x)g(x)|\\dd x \\le \\left(\\int_E |f(x)|^2\\dd x\\right)^{1/2}\\left(\\int_E |g(x)|^2\\dd x\\right)^{1/2}$. Per dimostrarla: <strong>prima cita il caso banale</strong> (se $f(x)=0$ o $g(x)=0$ q.o., viene $0 \\le 0$, vero subito!). Altrimenti usiamo la premessa elementare per due reali $a, b \\ge 0$: da $(a - b)^2 \\ge 0$ segue $a^2 - 2ab + b^2 \\ge 0$, cioè $ab \\le \\frac{a^2}{2} + \\frac{b^2}{2}$.',
          speak: 'Adesso dimostriamo il Teorema due: la Disuguaglianza di Schwarz integrale. Dice che se f di x e g di x stanno in elle due, allora l’integrale del valore assoluto del loro prodotto è sempre minore o uguale al prodotto delle radici delle loro energie. Prima mossa da non dimenticare mai all’orale: controlla il caso banale! Se almeno una tra f di x e g di x è nulla quasi ovunque, entrambi i lati fanno zero e zero minore o uguale a zero è subito vera. Ora supponiamo che nessuna delle due sia nulla, e partiamo dalla semplicissima disuguaglianza algebrica per due numeri reali a e b: a meno b al quadrato maggiore o uguale a zero, da cui a per b è minore o uguale di a quadro mezzi più b quadro mezzi.',
          formula: {
            tex: '(a - b)^2 \\ge 0 \\;\\Longrightarrow\\; 2ab \\le a^2 + b^2 \\;\\Longrightarrow\\; ab \\le \\frac{a^2}{2} + \\frac{b^2}{2}',
            meaning: 'Questa disuguaglianza vale per qualunque coppia di numeri reali $a, b \\ge 0$.'
          }
        },
        {
          phase: 2,
          label: '5 · Teorema 2: la scelta furba di $a$ e $b$ (e perché usiamo $\\nu$ al denominatore!)',
          text: 'Adesso facciamo la mossa geniale: scegliamo $a = \\frac{|f(x)|}{(\\int_E |f(\\nu)|^2\\dd\\nu)^{1/2}}$ e $b = \\frac{|g(x)|}{(\\int_E |g(\\nu)|^2\\dd\\nu)^{1/2}}$. Perché i denominatori esistono e non sono zero? Perché $f(x), g(x) \\in \\mathcal{L}^2(E)$ e abbiamo escluso il caso nullo! E <strong>perché abbiamo cambiato lettera da $x$ a $\\nu$ al denominatore?</strong> Perché l’integrale definito è già un <strong>numero costante</strong> che non dipende da $x$ — cambiare il nome della variabile muta non cambia quel numero, e ci ricorda che al prossimo passo il denominatore esce fuori dall’integrale in $\\dd x$!',
          speak: 'Ecco il colpo di genio della dimostrazione: scegliamo come numero a il modulo di f di x diviso la radice dell’integrale di modulo di f di ni al quadrato in d ni, e allo stesso modo b per la funzione g di x. Fermiamoci un secondo su quella lettera greca ni al denominatore: perché abbiamo usato ni invece di x? Perché l’integrale definito è già un numero fisso, una costante! Cambiare il nome della variabile di integrazione da x a ni non cambia il valore dell’integrale, ma ci evita di confonderla con la x del numeratore quando tra un secondo integreremo tutto rispetto a x!',
          formula: {
            tex: 'a = \\frac{|f(x)|}{\\left(\\int_E |f(\\nu)|^2\\dd\\nu\\right)^{1/2}}, \\qquad b = \\frac{|g(x)|}{\\left(\\int_E |g(\\nu)|^2\\dd\\nu\\right)^{1/2}}',
            meaning: 'Sostituendo $a$ e $b$ in $ab \\le \\frac{a^2}{2} + \\frac{b^2}{2}$ otteniamo subito il prodotto $|f(x)g(x)|$ a sinistra!'
          }
        },
        {
          phase: 2,
          label: '6 · Teorema 2: integrazione, semplificazione $\\frac{1}{2} + \\frac{1}{2} = 1$ e chiusura!',
          text: 'Sostituendo $a$ e $b$ in $ab \\le \\frac{a^2}{2} + \\frac{b^2}{2}$ e integrando tutto rispetto a $x$ sull’insieme $E$, portiamo fuori i denominatori costanti. A destra compare $\\frac{\\int_E |f(x)|^2\\dd x}{2\\int_E |f(\\nu)|^2\\dd\\nu} + \\frac{\\int_E |g(x)|^2\\dd x}{2\\int_E |g(\\nu)|^2\\dd\\nu}$: numeratore e denominatore sono <strong>lo stesso identico numero</strong>, quindi si semplificano e rimane $\\frac{1}{2} + \\frac{1}{2} = 1$! Moltiplicando entrambi i lati per il denominatore positivo di sinistra, abbiamo dimostrato Schwarz!',
          speak: 'Adesso sostituiamo a e b nella disuguaglianza e integriamo entrambi i membri rispetto a x sull’insieme E, portando fuori i denominatori perché sono costanti. Guarda cosa succede a destra: sopra hai l’integrale di modulo di f di x al quadrato, sotto hai due volte lo stesso identico numero scritto con la variabile muta ni! Si semplificano a vicenda e resta un mezzo. Lo stesso identico taglio avviene per g, dando un altro mezzo. Un mezzo più un mezzo fa esattamente uno! Ora moltiplica entrambi i lati per le due radici del denominatore di sinistra, ed ecco davanti ai tuoi occhi la Disuguaglianza di Schwarz dimostrata fino all’ultimo segno!',
          formula: {
            tex: '\\frac{\\int_E |f(x)g(x)|\\dd x}{\\left(\\int_E |f(\\nu)|^2\\dd\\nu\\right)^{1/2}\\left(\\int_E |g(\\nu)|^2\\dd\\nu\\right)^{1/2}} \\le \\frac{1}{2} + \\frac{1}{2} = 1 \\implies \\int_E |f(x)g(x)|\\dd x \\le \\|f\\|_2\\,\\|g\\|_2',
            meaning: 'Questa disuguaglianza garantisce che il prodotto scalare $\\int_{-\\infty}^{+\\infty} f(t)g^*(t)\\dd t$ tra due segnali di $\\Ltwo$ esiste sempre finito!'
          }
        }
      ],
      draw: drawStep10
    },
    {
      id: 'scala-spazi-banach',
      topic: '1.5 · La scala degli spazi matematici',
      title: 'Da Spazio Metrico a Spazio di Banach (e i trapezi di Garbo)',
      analogy: 'Come arredare una stanza un pezzo alla volta: prima un righello, poi la somma, poi la lunghezza, poi tappiamo ogni buco!',
      canvasTag: 'Scala degli Spazi + Esempio 1.2 Garbo',
      jumpHref: '#sec-hilbert',
      jumpLabel: 'Esplora la scala completa e il Laboratorio 4 ↓',
      tip: '<strong>Frase perfetta per l’orale:</strong> "Uno Spazio di Banach è uno spazio normato <strong>completo</strong>, cioè senza buchi: ogni successione di Cauchy converge a un elemento che appartiene ancora allo spazio."',
      beats: [
        {
          phase: 0,
          label: '1 · Gradino 1 (Spazio Metrico): dare solo un righello $d(x, y)$',
          text: 'Per non confondere tutte le definizioni del Capitolo 1, vedile come una <strong>scala a 5 gradini</strong> dove ogni gradino aggiunge uno strumento nuovo. Al <strong>Gradino 1 (Spazio Metrico)</strong> abbiamo un insieme qualsiasi $A$ con una sola funzione <strong>distanza $d(x, y) \\ge 0$</strong> che rispetta 3 regole ovvie: simmetria ($d(x,y)=d(y,x)$), identità ($d(x,y)=0 \\iff x=y$) e disuguaglianza triangolare ($d(x,y) \\le d(x,z) + d(z,y)$: andare dritti è sempre più breve che passare per un terzo punto $z$).',
          speak: 'Spesso i nomi spazio metrico, normato, di Banach e di Hilbert sembrano parole difficili e slegate tra loro, ma in realtà formano una semplicissima scala a cinque gradini: a ogni gradino aggiungi uno strumento in più! Partiamo dal gradino uno: lo spazio metrico. Qui hai solo un righello per misurare la distanza d tra due elementi x e y. Le sue tre regole sono di puro buon senso: la distanza da x a y è uguale a quella da y a x; la distanza è zero solo se sono lo stesso elemento; e andare dritti da x a y è sempre più corto che deviare passando per un terzo punto z.'
        },
        {
          phase: 0,
          label: '2 · Gradini 2 e 3: Spazio Vettoriale e Spazio Normato',
          text: 'Al <strong>Gradino 2 (Spazio Vettoriale su $\\C$)</strong> aggiungiamo le due operazioni algebriche: saper <strong>sommare</strong> due elementi ($x + y$) e saperli <strong>moltiplicare per uno scalare</strong> ($\\lambda x$). Al <strong>Gradino 3 (Spazio Normato)</strong> aggiungiamo un righello ancora migliore: la <strong>norma $\\|x\\|$</strong>, cioè la "lunghezza" di ogni singolo vettore ($\\|x\\| \\ge 0$, $\\|\\lambda x\\| = |\\lambda|\\|x\\|$, $\\|x+y\\| \\le \\|x\\|+\\|y\\|$). Nota che ogni spazio normato è automaticamente metrico, perché basta definire la distanza come $d(x, y) = \\|x - y\\|$!',
          speak: 'Saliamo al gradino due: lo spazio vettoriale, dove oltre a essere un insieme sappiamo sommare gli elementi e moltiplicarli per numeri reali o complessi. Qui impari anche i concetti di base e dimensione, ricordando che lo spazio dei segnali elle due ha dimensione infinita! Saliamo al gradino tre: lo spazio normato, dove ogni elemento ha una sua lunghezza chiamata norma, indicata con le doppie barrette. Se hai la norma, hai subito gratis anche la distanza: basta misurare la lunghezza della differenza tra x e y!',
          formula: {
            tex: '\\text{Metrico } (d) \\;\\longrightarrow\\; \\text{Vettoriale } (+, \\lambda\\cdot) \\;\\longrightarrow\\; \\text{Normato } (\\|x\\|,\\; d(x,y)=\\|x-y\\|)',
            meaning: 'Nel nostro spazio dei segnali $\\Ltwo(\\R)$, la norma è semplicemente la radice dell’energia: $\\|s\\| = \\sqrt{E_s}$!'
          }
        },
        {
          phase: 1,
          label: '3 · Gradino 4 (Spazio di Banach): successioni di Cauchy e Completezza',
          text: 'Che cos’è una <strong>successione di Cauchy</strong> $\\{x_n\\}_{n=1}^{\\infty}$? È una sequenza di elementi che si avvicinano sempre di più <em>tra di loro</em> ($d(x_p, x_q) < \\varepsilon$ per indici $p, q$ grandi). Uno spazio si dice <strong>completo</strong> se non ha "buchi": cioè ogni successione di Cauchy converge a un limite che vive <strong>ancora dentro lo spazio</strong>! (Esempio: i razionali $\\mathbb{Q}$ hanno buchi perché puoi avvicinarti a $\\sqrt{2}$ senza mai raggiungerlo in $\\mathbb{Q}$; i reali $\\R$ sono completi!). Uno spazio <strong>normato e completo</strong> si chiama <strong>Spazio di Banach</strong>!',
          speak: 'Eccoci al gradino quattro: lo Spazio di Banach, che significa semplicemente spazio normato e completo. Ma cosa vuol dire completo? Immagina una fila di elementi x uno, x due, x tre che si schiacciano sempre di più l’uno contro l’altro: questa si chiama successione di Cauchy. Lo spazio è completo se non ha buchi, cioè se il punto verso cui corre la successione esiste ancora dentro quello spazio! Per esempio i numeri razionali non sono completi perché manca radice di due; i numeri reali invece sono completi. Tutti gli spazi elle p, incluso il nostro elle due, sono spazi di Banach!',
          formula: {
            tex: '\\text{Spazio di Banach} \\;=\\; \\text{Spazio Normato} + \\text{Completo} \\quad (\\text{es. } \\Lone(\\R),\\; \\Ltwo(\\R))',
            meaning: 'Se uno spazio è completo, quando fai un limite di segnali non rischi mai di "cadere fuori" dallo spazio!'
          }
        },
        {
          phase: 2,
          label: '4 · Esempio 1.2 di Garbo: i trapezi continui che "bucano" lo spazio $\\mathcal{C}$!',
          text: 'Guarda l’animazione sulla lavagna! Prendiamo lo spazio $\\mathcal{C}$ delle funzioni <strong>continue</strong> con distanza integrale $d(f_1, f_2) = \\int_{-\\infty}^{+\\infty} |f_1(x) - f_2(x)|\\dd x$, e consideriamo i trapezi continui $f_n(x)$ di Garbo (in verde): valgono $1$ per $|x| < 1 - \\frac{1}{n}$ e scendono linearmente a $0$ su $[1 - \\frac{1}{n}, 1]$. La differenza rispetto al rettangolo $\\Pi(x/2)$ (in giallo) sono solo due triangolini di area $\\frac{1}{2n}$ ciascuno, quindi $d(f_n, \\Pi(x/2)) = \\frac{1}{2n} + \\frac{1}{2n} = \\frac{1}{n} \\to 0$! Ma il rettangolo limite è <strong>discontinuo</strong> ($\\notin \\mathcal{C}$): dunque $\\mathcal{C}$ NON è completo!',
          speak: 'Guarda ora l’animazione dell’esempio uno punto due di Garbo, un vero gioiello da raccontare all’orale! Prendi lo spazio delle funzioni continue con distanza uguale all’area tra due grafici. Ogni trapezio verde f con n di x è una funzione perfettamente continua, senza alcun salto. Man mano che n cresce, i suoi due lati obliqui diventano sempre più dritti: l’area mancante rispetto al rettangolo giallo pi greco di x mezzi è fatta solo da due triangolini agli angoli, la cui somma fa esattamente uno su n, che va a zero! Quindi è una successione di Cauchy, ma il suo limite è un rettangolo con due gradini verticali, che è discontinuo ed esce fuori dallo spazio delle funzioni continue! Ecco perché in Teoria dei Segnali lavoriamo in elle due e non nello spazio delle sole funzioni continue!',
          formula: {
            tex: 'd\\!\\left(f_n,\\; \\Pi\\!\\left(\\frac{x}{2}\\right)\\right) = \\frac{1}{2n} + \\frac{1}{2n} = \\frac{1}{n} \\xrightarrow{n\\to\\infty} 0, \\qquad \\text{ma } \\Pi\\!\\left(\\frac{x}{2}\\right) \\notin \\mathcal{C}',
            meaning: 'In $\\mathcal{L}^1(\\R)$ e in $\\mathcal{L}^2(\\R)$, invece, il rettangolo sta dentro lo spazio: nessun buco!'
          }
        }
      ],
      draw: drawStep11
    },
    {
      id: 'spazio-hilbert',
      topic: '1.5b · Cima della scala + Teorema 3',
      title: 'Prodotto Scalare, Spazio di Hilbert e Teorema 3 (Schwarz Vettoriale)',
      analogy: 'Il prodotto scalare è il goniometro che mancava: ora i segnali hanno lunghezza, angolo e ortogonalità proprio come le frecce 2D!',
      canvasTag: 'Frecce, Ortogonalità e Schwarz',
      jumpHref: '#sec-hermitiane',
      jumpLabel: 'Approfondisci Forme Hermitiane e Teorema 3 ↓',
      tip: '<strong>Attento all’assioma (c) del Prof. Garbo:</strong> il prodotto scalare è <strong>lineare a sinistra</strong> ($\\inner{\\lambda \\mathbf{x}}{\\mathbf{y}} = \\lambda\\inner{\\mathbf{x}}{\\mathbf{y}}$) ma <strong>ANTILINEARE a destra</strong> ($\\inner{\\mathbf{x}}{\\lambda \\mathbf{y}} = \\lambda^*\\inner{\\mathbf{x}}{\\mathbf{y}}$)!',
      beats: [
        {
          phase: 0,
          label: '1 · Gradino 5 (Spazio di Hilbert): i 4 assiomi del Prodotto Scalare',
          text: 'Siamo arrivati in cima alla scala: lo <strong>Spazio di Hilbert</strong>! È uno spazio vettoriale complesso dotato di <strong>prodotto scalare $\\inner{\\mathbf{x}}{\\mathbf{y}} \\in \\C$</strong> che sia anche <strong>completo</strong>. I 4 assiomi del prodotto scalare sono: (a) simmetria hermitiana $\\inner{\\mathbf{x}}{\\mathbf{y}} = \\inner{\\mathbf{y}}{\\mathbf{x}}^*$; (b) positività $\\inner{\\mathbf{x}}{\\mathbf{x}} \\ge 0$ (e $=0 \\iff \\mathbf{x}=\\mathbf{o}$); (c) linearità a sinistra e antilinearità a destra; (d) additività. Nel nostro spazio $\\Ltwo(\\R)$, il prodotto scalare è $\\inner{s_1}{s_2} = \\int_{-\\infty}^{+\\infty} s_1(t)\\,s_2^*(t)\\dd t$!',
          speak: 'Eccoci finalmente sul quinto e ultimo gradino della nostra scala: lo Spazio di Hilbert! È uno spazio vettoriale dotato di prodotto scalare che sia anche completo. Il prodotto scalare tra due vettori x e y rispetta quattro regole semplicissime: prima, se scambi l’ordine prendi il complesso coniugato; seconda, il prodotto di un vettore con se stesso è sempre reale positivo o nullo; terza, le costanti escono normali dal primo posto a sinistra ma escono coniugate dal secondo posto a destra; quarta, è additivo rispetto alla somma. Nel nostro spazio elle due, il prodotto scalare tra due segnali è l’integrale da meno infinito a più infinito di s uno di t per s due coniugato di t! Nota perché dentro le parentesi angolari non scriviamo la t: perché la t è stata integrata via, lasciando un singolo numero!',
          formula: {
            tex: '\\inner{s_1}{s_2} = \\int_{-\\infty}^{+\\infty} s_1(t)\\,s_2^*(t)\\dd t \\qquad\\Big|\\qquad \\inner{\\lambda s_1}{s_2} = \\lambda\\inner{s_1}{s_2}, \\quad \\inner{s_1}{\\lambda s_2} = \\lambda^*\\inner{s_1}{s_2}',
            meaning: 'Il coniugato su $s_2^*(t)$ garantisce che $\\inner{s}{s} = \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t \\ge 0$ sia sempre reale positivo!'
          }
        },
        {
          phase: 1,
          label: '2 · Norma indotta, Ortogonalità ($90^\\circ$) e Ortonormalità',
          text: 'Dal prodotto scalare nasce subito la <strong>norma indotta</strong> $\\|\\mathbf{x}\\| = \\sqrt{\\inner{\\mathbf{x}}{\\mathbf{x}}}$ (per un segnale in $\\Ltwo$, è la radice dell’energia $\\sqrt{E}$!). E quando $\\inner{\\mathbf{x}_1}{\\mathbf{x}_2} = 0$, diciamo che i due vettori (o segnali) sono <strong>ortogonali</strong> ($\\mathbf{x}_1 \\perp \\mathbf{x}_2$), come le due frecce a $90^\\circ$ sulla lavagna! Se oltre a essere ortogonali hanno anche norma unitaria ($\\|\\mathbf{x}_1\\| = \\|\\mathbf{x}_2\\| = 1$), si dicono <strong>ortonormali</strong>.',
          speak: 'Una volta che hai il prodotto scalare, ottieni gratis due concetti potentissimi: la lunghezza, detta norma indotta, uguale alla radice del prodotto scalare del vettore con se stesso; e l’ortogonalità! Due segnali si dicono ortogonali quando il loro prodotto scalare è zero, esattamente come due frecce a novanta gradi sul grafico. Se inoltre hanno entrambi lunghezza uno, si chiamano ortonormali. Nel Capitolo due costruiremo intere basi ortonormali di segnali!',
          formula: {
            tex: '\\|\\mathbf{x}\\| = \\sqrt{\\inner{\\mathbf{x}}{\\mathbf{x}}}, \\qquad \\mathbf{x}_1 \\perp \\mathbf{x}_2 \\iff \\inner{\\mathbf{x}_1}{\\mathbf{x}_2} = 0',
            meaning: 'Attenzione al dettaglio da 30 all’orale: in $\\Ltwo(\\R)$ dobbiamo identificare funzioni uguali quasi ovunque affinché $\\|s\\|=0 \\iff s=0$!'
          }
        },
        {
          phase: 2,
          label: '3 · Teorema 3 (Orale · Parte 1): costruire la forma hermitiana $2 \\times 2$',
          text: 'Dimostriamo ora il <strong>Teorema 3 (Disuguaglianza di Schwarz per il Prodotto Scalare)</strong>: $|\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\le \\|\\mathbf{x}_1\\|\\cdot\\|\\mathbf{x}_2\\|$ col metodo esatto di Garbo! Prendiamo due numeri complessi arbitrari $k_1, k_2 \\in \\C$ e partiamo dall’assioma di positività: $0 \\le \\inner{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}$. Espandiamo prima il lato sinistro (lineare: escono $k_1, k_2$) e poi il lato destro (antilineare: escono $k_1^*, k_2^*$)!',
          speak: 'Chiudiamo la teoria del primo capitolo con il terzo teorema d’orale: la Disuguaglianza di Schwarz generale per il prodotto scalare, dimostrata col metodo elegante del professor Garbo tramite le forme hermitiane. Scegli due numeri complessi qualsiasi k uno e k due, e costruisci la combinazione lineare k uno x uno più k due x due. Per l’assioma di positività, il prodotto scalare di questo vettore con se stesso è sempre maggiore o uguale a zero. Ora espandiamo tutto senza saltare passaggi: dal primo posto a sinistra escono k uno e k due normali; dal secondo posto a destra, per l’antilinearità, escono k uno coniugato e k due coniugato!',
          formula: {
            tex: '0 \\le \\inner{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2} = \\inner{\\mathbf{x}_1}{\\mathbf{x}_1}k_1 k_1^* + \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}k_1 k_2^* + \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^* k_1^* k_2 + \\inner{\\mathbf{x}_2}{\\mathbf{x}_2}k_2 k_2^*',
            meaning: 'Nel terzo termine abbiamo sostituito $\\inner{\\mathbf{x}_2}{\\mathbf{x}_1} = \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^*$ grazie alla simmetria hermitiana (a)!'
          }
        },
        {
          phase: 2,
          label: '4 · Teorema 3 (Parte 2): determinante $\\ge 0$ e disuguaglianza triangolare!',
          text: 'Guarda l’espressione appena ottenuta: è una <strong>forma hermitiana $2 \\times 2$</strong> nelle variabili $(k_1, k_2)$ sempre $\\ge 0$ (semidefinita positiva!), con matrice $A = \\begin{bmatrix} \\inner{\\mathbf{x}_1}{\\mathbf{x}_1} & \\inner{\\mathbf{x}_1}{\\mathbf{x}_2} \\\\ \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^* & \\inner{\\mathbf{x}_2}{\\mathbf{x}_2} \\end{bmatrix}$. Ma una matrice hermitiana semidefinita positiva ha tutti gli autovalori $\\ge 0$, quindi <strong>$\\det(A) \\ge 0$</strong>! Calcolando $\\det(A) = \\inner{\\mathbf{x}_1}{\\mathbf{x}_1}\\inner{\\mathbf{x}_2}{\\mathbf{x}_2} - |\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}|^2 \\ge 0$, spostando il termine negativo a destra ed estraendo la radice, otteniamo esattamente Schwarz! (E da Schwarz segue subito anche la disuguaglianza triangolare $\\|\\mathbf{x}_1+\\mathbf{x}_2\\| \\le \\|\\mathbf{x}_1\\|+\\|\\mathbf{x}_2\\|$!)',
          speak: 'Guarda la formula che abbiamo ottenuto: è esattamente una forma hermitiana due per due nelle variabili k uno e k due, e siccome vale sempre maggiore o uguale a zero, è semidefinita positiva! Ma noi sappiamo una proprietà d’oro delle matrici hermitiane semidefinite positive: il loro determinante è sempre maggiore o uguale a zero! Calcoliamo il determinante due per due: prodotto della diagonale principale meno il prodotto dell’altra diagonale, che è il prodotto scalare per il suo coniugato, cioè il suo modulo al quadrato! Spostando il modulo al quadrato a destra e facendo la radice quadrata di tutto, otteniamo esattamente la Disuguaglianza di Schwarz! Dimostrazione finita!',
          formula: {
            tex: '\\det\\begin{bmatrix} \\|\\mathbf{x}_1\\|^2 & \\inner{\\mathbf{x}_1}{\\mathbf{x}_2} \\\\ \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^* & \\|\\mathbf{x}_2\\|^2 \\end{bmatrix} = \\|\\mathbf{x}_1\\|^2\\|\\mathbf{x}_2\\|^2 - |\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}|^2 \\ge 0 \\implies |\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\le \\|\\mathbf{x}_1\\|\\cdot\\|\\mathbf{x}_2\\|',
            meaning: 'Vale l’uguaglianza se e solo se uno dei due vettori è nullo oppure sono proporzionali ($\\mathbf{x}_1 = k\\,\\mathbf{x}_2$).'
          }
        }
      ],
      draw: drawStep12
    },
    {
      id: 'riepilogo-finale',
      topic: '1.7 · Mappa finale del Capitolo 1',
      title: 'Riepilogo completo e piano d’attacco per scritto e orale',
      analogy: 'Ora hai visto ogni singolo mattone del Capitolo 1 senza saltare nulla: mettiamo tutto in ordine nello zaino!',
      canvasTag: 'Mappa mentale del Capitolo 01',
      jumpHref: '#sec-esercizi',
      jumpLabel: 'Inizia subito gli 8 Esercizi Svolti ↓',
      tip: '<strong>Come proseguire adesso:</strong> gioca con i 4 <strong>Laboratori Interattivi</strong> nella pagina, prova gli <strong>8 esercizi svolti</strong> aprendo la soluzione solo dopo aver provato su carta, e poi spunta la <strong>Checklist Orale</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Le 4 armi pratiche per lo scritto',
          text: '1) Classifica subito <strong>Energia</strong> (secchio finito, $P=0$) vs <strong>Potenza</strong> (rubinetto sempre aperto, $E=\\infty$) vs <strong>né uno né l’altro</strong> ($e^{-\\alpha|t|}$ con $\\alpha<0$). 2) Raccogli sempre il coefficiente di $t$ dentro $\\Pi\\!\\left(\\frac{t - t_0}{T}\\right)$ per leggere centro e larghezza senza trappole. 3) Spezza i grafici in tratti disgiunti e somma le energie $E_{\\text{tot}} = E_1 + E_2 + \\dots$. 4) Sfrutta sempre la parità ($2\\int_0^a$) per eliminare $|t|$!',
          speak: 'Complimenti davvero! Hai completato tutta la videolezione approfondita del primo capitolo. Mettiamo in ordine nello zaino quello che ti serve per lo scritto: prima cosa, distingui sempre energia finita, potenza finita e segnali divergenti; seconda cosa, porta sempre il rettangolo nella forma t meno t con zero tutto diviso T raccogliendo il numero davanti a t; terza cosa, spezza i grafici in pezzi disgiunti così sommi le energie senza fare doppi prodotti; quarta cosa, sfrutta la parità per togliere il valore assoluto.',
          formula: {
            tex: 'E = \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t \\qquad\\big|\\qquad \\Pi\\!\\left(\\frac{t - t_0}{T}\\right) \\qquad\\big|\\qquad E_{\\text{tot}} = E_1 + E_2',
            meaning: 'Con queste regole affronti con tranquillità l’intera Esercitazione 1 di Comitini e Mangione!'
          }
        },
        {
          phase: 1,
          label: '2 · I 4 pilastri teorici per fare un grande Orale',
          text: '1) <strong>Lebesgue</strong> partiziona l’asse $y$, $\\mu(\\{c\\}) = 0$, funzione di Dirichlet e uguaglianza <strong>quasi ovunque (q.o.)</strong>. 2) $\\sinc(t) \\in \\Ltwo(\\R)$ ma $\\sinc(t) \\notin \\Lone(\\R)$ (dimostrazione coi triangoli inscritti e rettangoli circoscritti). 3) <strong>Teoremi 1, 2 e 3</strong>: chiusura di $\\Ltwo(E)$ da $|f_1(x)-f_2(x)|^2 \\ge 0$, Schwarz integrale da $ab \\le \\frac{a^2}{2}+\\frac{b^2}{2}$ con la variabile muta $\\nu$, e Schwarz vettoriale dalla forma hermitiana $2\\times 2$. 4) <strong>Scala degli spazi</strong> fino allo Spazio di Hilbert $\\Ltwo(\\R)$ (con l’esempio 1.2 dei trapezi continui)!',
          speak: 'E per l’orale porta con te quattro pilastri solidissimi: l’integrale di Lebesgue con i punti di misura nulla e la funzione di Dirichlet; la dimostrazione grafica che sinc di t sta in elle due ma non in elle uno; i tre grandi teoremi, cioè chiusura di elle due, Schwarz integrale e Schwarz per prodotto scalare; e la scala degli spazi fino allo Spazio di Hilbert con i trapezi di Garbo. Ora sei prontissimo per fare pratica con i laboratori e gli otto esercizi svolti qui sotto, e poi passare al Capitolo due!',
          formula: {
            tex: '\\sinc(t) \\in \\Ltwo \\setminus \\Lone \\qquad\\Big|\\qquad \\inner{s_1}{s_2} = \\int_{-\\infty}^{+\\infty} s_1(t)s_2^*(t)\\dd t \\qquad\\Big|\\qquad |\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\le \\|\\mathbf{x}_1\\|\\|\\mathbf{x}_2\\|',
            meaning: 'Nel Capitolo 2 useremo proprio questo Spazio di Hilbert per trasformare i segnali in frecce con Gram, Proiezione e Gram-Schmidt!'
          }
        }
      ],
      draw: drawStep13
    }
  ];

  /* ------------------------------------------------------------------------
     2. UTILITY DI DISEGNO CANVAS 2D (Chiare, ad alto contrasto, HiDPI)
     ------------------------------------------------------------------------ */
  if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      const rad = Math.min(r || 0, w / 2, h / 2);
      this.moveTo(x + rad, y);
      this.arcTo(x + w, y, x + w, y + h, rad);
      this.arcTo(x + w, y + h, x, y + h, rad);
      this.arcTo(x, y + h, x, y, rad);
      this.arcTo(x, y, x + w, y, rad);
      this.closePath();
    };
  }

  const COL = {
    bg: '#060a14',
    grid: 'rgba(148, 163, 184, 0.11)',
    axis: 'rgba(148, 163, 184, 0.55)',
    text: '#cbd5e1',
    muted: '#94a3b8',
    bright: '#f8fafc',
    cyan: '#38bdf8',
    cyanSoft: 'rgba(56, 189, 248, 0.22)',
    emerald: '#34d399',
    emeraldSoft: 'rgba(52, 211, 153, 0.22)',
    violet: '#a78bfa',
    violetSoft: 'rgba(167, 139, 250, 0.22)',
    amber: '#fbbf24',
    amberSoft: 'rgba(251, 191, 36, 0.22)',
    coral: '#f87171',
    coralSoft: 'rgba(248, 113, 113, 0.22)'
  };

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function easeOutCubic(x) {
    const t = clamp(x, 0, 1);
    return 1 - Math.pow(1 - t, 3);
  }

  function clearBoard(ctx, W, H) {
    ctx.fillStyle = COL.bg;
    ctx.fillRect(0, 0, W, H);
    // Griglia leggera da lavagna
    ctx.strokeStyle = COL.grid;
    ctx.lineWidth = 1;
    const step = 34;
    ctx.beginPath();
    for (let x = step; x < W; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
    }
    for (let y = step; y < H; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
    }
    ctx.stroke();
  }

  function drawAxes(ctx, x0, y0, x1, y1, ox, oy, xLabel = 't', yLabel = 's(t)') {
    ctx.save();
    ctx.strokeStyle = COL.axis;
    ctx.fillStyle = COL.axis;
    ctx.lineWidth = 1.5;

    // Asse X
    ctx.beginPath();
    ctx.moveTo(x0, oy);
    ctx.lineTo(x1, oy);
    ctx.stroke();
    // Freccia X
    ctx.beginPath();
    ctx.moveTo(x1, oy);
    ctx.lineTo(x1 - 7, oy - 4);
    ctx.lineTo(x1 - 7, oy + 4);
    ctx.closePath();
    ctx.fill();

    // Asse Y
    ctx.beginPath();
    ctx.moveTo(ox, y1);
    ctx.lineTo(ox, y0);
    ctx.stroke();
    // Freccia Y
    ctx.beginPath();
    ctx.moveTo(ox, y0);
    ctx.lineTo(ox - 4, y0 + 7);
    ctx.lineTo(ox + 4, y0 + 7);
    ctx.closePath();
    ctx.fill();

    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.text;
    ctx.textAlign = 'right';
    ctx.fillText(xLabel, x1 - 4, oy - 8);
    ctx.textAlign = 'left';
    ctx.fillText(yLabel, ox + 8, y0 + 13);
    ctx.restore();
  }

  function drawPill(ctx, x, y, text, color, bg, opts = {}) {
    ctx.save();
    let fontSize = opts.fontSize || 12;
    let padX = 10;
    ctx.font = `700 ${fontSize}px Inter, sans-serif`;
    let w = ctx.measureText(text).width + padX * 2;
    if (opts.maxWidth && w > opts.maxWidth) {
      fontSize = Math.max(9.5, fontSize * (opts.maxWidth / w));
      padX = 8;
      ctx.font = `700 ${fontSize.toFixed(1)}px Inter, sans-serif`;
      w = Math.min(opts.maxWidth, ctx.measureText(text).width + padX * 2);
    }
    const h = 24;
    const drawX = opts.align === 'center' ? x - w / 2 : (opts.align === 'right' ? x - w : x);
    ctx.fillStyle = bg || 'rgba(15, 23, 42, 0.9)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(drawX, y, w, h, 999);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, drawX + w / 2, y + h / 2 + 0.5, w - padX);
    ctx.restore();
  }

  /* ------------------------------------------------------------------------
     3. I 14 RENDERER ANIMATI SU CANVAS (Uno per ogni Step)
     ------------------------------------------------------------------------ */

  // Step 0: Oscilloscopio live + punto mobile (t, s(t))
  function drawStep0(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 48, padR = 26, padT = 46, padB = 34;
    const ox = padL + 16;
    const oy = H * 0.56;
    drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 'tempo t', 's(t)');

    const spanX = W - padR - ox - 36;
    const amp = H * 0.25;
    const reveal = st.beat === 0 ? easeOutCubic(st.stepElapsed / 2.2) : 1;

    const fn = (u) => {
      const env = Math.exp(-Math.pow((u - 0.48) / 0.36, 2));
      return env * (0.72 * Math.sin(u * 18 - st.time * 1.1) + 0.28 * Math.sin(u * 35 + 0.5));
    };

    // Onda principale
    ctx.save();
    ctx.beginPath();
    const maxI = Math.floor(240 * reveal);
    for (let i = 0; i <= maxI; i++) {
      const u = i / 240;
      const x = ox + u * spanX;
      const y = oy - fn(u) * amp;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.cyan;
    ctx.lineWidth = 3;
    ctx.shadowColor = 'rgba(56, 189, 248, 0.5)';
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.restore();

    // Punto cursore che mostra (t, s(t)) dal beat 1 in poi
    const probeU = st.beat === 0 ? Math.min(0.86, reveal) : 0.2 + 0.56 * (0.5 + 0.5 * Math.sin(st.time * 0.75));
    const px = ox + probeU * spanX;
    const val = fn(probeU);
    const py = oy - val * amp;

    // Tratteggi coordinate
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = COL.amber;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(px, oy);
    ctx.lineTo(px, py);
    ctx.lineTo(ox, py);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = COL.amber;
    ctx.beginPath();
    ctx.arc(px, py, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.amber;
    ctx.textAlign = 'center';
    ctx.fillText('t', px, oy + 17);

    // Posiziona l'etichetta s(t) sempre lontano dall'asse t e da "tempo t"
    const labelX = clamp(px - 42, ox + 12, W - 150);
    const labelY = Math.abs(py - oy) < 26 ? oy - 30 : clamp(py - 14, padT + 16, H - padB - 14);
    ctx.textAlign = 'left';
    ctx.fillText(`s(t) = ${val.toFixed(2)}`, labelX, labelY);
    ctx.restore();

    if (st.beat >= 2) {
      drawPill(ctx, 16, 12, 'Segnale reale o complesso (|s(t)|)', COL.violet, null, { maxWidth: W - 32 });
    } else {
      drawPill(ctx, 16, 12, 'Grandezza fisica che cambia nel tempo', COL.cyan, null, { maxWidth: W - 32 });
    }
  }

  // Step 1: 4 pannelli classificazioni che si accendono per beat
  function drawStep1(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const gap = 12;
    const pad = 16;
    const topPad = 38;
    const bw = (W - pad * 2 - gap) / 2;
    const bh = (H - topPad - pad - gap) / 2;

    const boxes = [
      { title: '1. Determinato vs Aleatorio', x: pad, y: topPad, active: st.beat === 0, color: COL.cyan },
      { title: '2. Tempo Continuo s(t)', x: pad + bw + gap, y: topPad, active: st.beat === 1, color: COL.emerald },
      { title: '3. Tempo Discreto s[n]', x: pad, y: topPad + bh + gap, active: st.beat === 1, color: COL.amber },
      { title: '4. Quantizzato / Digitale (0,1)', x: pad + bw + gap, y: topPad + bh + gap, active: st.beat >= 2, color: COL.violet }
    ];

    boxes.forEach((b, idx) => {
      ctx.save();
      ctx.fillStyle = b.active ? 'rgba(30, 41, 59, 0.9)' : 'rgba(15, 23, 42, 0.55)';
      ctx.strokeStyle = b.active ? b.color : 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = b.active ? 2.2 : 1;
      ctx.beginPath();
      ctx.roundRect(b.x, b.y, bw, bh, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = '700 11.5px Inter, sans-serif';
      ctx.fillStyle = b.active ? b.color : COL.muted;
      ctx.textAlign = 'left';
      ctx.fillText(b.title, b.x + 10, b.y + 18);

      const midY = b.y + bh * 0.6;
      const x0 = b.x + 12, x1 = b.x + bw - 12;
      const amp = bh * 0.26;
      ctx.strokeStyle = 'rgba(148,163,184,0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0, midY);
      ctx.lineTo(x1, midY);
      ctx.stroke();

      const ph = st.time * 1.4;
      if (idx === 0) {
        // Determinato (cyan) + rumore (coral)
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const u = i / 80;
          const x = x0 + u * (x1 - x0);
          const y = midY - Math.sin(u * Math.PI * 3 - ph) * amp * 0.8;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = COL.cyan;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const u = i / 60;
          const x = x0 + u * (x1 - x0);
          const noise = Math.sin(i * 19.3 + Math.floor(st.time * 4)) * Math.cos(i * 7.1);
          const y = midY - noise * amp * 0.7;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(248, 113, 113, 0.7)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      } else if (idx === 1) {
        ctx.beginPath();
        for (let i = 0; i <= 90; i++) {
          const u = i / 90;
          const x = x0 + u * (x1 - x0);
          const y = midY - Math.sin(u * Math.PI * 3.5 - ph) * amp;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = COL.emerald;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      } else if (idx === 2) {
        const N = 11;
        for (let k = 0; k < N; k++) {
          const u = (k + 0.5) / N;
          const x = x0 + u * (x1 - x0);
          const y = midY - Math.sin(u * Math.PI * 3.5 - ph) * amp;
          ctx.strokeStyle = COL.amber;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x, midY);
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.fillStyle = COL.amber;
          ctx.beginPath();
          ctx.arc(x, y, 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Gradini quantizzati + bit
        const bits = [1, 0, 1, 1, 0, 1, 0, 0];
        const sw = (x1 - x0) / bits.length;
        ctx.beginPath();
        bits.forEach((bit, bi) => {
          const bx = x0 + bi * sw;
          const by = bit ? midY - amp * 0.85 : midY + amp * 0.45;
          if (bi === 0) ctx.moveTo(bx, by);
          else ctx.lineTo(bx, by);
          ctx.lineTo(bx + sw, by);
        });
        ctx.strokeStyle = COL.violet;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillStyle = '#ddd6fe';
        ctx.textAlign = 'center';
        bits.forEach((bit, bi) => {
          ctx.fillText(String(bit), x0 + (bi + 0.5) * sw, b.y + bh - 8);
        });
      }
      ctx.restore();
    });
  }

  // Step 2: Secchio (Energia) vs Rubinetto (Potenza)
  function drawStep2(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const midX = W * 0.5;

    // Divisore centrale
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(midX, 38);
    ctx.lineTo(midX, H - 18);
    ctx.stroke();
    ctx.setLineDash([]);

    // SINISTRA: Segnale di Energia (impulso che si spegne)
    const lX0 = 24, lX1 = midX - 18;
    const lOx = (lX0 + lX1) / 2;
    const oy = H * 0.68;
    const amp = H * 0.36;
    const alphaL = st.beat === 0 ? 1 : 0.72;
    ctx.save();
    ctx.globalAlpha = st.beat === 1 ? 0.45 : 1;
    drawPill(ctx, midX / 2, 12, 'ENERGIA (Secchio): E < ∞, P = 0', COL.emerald, null, { align: 'center', maxWidth: midX - 20 });
    drawAxes(ctx, lX0, 48, lX1, H - 24, lOx, oy, 't', '|s|²');

    const fillProg = st.beat === 0 ? easeOutCubic(st.beatElapsed / 1.8) : 1;
    // Area sotto e^(-2|t|)
    ctx.beginPath();
    ctx.moveTo(lX0 + 8, oy);
    for (let i = 0; i <= 120; i++) {
      const u = i / 120;
      if (u > fillProg) break;
      const tVal = (u - 0.5) * 6;
      const x = lX0 + 8 + u * (lX1 - lX0 - 18);
      const y = oy - Math.exp(-Math.abs(tVal) * 1.5) * amp;
      ctx.lineTo(x, y);
    }
    const lastX = lX0 + 8 + fillProg * (lX1 - lX0 - 18);
    ctx.lineTo(lastX, oy);
    ctx.closePath();
    ctx.fillStyle = COL.emeraldSoft;
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const u = i / 120;
      const tVal = (u - 0.5) * 6;
      const x = lX0 + 8 + u * (lX1 - lX0 - 18);
      const y = oy - Math.exp(-Math.abs(tVal) * 1.5) * amp;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.emerald;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.emerald;
    ctx.textAlign = 'center';
    ctx.fillText('Area finita!', lOx, oy + 24);
    ctx.restore();

    // DESTRA: Segnale di Potenza (onda infinita dentro finestra [-T/2, T/2])
    const rX0 = midX + 18, rX1 = W - 20;
    const rOx = (rX0 + rX1) / 2;
    ctx.save();
    ctx.globalAlpha = st.beat === 0 ? 0.4 : 1;
    drawPill(ctx, midX + midX / 2, 12, 'POTENZA (Rubinetto): E = ∞, P < ∞', COL.amber, null, { align: 'center', maxWidth: midX - 20 });
    drawAxes(ctx, rX0, 48, rX1, H - 24, rOx, oy, 't', '|s|²');

    // Finestra [-T/2, T/2] che si allarga ciclicamente
    const halfWin = (0.18 + 0.28 * (0.5 + 0.5 * Math.sin(st.time * 1.1))) * (rX1 - rX0 - 20);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
    ctx.fillRect(rOx - halfWin, 68, halfWin * 2, oy - 68);
    ctx.strokeStyle = COL.amber;
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(rOx - halfWin, 68);
    ctx.lineTo(rOx - halfWin, oy);
    ctx.moveTo(rOx + halfWin, 68);
    ctx.lineTo(rOx + halfWin, oy);
    ctx.stroke();
    ctx.setLineDash([]);

    // Onda cos^2(t)
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const u = i / 140;
      const x = rX0 + 8 + u * (rX1 - rX0 - 18);
      const y = oy - Math.pow(Math.cos(u * Math.PI * 6 - st.time * 0.9), 2) * amp * 0.85;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.amber;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Linea media P = A^2 / 2
    const meanY = oy - amp * 0.85 * 0.5;
    ctx.strokeStyle = COL.coral;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(rX0 + 8, meanY);
    ctx.lineTo(rX1 - 10, meanY);
    ctx.stroke();

    ctx.font = '700 11.5px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.amber;
    ctx.textAlign = 'center';
    ctx.fillText('← finestra T →   Media P = cost.', rOx, oy + 24);
    ctx.restore();
  }

  // Step 3: s(t) = exp(-α|t|) nei 3 regimi (beat 0: α>0, beat 1: α=0, beat 2: α<0)
  function drawStep3(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 44, padR = 26, padT = 46, padB = 38;
    const ox = (padL + W - padR) / 2;
    const oy = H - padB - 14;
    drawAxes(ctx, padL, padT, W - padR, H - 14, ox, oy, 't', 's(t)');

    // Determina alpha fluido in base al beat
    let alpha = 1.0;
    let color = COL.emerald;
    let fill = COL.emeraldSoft;
    let badge = 'α > 0 · Segnale di ENERGIA (E = 1/α)';
    if (st.beat === 0) {
      alpha = 0.7 + 0.5 * Math.sin(st.time * 0.9);
      badge = `α = +${alpha.toFixed(2)} > 0 · ENERGIA (E = ${(1 / alpha).toFixed(2)})`;
    } else if (st.beat === 1) {
      alpha = 0;
      color = COL.amber;
      fill = COL.amberSoft;
      badge = 'α = 0 · s(t) = 1 · POTENZA (P = 1, E = ∞)';
    } else {
      alpha = -0.38 - 0.14 * (0.5 + 0.5 * Math.sin(st.time * 1.4));
      color = COL.coral;
      fill = COL.coralSoft;
      badge = `α = ${alpha.toFixed(2)} < 0 · ESPLODE! (Né E né P)`;
    }

    drawPill(ctx, 18, 12, badge, color, null, { maxWidth: W - 36 });

    const scaleX = (W - padL - padR) / 8; // t da -4 a +4
    const scaleY = (oy - padT - 12) / 2.6; // y da 0 a 2.6

    // Tacca y = 1
    ctx.strokeStyle = 'rgba(148,163,184,0.3)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(padL, oy - scaleY);
    ctx.lineTo(W - padR, oy - scaleY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.muted;
    ctx.textAlign = 'right';
    ctx.fillText('1', ox - 12, oy - scaleY + 4);

    // Area + curva
    ctx.beginPath();
    ctx.moveTo(padL + 4, oy);
    for (let i = 0; i <= 200; i++) {
      const tVal = -4 + (i / 200) * 8;
      const rawY = Math.exp(-alpha * Math.abs(tVal));
      const yVal = Math.min(rawY, 2.75);
      const x = ox + tVal * scaleX;
      const y = oy - yVal * scaleY;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W - padR - 4, oy);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const tVal = -4 + (i / 200) * 8;
      const rawY = Math.exp(-alpha * Math.abs(tVal));
      const yVal = Math.min(rawY, 2.75);
      const x = ox + tVal * scaleX;
      const y = oy - yVal * scaleY;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Punto (0, 1)
    ctx.fillStyle = COL.bright;
    ctx.beginPath();
    ctx.arc(ox, oy - scaleY, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Step 4: I 4 mattoncini (u, Π, Λ, sinc) — uno alla volta per beat!
  function drawStep4(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 44, padR = 24, padT = 48, padB = 34;
    const ox = (padL + W - padR) / 2;
    const oy = st.beat === 3 ? H * 0.64 : H * 0.72;
    const scaleX = (W - padL - padR) / 7; // -3.5 .. +3.5
    const scaleY = H * 0.36;

    drawAxes(ctx, padL, padT, W - padR, H - 14, ox, oy, 't', 'ampiezza');

    // Tacche intere sull'asse X
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.muted;
    ctx.textAlign = 'center';
    for (let k = -3; k <= 3; k++) {
      const x = ox + k * scaleX;
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.beginPath();
      ctx.moveTo(x, oy - 4);
      ctx.lineTo(x, oy + 4);
      ctx.stroke();
      if (k !== 0) ctx.fillText(String(k), x, oy + 17);
    }
    ctx.textAlign = 'right';
    ctx.fillText('1', ox - 8, oy - scaleY + 4);

    const prog = easeOutCubic(st.beatElapsed / 1.1);

    if (st.beat === 0) {
      // Gradino u(t)
      drawPill(ctx, 18, 12, '1/4 · Gradino unitario u(t) — "L’interruttore"', COL.cyan);
      ctx.fillStyle = COL.cyanSoft;
      ctx.fillRect(ox, oy - scaleY, (W - padR - ox - 10) * prog, scaleY);
      ctx.strokeStyle = COL.cyan;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(padL + 6, oy);
      ctx.lineTo(ox, oy);
      ctx.lineTo(ox, oy - scaleY * prog);
      ctx.lineTo(ox + (W - padR - ox - 10) * prog, oy - scaleY * prog);
      ctx.stroke();
    } else if (st.beat === 1) {
      // Rettangolo Π(t)
      drawPill(ctx, 18, 12, '2/4 · Rettangolo Π(t) — acceso solo su [-½, +½]', COL.emerald);
      const xL = ox - 0.5 * scaleX;
      const xR = ox + 0.5 * scaleX;
      const topY = oy - scaleY * prog;
      ctx.fillStyle = COL.emeraldSoft;
      ctx.fillRect(xL, topY, xR - xL, oy - topY);
      ctx.strokeStyle = COL.emerald;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(padL + 6, oy);
      ctx.lineTo(xL, oy);
      ctx.lineTo(xL, topY);
      ctx.lineTo(xR, topY);
      ctx.lineTo(xR, oy);
      ctx.lineTo(W - padR - 8, oy);
      ctx.stroke();

      // Quota larghezza = 1
      ctx.fillStyle = COL.emerald;
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('-½', xL, oy + 17);
      ctx.fillText('+½', xR, oy + 17);
      ctx.fillText('← larghezza = 1 →', ox, topY - 10);
    } else if (st.beat === 2) {
      // Triangolo Λ(t)
      drawPill(ctx, 18, 12, '3/4 · Triangolo Λ(t) — base [-1, +1], altezza 1', COL.amber);
      const xL = ox - scaleX;
      const xR = ox + scaleX;
      const topY = oy - scaleY * prog;
      ctx.beginPath();
      ctx.moveTo(xL, oy);
      ctx.lineTo(ox, topY);
      ctx.lineTo(xR, oy);
      ctx.closePath();
      ctx.fillStyle = COL.amberSoft;
      ctx.fill();

      ctx.strokeStyle = COL.amber;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(padL + 6, oy);
      ctx.lineTo(xL, oy);
      ctx.lineTo(ox, topY);
      ctx.lineTo(xR, oy);
      ctx.lineTo(W - padR - 8, oy);
      ctx.stroke();
    } else {
      // sinc(t)
      drawPill(ctx, 18, 12, '4/4 · sinc(t) = sin(πt)/(πt) — zeri sugli interi!', COL.violet);
      ctx.beginPath();
      const maxI = Math.floor(240 * prog);
      for (let i = 0; i <= maxI; i++) {
        const tVal = -3.4 + (i / 240) * 6.8;
        const v = Math.abs(tVal) < 1e-4 ? 1 : Math.sin(Math.PI * tVal) / (Math.PI * tVal);
        const x = ox + tVal * scaleX;
        const y = oy - v * scaleY;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = COL.violet;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Evidenzia gli zeri sugli interi
      ctx.fillStyle = COL.amber;
      for (let k = -3; k <= 3; k++) {
        if (k === 0) continue;
        ctx.beginPath();
        ctx.arc(ox + k * scaleX, oy, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Step 5: Formula d'oro Π((t-t0)/T) + trappola Π(t/2 - 1)
  function drawStep5(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 36, padR = 24, padT = 48, padB = 34;
    const scaleX = (W - padL - padR) / 6; // t da -1.5 a +4.5
    const ox = padL + 1.5 * scaleX;
    const oy = H * 0.75;
    const hRect = H * 0.38;

    drawAxes(ctx, padL, padT, W - padR, H - 14, ox, oy, 't', 's(t)');
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.muted;
    ctx.textAlign = 'center';
    for (let k = -1; k <= 4; k++) {
      const x = ox + k * scaleX;
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.beginPath(); ctx.moveTo(x, oy - 4); ctx.lineTo(x, oy + 4); ctx.stroke();
      ctx.fillText(String(k), x, oy + 17);
    }

    function drawBox(center, width, color, fill, label, yOff) {
      const xL = ox + (center - width / 2) * scaleX;
      const xR = ox + (center + width / 2) * scaleX;
      const topY = oy - hRect;
      ctx.fillStyle = fill;
      ctx.fillRect(xL, topY, xR - xL, hRect);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(xL, oy);
      ctx.lineTo(xL, topY);
      ctx.lineTo(xR, topY);
      ctx.lineTo(xR, oy);
      ctx.stroke();

      // Linea del centro
      const xc = ox + center * scaleX;
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(xc, topY - 6);
      ctx.lineTo(xc, oy);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = color;
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, xc, topY - yOff);
    }

    if (st.beat === 0) {
      // Anima traslazione e larghezza di esempio
      const p = 0.5 + 0.5 * Math.sin(st.time * 0.9);
      const t0 = 0 + 1.5 * p;
      const T = 1 + 1.2 * p;
      drawPill(ctx, 18, 12, `Π((t - ${t0.toFixed(1)}) / ${T.toFixed(1)}) · centro=${t0.toFixed(1)}, base=${T.toFixed(1)}`, COL.cyan);
      drawBox(t0, T, COL.cyan, COL.cyanSoft, `centro t₀ = ${t0.toFixed(1)}`, 12);
    } else if (st.beat === 1) {
      const p = easeOutCubic(st.beatElapsed / 1.0);
      const t0 = 0 + 1 * p;
      const T = 1 + 1 * p;
      drawPill(ctx, 18, 12, 'Esempio pulito: Π((t-1)/2) → [0, 2]', COL.emerald);
      drawBox(t0, T, COL.emerald, COL.emeraldSoft, 'Π((t-1)/2) · centro=1', 12);
    } else {
      const p = easeOutCubic(st.beatElapsed / 1.0);
      drawPill(ctx, 18, 12, 'TRAPPOLA! Π(t/2 - 1) ha centro 2, NON 1!', COL.coral);
      // Verde fisso [0,2]
      drawBox(1, 2, COL.emerald, 'rgba(52,211,153,0.14)', 'Π((t-1)/2)', 10);
      // Rosso che scivola da 1 a 2
      drawBox(1 + 1 * p, 2, COL.coral, COL.coralSoft, 'Π(t/2 - 1) = Π((t-2)/2)', 28);
    }
  }

  // Step 6: Costruzione di un segnale a pezzi + energia a pezzi separati
  function drawStep6(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 44, padR = 24, padT = 48, padB = 34;
    const scaleX = (W - padL - padR) / 4.2; // t da -0.8 a +3.4
    const ox = padL + 0.8 * scaleX;
    const oy = H * 0.74;
    const scaleY = H * 0.4;

    drawAxes(ctx, padL, padT, W - padR, H - 14, ox, oy, 't', 's(t)');
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.muted;
    ctx.textAlign = 'center';
    for (let k = 0; k <= 3; k++) {
      const x = ox + k * scaleX;
      ctx.fillText(String(k), x, oy + 17);
    }

    const p = easeOutCubic(st.beatElapsed / 1.1);

    if (st.beat === 0) {
      drawPill(ctx, 18, 12, 'Passo 1 · Dividi il grafico in zone separate [0,1] e [1,2]', COL.cyan);
      // Retta completa sbiadita + due zone evidenziate
      ctx.fillStyle = 'rgba(56, 189, 248, 0.1)';
      ctx.fillRect(ox, padT + 8, scaleX, oy - padT - 8);
      ctx.fillStyle = 'rgba(167, 139, 250, 0.1)';
      ctx.fillRect(ox + scaleX, padT + 8, scaleX, oy - padT - 8);
    } else if (st.beat === 1) {
      drawPill(ctx, 18, 12, 'Passo 2 · Ritaglia la retta con Π(t-0.5) e somma Π(t-1.5)', COL.emerald);
      // Retta infinita tratteggiata
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ox - 0.5 * scaleX, oy + 0.5 * scaleY);
      ctx.lineTo(ox + 1.5 * scaleX, oy - 1.5 * scaleY);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      drawPill(ctx, 18, 12, 'Passo 3 · Supporti disgiunti: E = E₁ + E₂ = 1/3 + 1 = 4/3', COL.amber);
    }

    // Pezzo 1: rampa t su [0,1]
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + scaleX, oy - scaleY);
    ctx.lineTo(ox + scaleX, oy);
    ctx.closePath();
    ctx.fillStyle = st.beat >= 2 ? COL.cyanSoft : 'rgba(56, 189, 248, 0.14)';
    ctx.fill();

    // Pezzo 2: rettangolo su [1,2]
    const p2 = st.beat === 1 ? p : 1;
    ctx.fillStyle = st.beat >= 2 ? COL.violetSoft : 'rgba(167, 139, 250, 0.14)';
    ctx.fillRect(ox + scaleX, oy - scaleY * p2, scaleX, scaleY * p2);

    // Contorno segnale completo
    ctx.strokeStyle = COL.cyan;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(padL + 6, oy);
    ctx.lineTo(ox, oy);
    ctx.lineTo(ox + scaleX, oy - scaleY);
    ctx.stroke();

    ctx.strokeStyle = COL.violet;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(ox + scaleX, oy - scaleY * p2);
    ctx.lineTo(ox + 2 * scaleX, oy - scaleY * p2);
    ctx.lineTo(ox + 2 * scaleX, oy);
    ctx.lineTo(W - padR - 8, oy);
    ctx.stroke();

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = COL.cyan;
    ctx.fillText(st.beat >= 2 ? 'E₁ = 1/3' : 'Pezzo 1: t·Π(t-0.5)', ox + 0.5 * scaleX, oy - scaleY - 12);
    ctx.fillStyle = COL.violet;
    ctx.fillText(st.beat >= 2 ? 'E₂ = 1' : 'Pezzo 2: Π(t-1.5)', ox + 1.5 * scaleX, oy - scaleY - 12);
  }

  // Step 7: Riemann (sinistra, fette verticali) vs Lebesgue (destra, fasce orizzontali)
  function drawStep7(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const midX = W / 2;
    ctx.strokeStyle = 'rgba(148,163,184,0.25)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(midX, 38); ctx.lineTo(midX, H - 14); ctx.stroke();
    ctx.setLineDash([]);

    const fCurve = (u) => 0.15 + 0.72 * Math.sin(u * Math.PI) + 0.18 * Math.sin(u * Math.PI * 3);

    // SINISTRA: RIEMANN
    ctx.save();
    ctx.globalAlpha = st.beat === 1 ? 0.42 : 1;
    drawPill(ctx, midX / 2, 10, 'RIEMANN · Fette verticali su x', COL.cyan, null, { align: 'center', maxWidth: midX - 20 });
    const lx0 = 26, lx1 = midX - 16, oy = H - 34, topY = 56;
    const hMax = oy - topY - 10;
    drawAxes(ctx, lx0, topY, lx1, oy + 10, lx0 + 8, oy, 'x', 'y');
    const N = 12;
    const barW = (lx1 - lx0 - 22) / N;
    const activeBars = st.beat === 0 ? Math.min(N, Math.floor(st.beatElapsed * 5) + 1) : N;
    for (let k = 0; k < activeBars; k++) {
      const u = (k + 0.5) / N;
      const h = fCurve(u) * hMax;
      const x = lx0 + 10 + k * barW;
      ctx.fillStyle = k === activeBars - 1 && st.beat === 0 ? 'rgba(56,189,248,0.45)' : COL.cyanSoft;
      ctx.strokeStyle = COL.cyan;
      ctx.lineWidth = 1.2;
      ctx.fillRect(x, oy - h, barW - 2, h);
      ctx.strokeRect(x, oy - h, barW - 2, h);
    }
    // Curva sopra
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const u = i / 100;
      const x = lx0 + 10 + u * (lx1 - lx0 - 22);
      const y = oy - fCurve(u) * hMax;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.bright;
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.restore();

    // DESTRA: LEBESGUE
    ctx.save();
    ctx.globalAlpha = st.beat === 0 ? 0.42 : 1;
    drawPill(ctx, midX + midX / 2, 10, st.beat >= 2 ? 'LEBESGUE · Vince su Dirichlet!' : 'LEBESGUE · Fasce orizzontali su y', COL.emerald, null, { align: 'center', maxWidth: midX - 20 });
    const rx0 = midX + 20, rx1 = W - 16;
    drawAxes(ctx, rx0, topY, rx1, oy + 10, rx0 + 8, oy, 'x', 'y');
    const span = rx1 - rx0 - 22;

    if (st.beat < 2) {
      // Scanner orizzontale che evidenzia una fascia y e proietta f^-1(I) su x
      const bandIdx = Math.floor(st.time * 1.1) % 5;
      const bandLow = bandIdx * 0.2;
      const bandHigh = bandLow + 0.2;
      const yHigh = oy - bandHigh * hMax;
      const yLow = oy - bandLow * hMax;

      // Fascia orizzontale illuminata
      ctx.fillStyle = 'rgba(52, 211, 153, 0.16)';
      ctx.fillRect(rx0 + 8, yHigh, span, yLow - yHigh);
      ctx.strokeStyle = COL.emerald;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(rx0 + 8, yHigh); ctx.lineTo(rx1 - 10, yHigh);
      ctx.moveTo(rx0 + 8, yLow); ctx.lineTo(rx1 - 10, yLow);
      ctx.stroke();
      ctx.setLineDash([]);

      // Controimmagine sull'asse x
      for (let i = 0; i <= 100; i++) {
        const u = i / 100;
        const fv = fCurve(u);
        if (fv >= bandLow && fv <= bandHigh) {
          const x = rx0 + 10 + u * span;
          ctx.fillStyle = COL.amber;
          ctx.fillRect(x - 1.5, oy - 4, 3, 8);
        }
      }
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const u = i / 100;
        const x = rx0 + 10 + u * span;
        const y = oy - fCurve(u) * hMax;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = COL.bright;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = COL.amber;
      ctx.textAlign = 'center';
      ctx.fillText('Controimmagine f⁻¹(I) in giallo!', (rx0 + rx1) / 2, oy + 20);
    } else {
      // Funzione di Dirichlet: polvere di punti a y=1 (Q) e linea piena a y=0 (R\Q)
      const yOne = oy - hMax * 0.72;
      ctx.strokeStyle = COL.emerald;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(rx0 + 10, oy);
      ctx.lineTo(rx1 - 12, oy);
      ctx.stroke();

      ctx.fillStyle = COL.coral;
      for (let k = 0; k < 28; k++) {
        const x = rx0 + 12 + (k / 27) * (span - 4);
        ctx.beginPath();
        ctx.arc(x, yOne, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.fillStyle = COL.coral;
      ctx.textAlign = 'center';
      ctx.fillText('y = 1 su Q (misura = 0)', (rx0 + rx1) / 2, yOne - 12);
      ctx.fillStyle = COL.emerald;
      ctx.fillText('y = 0 altrove → ∫ D(x)dx = 0', (rx0 + rx1) / 2, oy + 20);
    }
    ctx.restore();
  }

  // Step 8: Insiemi di misura nulla e f = g q.o.
  function drawStep8(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 44, padR = 24, padT = 48, padB = 46;
    const ox = padL + 16;
    const oy = H - padB - 12;
    const span = W - padR - ox - 16;
    const amp = H * 0.34;
    drawAxes(ctx, padL, padT, W - padR, H - 24, ox, oy, 't', 'f(t), g(t)');

    // Curva pulita f(t) + area
    const f = (u) => 0.25 + 0.55 * Math.sin(u * Math.PI);
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    for (let i = 0; i <= 140; i++) {
      const u = i / 140;
      ctx.lineTo(ox + u * span, oy - f(u) * amp);
    }
    ctx.lineTo(ox + span, oy);
    ctx.closePath();
    ctx.fillStyle = COL.cyanSoft;
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const u = i / 140;
      const x = ox + u * span;
      const y = oy - f(u) * amp;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.cyan;
    ctx.lineWidth = 3;
    ctx.stroke();

    if (st.beat === 0) {
      // Intervallino che si restringe attorno al punto c
      const eps = 0.015 + 0.14 * Math.exp(-((st.time % 3) * 1.1));
      const cx = ox + 0.5 * span;
      ctx.fillStyle = COL.amberSoft;
      ctx.fillRect(cx - eps * span, padT + 14, eps * 2 * span, oy - padT - 14);
      ctx.fillStyle = COL.amber;
      ctx.beginPath();
      ctx.arc(cx, oy, 5, 0, Math.PI * 2);
      ctx.fill();
      drawPill(ctx, 18, 12, 'Intervallo attorno al punto c → larghezza ε → 0', COL.amber);
    } else {
      // 3 punti "sporcati" in rosso che NON cambiano l'area
      const glitches = [0.25, 0.52, 0.78];
      const pop = easeOutCubic(st.beatElapsed / 0.9);
      glitches.forEach((u) => {
        const gx = ox + u * span;
        const gyBase = oy - f(u) * amp;
        const gyTop = gyBase - (amp * 0.58) * pop;
        // Cerchio vuoto sulla curva
        ctx.fillStyle = COL.bg;
        ctx.strokeStyle = COL.cyan;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(gx, gyBase, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Linea verticale sottile tratteggiata (larghezza 0!)
        ctx.strokeStyle = 'rgba(248, 113, 113, 0.5)';
        ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(gx, gyBase - 5); ctx.lineTo(gx, gyTop + 5); ctx.stroke();
        ctx.setLineDash([]);

        // Puntino rosso in alto
        ctx.fillStyle = COL.coral;
        ctx.beginPath();
        ctx.arc(gx, gyTop, 5.5, 0, Math.PI * 2);
        ctx.fill();
      });
      drawPill(ctx, 18, 12, '3 punti cambiati → ΔArea = 0.000 · f = g q.o.!', COL.emerald);
    }

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.emerald;
    ctx.textAlign = 'center';
    ctx.fillText('Area di f = Area di g (i punti isolati hanno larghezza 0!)', W / 2, H - 10);
  }

  // Step 9: |sinc(t)| ∉ L¹ vs |sinc(t)|² ∈ L²
  function drawStep9(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const midY = H * 0.53;
    const padL = 42, padR = 22;
    const ox = (padL + W - padR) / 2;
    const scaleX = (W - padL - padR) / 10; // -5..+5

    // ALTO: |sinc(t)| (rosso)
    ctx.save();
    ctx.globalAlpha = st.beat === 2 ? 0.45 : 1;
    const oy1 = midY - 14;
    const amp1 = H * 0.28;
    drawPill(ctx, 16, 10, '|sinc(t)| ~ 1/t · Area → ∞ (NON sta in L¹)', COL.coral);
    drawAxes(ctx, padL, 38, W - padR, oy1 + 6, ox, oy1, 't', '|sinc|');

    ctx.beginPath();
    ctx.moveTo(padL + 6, oy1);
    for (let i = 0; i <= 260; i++) {
      const t = -5 + (i / 260) * 10;
      const v = Math.abs(t) < 1e-4 ? 1 : Math.abs(Math.sin(Math.PI * t) / (Math.PI * t));
      ctx.lineTo(ox + t * scaleX, oy1 - v * amp1);
    }
    ctx.lineTo(W - padR - 6, oy1);
    ctx.closePath();
    ctx.fillStyle = COL.coralSoft;
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i <= 260; i++) {
      const t = -5 + (i / 260) * 10;
      const v = Math.abs(t) < 1e-4 ? 1 : Math.abs(Math.sin(Math.PI * t) / (Math.PI * t));
      const x = ox + t * scaleX, y = oy1 - v * amp1;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.coral;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.restore();

    // BASSO: |sinc(t)|² (verde)
    ctx.save();
    ctx.globalAlpha = st.beat === 1 ? 0.45 : 1;
    const oy2 = H - 20;
    const amp2 = H * 0.28;
    drawPill(ctx, 16, midY + 4, '|sinc(t)|² ~ 1/t² · Energia = 1 (SÌ in L²!)', COL.emerald);
    drawAxes(ctx, padL, midY + 32, W - padR, oy2 + 6, ox, oy2, 't', '|sinc|²');

    ctx.beginPath();
    ctx.moveTo(padL + 6, oy2);
    for (let i = 0; i <= 260; i++) {
      const t = -5 + (i / 260) * 10;
      const v = Math.abs(t) < 1e-4 ? 1 : Math.pow(Math.sin(Math.PI * t) / (Math.PI * t), 2);
      ctx.lineTo(ox + t * scaleX, oy2 - v * amp2);
    }
    ctx.lineTo(W - padR - 6, oy2);
    ctx.closePath();
    ctx.fillStyle = COL.emeraldSoft;
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i <= 260; i++) {
      const t = -5 + (i / 260) * 10;
      const v = Math.abs(t) < 1e-4 ? 1 : Math.pow(Math.sin(Math.PI * t) / (Math.PI * t), 2);
      const x = ox + t * scaleX, y = oy2 - v * amp2;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.emerald;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.restore();
  }

  // Step 10: Chiusura L² (soffitto 2|f|² + 2|g|²) + Barra Disuguaglianza di Schwarz
  function drawStep10(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    if (st.beat < 2) {
      const padL = 42, padR = 24, padT = 48, padB = 34;
      const ox = padL + 14;
      const oy = H - padB;
      const span = W - padR - ox - 12;
      const scaleY = (oy - padT - 14) / 3.8;
      drawPill(ctx, 16, 12, '|f(t) + g(t)|² sta sempre sotto il soffitto 2|f|² + 2|g|²', COL.amber);
      drawAxes(ctx, padL, padT, W - padR, H - 14, ox, oy, 't', 'valori ≥ 0');

      const f = (u) => Math.exp(-Math.pow((u - 0.36) / 0.16, 2));
      const g = (u) => 0.85 * Math.exp(-Math.pow((u - 0.58) / 0.17, 2));

      // Soffitto 2|f|^2 + 2|g|^2 (amber dashed)
      ctx.beginPath();
      for (let i = 0; i <= 180; i++) {
        const u = i / 180;
        const ceil = 2 * f(u) * f(u) + 2 * g(u) * g(u);
        const x = ox + u * span, y = oy - ceil * scaleY;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = COL.amber;
      ctx.lineWidth = 2.6;
      ctx.setLineDash([7, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Curva |f+g|^2 (cyan shaded)
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      for (let i = 0; i <= 180; i++) {
        const u = i / 180;
        const val = Math.pow(f(u) + g(u), 2);
        ctx.lineTo(ox + u * span, oy - val * scaleY);
      }
      ctx.lineTo(ox + span, oy);
      ctx.closePath();
      ctx.fillStyle = COL.cyanSoft;
      ctx.fill();

      ctx.beginPath();
      for (let i = 0; i <= 180; i++) {
        const u = i / 180;
        const val = Math.pow(f(u) + g(u), 2);
        const x = ox + u * span, y = oy - val * scaleY;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = COL.cyan;
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = COL.amber;
      ctx.fillText('--- Soffitto: 2|f|² + 2|g|² (area finita)', ox + 12, padT + 20);
      ctx.fillStyle = COL.cyan;
      ctx.fillText('— |f + g|² (sempre sotto!)', ox + 12, padT + 38);
    } else {
      // Visualizzazione intuitiva di Schwarz: barra |<f,g>| sempre <= ||f||·||g||
      drawPill(ctx, 16, 12, 'Schwarz: |∫ f(x)g*(x)dx| non può mai superare ||f|| · ||g||', COL.violet);
      const corr = Math.abs(Math.cos(st.time * 0.9));
      const barX = 42, barW = W - 84, barH = 34;

      // Barra limite superiore ||f||·||g||
      const y1 = H * 0.34;
      ctx.font = '700 13px Inter, sans-serif';
      ctx.fillStyle = COL.emerald;
      ctx.textAlign = 'left';
      ctx.fillText('Limite massimo: √E_f · √E_g = 100%', barX, y1 - 10);
      ctx.fillStyle = COL.emeraldSoft;
      ctx.strokeStyle = COL.emerald;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(barX, y1, barW, barH, 8);
      ctx.fill();
      ctx.stroke();

      // Barra prodotto misto |<f,g>|
      const y2 = H * 0.63;
      ctx.fillStyle = COL.violet;
      ctx.fillText(`Prodotto misto |∫ f(x)g*(x) dx| = ${Math.round(corr * 100)}% (sempre ≤ limite!)`, barX, y2 - 10);
      ctx.fillStyle = 'rgba(30, 41, 59, 0.7)';
      ctx.strokeStyle = 'rgba(148,163,184,0.3)';
      ctx.beginPath();
      ctx.roundRect(barX, y2, barW, barH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = COL.violet;
      ctx.beginPath();
      ctx.roundRect(barX, y2, Math.max(10, barW * corr), barH, 8);
      ctx.fill();

      // Linea limite verticale
      ctx.strokeStyle = COL.amber;
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(barX + barW, y1 - 6);
      ctx.lineTo(barX + barW, y2 + barH + 10);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // Step 11: Scala degli spazi (beat 0-1) + Trapezi di Garbo Esempio 1.2 (beat 2)
  function drawStep11(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    if (st.beat < 2) {
      drawPill(ctx, 16, 12, 'La scala degli spazi: un superpotere per ogni gradino', COL.cyan);
      const steps = [
        { name: '1. METRICO', sub: 'righello d(x,y)', col: COL.cyan },
        { name: '2. VETTORIALE', sub: 'somma x + y', col: COL.violet },
        { name: '3. NORMATO', sub: 'lunghezza ||x||', col: COL.amber },
        { name: '4. BANACH', sub: 'COMPLETO (0 buchi!)', col: COL.emerald }
      ];
      const activeUpTo = st.beat === 0 ? 2 : 3;
      const bw = (W - 60) / 4;
      steps.forEach((s, i) => {
        const x = 24 + i * (bw + 4);
        const stepH = 44 + i * 32;
        const y = H - 28 - stepH;
        const lit = i <= activeUpTo;
        ctx.fillStyle = lit ? 'rgba(30, 41, 59, 0.92)' : 'rgba(15, 23, 42, 0.45)';
        ctx.strokeStyle = lit ? s.col : 'rgba(148,163,184,0.2)';
        ctx.lineWidth = lit ? 2.4 : 1;
        ctx.beginPath();
        ctx.roundRect(x, y, bw - 4, stepH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = '800 11px "JetBrains Mono", monospace';
        ctx.fillStyle = lit ? s.col : COL.muted;
        ctx.textAlign = 'center';
        ctx.fillText(s.name, x + (bw - 4) / 2, y + 20);
        ctx.font = '600 10.5px Inter, sans-serif';
        ctx.fillStyle = lit ? COL.bright : COL.muted;
        ctx.fillText(s.sub, x + (bw - 4) / 2, y + 36);
      });
    } else {
      // Esempio 1.2 Garbo: trapezi f_n(x) -> Π(x/2)
      const nCycle = [1, 2, 3, 5, 10, 22];
      const idx = Math.floor(st.time * 0.9) % nCycle.length;
      const n = nCycle[idx];
      const knee = 1 - 1 / n;

      const padL = 40, padR = 24, padT = 48, padB = 34;
      const ox = (padL + W - padR) / 2;
      const oy = H - padB;
      const scaleX = (W - padL - padR) / 4; // x da -2 a +2
      const scaleY = H * 0.48;

      drawPill(ctx, 16, 12, `Esempio 1.2 Garbo · n = ${n} · Errore L¹ = 1/${n}`, COL.emerald);
      drawAxes(ctx, padL, padT, W - padR, H - 14, ox, oy, 'x', 'fₙ(x)');

      // Limite discontinuo Π(x/2) giallo tratteggiato
      ctx.strokeStyle = COL.amber;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(padL + 6, oy);
      ctx.lineTo(ox - scaleX, oy);
      ctx.lineTo(ox - scaleX, oy - scaleY);
      ctx.lineTo(ox + scaleX, oy - scaleY);
      ctx.lineTo(ox + scaleX, oy);
      ctx.lineTo(W - padR - 6, oy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Triangolini di errore in rosso
      ctx.fillStyle = COL.coralSoft;
      ctx.beginPath();
      ctx.moveTo(ox - scaleX, oy);
      ctx.lineTo(ox - scaleX, oy - scaleY);
      ctx.lineTo(ox - knee * scaleX, oy - scaleY);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(ox + scaleX, oy);
      ctx.lineTo(ox + scaleX, oy - scaleY);
      ctx.lineTo(ox + knee * scaleX, oy - scaleY);
      ctx.closePath();
      ctx.fill();

      // Trapezio continuo verde
      ctx.strokeStyle = COL.emerald;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(padL + 6, oy);
      ctx.lineTo(ox - scaleX, oy);
      ctx.lineTo(ox - knee * scaleX, oy - scaleY);
      ctx.lineTo(ox + knee * scaleX, oy - scaleY);
      ctx.lineTo(ox + scaleX, oy);
      ctx.lineTo(W - padR - 6, oy);
      ctx.stroke();

      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.fillStyle = COL.amber;
      ctx.textAlign = 'center';
      ctx.fillText('Trapezi continui → limite DISCONTINUO (buco in C[-2,2]!)', W / 2, oy + 20);
    }
  }

  // Step 12: Spazio di Hilbert — Frecce con angolo θ + Segnali ortogonali (sin e cos)
  function drawStep12(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const midX = W * 0.48;
    ctx.strokeStyle = 'rgba(148,163,184,0.22)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(midX, 38); ctx.lineTo(midX, H - 16); ctx.stroke();
    ctx.setLineDash([]);

    // SINISTRA: Due vettori 2D con angolo che oscilla e passa per 90°
    const cx = midX * 0.48;
    const cy = H * 0.64;
    const len = Math.min(midX * 0.36, H * 0.34);
    const theta = st.beat === 1 ? Math.PI / 2 : (Math.PI / 2) + 0.72 * Math.sin(st.time * 0.9);
    const isOrtho = Math.abs(theta - Math.PI / 2) < 0.09;

    drawPill(ctx, midX / 2, 10, isOrtho ? 'ORTOGONALI! <x₁, x₂> = 0 (90°)' : 'Hilbert: i segnali sono vettori!', isOrtho ? COL.emerald : COL.cyan, null, { align: 'center', maxWidth: midX - 18 });

    function drawVec(dx, dy, color, label) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + dx, cy + dy);
      ctx.stroke();
      const ang = Math.atan2(dy, dx);
      ctx.beginPath();
      ctx.moveTo(cx + dx, cy + dy);
      ctx.lineTo(cx + dx - 10 * Math.cos(ang - 0.35), cy + dy - 10 * Math.sin(ang - 0.35));
      ctx.lineTo(cx + dx - 10 * Math.cos(ang + 0.35), cy + dy - 10 * Math.sin(ang + 0.35));
      ctx.closePath();
      ctx.fill();
      ctx.font = '700 13px "JetBrains Mono", monospace';
      ctx.fillText(label, cx + dx + 8, cy + dy);
      ctx.restore();
    }

    // Arco angolo
    ctx.strokeStyle = isOrtho ? COL.emerald : COL.amber;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, 28, -theta, 0);
    ctx.stroke();

    drawVec(len, 0, COL.cyan, 'x₁');
    drawVec(len * Math.cos(theta), -len * Math.sin(theta), isOrtho ? COL.emerald : COL.violet, 'x₂');

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = isOrtho ? COL.emerald : COL.amber;
    ctx.textAlign = 'center';
    const deg = Math.round((theta * 180) / Math.PI);
    ctx.fillText(`θ = ${deg}° · cos(θ) = ${Math.cos(theta).toFixed(2)}`, cx, H - 16);

    // DESTRA: sin(t) e cos(t) ortogonali su un periodo
    drawPill(ctx, midX + (W - midX) / 2, 10, 'sin(t) e cos(t): segnali ortogonali', COL.emerald, null, { align: 'center', maxWidth: W - midX - 20 });
    const rx0 = midX + 20, rx1 = W - 18, roy = H * 0.54, ramp = H * 0.24;
    drawAxes(ctx, rx0, 50, rx1, H - 30, rx0 + 8, roy, 't', 'onde');
    const span = rx1 - rx0 - 20;

    // cos (cyan)
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const u = i / 100;
      const x = rx0 + 8 + u * span;
      const y = roy - Math.cos(u * Math.PI * 2) * ramp;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.cyan;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // sin (emerald)
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const u = i / 100;
      const x = rx0 + 8 + u * span;
      const y = roy - Math.sin(u * Math.PI * 2) * ramp;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.emerald;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.font = '700 11.5px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.emerald;
    ctx.textAlign = 'center';
    ctx.fillText('∫ sin(t)·cos(t) dt = 0 (ortogonali!)', (rx0 + rx1) / 2, H - 16);
  }

  // Step 13: Mappa mentale animata del Capitolo 01
  function drawStep13(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    drawPill(ctx, 16, 12, 'Mappa completa del Capitolo 01 — Tutto collegato!', COL.emerald, null, { maxWidth: W - 32 });

    const baseR = Math.min(35, Math.max(25, W * 0.058));
    const nodes = [
      { x: W * 0.14, y: H * 0.58, r: baseR, label: 'Segnali', sub: 's(t)', col: COL.cyan },
      { x: W * 0.32, y: H * 0.35, r: baseR, label: 'E vs P', sub: 'Secchio/Rub.', col: COL.emerald },
      { x: W * 0.50, y: H * 0.68, r: baseR, label: 'Mattoni', sub: 'u, Π, Λ, sinc', col: COL.amber },
      { x: W * 0.68, y: H * 0.35, r: baseR, label: 'Lebesgue', sub: 'q.o. & L²', col: COL.violet },
      { x: W * 0.86, y: H * 0.58, r: baseR, label: 'Hilbert', sub: '<x, y>', col: COL.emerald }
    ];

    // Archi con impulsi luminosi che viaggiano da sinistra a destra
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i], b = nodes[i + 1];
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      const p = (st.time * 0.55 + i * 0.23) % 1;
      const px = a.x + (b.x - a.x) * p;
      const py = a.y + (b.y - a.y) * p;
      ctx.fillStyle = COL.cyan;
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Nodi
    nodes.forEach((n, idx) => {
      const pulse = 1 + 0.05 * Math.sin(st.time * 2.5 + idx);
      ctx.save();
      ctx.fillStyle = '#0d1526';
      ctx.strokeStyle = n.col;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.font = '800 12px Inter, sans-serif';
      ctx.fillStyle = n.col;
      ctx.textAlign = 'center';
      ctx.fillText(n.label, n.x, n.y - 2);
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillStyle = COL.text;
      ctx.fillText(n.sub, n.x, n.y + 13);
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
