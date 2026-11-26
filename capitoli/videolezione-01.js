/* ==========================================================================
   VIDEOLEZIONE INTERATTIVA — CAPITOLO 01 (Teoria dei Segnali, 9 CFU)
   14 step sequenziali pensati per chi parte da zero:
   - Spiegazione didattica passo-passo in italiano semplice
   - Comparsa progressiva delle formule con KaTeX
   - Grafici animati su Canvas 2D sincronizzati con ogni battuta
   - Lettura ad alta voce in italiano tramite Web Speech API (con fallback timer)
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. I 14 STEP DELLA VIDEOLEZIONE (Spiegati come a chi inizia da zero)
     ------------------------------------------------------------------------ */
  const STEPS = [
    {
      id: 'intro-segnale',
      topic: '1.1 · Partiamo da zero',
      title: 'Cos’è davvero un segnale?',
      analogy: 'Pensa alla tua voce al microfono o alla temperatura di casa durante la giornata.',
      canvasTag: 'Oscilloscopio live · s(t)',
      jumpHref: '#sec-classificazioni',
      jumpLabel: 'Vai agli appunti §1.1 ↓',
      tip: '<strong>Regola d’oro per iniziare:</strong> non farti spaventare dal simbolo $s(t)$. Leggilo sempre così: "il valore della grandezza all’istante $t$". Tutto qui!',
      beats: [
        {
          label: 'L’idea base',
          text: 'Un <strong>segnale</strong> non è niente di misterioso: è semplicemente una grandezza fisica che <strong>cambia nel tempo</strong> e trasporta un’informazione, come la tua voce in una chiamata o il battito cardiaco su un monitor.',
          speak: 'Benvenuto nella videolezione del primo capitolo! Partiamo davvero da zero. Un segnale non è niente di misterioso: è semplicemente una grandezza fisica che cambia nel tempo e trasporta un’informazione, come la tua voce al telefono o il battito del cuore su un monitor.'
        },
        {
          label: 'Come si scrive in matematica',
          text: 'Per studiarlo al computer o sul foglio, trasformiamo questa grandezza in una funzione: tu scegli un istante di tempo $t$ sull’asse orizzontale, e la formula ti restituisce l’altezza $s(t)$ sull’asse verticale.',
          speak: 'Per studiarlo sul foglio, lo scriviamo come una funzione matematica: scegli un istante di tempo t sull’asse orizzontale, e la curva ti dice quanto vale s di t in quel preciso momento.',
          formula: {
            tex: 't \\in \\R \\;\\longrightarrow\\; s(t)',
            meaning: 'In parole povere: "dimmi che ora è ($t$), e io ti dico quanto è alto il segnale ($s(t)$)".'
          }
        },
        {
          label: 'Reale o complesso?',
          text: 'Nella vita di tutti i giorni i segnali sono numeri reali (volt, gradi, pressione). A volte in Teoria dei Segnali usiamo anche numeri <strong>complessi</strong>: non perché esistano volt immaginari, ma perché rendono i calcoli con le onde radio dieci volte più facili!',
          speak: 'Nel mondo reale un segnale è un numero normale, come i volt o i gradi. A volte useremo anche segnali complessi, ma non spaventarti: sono solo un trucco matematico comodissimo per fare i conti con le onde e con Fourier.',
          formula: {
            tex: 's : \\R \\to \\R \\quad (\\text{reale}) \\qquad\\text{oppure}\\qquad s : \\R \\to \\C \\quad (\\text{complesso})',
            meaning: 'Per i segnali complessi ricorderemo sempre il modulo $|s(t)|$, cioè la sua "grandezza" senza segno.'
          }
        }
      ],
      draw: drawStep0
    },
    {
      id: 'classificazioni',
      topic: '1.1 · Le 4 etichette',
      title: 'Come classificare un segnale a colpo d’occhio',
      analogy: 'Come catalogare una foto: a colori o bianco e nero? Stampata o digitale?',
      canvasTag: '4 mondi a confronto',
      jumpHref: '#sec-classificazioni',
      jumpLabel: 'Approfondisci le 4 classificazioni ↓',
      tip: '<strong>Per l’esame:</strong> in tutta la <strong>Parte I</strong> del corso studiamo segnali <strong>determinati</strong> (prevedibili). Nella <strong>Parte II</strong> entreranno i segnali <strong>aleatori</strong> (il rumore!).',
      beats: [
        {
          label: '1 · Determinato vs Aleatorio',
          text: 'Prima domanda: <strong>posso prevedere il futuro del segnale?</strong> Se ho una formula esatta (come un’onda sinusoidale), è <strong>determinato</strong>. Se cambia a caso e non posso indovinarlo (come il fruscio della radio), è <strong>aleatorio</strong>.',
          speak: 'Prima di fare calcoli, impariamo a mettere le etichette giuste a un segnale. Prima scelta: se conosci la formula e puoi prevederlo perfettamente, è un segnale determinato. Se invece è imprevedibile come il fruscio del rumore, è un segnale aleatorio.'
        },
        {
          label: '2 · Tempo Continuo vs Discreto',
          text: 'Seconda domanda: il tempo scorre senza interruzioni (un filo continuo $s(t)$), oppure guardo il segnale solo a <strong>scatti regolari</strong> come i fotogrammi di un video ($s[n]$, i "lecca-lecca" sul grafico)?',
          speak: 'Seconda etichetta: tempo continuo oppure tempo discreto. A tempo continuo il segnale esiste in ogni istante, come una linea senza stacchi. A tempo discreto lo misuriamo solo a scatti regolari, come tanti bastoncini separati.',
          formula: {
            tex: '\\text{Continuo: } s(t),\\; t \\in \\R \\qquad\\text{vs}\\qquad \\text{Discreto: } s[n],\\; n \\in \\Z',
            meaning: 'Parentesi tonde $(t)$ = tempo continuo. Parentesi quadre $[n]$ = campione numero $n$.'
          }
        },
        {
          label: '3 · Analogico, Quantizzato, Digitale',
          text: 'Infine l’asse verticale (l’ampiezza): un segnale <strong>analogico</strong> può assumere qualsiasi altezza. Se arrotondiamo le altezze su gradini fissi diventa <strong>quantizzato</strong>; se traduciamo quei gradini in bit $0$ e $1$, diventa <strong>digitale</strong> — proprio come fa lo smartphone con la tua voce!',
          speak: 'Terza etichetta, guardando l’altezza: analogico vuol dire che può assumere qualsiasi valore. Se lo arrotondiamo su gradini fissi diventa quantizzato, e se trasformiamo ogni gradino in zero e uno otteniamo finalmente un segnale digitale.',
          formula: {
            tex: '\\text{Analogico} \\xrightarrow{\\text{campiona}} \\text{Tempo Discreto} \\xrightarrow{\\text{quantizza}} \\text{Digitale } (0, 1)',
            meaning: 'È esattamente la catena che trasforma la tua voce in un file audio MP3.'
          }
        }
      ],
      draw: drawStep1
    },
    {
      id: 'energia-potenza',
      topic: '1.1b · Fondamentale',
      title: 'Energia vs Potenza: il Secchio e il Rubinetto',
      analogy: 'Un battito di mani finisce subito (secchio). La corrente elettrica non finisce mai (rubinetto).',
      canvasTag: 'Secchio (E) vs Rubinetto (P)',
      jumpHref: '#sec-energia-potenza',
      jumpLabel: 'Vai alla teoria di Energia e Potenza ↓',
      tip: '<strong>Domanda gettonatissima all’orale:</strong> un segnale può essere SIA di energia SIA di potenza? <strong>NO!</strong> Se $E$ è finita, dividere un numero finito per un tempo infinito dà sempre $P = 0$.',
      beats: [
        {
          label: 'L’analogia del secchio (Energia)',
          text: 'Immagina un <strong>battito di mani</strong> o un lampo: dura poco e poi torna il silenzio. Se raccogli tutta la sua forza (elevata al quadrato per togliere i segni meno) dentro un <strong>secchio</strong>, ottieni un numero finito. Questo è un <strong>segnale di Energia</strong>!',
          speak: 'Ecco il concetto più importante dell’inizio del corso: la differenza tra segnali di energia e segnali di potenza. Immagina un battito di mani: dura un attimo e poi si spegne. Puoi raccogliere tutta la sua energia in un secchio e ottieni un numero finito. È un segnale di energia!',
          formula: {
            tex: 'E_s = \\int_{-\\infty}^{+\\infty} |s(t)|^2 \\dd t < \\infty',
            meaning: 'Prendi il segnale, lo elevi al quadrato (così anche le parti negative contano positivo) e calcoli tutta l’area totale.'
          }
        },
        {
          label: 'L’analogia del rubinetto (Potenza)',
          text: 'Ora pensa invece a un’onda che continua <strong>per sempre</strong> (come la corrente della presa di casa). Se provi a riempire il secchio per un tempo infinito, il secchio trabocca ($E = \\infty$)! Allora ha senso misurare quanta energia esce <strong>in media al secondo</strong>: la <strong>Potenza media</strong>.',
          speak: 'Ora pensa invece alla corrente elettrica della presa di casa: non si spegne mai! È come un rubinetto sempre aperto. L’acqua totale su un tempo infinito è infinita, ma puoi misurare quanta acqua esce in media ogni secondo. Quella media al secondo si chiama potenza media.',
          formula: {
            tex: 'P_s = \\lim_{T \\to +\\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} |s(t)|^2 \\dd t',
            meaning: 'Guardi l’energia dentro una finestra larga $T$, dividi per $T$ per fare la media al secondo, e poi allarghi la finestra all’infinito.'
          }
        },
        {
          label: 'Mutua esclusione (non puoi averle entrambe!)',
          text: 'Guarda la formula della potenza: se $E_s$ è un numero finito (es. $10$) e lo dividi per $T \\to \\infty$, ottieni $10 / \\infty = 0$! Quindi le due classi si <strong>escludono a vicenda</strong>: o hai energia finita (con $P=0$), oppure hai potenza finita positiva (con $E=\\infty$).',
          speak: 'Attento a questa regola d’oro per l’orale: se l’energia totale è un numero finito, quando fai la potenza dividi quel numero per un tempo infinito e viene sempre zero! Quindi un segnale di energia ha sempre potenza nulla, e un segnale di potenza ha sempre energia infinita.',
          formula: {
            tex: '0 < E_s < \\infty \\;\\Longrightarrow\\; P_s = 0 \\qquad\\big|\\qquad 0 < P_s < \\infty \\;\\Longrightarrow\\; E_s = \\infty',
            meaning: 'Esiste anche una terza possibilità: segnali che esplodono all’infinito, dove sia $E$ che $P$ sono infinite!'
          }
        }
      ],
      draw: drawStep2
    },
    {
      id: 'esempio-garbo',
      topic: '1.1b · Primo esercizio vero',
      title: 'Il test completo: $s(t) = e^{-\\alpha |t|}$',
      analogy: 'Un solo segnale che, girando la manopola $\\alpha$, attraversa tutti e 3 i casi possibili!',
      canvasTag: 'Animazione di s(t) = exp(-α|t|)',
      jumpHref: '#sec-energia-potenza',
      jumpLabel: 'Prova tu stesso nel Laboratorio 1 ↓',
      tip: '<strong>Trucco d’esame:</strong> siccome $|t|$ è <strong>pari</strong> (uguale a destra e a sinistra), invece di integrare da $-\\infty$ a $+\\infty$ fai $2$ volte l’integrale da $0$ a $+\\infty$ e togli subito il valore assoluto!',
      beats: [
        {
          label: 'Caso 1 · $\\alpha > 0$ (La tenda che si spegne)',
          text: 'Quando $\\alpha$ è <strong>positivo</strong>, l’esponenziale $e^{-\\alpha |t|}$ scende velocemente a zero sia a destra che a sinistra. Elevandolo al quadrato diventa $e^{-2\\alpha |t|}$. L’area totale è finita e vale esattamente $1/\\alpha$: è un <strong>segnale di Energia</strong>!',
          speak: 'Applichiamo subito le formule a un esempio classico del professor Garbo: s di t uguale a e elevato a meno alfa per modulo di t. Primo caso: alfa maggiore di zero. La curva scende subito a zero come una tenda da campeggio. L’area del quadrato è finita e vale uno diviso alfa: quindi è un segnale di energia!',
          formula: {
            tex: '\\alpha > 0 : \\quad E = 2\\int_{0}^{+\\infty} e^{-2\\alpha t}\\dd t = 2\\left[-\\frac{e^{-2\\alpha t}}{2\\alpha}\\right]_0^{\\infty} = \\frac{1}{\\alpha} < \\infty',
            meaning: 'Energia finita $\\implies$ potenza $P = 0$. Più $\\alpha$ è grande, più la tenda è stretta e meno energia ha.'
          }
        },
        {
          label: 'Caso 2 · $\\alpha = 0$ (La retta piatta infinita)',
          text: 'Se metti $\\alpha = 0$, ottieni $s(t) = e^0 = 1$ per sempre! L’area sotto la retta $1$ è ovviamente infinita ($E = \\infty$). Ma in una finestra larga $T$, l’area è $T$, e dividendo per $T$ la media resta sempre $1$: è un <strong>segnale di Potenza</strong>!',
          speak: 'Secondo caso: mettiamo alfa uguale a zero. La funzione diventa costante uguale a uno per sempre! L’energia totale è infinita, ma la media al secondo vale uno diviso T per T, cioè esattamente uno. Quindi per alfa uguale a zero è un segnale di potenza!',
          formula: {
            tex: '\\alpha = 0 : \\quad s(t) = 1 \\implies E = \\infty,\\quad P = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} 1\\dd t = 1',
            meaning: 'Un segnale costante diverso da zero è sempre un segnale di potenza con $P = A^2$.'
          }
        },
        {
          label: 'Caso 3 · $\\alpha < 0$ (L’esplosione!)',
          text: 'Se $\\alpha$ è <strong>negativo</strong>, i due segni meno fanno più ($-\\alpha > 0$): la curva schizza verso l’infinito come un razzo! Sia l’energia che la potenza diventano infinite: <strong>non è né di energia né di potenza</strong>.',
          speak: 'Terzo e ultimo caso: alfa negativo. I due segni meno si annullano e l’esponenziale cresce all’infinito come un razzo! Sia l’energia che la potenza sono infinite: questo segnale non appartiene a nessuna delle due categorie.',
          formula: {
            tex: '\\alpha < 0 : \\quad s(t) = e^{|\\alpha|\\,|t|} \\to +\\infty \\implies E = \\infty,\\; P = \\infty',
            meaning: 'In fisica un segnale del genere non può esistere per sempre perché richiederebbe energia infinita in ogni secondo.'
          }
        }
      ],
      draw: drawStep3
    },
    {
      id: 'mattoncini',
      topic: '1.2 · I 4 mattoncini LEGO',
      title: 'I 4 segnali elementari che costruiscono tutto',
      analogy: 'Imparare queste 4 forme è come imparare le vocali prima di leggere un libro.',
      canvasTag: 'I 4 mattoncini base',
      jumpHref: '#sec-segnali-notevoli',
      jumpLabel: 'Guarda tutte le schede segnale ↓',
      tip: '<strong>Nota sul triangolo $\\Lambda(t)$:</strong> il libro di Garbo ha base da $-1$ a $+1$ (larga $2$). Alcuni fogli di esercizi usano base larga $1$: controlla sempre dove tocca lo zero!',
      beats: [
        {
          label: '1 · Il Gradino $u(t)$ (L’interruttore)',
          text: 'Il <strong>gradino unitario $u(t)$</strong> è l’interruttore della luce: prima di $t=0$ è spento (vale $0$), da $t=0$ in poi è acceso (vale $1$). Se moltiplichi qualsiasi funzione per $u(t)$, la "cancelli" per tutti i tempi negativi!',
          speak: 'In Teoria dei Segnali quasi tutti gli esercizi si costruiscono combinando quattro mattoncini fondamentali. Il primo è il gradino u di t: immaginalo come l’interruttore della luce. Prima di zero è spento e vale zero; dopo zero si accende e vale uno.',
          formula: {
            tex: 'u(t) = \\begin{cases} 1 & t > 0 \\\\ 0 & t < 0 \\end{cases}',
            meaning: 'Serve a "far partire" un segnale all’istante $t=0$ (segnali causali).'
          }
        },
        {
          label: '2 · Il Rettangolo $\\Pi(t)$ (La finestra)',
          text: 'Il <strong>rettangolo $\\Pi(t)$</strong> (si legge "rect di t") è un interruttore acceso <strong>solo</strong> tra $-\\frac{1}{2}$ e $+\\frac{1}{2}$. È centrato in $0$, è largo esattamente $1$ ed è alto $1$. Serve a "ritagliare" un pezzo di curva!',
          speak: 'Il secondo mattoncino è il re assoluto degli esercizi: il rettangolo pi greco di t, chiamato anche rect. Vale uno solo tra meno un mezzo e più un mezzo, e zero ovunque fuori. È largo uno, alto uno e centrato in zero.',
          formula: {
            tex: '\\Pi(t) = \\begin{cases} 1 & |t| < \\tfrac{1}{2} \\\\ 0 & |t| > \\tfrac{1}{2} \\end{cases} \\quad (\\text{centro } 0,\\; \\text{base } 1)',
            meaning: 'Area del rettangolo base = base $\\times$ altezza = $1 \\times 1 = 1$.'
          }
        },
        {
          label: '3 · Il Triangolo $\\Lambda(t)$ (La tenda)',
          text: 'Il <strong>triangolo $\\Lambda(t)$</strong> vale $1$ al centro ($t=0$) e scende in linea retta fino a toccare lo zero in $t=-1$ e $t=+1$. La sua base totale è larga $2$, e la sua energia è $\\frac{2}{3}$.',
          speak: 'Il terzo mattoncino è il triangolo lambda di t: una tenda alta uno al centro che scende dritta fino a toccare lo zero a meno uno e a più uno.',
          formula: {
            tex: '\\Lambda(t) = (1 - |t|)\\,\\Pi\\!\\left(\\frac{t}{2}\\right)',
            meaning: 'Fuori da $[-1, 1]$ il rettangolo $\\Pi(t/2)$ lo spegne completamente a zero.'
          }
        },
        {
          label: '4 · Il Seno Cardinale $\\sinc(t)$ (L’onda che si spegne)',
          text: 'Ultimo mattoncino, ma importantissimo per Fourier: $\\sinc(t) = \\frac{\\sin(\\pi t)}{\\pi t}$. Al centro ($t=0$) vale $1$, poi oscilla diventando sempre più piccola e tocca esattamente lo zero su tutti i numeri interi $\\pm 1, \\pm 2, \\pm 3, \\dots$',
          speak: 'Quarto mattoncino: il seno cardinale, scritto sinc di t, cioè seno di pi greco t diviso pi greco t. In zero vale uno, poi oscilla rimpicciolendosi e passa per zero su tutti i numeri interi: più o meno uno, più o meno due, più o meno tre.',
          formula: {
            tex: '\\sinc(t) = \\frac{\\sin(\\pi t)}{\\pi t}, \\qquad \\sinc(0) = 1, \\qquad \\sinc(k) = 0 \\; (k \\in \\Z \\setminus \\{0\\})',
            meaning: 'Ricorda che la versione del corso ha sempre il $\\pi$ dentro (così gli zeri cadono sugli interi!).'
          }
        }
      ],
      draw: drawStep4
    },
    {
      id: 'formula-oro-rect',
      topic: '1.2 · Formula d’oro e Trappola #1',
      title: 'Spostare e allargare $\\Pi(t)$ senza cadere nella trappola',
      analogy: 'Immagina una finestra scorrevole: prima decidi quanto è larga, poi dove metti il centro.',
      canvasTag: 'Formula d’oro + Trappola d’esame',
      jumpHref: '#sec-lab-trasformazioni',
      jumpLabel: 'Sperimenta nel Laboratorio 2 ↓',
      tip: '<strong>Antidoto anti-errore:</strong> ogni volta che vedi qualcosa dentro $\\Pi(\\dots)$, <strong>raccogli sempre il numero davanti a $t$</strong> finché sopra non rimane $(t - t_0)$ pulito!',
      beats: [
        {
          label: 'La Formula d’Oro del corso',
          text: 'Non serve imparare mille casi a memoria. Per disegnare <strong>qualsiasi</strong> rettangolo basta una sola formula: $\\Pi\\!\\left(\\frac{t - t_0}{T}\\right)$. Il numero sottratto a $t$ ($t_0$) è il <strong>centro</strong>; il numero al denominatore ($T$) è la <strong>larghezza totale</strong>!',
          speak: 'Ecco la formula che ti farà guadagnare più punti allo scritto: pi greco di t meno t con zero, tutto diviso T. Devi ricordare solo due numeri: t con zero è il centro del rettangolo, e T è la sua larghezza totale.',
          formula: {
            tex: '\\Pi\\!\\left(\\frac{t - t_0}{T}\\right) \\implies \\text{centro } = t_0,\\qquad \\text{larghezza } = |T|',
            meaning: 'Quindi il rettangolo va da $t_0 - T/2$ (bordo sinistro) fino a $t_0 + T/2$ (bordo destro).'
          }
        },
        {
          label: 'Esempio pulito: $\\Pi\\!\\left(\\frac{t - 1}{2}\\right)$',
          text: 'Guarda $\\Pi\\!\\left(\\frac{t - 1}{2}\\right)$: qui la forma è già pulita! Il centro è $t_0 = 1$ e la larghezza è $T = 2$. Spostandoti di metà larghezza ($1$) a sinistra e a destra dal centro $1$, il rettangolo vive sull’intervallo $[0, 2]$ (in verde sul grafico).',
          speak: 'Facciamo un esempio: rettangolo di t meno uno tutto diviso due. Il centro è uno e la larghezza è due. Quindi si allarga di uno a sinistra e uno a destra dal centro: va esattamente da zero a due, come vedi in verde sul grafico.',
          formula: {
            tex: '\\Pi\\!\\left(\\frac{t - 1}{2}\\right) : \\quad t_0 = 1,\\; T = 2 \\implies \\text{supporto } [1-1,\\; 1+1] = [0,\\; 2]',
            meaning: 'E se è moltiplicato per $A$, la sua energia è subito $E = A^2 \\cdot |T|$!'
          }
        },
        {
          label: 'ATTENZIONE · La Trappola #1 allo scritto!',
          text: 'Adesso guarda $\\Pi\\!\\left(\\frac{t}{2} - 1\\right)$: sembra uguale, vero? <strong>SBAGLIATO!</strong> Perché qui il $-1$ NON è diviso per $2$! Fai il denominatore comune: $\\frac{t}{2} - 1 = \\frac{t - 2}{2}$. Il vero centro è $t_0 = 2$ (intervallo $[1, 3]$, in rosso sul grafico)!',
          speak: 'Ora attento alla trappola numero uno dell’esame! Guarda rettangolo di t mezzi meno uno. Sembra identico a prima, ma è diverso! Perché il meno uno non è diviso per due. Se fai il denominatore comune viene t meno due tutto diviso due: il vero centro è due, non uno! Guarda il rettangolo rosso che scivola da uno a tre.',
          formula: {
            tex: '\\Pi\\!\\left(\\frac{t}{2} - 1\\right) = \\Pi\\!\\left(\\frac{t - 2}{2}\\right) \\implies \\text{centro } t_0 = 2,\\; \\text{intervallo } [1,\\; 3]',
            meaning: 'Traslazione e scalatura NON commutano: metti sempre tutto nella forma $(t - t_0)/T$!'
          }
        }
      ],
      draw: drawStep5
    },
    {
      id: 'scrivere-da-grafico',
      topic: '1.2 · Metodo pratico per lo scritto',
      title: 'Come scrivere la formula guardando un disegno',
      analogy: 'È come ritagliare due figure con le forbici e incollarle una accanto all’altra.',
      canvasTag: 'Costruzione passo-passo da grafico',
      jumpHref: '#sec-esercizi',
      jumpLabel: 'Fai pratica con gli 8 esercizi svolti ↓',
      tip: '<strong>Trucco salva-calcoli:</strong> se due pezzi NON si sovrappongono mai, non fare il quadrato del binomio $(s_1+s_2)^2$ con il doppio prodotto! Il doppio prodotto è zero, quindi $E_{tot} = E_1 + E_2$!',
      beats: [
        {
          label: 'Passo 1 · Dividi il disegno in pezzi separati',
          text: 'All’esame ti danno un grafico a pezzi, per esempio una salita dritta da $0$ a $1$ sull’intervallo $[0,1]$, seguita da un tratto piatto alto $1$ su $[1,2]$. Prima cosa: <strong>spezza il disegno</strong> in zone che non si toccano mai.',
          speak: 'Adesso vediamo come si risolve un vero esercizio d’esame: ti danno un disegno e ti chiedono di scrivere la formula e calcolare l’energia. Primo passo semplicissimo: dividi il grafico in zone separate che non si sovrappongono. Qui abbiamo una rampa da zero a uno, e un rettangolo da uno a due.'
        },
        {
          label: 'Passo 2 · Ritaglia ogni pezzo col suo rettangolo $\\Pi$',
          text: 'La salita tra $0$ e $1$ è la retta $y = t$, ma la retta continuerebbe all’infinito! Allora la <strong>ritagliamo</strong> moltiplicandola per il rettangolo su $[0,1]$, cioè $\\Pi(t - 0.5)$. Poi sommiamo il rettangolo su $[1,2]$, cioè $\\Pi(t - 1.5)$.',
          speak: 'Secondo passo: per il primo pezzo prendi la retta y uguale a t, e per accenderla solo tra zero e uno la moltiplichi per il rettangolo centrato in zero virgola cinque. Poi sommi semplicemente il secondo pezzo, che è un rettangolo centrato in uno virgola cinque.',
          formula: {
            tex: 's(t) = \\underbrace{t\\,\\Pi(t - 0.5)}_{\\text{rampa su } [0,1]} + \\underbrace{\\Pi(t - 1.5)}_{\\text{piatto su } [1,2]}',
            meaning: 'Il rettangolo funziona come delle "forbici matematiche" che tengono viva la curva solo dove serve.'
          }
        },
        {
          label: 'Passo 3 · Calcola l’energia pezzo per pezzo',
          text: 'Siccome i due pezzi vivono su intervalli diversi ($[0,1]$ e $[1,2]$), quando elevi al quadrato il doppio prodotto è zero! Calcoli l’energia del primo pezzo ($\\int_0^1 t^2\\dd t = \\frac{1}{3}$), quella del secondo ($1$), e le sommi: $E = \\frac{4}{3}$!',
          speak: 'Terzo passo: l’energia totale! Poiché i due pezzi non si sovrappongono mai, puoi calcolare l’energia di ciascun pezzo separatamente e poi sommarle. La rampa ha energia un terzo, il rettangolo ha energia uno, quindi l’energia totale è quattro terzi. Facilissimo!',
          formula: {
            tex: 'E_s = E_1 + E_2 = \\int_0^1 t^2\\dd t + \\int_1^2 1^2\\dd t = \\frac{1}{3} + 1 = \\frac{4}{3}',
            meaning: 'Questa tecnica ti risolve in 2 minuti quasi tutti i primi esercizi di Comitini!'
          }
        }
      ],
      draw: drawStep6
    },
    {
      id: 'riemann-lebesgue',
      topic: '1.3 · Integrale di Lebesgue senza panico',
      title: 'Riemann vs Lebesgue: l’analogia del cassiere',
      analogy: 'Due modi diversi di contare le stesse monete sul bancone.',
      canvasTag: 'Riemann (verticale) vs Lebesgue (orizzontale)',
      jumpHref: '#sec-lebesgue',
      jumpLabel: 'Gioca col Laboratorio 3 (Riemann vs Lebesgue) ↓',
      tip: '<strong>Tranquillizzati:</strong> negli esercizi pratici calcolerai gli integrali con le solite primitive del liceo! Lebesgue serve solo a rendere la teoria a prova di segnali "spigolosi" o pieni di buchi.',
      beats: [
        {
          label: 'Come fa Riemann (quello del liceo)',
          text: 'Immagina di avere tante monete sparse sul tavolo. <strong>Riemann</strong> le somma <strong>in ordine da sinistra a destra</strong>: 1€ + 2€ + 1€ + 50c... Sul grafico vuol dire tagliare l’asse orizzontale $x$ in tante <strong>fette verticali</strong> sottili.',
          speak: 'Molti studenti si spaventano appena sentono il nome integrale di Lebesgue, ma l’idea è di una semplicità disarmante! Immagina un cassiere che deve contare un mucchio di monete sul tavolo. Riemann, quello che hai visto al liceo, le somma da sinistra verso destra una alla volta: sul grafico taglia l’asse x in fette verticali.',
          formula: {
            tex: '\\text{Riemann: } \\sum_k f(x_k)\\,\\Delta x_k \\quad (\\text{taglia l’asse } x \\text{ in verticale})',
            meaning: 'Funziona bene sulle curve lisce, ma va in crisi se la funzione salta impazzita in ogni punto.'
          }
        },
        {
          label: 'L’idea geniale di Lebesgue',
          text: '<strong>Lebesgue</strong> è un cassiere più furbo: prima <strong>raggruppa tutte le monete uguali</strong> (tutti i 2€, tutti gli 1€, tutti i 50c) e poi moltiplica ogni valore per quanto è grande il gruppo! Sul grafico taglia l’asse verticale $y$ in <strong>fasce orizzontali</strong> e guarda quali pezzi di $x$ ci finiscono dentro ($f^{-1}(I_i)$).',
          speak: 'Lebesgue invece è un cassiere più furbo: prima raggruppa tutte le monete dello stesso valore, e poi moltiplica il valore per la quantità! Sul grafico significa tagliare l’asse verticale y in fasce orizzontali, e misurare sull’asse x la lunghezza di tutti i pezzetti che hanno quell’altezza.',
          formula: {
            tex: '\\text{Lebesgue: } \\sum_i y_i\\,\\mu\\!\\left(f^{-1}(I_i)\\right) \\quad (\\text{taglia l’asse } y \\text{ in orizzontale})',
            meaning: 'Qui $\\mu(\\dots)$ significa semplicemente "la lunghezza totale" (misura di Lebesgue) dei pezzetti sull’asse $x$.'
          }
        },
        {
          label: 'Perché è più potente? La funzione di Dirichlet!',
          text: 'Prendi la funzione "mostro" di <strong>Dirichlet</strong>: vale $1$ sui numeri razionali (frazioni) e $0$ sugli irrazionali. Riemann si blocca! Ma per Lebesgue è banale: ci sono solo due valori ($1$ e $0$). Siccome i razionali hanno lunghezza totale $0$, l’integrale vale $1\\cdot 0 + 0\\cdot 1 = 0$!',
          speak: 'Perché Lebesgue è più potente? Prendi la funzione di Dirichlet, che vale uno sulle frazioni e zero sugli irrazionali. Riemann va completamente in crisi. Lebesgue invece fa in un attimo: uno per la misura dei razionali che è zero, più zero per il resto, risultato esatto zero!',
          formula: {
            tex: 'D(x) = \\begin{cases} 1 & x \\in \\mathbb{Q} \\\\ 0 & x \\notin \\mathbb{Q} \\end{cases} \\implies \\int_0^1 D(x)\\dd x = 1\\cdot \\mu(\\mathbb{Q}\\cap[0,1]) + 0\\cdot 1 = 0',
            meaning: 'Sulle funzioni normali Riemann e Lebesgue danno lo stesso risultato; su quelle "strane" vince sempre Lebesgue!'
          }
        }
      ],
      draw: drawStep7
    },
    {
      id: 'misura-nulla-qo',
      topic: '1.3b · Un concetto chiave all’orale',
      title: 'Insiemi di misura nulla e "uguali quasi ovunque"',
      analogy: 'Un granello di polvere su un tavolo non cambia la superficie del tavolo.',
      canvasTag: 'Punti isolati: ΔArea = 0',
      jumpHref: '#sec-sinc-l1-l2',
      jumpLabel: 'Leggi la dimostrazione di μ({c})=0 ↓',
      tip: '<strong>Formula da ricordare all’orale:</strong> $\\int |f - g|^2 \\dd x = 0$ NON vuol dire $f(x)=g(x)$ in ogni singolo punto, ma vuol dire <strong>$f(x) = g(x)$ quasi ovunque (q.o.)</strong>!',
      beats: [
        {
          label: 'Quanto è largo un singolo punto?',
          text: 'Un intervallo da $a$ a $b$ ha lunghezza $b - a$. Ma un <strong>punto singolo</strong> $\\{c\\}$ puoi chiuderlo dentro un intervallino largo $\\varepsilon$ piccolo quanto vuoi ($0.0001$, $0.0000001$, …). Quindi la sua misura di Lebesgue è <strong>esattamente zero</strong>!',
          speak: 'Adesso capiamo una frase che troverai in tutto il corso: uguali quasi ovunque. Quanto è largo un singolo punto sulla retta? Zero! Perché puoi racchiuderlo in un intervallino stretto quanto vuoi. Quindi un punto isolato ha misura di Lebesgue uguale a zero.',
          formula: {
            tex: '\\mu(\\{c\\}) = 0 \\qquad\\text{e anche per infiniti punti numerabili: } \\mu(\\mathbb{Q}) = 0',
            meaning: 'Anche sommando infiniti zeri (un’infinità numerabile, come gli interi o le frazioni) resta comunque misura zero!'
          }
        },
        {
          label: 'Cosa succede se "sporchi" un segnale in pochi punti?',
          text: 'Guarda il grafico: abbiamo un segnale pulito $f(t)$ e poi creiamo $g(t)$ cambiando il valore in $3$ punti isolati (i puntini rossi in alto). Quei $3$ puntini hanno base larga ZERO: quindi l’area sotto la curva <strong>non cambia nemmeno di un miliardesimo</strong>!',
          speak: 'Guarda cosa succede sul grafico: prendiamo un segnale pulito e spostiamo tre punti isolati verso l’alto. Sembrano tre errori, ma ognuno di quei punti ha larghezza zero! Quindi l’integrale, cioè l’area sotto la curva, resta identico al centesimo.',
          formula: {
            tex: 'f(t) = g(t) \\text{ q.o.} \\iff \\mu\\!\\left(\\{t \\in \\R : f(t) \\neq g(t)\\}\\right) = 0',
            meaning: 'Si legge: "$f$ e $g$ sono uguali quasi ovunque" (cioè possono differire al massimo su un insieme di misura nulla).'
          }
        },
        {
          label: 'Perché agli ingegneri conviene tantissimo?',
          text: 'Perché non dobbiamo impazzire a chiederci se nei punti di salto del rettangolo $\\Pi(t)$ (cioè in $t = \\pm 1/2$) il valore sia $0$, $1$ oppure $1/2$: sono solo $2$ punti! Per l’energia e per gli integrali di Fourier, due segnali uguali <strong>q.o.</strong> sono indistinguibili.',
          speak: 'Questo ci semplifica enormemente la vita! Nei punti di salto di un rettangolo o di un gradino non importa se il singolo punto vale zero, mezzo o uno: ha misura zero e non cambia né l’energia né le trasformate.',
          formula: {
            tex: '\\int_{-\\infty}^{+\\infty} |f(t) - g(t)|^2 \\dd t = 0 \\iff f(t) = g(t) \\text{ q.o.}',
            meaning: 'Segnali uguali q.o. hanno distanza nulla in $\\Ltwo$: li consideriamo lo stesso elemento dello spazio!'
          }
        }
      ],
      draw: drawStep8
    },
    {
      id: 'spazi-l1-l2-sinc',
      topic: '1.3b · Classico d’esame',
      title: 'Gli spazi $\\mathcal{L}^1$ e $\\mathcal{L}^2$: il caso della $\\sinc(t)$',
      analogy: 'Elevare al quadrato un numero piccolo (come $0.1$) lo fa diventare piccolissimo ($0.01$)!',
      canvasTag: '|sinc(t)| ∉ L¹ vs |sinc(t)|² ∈ L²',
      jumpHref: '#sec-sinc-l1-l2',
      jumpLabel: 'Leggi la dimostrazione grafica di Mangione ↓',
      tip: '<strong>Domanda classica dell’orale:</strong> "Fammi un esempio di un segnale di energia finita ($\\in \\Ltwo$) che però NON è assolutamente integrabile ($\\notin \\Lone$)." Risposta immediata: <strong>$\\sinc(t)$!</strong>',
      beats: [
        {
          label: 'Traduzione semplice di $\\mathcal{L}^1$ e $\\mathcal{L}^2$',
          text: 'Non lasciarti intimorire dalle lettere eleganti! Dire $s \\in \\mathcal{L}^1(\\R)$ significa semplicemente che <strong>l’area di $|s(t)|$ è finita</strong>. Dire $s \\in \\mathcal{L}^2(\\R)$ significa che <strong>l’energia (l’area di $|s(t)|^2$) è finita</strong>.',
          speak: 'Quando sui libri leggi elle uno ed elle due, traduci subito in italiano semplice! Un segnale sta in elle uno se l’area del suo valore assoluto è finita. Sta in elle due se la sua energia, cioè l’area del quadrato, è finita.',
          formula: {
            tex: 's \\in \\Lone \\iff \\int_{\\R}|s(t)|\\dd t < \\infty \\qquad\\Big|\\qquad s \\in \\Ltwo \\iff \\int_{\\R}|s(t)|^2\\dd t < \\infty',
            meaning: '$\\Ltwo$ è semplicemente la "casa" matematica di tutti i segnali di energia finita!'
          }
        },
        {
          label: 'Perché $\\sinc(t)$ NON sta in $\\mathcal{L}^1$?',
          text: 'Guarda la curva rossa $|\\sinc(t)| = \\frac{|\\sin(\\pi t)|}{\\pi |t|}$: le sue "gobbe" diminuiscono piano, come $\\frac{1}{n}$ ($1, \\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}\\dots$). La serie armonica $\\sum \\frac{1}{n}$ diverge all’infinito! Quindi l’area totale di $|\\sinc(t)|$ è <strong>infinita</strong>.',
          speak: 'Ora guarda l’esempio più famoso del corso: la funzione sinc di t. Se prendi il valore assoluto, le sue gobbe scendono troppo lentamente, come uno su n. Sommando tutte le gobbe ottieni la serie armonica, che va all’infinito! Quindi sinc non sta in elle uno.',
          formula: {
            tex: '\\int_{-\\infty}^{+\\infty} |\\sinc(t)|\\dd t \\ge \\frac{2}{\\pi}\\sum_{n=1}^{\\infty}\\frac{1}{n} = +\\infty \\implies \\sinc \\notin \\Lone',
            meaning: 'Le code di $|\\sinc(t)|$ si spengono troppo lentamente ($\\sim 1/t$).'
          }
        },
        {
          label: 'Ma $\\sinc(t)$ SÌ che sta in $\\mathcal{L}^2$!',
          text: 'Quando invece <strong>eleviamo al quadrato</strong> (curva verde $|\\sinc(t)|^2$), i numeri piccoli diventano minuscoli! Le gobbe crollano come $\\frac{1}{n^2}$ ($1, \\frac{1}{4}, \\frac{1}{9}, \\frac{1}{16}\\dots$), che converge velocissimo! L’energia totale è finita e vale esattamente $1$!',
          speak: 'Ma guarda cosa succede se eleviamo al quadrato! Un decimo al quadrato diventa un centesimo: le gobbe vengono schiacciate subito a zero come uno su n quadro, che ha somma finita! Quindi sinc sta in elle due, e la sua energia totale vale esattamente uno!',
          formula: {
            tex: '\\int_{-\\infty}^{+\\infty} |\\sinc(t)|^2\\dd t = 1 < \\infty \\implies \\sinc \\in \\Ltwo',
            meaning: 'Morale: $\\Ltwo$ e $\\Lone$ su tutta la retta $\\R$ non si contengono a vicenda!'
          }
        }
      ],
      draw: drawStep9
    },
    {
      id: 'teoremi-l2',
      topic: '1.4 · Teoremi d’Orale 1 e 2',
      title: 'Somma in $\\mathcal{L}^2$ e Disuguaglianza di Schwarz',
      analogy: 'Due regole che ci assicurano che sommando o moltiplicando segnali di energia finita non "rompiamo" niente.',
      canvasTag: 'Chiusura di L² + Limite di Schwarz',
      jumpHref: '#sec-spazi-lp',
      jumpLabel: 'Leggi le dimostrazioni complete riga per riga ↓',
      tip: '<strong>Segreto per l’orale:</strong> per dimostrare la chiusura di $\\Ltwo$ parti sempre da $(|f|-|g|)^2 \\ge 0$! Da quella sola riga esce $2|f||g| \\le |f|^2+|g|^2$, e il teorema è già finito in 3 passaggi!',
      beats: [
        {
          label: 'Teorema 1 · Se sommo due segnali in $\\Ltwo$, resto in $\\Ltwo$?',
          text: 'Sì! Immagina di sommare due segnali di energia finita $f$ e $g$. Per dimostrare che anche $f+g$ ha energia finita, usiamo un trucco geniale delle scuole medie: qualsiasi numero al quadrato è $\\ge 0$, quindi $(|f|-|g|)^2 \\ge 0$. Sviluppando viene fuori $2|f||g| \\le |f|^2 + |g|^2$!',
          speak: 'Eccoci ai primi due teoremi che il professore chiede spesso all’orale, ma vedrai che l’idea è semplicissima! Primo teorema: se sommo due segnali di energia finita, anche la somma ha energia finita? Il trucco geniale parte da una cosa ovvia: il quadrato della differenza tra modulo di f e modulo di g è sempre maggiore o uguale a zero.',
          formula: {
            tex: '(|f| - |g|)^2 \\ge 0 \\;\\Longrightarrow\\; 2|f||g| \\le |f|^2 + |g|^2',
            meaning: 'Questa piccola disuguaglianza ci permette di sostituire il prodotto misto con due quadrati che sappiamo integrare!'
          }
        },
        {
          label: 'Chiusura della somma in un colpo solo',
          text: 'Ora guarda $|f+g|^2$: per la disuguaglianza triangolare è $\\le (|f|+|g|)^2 = |f|^2 + |g|^2 + 2|f||g|$. Sostituendo $2|f||g| \\le |f|^2+|g|^2$ otteniamo che $|f+g|^2$ sta <strong>sempre sotto il "soffitto" $2|f|^2 + 2|g|^2$</strong> (linea tratteggiata gialla sul grafico)! Integrando, entrambi i pezzi sono finiti!',
          speak: 'Adesso guarda sul grafico: il quadrato della somma sta sempre schiacciato sotto il soffitto giallo, che è due volte il quadrato di f più due volte il quadrato di g. Siccome f e g hanno energia finita, anche l’area del soffitto è finita, e quindi la somma sta per forza in elle due!',
          formula: {
            tex: '|f+g|^2 \\le 2|f|^2 + 2|g|^2 \\implies \\int_E |f+g|^2\\dd x \\le 2\\int_E|f|^2\\dd x + 2\\int_E|g|^2\\dd x < \\infty',
            meaning: 'Tradotto: $\\Ltwo$ è uno <strong>spazio vettoriale</strong> (puoi sommare segnali liberamente senza uscirne!).'
          }
        },
        {
          label: 'Teorema 2 · La Disuguaglianza di Schwarz integrale',
          text: 'E se invece di sommarli, <strong>moltiplichiamo</strong> due segnali $f$ e $g^*$ di energia finita? La <strong>Disuguaglianza di Schwarz</strong> garantisce che l’integrale del prodotto esiste finito, e non può mai superare il prodotto delle radici delle due energie!',
          speak: 'Secondo teorema d’esame: la disuguaglianza di Schwarz! Ti dice che se moltiplichi due segnali di energia finita, il modulo dell’integrale del loro prodotto non può mai superare il prodotto delle radici delle loro energie. È fondamentale perché garantisce che il prodotto scalare tra due segnali esista sempre!',
          formula: {
            tex: '\\left|\\int_E f(x)\\,g^*(x)\\dd x\\right| \\le \\sqrt{\\int_E |f(x)|^2\\dd x}\\cdot\\sqrt{\\int_E |g(x)|^2\\dd x}',
            meaning: 'Si dimostra con lo stesso trucco $(a-b)^2 \\ge 0$ usando versioni "normalizzate" di $f$ e $g$!'
          }
        }
      ],
      draw: drawStep10
    },
    {
      id: 'scala-spazi-banach',
      topic: '1.5 · La scala degli spazi',
      title: 'Da Spazio Metrico fino a Spazio di Banach (senza buchi!)',
      analogy: 'Come arredare una stanza passo dopo passo: prima un righello, poi la somma, poi la lunghezza, poi tappiamo tutti i buchi!',
      canvasTag: 'Scala degli Spazi + Esempio 1.2 Garbo',
      jumpHref: '#sec-hilbert',
      jumpLabel: 'Esplora la scala completa e il Laboratorio 4 ↓',
      tip: '<strong>Frase chiave da sapere all’orale:</strong> "Uno spazio di Banach è uno spazio normato <strong>completo</strong>, cioè ogni successione di Cauchy converge a un limite che appartiene <em>ancora</em> allo spazio."',
      beats: [
        {
          label: 'I primi 3 gradini: Metrico → Vettoriale → Normato',
          text: 'Non studiare queste definizioni come parole staccate, ma come una <strong>scala</strong>: allo <strong>Spazio Metrico</strong> dai solo un righello per la distanza $d(x,y)$. Aggiungi somma e prodotto per scalare: hai uno <strong>Spazio Vettoriale</strong>. Aggiungi la "lunghezza" $\\|x\\|$ di ogni elemento: hai uno <strong>Spazio Normato</strong>!',
          speak: 'Per capire gli spazi matematici del capitolo uno, immagina una scala a gradini dove aggiungi uno strumento alla volta. Primo gradino: spazio metrico, hai solo un righello per misurare la distanza. Secondo gradino: spazio vettoriale, puoi sommare segnali. Terzo gradino: spazio normato, ogni segnale ha una sua lunghezza chiamata norma.',
          formula: {
            tex: '\\text{Metrico } (d) \\;\\longrightarrow\\; \\text{Vettoriale } (+, \\cdot) \\;\\longrightarrow\\; \\text{Normato } (\\|x\\|)',
            meaning: 'In $\\Ltwo$, la norma di un segnale è semplicemente la radice della sua energia: $\\|s\\| = \\sqrt{E_s}$!'
          }
        },
        {
          label: 'Cos’è la Completezza? (Niente buchi!)',
          text: 'Immagina una successione di segnali $x_1, x_2, x_3, \\dots$ che si avvicinano sempre di più l’uno all’altro (si chiama <strong>successione di Cauchy</strong>). Se il punto a cui arrivano esiste <em>dentro</em> lo spazio, lo spazio si dice <strong>completo</strong>. Uno spazio normato e completo si chiama <strong>Spazio di Banach</strong>!',
          speak: 'Quarto gradino: lo spazio di Banach! È uno spazio normato che è anche completo, cioè non ha buchi! Cosa vuol dire? Se una fila di segnali si avvicina sempre di più, cioè è una successione di Cauchy, allora il segnale finale verso cui converge appartiene ancora allo stesso spazio.',
          formula: {
            tex: '\\text{Banach} = \\text{Normato} + \\text{Completo} \\quad (\\text{ogni succ. di Cauchy converge dentro lo spazio})',
            meaning: 'Esempio semplice: i numeri razionali $\\mathbb{Q}$ hanno "buchi" (manca $\\sqrt{2}$); i reali $\\R$ sono completi!'
          }
        },
        {
          label: 'L’Esempio 1.2 di Garbo: i trapezi continui "escono" dallo spazio!',
          text: 'Guarda l’animazione sul grafico! I trapezi verdi $f_n(x)$ sono <strong>tutti continui</strong> (nessun salto). Man mano che $n$ cresce, i fianchi diventano sempre più ripidi e convergono al rettangolo giallo $\\Pi(x/2)$… che però ha due <strong>gradini verticali</strong> (è discontinuo!). Quindi le funzioni continue NON sono complete, mentre <strong>$\\Ltwo$ è completo</strong>!',
          speak: 'Guarda l’animazione dell’esempio uno punto due di Garbo: questi trapezi verdi sono funzioni perfettamente continue, senza salti. Ma aumentando n, i loro fianchi diventano verticali e la figura si trasforma in un rettangolo giallo con due gradini bruschi, che non è più continuo! Questo dimostra che lo spazio delle funzioni continue ha dei buchi, mentre elle due è completo.',
          formula: {
            tex: 'f_n \\in C[-2,2] \\;\\xrightarrow{\\;\\|f_n - f\\|_1 = \\frac{1}{n} \\to 0\\;}\\; \\Pi\\!\\left(\\frac{x}{2}\\right) \\notin C[-2,2]',
            meaning: 'Ecco perché in Teoria dei Segnali usiamo $\\Ltwo$ e Lebesgue: lì nessun segnale "scappa via" al limite!'
          }
        }
      ],
      draw: drawStep11
    },
    {
      id: 'spazio-hilbert',
      topic: '1.5b · La cima della scala',
      title: 'Lo Spazio di Hilbert: trattare i segnali come frecce!',
      analogy: 'Un segnale di energia finita ha lunghezza, angolo e proiezione… esattamente come un vettore 2D!',
      canvasTag: 'Frecce e Segnali Ortogonali',
      jumpHref: '#sec-hermitiane',
      jumpLabel: 'Approfondisci Forme Hermitiane e Teorema 3 ↓',
      tip: '<strong>Attento al coniugato!</strong> Nel corso di Garbo il prodotto scalare è lineare a sinistra e <strong>antilineare a destra</strong>: $\\langle x, \\alpha y \\rangle = \\alpha^* \\langle x, y \\rangle$ (il secondo fattore porta il coniugato $*$!).',
      beats: [
        {
          label: 'L’ultimo superpotere: il Prodotto Scalare',
          text: 'Siamo arrivati in cima alla scala: lo <strong>Spazio di Hilbert</strong>! È uno spazio di Banach a cui aggiungiamo un ultimo strumento: il <strong>prodotto scalare</strong> $\\langle x, y \\rangle$. In geometria misura quanto due frecce puntano nella stessa direzione; nei segnali misura quanto due onde si <strong>assomigliano</strong>!',
          speak: 'Eccoci in cima alla scala: lo spazio di Hilbert! È uno spazio di Banach a cui aggiungiamo un ultimo superpotere: il prodotto scalare. Con le frecce della geometria il prodotto scalare misura l’angolo tra due vettori; con i segnali misura quanto due onde si assomigliano!',
          formula: {
            tex: '\\inner{x}{y} = \\int_{-\\infty}^{+\\infty} x(t)\\,y^*(t)\\dd t',
            meaning: 'Nota l’asterisco $^*$ su $y(t)$: è il complesso coniugato, serve perché $\\langle x, x \\rangle = \\int |x(t)|^2\\dd t \\ge 0$ sia sempre reale positivo!'
          }
        },
        {
          label: 'Lunghezza e Ortogonalità ($90^\\circ$)',
          text: 'Dal prodotto scalare nasce subito la lunghezza del segnale ($\\|x\\| = \\sqrt{\\langle x, x\\rangle} = \\sqrt{E_x}$). E quando $\\langle x, y \\rangle = 0$ diciamo che i due segnali sono <strong>ortogonali</strong> ($x \\perp y$): proprio come due frecce a $90^\\circ$, o come un seno e un coseno su un periodo!',
          speak: 'Guarda l’animazione sul grafico: quando l’angolo tra le due frecce arriva a novanta gradi, il loro prodotto scalare si azzera! Per i segnali significa che sono ortogonali, cioè indipendenti, proprio come un seno e un coseno sullo stesso periodo.',
          formula: {
            tex: '\\|x\\| = \\sqrt{\\inner{x}{x}} = \\sqrt{E_x} \\qquad\\Big|\\qquad x \\perp y \\iff \\inner{x}{y} = 0',
            meaning: 'Se due segnali sono ortogonali vale il Teorema di Pitagora: $\\|x+y\\|^2 = \\|x\\|^2 + \\|y\\|^2$!'
          }
        },
        {
          label: 'Teorema 3 (Orale) · Disuguaglianza di Schwarz generale',
          text: 'In ogni spazio con prodotto scalare vale la <strong>Disuguaglianza di Schwarz</strong>: $|\\langle x_1, x_2 \\rangle| \\le \\|x_1\\|\\cdot\\|x_2\\|$. Garbo la dimostra costruendo la norma al quadrato $\\|\\lambda_1 x_1 + \\lambda_2 x_2\\|^2 \\ge 0$ (una forma hermitiana semidefinita positiva $2\\times 2$) e imponendo che il determinante della matrice sia $\\ge 0$!',
          speak: 'Infine, il terzo teorema d’esame del capitolo: la disuguaglianza di Schwarz per il prodotto scalare. Il modulo del prodotto scalare è sempre minore o uguale al prodotto delle due lunghezze! Nei capitoli successivi questo spazio di Hilbert sarà il motore segreto dietro tutta la Serie e la Trasformata di Fourier.',
          formula: {
            tex: '|\\inner{x_1}{x_2}| \\le \\|x_1\\|\\cdot\\|x_2\\| \\quad\\Longleftrightarrow\\quad \\det\\begin{pmatrix} \\|x_1\\|^2 & \\inner{x_1}{x_2} \\\\ \\inner{x_2}{x_1} & \\|x_2\\|^2 \\end{pmatrix} \\ge 0',
            meaning: 'Trovi tutti i passaggi algebrici della matrice $2\\times 2$ svolti uno per uno nella sezione §1.5b qui sotto!'
          }
        }
      ],
      draw: drawStep12
    },
    {
      id: 'riepilogo-finale',
      topic: '1.7 · Hai finito il Capitolo 1!',
      title: 'Riepilogo in 30 secondi e prossimi passi',
      analogy: 'Ora hai la mappa completa: ogni pezzo del Capitolo 1 è al suo posto!',
      canvasTag: 'Mappa mentale del Capitolo 01',
      jumpHref: '#sec-esercizi',
      jumpLabel: 'Inizia subito gli 8 Esercizi Svolti ↓',
      tip: '<strong>Consiglio di studio:</strong> adesso scorri qui sotto, prova a fare gli <strong>8 esercizi svolti</strong> aprendo la soluzione solo dopo aver provato, e poi spunta le 9 caselle della <strong>Checklist d’Esame</strong>!',
      beats: [
        {
          label: 'Le 3 idee pratiche per lo scritto',
          text: '1) Distingui subito <strong>Energia</strong> (secchio finito, $P=0$) da <strong>Potenza</strong> (rubinetto infinito, $E=\\infty$). 2) Usa sempre la formula d’oro $\\Pi\\!\\left(\\frac{t-t_0}{T}\\right)$ raccogliendo il coefficiente di $t$. 3) Spezza i grafici in pezzi disgiunti e somma le loro energie!',
          speak: 'Complimenti, hai completato tutta la videolezione del Capitolo uno! Ricapitoliamo in trenta secondi quello che ti serve davvero. Per lo scritto ricorda tre cose: energia contro potenza, la formula d’oro del rettangolo raccogliendo il coefficiente di t, e il trucco di sommare le energie dei pezzi separati.',
          formula: {
            tex: 'E = \\int |s(t)|^2\\dd t \\qquad\\big|\\qquad \\Pi\\!\\left(\\frac{t - t_0}{T}\\right) \\qquad\\big|\\qquad E_{\\text{tot}} = E_1 + E_2',
            meaning: 'Con queste tre formule in tasca affronti già con sicurezza tutta la prima esercitazione!'
          }
        },
        {
          label: 'Le 3 idee teoriche per l’orale',
          text: '4) <strong>Lebesgue</strong> taglia in orizzontale (fasce su $y$); i punti isolati hanno misura $0$ ($f=g$ q.o.); $\\sinc \\notin \\Lone$ ma $\\sinc \\in \\Ltwo$. 5) Dimostrazioni chiave: chiusura somma in $\\Ltwo$ (da $(|f|-|g|)^2 \\ge 0$) e Schwarz. 6) <strong>Hilbert</strong> = completo + prodotto scalare $\\int x(t)y^*(t)\\dd t$!',
          speak: 'Per l’orale invece tieni a mente: Lebesgue che ragiona a fasce orizzontali e i segnali uguali quasi ovunque; l’esempio della sinc che sta in elle due ma non in elle uno; le dimostrazioni di chiusura di elle due e di Schwarz; e lo spazio di Hilbert che ci fa trattare i segnali come frecce.',
          formula: {
            tex: '\\sinc \\in \\Ltwo \\setminus \\Lone \\qquad\\Big|\\qquad \\inner{x}{y} = \\int x(t)y^*(t)\\dd t \\qquad\\Big|\\qquad |\\inner{x}{y}| \\le \\|x\\|\\|y\\|',
            meaning: 'Sei pronto per mettere alla prova quello che hai capito con i laboratori interattivi e gli 8 esercizi svolti qui sotto!'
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
      ctx.fillText(`Prodotto misto |∫ f·g* dx| = ${Math.round(corr * 100)}% (sempre ≤ limite!)`, barX, y2 - 10);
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
     4. MOTORE DELLA VIDEOLEZIONE (Stato, KaTeX, Web Speech API, Loop Canvas)
     ------------------------------------------------------------------------ */
  function initVideoLesson() {
    const player = document.getElementById('vlPlayer');
    if (!player) return;

    const canvas = document.getElementById('vlCanvas');
    const ctx = canvas.getContext('2d');
    const stepDotsEl = document.getElementById('vlStepDots');
    const progressFill = document.getElementById('vlProgressFill');
    const stepCounterEl = document.getElementById('vlStepCounter');
    const topicChipEl = document.getElementById('vlTopicChip');
    const canvasTagEl = document.getElementById('vlCanvasTag');
    const captionTextEl = document.getElementById('vlCaptionText');
    const captionBeatEl = document.getElementById('vlCaptionBeat');
    const jumpLinkEl = document.getElementById('vlJumpLink');

    const stepTitleEl = document.getElementById('vlStepTitle');
    const stepAnalogyEl = document.getElementById('vlStepAnalogy');
    const beatsListEl = document.getElementById('vlBeatsList');
    const tipSlotEl = document.getElementById('vlTipSlot');

    const playBtn = document.getElementById('vlPlayBtn');
    const prevBtn = document.getElementById('vlPrevBtn');
    const nextBtn = document.getElementById('vlNextBtn');
    const backBeatBtn = document.getElementById('vlBackBeatBtn');
    const fwdBeatBtn = document.getElementById('vlFwdBeatBtn');
    const replayBtn = document.getElementById('vlReplayBtn');
    const revealAllBtn = document.getElementById('vlRevealAllBtn');
    const voiceToggleBtn = document.getElementById('vlVoiceToggle');
    const rateSelect = document.getElementById('vlRateSelect');
    const voiceSelect = document.getElementById('vlVoiceSelect');
    const autoNextCheck = document.getElementById('vlAutoNext');
    const cinemaBtn = document.getElementById('vlCinemaBtn');
    const speechPill = document.getElementById('vlSpeechPill');
    const speechLabel = document.getElementById('vlSpeechLabel');
    const heroStartBtn = document.getElementById('vlHeroStart');

    const scrubberWrap = document.getElementById('vlScrubberWrap');
    const scrubberInput = document.getElementById('vlScrubber');
    const scrubberFill = document.getElementById('vlScrubberFill');
    const scrubberChapters = document.getElementById('vlScrubberChapters');
    const scrubberTooltip = document.getElementById('vlScrubberTooltip');
    const timeCurEl = document.getElementById('vlTimeCur');
    const timeTotalEl = document.getElementById('vlTimeTotal');

    const hasSpeech = typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';

    const state = {
      stepIdx: 0,
      beatIdx: 0,
      maxRevealedBeat: 0,
      isPlaying: false,
      voiceEnabled: hasSpeech,
      rate: 1.0,
      autoNext: true,
      selectedVoiceURI: '',
      voices: [],
      visited: new Set([0]),
      playbackToken: 0,
      timerId: null,
      safetyTimerId: null,
      // Clock per animazioni fluide su Canvas e barra temporale YouTube
      animTime: 0,
      stepElapsed: 0,
      beatElapsed: 0,
      beatSpeechSec: 0,
      isScrubbing: false,
      wasPlayingBeforeScrub: false,
      lastFrameTs: performance.now(),
      W: 640,
      H: 400
    };

    /* --- Timeline continua stile YouTube (tutti i beat mappati in secondi) --- */
    const timelineSegs = [];
    const stepStartTimes = [];
    let totalBaseSec = 0;

    function stripPlainText(htmlStr) {
      return String(htmlStr || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    }

    function formatTime(sec) {
      const s = Math.max(0, Math.round(sec));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }

    function buildScrubberTimeline() {
      timelineSegs.length = 0;
      stepStartTimes.length = 0;
      let cursor = 0;
      STEPS.forEach((step, sIdx) => {
        stepStartTimes.push(cursor);
        step.beats.forEach((b, bIdx) => {
          const spoken = b.speak || stripPlainText(b.text);
          const dur = Math.max(4.0, spoken.length / 14.2 + 0.6);
          timelineSegs.push({
            stepIdx: sIdx,
            beatIdx: bIdx,
            start: cursor,
            end: cursor + dur,
            dur,
            stepTitle: stripPlainText(step.title),
            beatLabel: b.label
          });
          cursor += dur;
        });
      });
      totalBaseSec = Math.max(1, cursor);

      if (scrubberChapters) {
        scrubberChapters.innerHTML = '';
        stepStartTimes.forEach((t, idx) => {
          if (idx === 0) return;
          const notch = document.createElement('span');
          notch.className = 'vl-scrubber-notch';
          notch.style.left = `${((t / totalBaseSec) * 100).toFixed(2)}%`;
          scrubberChapters.appendChild(notch);
        });
      }
      if (timeTotalEl) {
        timeTotalEl.textContent = formatTime(totalBaseSec / state.rate);
      }
    }

    function getFlatIndex(sIdx, bIdx) {
      return timelineSegs.findIndex((seg) => seg.stepIdx === sIdx && seg.beatIdx === bIdx);
    }

    function findSegmentAtFraction(frac) {
      const targetSec = clamp(frac, 0, 0.9999) * totalBaseSec;
      for (let i = 0; i < timelineSegs.length; i++) {
        if (targetSec <= timelineSegs[i].end || i === timelineSegs.length - 1) {
          return { seg: timelineSegs[i], targetSec };
        }
      }
      return { seg: timelineSegs[0], targetSec: 0 };
    }

    function syncScrubberUI() {
      if (!timelineSegs.length) return;
      const flatIdx = getFlatIndex(state.stepIdx, state.beatIdx);
      const seg = timelineSegs[flatIdx >= 0 ? flatIdx : 0];
      const inner = Math.min(seg.dur * 0.96, state.beatSpeechSec * state.rate);
      const curBaseSec = seg.start + inner;
      const frac = clamp(curBaseSec / totalBaseSec, 0, 1);

      if (scrubberFill) scrubberFill.style.width = `${(frac * 100).toFixed(2)}%`;
      if (progressFill) progressFill.style.width = `${(frac * 100).toFixed(2)}%`;
      if (scrubberInput && !state.isScrubbing) {
        scrubberInput.value = String(Math.round(frac * 1000));
      }
      if (timeCurEl) timeCurEl.textContent = formatTime(curBaseSec / state.rate);
      if (timeTotalEl) timeTotalEl.textContent = formatTime(totalBaseSec / state.rate);
    }

    /* --- Rendering KaTeX sicuro (inline e display) --- */
    function renderMathSafe(el, attempt = 0) {
      if (!el) return;
      if (typeof window.renderMathInElement === 'function' && typeof window.renderTDSMath === 'function') {
        window.renderTDSMath(el);
        return;
      }
      if (attempt < 15) {
        setTimeout(() => renderMathSafe(el, attempt + 1), 180);
      }
    }

    function renderFormulaTex(container, tex) {
      if (!container) return;
      if (typeof window.katex !== 'undefined' && typeof window.katex.render === 'function') {
        try {
          window.katex.render(tex, container, {
            displayMode: true,
            macros: (window.TDS_MATH_CONFIG && window.TDS_MATH_CONFIG.macros) || {},
            throwOnError: false,
            strict: 'ignore'
          });
          return;
        } catch (_) {}
      }
      container.textContent = `$$${tex}$$`;
      renderMathSafe(container);
    }

    /* --- Gestione Voci Italiane Web Speech API --- */
    function loadItalianVoices() {
      if (!hasSpeech) {
        if (voiceSelect) {
          voiceSelect.innerHTML = '<option value="">Sintesi vocale non disponibile</option>';
          voiceSelect.disabled = true;
        }
        return;
      }
      const all = window.speechSynthesis.getVoices() || [];
      const italian = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith('it'));
      state.voices = italian.length ? italian : all;

      if (voiceSelect) {
        voiceSelect.innerHTML = '';
        if (italian.length === 0) {
          const opt = document.createElement('option');
          opt.value = '';
          opt.textContent = 'Voce italiana di default (it-IT)';
          voiceSelect.appendChild(opt);
        } else {
          // Ordina preferendo voci Google / Microsoft Natural italiane
          italian.sort((a, b) => {
            const score = (v) =>
              (/natural|google|elsa|diego|alice|federica/i.test(v.name) ? 2 : 0) +
              (v.lang.toLowerCase() === 'it-it' ? 1 : 0);
            return score(b) - score(a);
          });
          italian.forEach((v) => {
            const opt = document.createElement('option');
            opt.value = v.voiceURI;
            opt.textContent = `${v.name.replace(/Microsoft |Google /g, '')} (${v.lang})`;
            voiceSelect.appendChild(opt);
          });
          if (!state.selectedVoiceURI && italian[0]) {
            state.selectedVoiceURI = italian[0].voiceURI;
          }
          voiceSelect.value = state.selectedVoiceURI;
        }
      }
    }

    if (hasSpeech) {
      loadItalianVoices();
      window.speechSynthesis.onvoiceschanged = loadItalianVoices;
    }

    function setSpeechPill(mode, text) {
      if (!speechPill || !speechLabel) return;
      speechPill.classList.toggle('is-speaking', mode === 'speaking');
      speechLabel.textContent = text;
    }

    function clearTimersAndSpeech() {
      state.playbackToken += 1;
      if (state.timerId) {
        clearTimeout(state.timerId);
        state.timerId = null;
      }
      if (state.safetyTimerId) {
        clearTimeout(state.safetyTimerId);
        state.safetyTimerId = null;
      }
      if (hasSpeech) {
        try {
          window.speechSynthesis.cancel();
        } catch (_) {}
      }
    }

    /* --- Timeline dei 14 Step --- */
    function buildTimeline() {
      stepDotsEl.innerHTML = '';
      STEPS.forEach((step, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vl-step-dot';
        btn.textContent = String(idx + 1).padStart(2, '0');
        btn.title = `Step ${idx + 1}: ${step.title}`;
        btn.addEventListener('click', () => {
          const keepPlaying = state.isPlaying;
          goToStep(idx, keepPlaying);
        });
        stepDotsEl.appendChild(btn);
      });
    }

    function updateChrome() {
      const step = STEPS[state.stepIdx];
      stepCounterEl.textContent = `Step ${state.stepIdx + 1} / ${STEPS.length}`;
      topicChipEl.textContent = step.topic;
      canvasTagEl.textContent = step.canvasTag;
      if (jumpLinkEl) {
        jumpLinkEl.href = step.jumpHref;
        jumpLinkEl.textContent = step.jumpLabel;
      }

      // Barra avanzamento complessiva (step + frazione beat)
      const beatFrac = (state.beatIdx + 1) / step.beats.length;
      const pct = ((state.stepIdx + beatFrac) / STEPS.length) * 100;
      progressFill.style.width = `${pct.toFixed(1)}%`;

      // Pallini timeline
      const dots = stepDotsEl.querySelectorAll('.vl-step-dot');
      dots.forEach((d, idx) => {
        d.classList.toggle('is-active', idx === state.stepIdx);
        d.classList.toggle('is-visited', idx !== state.stepIdx && state.visited.has(idx));
      });

      // Pulsanti trasporto
      prevBtn.disabled = state.stepIdx === 0;
      nextBtn.disabled = state.stepIdx === STEPS.length - 1;
      const flatNow = getFlatIndex(state.stepIdx, state.beatIdx);
      if (backBeatBtn) backBeatBtn.disabled = flatNow <= 0;
      if (fwdBeatBtn) fwdBeatBtn.disabled = flatNow >= timelineSegs.length - 1;
      playBtn.classList.toggle('is-playing', state.isPlaying);
      playBtn.textContent = state.isPlaying ? '⏸ Pausa' : '▶ Play';

      voiceToggleBtn.textContent = state.voiceEnabled ? '🔊 Voce ON' : '🔇 Voce OFF';
      syncScrubberUI();
    }

    /* --- Rendering dello Step e comparsa progressiva dei Beat + KaTeX --- */
    function renderStepHeader() {
      const step = STEPS[state.stepIdx];
      stepTitleEl.innerHTML = step.title;
      stepAnalogyEl.innerHTML = `<strong>Analogia facile:</strong> ${step.analogy}`;
      renderMathSafe(stepTitleEl);
      renderMathSafe(stepAnalogyEl);
    }

    function renderBeats(animateNewest) {
      const step = STEPS[state.stepIdx];
      beatsListEl.innerHTML = '';

      for (let i = 0; i <= state.maxRevealedBeat && i < step.beats.length; i++) {
        const b = step.beats[i];
        const card = document.createElement('div');
        card.className = 'vl-beat-card';
        if (i === state.beatIdx) card.classList.add('is-current');
        else if (i < state.beatIdx) card.classList.add('is-done');
        if (!animateNewest || i < state.maxRevealedBeat) {
          card.style.animation = 'none';
        }

        const head = document.createElement('div');
        head.className = 'vl-beat-head';
        head.innerHTML = `<span class="vl-beat-num">${i + 1}</span><span class="vl-beat-label">${b.label}</span>`;
        card.appendChild(head);

        const p = document.createElement('p');
        p.className = 'vl-beat-text';
        p.innerHTML = b.text;
        card.appendChild(p);

        if (b.formula) {
          const fBox = document.createElement('div');
          fBox.className = 'vl-formula-box';
          if (!animateNewest || i < state.maxRevealedBeat) {
            fBox.style.animation = 'none';
          }
          const fMath = document.createElement('div');
          fMath.className = 'vl-formula-math';
          fBox.appendChild(fMath);
          renderFormulaTex(fMath, b.formula.tex);

          if (b.formula.meaning) {
            const fMean = document.createElement('div');
            fMean.className = 'vl-formula-meaning';
            fMean.innerHTML = `💡 ${b.formula.meaning}`;
            fBox.appendChild(fMean);
          }
          card.appendChild(fBox);
        }

        // Cliccare su un blocco già visibile permette di riascoltarlo subito!
        card.addEventListener('click', () => {
          state.beatIdx = i;
          state.beatElapsed = 0;
          state.beatSpeechSec = 0;
          updateBeatHighlightAndCaption();
          if (state.isPlaying) {
            speakCurrentBeat();
          }
        });

        beatsListEl.appendChild(card);
        renderMathSafe(card);
      }

      // Tip finale quando si raggiunge l'ultimo beat dello step
      tipSlotEl.innerHTML = '';
      if (state.maxRevealedBeat >= step.beats.length - 1 && step.tip) {
        const tipEl = document.createElement('div');
        tipEl.className = 'vl-tip-card';
        tipEl.innerHTML = `🎯 ${step.tip}`;
        tipSlotEl.appendChild(tipEl);
        renderMathSafe(tipEl);
      }

      updateBeatHighlightAndCaption();

      // Scorri dolcemente fino all'ultimo blocco comparso
      const activeCard = beatsListEl.querySelector('.vl-beat-card.is-current');
      if (activeCard && typeof activeCard.scrollIntoView === 'function') {
        activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    function updateBeatHighlightAndCaption() {
      const step = STEPS[state.stepIdx];
      const beat = step.beats[state.beatIdx];
      const cards = beatsListEl.querySelectorAll('.vl-beat-card');
      cards.forEach((c, idx) => {
        c.classList.toggle('is-current', idx === state.beatIdx);
        c.classList.toggle('is-done', idx < state.beatIdx);
      });

      if (captionBeatEl) {
        captionBeatEl.textContent = `Passaggio ${state.beatIdx + 1} di ${step.beats.length} · ${beat.label}`;
      }
      if (captionTextEl) {
        captionTextEl.innerHTML = beat.text;
        renderMathSafe(captionTextEl);
      }
      updateChrome();
    }

    /* --- Controllo Voce + Avanzamento Sequenziale --- */
    function onBeatFinished(token) {
      if (token !== state.playbackToken || !state.isPlaying) return;
      const step = STEPS[state.stepIdx];

      if (state.beatIdx < step.beats.length - 1) {
        // Piccola pausa naturale tra una battuta e la successiva
        state.timerId = setTimeout(() => {
          if (token !== state.playbackToken || !state.isPlaying) return;
          state.beatIdx += 1;
          state.beatElapsed = 0;
          state.beatSpeechSec = 0;
          const isNewReveal = state.beatIdx > state.maxRevealedBeat;
          if (isNewReveal) state.maxRevealedBeat = state.beatIdx;
          renderBeats(isNewReveal);
          speakCurrentBeat();
        }, 480);
      } else if (state.autoNext && state.stepIdx < STEPS.length - 1) {
        // Pausa breve e passa automaticamente allo step successivo
        setSpeechPill('idle', 'Passo allo step successivo…');
        state.timerId = setTimeout(() => {
          if (token !== state.playbackToken || !state.isPlaying) return;
          goToStep(state.stepIdx + 1, true);
        }, 1250);
      } else {
        // Fine della videolezione (o fine step senza auto-avanza)
        state.isPlaying = false;
        setSpeechPill('idle', state.stepIdx === STEPS.length - 1 ? 'Videolezione completata!' : 'Step completato');
        updateChrome();
      }
    }

    function speakCurrentBeat() {
      clearTimersAndSpeech();
      if (!state.isPlaying) return;

      const token = state.playbackToken;
      const step = STEPS[state.stepIdx];
      const beat = step.beats[state.beatIdx];
      const spokenText = beat.speak || beat.text.replace(/<[^>]+>/g, '');

      // Modalità solo visiva (Voce OFF o browser senza Web Speech API)
      if (!state.voiceEnabled || !hasSpeech) {
        setSpeechPill('idle', 'Modalità muta (auto-avanza)');
        const ms = Math.max(3600, Math.round((spokenText.length * 56) / state.rate));
        state.timerId = setTimeout(() => onBeatFinished(token), ms);
        return;
      }

      try {
        const utter = new SpeechSynthesisUtterance(spokenText);
        utter.lang = 'it-IT';
        utter.rate = state.rate;
        utter.pitch = 1.0;

        if (state.selectedVoiceURI && state.voices.length) {
          const found = state.voices.find((v) => v.voiceURI === state.selectedVoiceURI);
          if (found) utter.voice = found;
        }

        utter.onstart = () => {
          if (token !== state.playbackToken) return;
          setSpeechPill('speaking', 'Voce IT attiva…');
        };

        utter.onend = () => {
          if (token !== state.playbackToken) return;
          if (state.safetyTimerId) {
            clearTimeout(state.safetyTimerId);
            state.safetyTimerId = null;
          }
          onBeatFinished(token);
        };

        utter.onerror = (ev) => {
          if (token !== state.playbackToken) return;
          // Se interrotto manualmente non fa nulla; altrimenti usa timer fallback
          if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
          setSpeechPill('idle', 'Voce non disponibile · proseguo con timer');
          const ms = Math.max(3500, Math.round((spokenText.length * 55) / state.rate));
          state.timerId = setTimeout(() => onBeatFinished(token), ms);
        };

        setSpeechPill('speaking', 'Voce IT attiva…');
        window.speechSynthesis.speak(utter);

        // Rete di sicurezza nel caso un browser blocchi onend
        const safetyMs = Math.max(15000, Math.round((spokenText.length * 145) / state.rate));
        state.safetyTimerId = setTimeout(() => {
          if (token !== state.playbackToken || !state.isPlaying) return;
          try { window.speechSynthesis.cancel(); } catch (_) {}
          onBeatFinished(token);
        }, safetyMs);
      } catch (_) {
        setSpeechPill('idle', 'Timer automatico attivo');
        const ms = Math.max(3600, Math.round((spokenText.length * 56) / state.rate));
        state.timerId = setTimeout(() => onBeatFinished(token), ms);
      }
    }

    function play() {
      if (state.isPlaying) return;
      state.isPlaying = true;
      updateChrome();
      speakCurrentBeat();
    }

    function pause() {
      state.isPlaying = false;
      clearTimersAndSpeech();
      setSpeechPill('idle', 'In pausa');
      updateChrome();
    }

    function togglePlay() {
      if (state.isPlaying) pause();
      else play();
    }

    function goToStep(idx, autoStart, targetBeat = 0, animate = true) {
      const target = clamp(idx, 0, STEPS.length - 1);
      const bTarget = clamp(targetBeat, 0, STEPS[target].beats.length - 1);
      const stepChanged = target !== state.stepIdx || state.stepElapsed === 0;
      clearTimersAndSpeech();
      state.stepIdx = target;
      state.beatIdx = bTarget;
      state.maxRevealedBeat = stepChanged ? bTarget : Math.max(state.maxRevealedBeat, bTarget);
      if (stepChanged) state.stepElapsed = 0;
      state.beatElapsed = 0;
      state.beatSpeechSec = 0;
      state.visited.add(target);
      state.isPlaying = Boolean(autoStart);

      renderStepHeader();
      renderBeats(animate);
      updateChrome();

      if (state.isPlaying) {
        speakCurrentBeat();
      } else {
        setSpeechPill('idle', 'Premi Play per ascoltare');
      }
    }

    function stepBeatDelta(delta) {
      const curFlat = getFlatIndex(state.stepIdx, state.beatIdx);
      const nextFlat = clamp(curFlat + delta, 0, timelineSegs.length - 1);
      if (nextFlat === curFlat) return;
      const seg = timelineSegs[nextFlat];
      goToStep(seg.stepIdx, state.isPlaying, seg.beatIdx, false);
    }

    function showScrubberTooltip(frac) {
      if (!scrubberTooltip || !scrubberWrap || !timelineSegs.length) return;
      const { seg, targetSec } = findSegmentAtFraction(frac);
      const w = scrubberWrap.clientWidth || 300;
      const px = clamp(frac * w, 86, Math.max(86, w - 86));
      scrubberTooltip.style.left = `${px.toFixed(1)}px`;
      scrubberTooltip.innerHTML = `<strong>${formatTime(targetSec / state.rate)}</strong>Step ${seg.stepIdx + 1} · ${seg.beatLabel}`;
      scrubberTooltip.classList.add('is-visible');
    }

    function hideScrubberTooltip() {
      if (scrubberTooltip) scrubberTooltip.classList.remove('is-visible');
    }

    /* --- Canvas HiDPI Resize & Loop 60fps --- */
    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.W = rect.width;
      state.H = rect.height;
    }

    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(resizeCanvas).observe(canvas);
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function animationLoop(ts) {
      const dt = Math.min(0.08, (ts - state.lastFrameTs) / 1000);
      state.lastFrameTs = ts;

      // Anima dolcemente sempre durante il Play (e mantiene un movimento leggero anche in pausa sul beat corrente)
      const speedMul = state.isPlaying ? 1.0 : 0.35;
      state.animTime += dt * speedMul;
      state.stepElapsed += dt;
      state.beatElapsed += dt;
      if (state.isPlaying && !state.isScrubbing) {
        state.beatSpeechSec += dt;
        syncScrubberUI();
      }

      const step = STEPS[state.stepIdx];
      if (step && typeof step.draw === 'function' && state.W > 20 && state.H > 20) {
        step.draw(ctx, state.W, state.H, {
          beat: state.beatIdx,
          time: state.animTime,
          stepElapsed: state.stepElapsed,
          beatElapsed: state.beatElapsed,
          isPlaying: state.isPlaying
        });
      }
      requestAnimationFrame(animationLoop);
    }

    /* --- Event Listeners dei controlli --- */
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', () => goToStep(state.stepIdx - 1, state.isPlaying));
    nextBtn.addEventListener('click', () => goToStep(state.stepIdx + 1, state.isPlaying));
    if (backBeatBtn) backBeatBtn.addEventListener('click', () => stepBeatDelta(-1));
    if (fwdBeatBtn) fwdBeatBtn.addEventListener('click', () => stepBeatDelta(1));
    replayBtn.addEventListener('click', () => goToStep(state.stepIdx, true));

    if (scrubberWrap && scrubberInput) {
      scrubberWrap.addEventListener('mousemove', (ev) => {
        const rect = scrubberWrap.getBoundingClientRect();
        if (rect.width <= 0) return;
        const frac = clamp((ev.clientX - rect.left) / rect.width, 0, 1);
        showScrubberTooltip(frac);
      });
      scrubberWrap.addEventListener('mouseleave', () => {
        if (!state.isScrubbing) hideScrubberTooltip();
      });

      scrubberInput.addEventListener('input', () => {
        if (!state.isScrubbing) {
          state.isScrubbing = true;
          state.wasPlayingBeforeScrub = state.isPlaying;
          scrubberWrap.classList.add('is-dragging');
          if (state.isPlaying) {
            state.isPlaying = false;
            clearTimersAndSpeech();
          }
        }
        const frac = clamp(parseFloat(scrubberInput.value) / 1000, 0, 1);
        const { seg, targetSec } = findSegmentAtFraction(frac);
        if (scrubberFill) scrubberFill.style.width = `${(frac * 100).toFixed(2)}%`;
        if (progressFill) progressFill.style.width = `${(frac * 100).toFixed(2)}%`;
        if (timeCurEl) timeCurEl.textContent = formatTime(targetSec / state.rate);
        showScrubberTooltip(frac);

        if (seg.stepIdx !== state.stepIdx || seg.beatIdx !== state.beatIdx) {
          goToStep(seg.stepIdx, false, seg.beatIdx, false);
        }
      });

      const commitScrub = () => {
        if (!state.isScrubbing) return;
        const frac = clamp(parseFloat(scrubberInput.value) / 1000, 0, 1);
        const { seg } = findSegmentAtFraction(frac);
        const resume = state.wasPlayingBeforeScrub;
        state.isScrubbing = false;
        state.wasPlayingBeforeScrub = false;
        scrubberWrap.classList.remove('is-dragging');
        hideScrubberTooltip();
        goToStep(seg.stepIdx, resume, seg.beatIdx, false);
      };

      scrubberInput.addEventListener('change', commitScrub);
      scrubberInput.addEventListener('pointerup', commitScrub);
    }

    if (revealAllBtn) {
      revealAllBtn.addEventListener('click', () => {
        const step = STEPS[state.stepIdx];
        state.maxRevealedBeat = step.beats.length - 1;
        renderBeats(false);
      });
    }

    voiceToggleBtn.addEventListener('click', () => {
      state.voiceEnabled = !state.voiceEnabled;
      updateChrome();
      if (state.isPlaying) {
        speakCurrentBeat();
      } else {
        setSpeechPill('idle', state.voiceEnabled ? 'Voce IT pronta' : 'Audio disattivato');
      }
    });

    if (rateSelect) {
      rateSelect.addEventListener('change', () => {
        state.rate = parseFloat(rateSelect.value) || 1.0;
        syncScrubberUI();
        if (state.isPlaying) speakCurrentBeat();
      });
    }

    if (voiceSelect) {
      voiceSelect.addEventListener('change', () => {
        state.selectedVoiceURI = voiceSelect.value;
        if (state.isPlaying) speakCurrentBeat();
      });
    }

    if (autoNextCheck) {
      autoNextCheck.addEventListener('change', () => {
        state.autoNext = autoNextCheck.checked;
      });
    }

    if (cinemaBtn) {
      cinemaBtn.addEventListener('click', () => {
        const active = player.classList.toggle('is-cinema');
        cinemaBtn.textContent = active ? '✕ Esci da Cinema' : '⛶ Modalità Cinema';
        document.body.style.overflow = active ? 'hidden' : '';
        setTimeout(resizeCanvas, 60);
      });
    }

    if (heroStartBtn) {
      heroStartBtn.addEventListener('click', (ev) => {
        ev.preventDefault();
        const sec = document.getElementById('sec-videolezione');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => {
          if (!state.isPlaying) play();
        }, 350);
      });
    }

    // Scorciatoie tastiera (Spazio = Play/Pausa, Frecce = Avanti/Indietro, Esc = esci da Cinema)
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && player.classList.contains('is-cinema')) {
        player.classList.remove('is-cinema');
        if (cinemaBtn) cinemaBtn.textContent = '⛶ Modalità Cinema';
        document.body.style.overflow = '';
        setTimeout(resizeCanvas, 60);
        return;
      }
      const tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
      if (player.classList.contains('is-cinema')) {
        if (ev.code === 'Space') { ev.preventDefault(); togglePlay(); }
        else if (ev.key === 'ArrowLeft') { ev.preventDefault(); stepBeatDelta(-1); }
        else if (ev.key === 'ArrowRight') { ev.preventDefault(); stepBeatDelta(1); }
      }
    });

    // Ferma la sintesi vocale se si chiude o cambia pagina
    window.addEventListener('beforeunload', () => {
      if (hasSpeech) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
    });

    /* --- Avvio iniziale --- */
    buildTimeline();
    buildScrubberTimeline();
    goToStep(0, false);
    requestAnimationFrame(animationLoop);
  }

  document.addEventListener('DOMContentLoaded', initVideoLesson);
})();
