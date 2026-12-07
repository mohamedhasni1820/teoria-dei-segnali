/* ==========================================================================
   VIDEOLEZIONE CINEMA 16:9 — MODULO 1A (Capitolo 1 · Teoremi 1 e 2)
   Formato 1 Formula per Volta: schermo widescreen 16:9, ZERO muri di testo,
   ogni passaggio algebrico entra al centro in evidenza mentre Diego Neural
   (it-IT-DiegoNeural MP3) lo spiega, con grafici SVG animati tramite GSAP!
   6 Capitoli · 20 Slide sincronizzate al millisecondo
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    /* ======================================================================
       CAPITOLO 1: PREREQUISITI LAMPO (4 SLIDE)
       ====================================================================== */
    {
      id: 'prerequisiti-lampo',
      shortTitle: 'Prerequisiti',
      topic: 'Prerequisiti da zero',
      title: 'I 4 mattoncini per capire i Teoremi 1 e 2',
      beats: [
        {
          eyebrow: 'MATTONCINO 1 · FUNZIONE SOMMABILE',
          headline: 'Che cosa significa $f(x) \\in \\mathcal{L}(E)$?',
          theme: 'cyan',
          tex: 'f(x) \\in \\mathcal{L}(E) \\quad\\Longleftrightarrow\\quad \\int_E |f(x)|\\dd x < \\infty',
          takeaway: '💡 L’area racchiusa dal valore assoluto $|f(x)|$ sull’insieme $E$ è un numero <strong>finito</strong>.',
          subtitle: 'Una funzione sta in L di E se l’integrale del suo valore assoluto è un numero finito.',
          speak: 'Benvenuto nella videolezione del Capitolo uno, dedicata ai Teoremi uno e due. Prendiamoci il tempo necessario e partiamo davvero da zero, con quattro piccoli mattoncini molto semplici. Primo mattoncino: quando vedi scritto f di x appartiene ad L di E, come nella formula qui al centro, significa semplicemente che l’area del valore assoluto di f di x sull’insieme E è un numero finito. In termini matematici, si dice che la funzione è sommabile.',
          buildSvg: svgL1Area
        },
        {
          eyebrow: 'MATTONCINO 2 · QUADRATO SOMMABILE (ENERGIA FINITA)',
          headline: 'Che cosa significa $f(x) \\in \\mathcal{L}^2(E)$?',
          theme: 'emerald',
          prevTex: 'f(x) \\in \\mathcal{L}(E) \\iff \\int_E |f(x)|\\dd x < \\infty',
          tex: 'f(x) \\in \\mathcal{L}^2(E) \\quad\\Longleftrightarrow\\quad \\int_E |f(x)|^2\\dd x < \\infty',
          takeaway: '💡 Qui eleviamo il modulo <strong>al quadrato</strong>: su $E = \\R$, significa <strong>segnale di energia finita</strong>!',
          subtitle: 'Una funzione sta in L due di E se è finito l’integrale del suo modulo al quadrato: è l’energia del segnale!',
          speak: 'Secondo mattoncino, che è il vero protagonista di tutto il corso: lo spazio L due di E. Osserva la differenza rispetto a prima: qui eleviamo il modulo al quadrato. Una funzione appartiene ad L due di E se l’integrale del suo modulo al quadrato è un numero finito. Quando l’insieme E è tutta la retta dei tempi, questo integrale rappresenta esattamente l’energia del segnale. Dire che un segnale sta in L due significa quindi dire che ha energia finita.',
          buildSvg: svgL2Decay
        },
        {
          eyebrow: 'MATTONCINO 3 · REGOLA DEI NUMERI COMPLESSI',
          headline: 'Il trucco che sblocca il Teorema 1: $|w|^2 = w \\cdot w^*$',
          theme: 'violet',
          tex: '|w|^2 = w \\cdot w^* \\ge 0, \\qquad (w_1 \\pm w_2)^* = w_1^* \\pm w_2^*',
          takeaway: '💡 E ricorda: la somma di un numero complesso e del suo coniugato $z + z^* = 2\\operatorname{Re}(z)$ è <strong>sempre reale</strong>!',
          subtitle: 'Per ogni numero complesso w, il modulo al quadrato è w per w coniugato, sempre maggiore o uguale a zero.',
          speak: 'Terzo mattoncino, semplicissimo ma fondamentale per capire il Teorema uno senza esitazioni. Per qualunque numero complesso w, il suo modulo al quadrato è uguale al prodotto tra w e il suo complesso coniugato w asterisco, ed è sempre un numero reale maggiore o uguale a zero. Inoltre, il coniugato di una somma è la somma dei coniugati, e il coniugato di una differenza è la differenza dei coniugati.',
        },
        {
          eyebrow: 'MATTONCINO 4 · ENERGIA vs POTENZA (PER GLI ESERCIZI)',
          headline: 'Energia finita ($E < \\infty, P = 0$) vs Potenza finita ($E = \\infty, P > 0$)',
          theme: 'amber',
          tex: 'E_s = \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t, \\qquad P_s = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |s(t)|^2\\dd t',
          takeaway: '💡 Un segnale che si spegne ha <strong>energia finita</strong>; una sinusoide infinita ha <strong>potenza media finita</strong>!',
          subtitle: 'Segnale di energia: area totale finita e potenza zero. Segnale di potenza: durata infinita e media quadratica finita.',
          speak: 'Quarto e ultimo mattoncino, molto utile per gli esercizi del Capitolo uno: la distinzione tra Energia e Potenza media. Se il segnale si spegne nel tempo e l’area del modulo al quadrato è finita, come nel grafico a sinistra, si tratta di un segnale di energia e la sua potenza media vale zero. Se invece il segnale continua all’infinito come una sinusoide, a destra, la sua energia totale è infinita, ma la potenza media resta un numero finito e diverso da zero. Ora abbiamo tutto ciò che ci serve per affrontare il Teorema uno.',
          buildSvg: svgEnergyVsPower
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 2: TEOREMA 1 (PARTE 1 — LA MOSSA SEGRETA) (4 SLIDE)
       ====================================================================== */
    {
      id: 'teorema-1-parte-1',
      shortTitle: 'Th. 1 · Idea',
      topic: 'Teorema 1 (Parte 1)',
      title: 'Chiusura di L²(E): come domare i termini incrociati',
      beats: [
        {
          eyebrow: 'TEOREMA 1 · ENUNCIATO (IPOTESI E TESI)',
          headline: 'Se $f_1(x)$ e $f_2(x)$ stanno in $\\mathcal{L}^2(E)$, ci sta anche la somma!',
          theme: 'cyan',
          tex: 'f_1(x),\\,f_2(x) \\in \\mathcal{L}^2(E) \\;\\Longrightarrow\\; \\int_E |f_1(x)+f_2(x)|^2\\dd x \\le 2\\int_E |f_1(x)|^2\\dd x + 2\\int_E |f_2(x)|^2\\dd x < \\infty',
          takeaway: '💡 All’orale inizia sempre scrivendo bene ipotesi, tesi e la $(x)$ esplicita su ogni funzione!',
          subtitle: 'Ipotesi: f uno e f due stanno in L due di E. Tesi: anche la loro somma sta in L due di E con il fattore due.',
          speak: 'Iniziamo dunque il Teorema uno: la chiusura dello spazio L due di E rispetto alla somma. All’esame orale conviene sempre iniziare enunciando ipotesi e tesi con grande ordine. Ipotesi: abbiamo due funzioni f uno di x ed f due di x appartenenti ad L due di E. Tesi: vogliamo dimostrare che anche la loro somma, f uno di x più f due di x, appartiene ad L due di E, e in particolare che l’integrale del modulo al quadrato della somma è minore o uguale al doppio della somma dei due integrali singoli.',
        },
        {
          eyebrow: 'PERCHÉ NON POSSIAMO INTEGRARE SUBITO?',
          headline: 'Il problema: nello sviluppo della somma spuntano i termini incrociati!',
          theme: 'amber',
          tex: '|f_1(x) + f_2(x)|^2 = |f_1(x)|^2 + |f_2(x)|^2 + \\underbrace{\\big(f_1(x)f_2^*(x) + f_2(x)f_1^*(x)\\big)}_{\\text{non conosciamo questo integrale!}}',
          takeaway: '💡 Per ipotesi conosciamo solo $|f_1(x)|^2$ e $|f_2(x)|^2$: dobbiamo <strong>maggiorare la parentesi mista</strong>!',
          subtitle: 'Non possiamo integrare subito perché per ipotesi non conosciamo l’integrale dei termini incrociati.',
          speak: 'Fermiamoci un secondo a capire perché serva una dimostrazione e non si possa integrare subito. Guardiamo la formula al centro: se sviluppiamo il modulo al quadrato della somma, compaiono sì i due moduli al quadrato che conosciamo per ipotesi, ma compaiono anche i due termini incrociati tra f uno ed f due. Di questi termini misti non conosciamo ancora l’integrale: dobbiamo quindi trovare una piccola strategia per maggiorarli usando soltanto i due quadrati singoli.',
        },
        {
          eyebrow: 'PASSO 1 · LA MOSSA DA JUDO',
          headline: 'Partiamo dal quadrato della DIFFERENZA, che è sempre $\\ge 0$!',
          theme: 'violet',
          tex: '0 \\le |f_1(x) - f_2(x)|^2 = \\big(f_1(x)-f_2(x)\\big)\\big(f_1^*(x)-f_2^*(x)\\big) = |f_1(x)|^2 + |f_2(x)|^2 - \\Big(f_1(x)f_2^*(x) + f_2(x)f_1^*(x)\\Big)',
          takeaway: '💡 Abbiamo applicato $|w|^2 = w\\cdot w^*$ e svolto tutti e 4 i prodotti uno per uno!',
          subtitle: 'Fissato x in E, zero è minore o uguale al modulo al quadrato della differenza: svolgiamo i quattro prodotti.',
          speak: 'Ecco l’idea del Passo uno. Fissiamo un generico punto x nell’insieme E e partiamo dal modulo al quadrato della differenza tra f uno di x ed f due di x. Poiché è un modulo al quadrato, sappiamo per certo che è maggiore o uguale a zero. Ora lo riscriviamo come prodotto tra la differenza e il suo complesso coniugato, ed eseguiamo tutti e quattro i prodotti con calma. Otteniamo il modulo di f uno al quadrato, più il modulo di f due al quadrato, meno la parentesi che contiene proprio i due termini incrociati.',
        },
        {
          eyebrow: 'RISULTATO CHIAVE (★)',
          headline: 'Portiamo a sinistra la parentesi col meno: ecco l’arma segreta $(\\star)$!',
          theme: 'emerald',
          prevTex: '0 \\le |f_1(x)|^2 + |f_2(x)|^2 - \\big(f_1(x)f_2^*(x) + f_2(x)f_1^*(x)\\big)',
          tex: 'f_1(x)f_2^*(x) + f_2(x)f_1^*(x) \\;\\le\\; |f_1(x)|^2 + |f_2(x)|^2 \\qquad (\\star)',
          takeaway: '💡 Siccome i due termini a sinistra sono complessi coniugati, la loro somma è <strong>reale</strong> ⇒ il verso $\\le$ ha senso!',
          subtitle: 'Spostando a sinistra la parentesi negativa, la somma dei termini incrociati è sempre minore o uguale alla somma dei quadrati.',
          speak: 'Adesso basta un solo passaggio algebrico. Prendiamo la parentesi con il segno meno e portiamola a sinistra della disuguaglianza. Cambiando membro diventa positiva, e otteniamo la relazione chiave stellina: la somma dei due termini incrociati è sempre minore o uguale alla somma dei due moduli al quadrato. Notiamo anche un dettaglio molto importante: possiamo scrivere il simbolo di minore o uguale perché i due addendi a sinistra sono uno il complesso coniugato dell’altro, quindi la loro somma è certamente un numero reale.',
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 3: TEOREMA 1 (PARTE 2 — IL FATTORE 2 & CHIUSURA) (4 SLIDE)
       ====================================================================== */
    {
      id: 'teorema-1-parte-2',
      shortTitle: 'Th. 1 · Fattore 2',
      topic: 'Teorema 1 (Parte 2)',
      title: 'Il fattore 2, il refuso del PDF e la chiusura del Teorema 1',
      beats: [
        {
          eyebrow: 'PASSO 2 · SOSTITUIAMO (★) NELLA SOMMA',
          headline: 'I due quadrati raddoppiano: ecco da dove nasce il fattore $2$!',
          theme: 'emerald',
          prevTex: 'f_1(x)f_2^*(x) + f_2(x)f_1^*(x) \\le |f_1(x)|^2 + |f_2(x)|^2',
          tex: '|f_1(x) + f_2(x)|^2 = |f_1(x)|^2 + |f_2(x)|^2 + \\underbrace{f_1(x)f_2^*(x) + f_2(x)f_1^*(x)}_{\\le\\,|f_1(x)|^2 + |f_2(x)|^2} \\;\\le\\; 2|f_1(x)|^2 + 2|f_2(x)|^2',
          takeaway: '💡 Sostituendo $(\\star)$ otteniamo due copie identiche di $|f_1(x)|^2 + |f_2(x)|^2$ ⇒ <strong>fattore $2$</strong>!',
          subtitle: 'Sostituendo stellina dentro il quadrato della somma otteniamo esattamente 2|f₁(x)|² + 2|f₂(x)|².',
          speak: 'Adesso chiudiamo con calma il Teorema uno. Passo due: torniamo allo sviluppo del modulo al quadrato della somma, e al posto della parentesi con i termini incrociati sostituiamo la maggiorazione stellina appena dimostrata. Otteniamo modulo di f uno al quadrato più modulo di f due al quadrato, sommato a una seconda copia identica di modulo di f uno al quadrato più modulo di f due al quadrato. Raccogliendo, otteniamo esattamente due volte modulo di f uno al quadrato più due volte modulo di f due al quadrato.',
        },
        {
          eyebrow: '🚨 ATTENZIONE AL REFUSO DEL PDF!',
          headline: 'In <code>Blocco Teoremi</code> p. 1 manca il fattore $2$: mai dimenticarlo!',
          theme: 'coral',
          tex: 'f_1 = f_2 = 1 \\;\\Longrightarrow\\; |1 + 1|^2 = 4 \\;\\not\\le\\; 1^2 + 1^2 = 2 \\qquad\\text{ma}\\qquad 4 \\le 2(1^2) + 2(1^2) = 4 \\;\\checkmark',
          takeaway: '💡 Con $f_1 = f_2 = 1$ vedi subito a occhio perché senza il $2$ la disuguaglianza è <strong>FALSA</strong>!',
          subtitle: 'Controesempio immediato: se f₁ = f₂ = 1, (1+1)² fa 4, che NON è minore o uguale a 2, ma è uguale a 2(1²+1²).',
          speak: 'Qui è bene fare una piccola pausa per segnalare un errore di stampa presente nel PDF Blocco Teoremi a pagina uno, dove manca il fattore due. Osserviamo il grafico con il controesempio più semplice possibile, f uno uguale uno ed f due uguale uno. Il quadrato della somma vale quattro, che ovviamente non è minore o uguale a due. Con il fattore due davanti, invece, otteniamo quattro minore o uguale a quattro, che è corretto. Ricordiamoci dunque di scrivere sempre il fattore due.',
          buildSvg: svgFactor2Bars
        },
        {
          eyebrow: 'PASSO 3 · INTEGRAZIONE SU E',
          headline: 'Integriamo entrambi i membri rispetto a $x$ sull’insieme $E$',
          theme: 'cyan',
          prevTex: '|f_1(x) + f_2(x)|^2 \\le 2|f_1(x)|^2 + 2|f_2(x)|^2',
          tex: '\\int_E |f_1(x) + f_2(x)|^2\\dd x \\;\\le\\; 2\\int_E |f_1(x)|^2\\dd x + 2\\int_E |f_2(x)|^2\\dd x < \\infty',
          takeaway: '💡 A destra abbiamo somma di due numeri finiti ⇒ anche l’integrale a sinistra è finito ⇒ <strong>$f_1(x)+f_2(x) \\in \\mathcal{L}^2(E)$</strong>!',
          subtitle: 'Integrando su E e portando fuori il 2, il lato destro è finito per ipotesi: quindi anche la somma sta in L²(E)!',
          speak: 'Passo tre: integriamo entrambi i membri rispetto alla variabile x sull’insieme E. Per linearità dell’integrale il fattore due esce davanti, e a destra restano i due integrali dei moduli al quadrato di f uno e di f due. Per ipotesi entrambi sono numeri finiti. Pertanto, per il criterio del confronto, anche l’integrale a sinistra è finito: abbiamo così dimostrato che la somma f uno di x più f due di x appartiene ancora allo spazio L due di E.',
        },
        {
          eyebrow: 'BONUS DA 30 ALL’ORALE · SPAZIO VETTORIALE',
          headline: 'Aggiungi il prodotto per scalare $\\alpha \\in \\C$ e chiudi il Teorema 1!',
          theme: 'emerald',
          tex: '\\int_E |\\alpha f_1(x)|^2\\dd x = |\\alpha|^2\\int_E |f_1(x)|^2\\dd x < \\infty \\;\\Longrightarrow\\; \\alpha f_1(x) + \\beta f_2(x) \\in \\mathcal{L}^2(E) \\;\\blacksquare',
          takeaway: '💡 Somma chiusa + prodotto per scalari chiuso ⇒ <strong>$\\mathcal{L}^2(E)$ è uno spazio vettoriale!</strong>',
          subtitle: 'Con una riga sul prodotto per uno scalare complesso α dimostri che L²(E) è uno spazio vettoriale completo.',
          speak: 'Per completare nel migliore dei modi il Teorema uno all’esame orale, aggiungiamo un’ultima osservazione sul prodotto per uno scalare. Se moltiplichiamo f uno di x per una costante complessa alfa, il modulo al quadrato di alfa esce fuori dall’integrale come numero finito. Unendo la chiusura rispetto alla somma e rispetto al prodotto per uno scalare, ogni combinazione lineare resta in L due di E: ciò significa che L due di E è uno spazio vettoriale. Il Teorema uno è così concluso.',
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 4: TEOREMA 2 (SCHWARZ · PARTE 1) (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema-2-parte-1',
      shortTitle: 'Th. 2 · Preparazione',
      topic: 'Teorema 2 · Schwarz (🔥 2× Orale)',
      title: 'Disuguaglianza di Schwarz Integrale: preparazione',
      beats: [
        {
          eyebrow: 'TEOREMA 2 · ENUNCIATO (🔥 CHIESTO 2× AGLI ORALI!)',
          headline: 'Disuguaglianza di Schwarz Integrale in $\\mathcal{L}^2(E)$',
          theme: 'cyan',
          tex: 'f(x),\\,g(x) \\in \\mathcal{L}^2(E) \\;\\Longrightarrow\\; \\int_E |f(x)\\,g(x)|\\dd x \\;\\le\\; \\left(\\int_E |f(x)|^2\\dd x\\right)^{\\!\\frac{1}{2}}\\left(\\int_E |g(x)|^2\\dd x\\right)^{\\!\\frac{1}{2}} < \\infty',
          takeaway: '💡 Dimostra <strong>due cose insieme</strong>: il prodotto $f(x)g(x)$ è sommabile ($\\in \\mathcal{L}(E)$) e vale la stima di Schwarz!',
          subtitle: 'Se f e g stanno in L²(E), l’integrale del modulo del prodotto è minore o uguale al prodotto delle due norme.',
          speak: 'Passiamo adesso al Teorema due: la Disuguaglianza di Schwarz integrale in L due di E, un teorema molto richiesto all’esame orale. Leggiamo con attenzione ipotesi e tesi. Ipotesi: siano f di x e g di x due funzioni appartenenti ad L due di E. Tesi: allora il loro prodotto f di x per g di x è una funzione sommabile, cioè appartiene ad L di E, e l’integrale del modulo di f di x per g di x è minore o uguale al prodotto delle radici quadrate dei due integrali dei moduli al quadrato.',
        },
        {
          eyebrow: 'PASSO 1 · MAI DIVIDERE PER ZERO!',
          headline: 'Prima escludiamo il caso banale ($f = 0$ q.o. oppure $g = 0$ q.o.)',
          theme: 'amber',
          tex: 'N_f \\triangleq \\left(\\int_E |f(y)|^2\\dd y\\right)^{\\!\\frac{1}{2}} > 0, \\qquad N_g \\triangleq \\left(\\int_E |g(y)|^2\\dd y\\right)^{\\!\\frac{1}{2}} > 0',
          takeaway: '💡 Se una delle due è nulla q.o., viene $0 \\le 0$ (vera!). Altrimenti $N_f, N_g > 0$ e possiamo dividere!',
          subtitle: 'Escludendo il caso banale nullo quasi ovunque, le norme N_f e N_g sono strettamente positive: dividere è lecito!',
          speak: 'Cominciamo la dimostrazione con un controllo preliminare fondamentale: il caso banale. Poiché nei passaggi successivi dovremo dividere per le norme di f e di g, dobbiamo assicurarci che non siano nulle. Se almeno una delle due funzioni è nulla quasi ovunque su E, allora sia l’integrale a sinistra sia il prodotto a destra valgono zero, e la disuguaglianza zero minore o uguale a zero è banalmente soddisfatta. Possiamo quindi supporre d’ora in avanti che nessuna delle due sia nulla quasi ovunque: le due norme N con f ed N con g sono allora strettamente positive e finite.',
        },
        {
          eyebrow: 'PASSO 2 · LA LEVA ALGEBRICA (🚨 REFUSO PDF #2!)',
          headline: 'Da $(a - b)^2 \\ge 0$ ricaviamo $a\\,b \\le \\frac{a^2}{2} + \\frac{b^2}{2}$ (verso $\\le$!)',
          theme: 'violet',
          tex: '(a - b)^2 \\ge 0 \\;\\Longrightarrow\\; 2ab \\le a^2 + b^2 \\;\\Longrightarrow\\; a\\,b \\;\\le\\; \\frac{a^2}{2} + \\frac{b^2}{2} \\qquad (\\forall\\,a,b \\ge 0)',
          takeaway: '💡 🚨 In <code>Blocco Teoremi</code> p. 1 il verso è stampato sbagliato ($\\ge$)! Controllo lampo: con $a=1, b=0$ è $0 \\le \\frac{1}{2}$ ✓!',
          subtitle: 'Per ogni coppia di numeri reali non negativi a e b, il prodotto ab è sempre minore o uguale ad a²/2 + b²/2.',
          speak: 'Passo due: richiamiamo una disuguaglianza algebrica elementare ma molto potente. Dati due numeri reali non negativi a e b, il quadrato della loro differenza a meno b è sempre maggiore o uguale a zero. Sviluppando questo quadrato e spostando il termine due a b, si ottiene che a per b è minore o uguale ad a al quadrato diviso due più b al quadrato diviso due. Come vediamo anche sul grafico, la curva a quadro più b quadro tutto diviso due sta sempre al di sopra del prodotto a per b. Attenzione al secondo refuso nel PDF Blocco Teoremi, dove il verso è stampato al contrario: il verso corretto è sempre minore o uguale.',
          buildSvg: svgAbIneq
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 5: TEOREMA 2 (SCHWARZ · PARTE 2 — LA MAGIA 1/2 + 1/2 = 1) (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema-2-parte-2',
      shortTitle: 'Th. 2 · 1/2+1/2=1',
      topic: 'Teorema 2 · Conclusione',
      title: 'La scelta di a e b, la variabile muta y e la semplificazione 1/2 + 1/2 = 1',
      beats: [
        {
          eyebrow: 'PASSO 3 · LA SCELTA NORMALIZZATA (VARIABILE MUTA y!)',
          headline: 'Scegliamo $a = |f(x)|/N_f$ e $b = |g(x)|/N_g$ dentro $ab \\le \\frac{a^2}{2} + \\frac{b^2}{2}$',
          theme: 'violet',
          prevTex: 'a\\,b \\le \\frac{a^2}{2} + \\frac{b^2}{2}',
          tex: '\\frac{|f(x)\\,g(x)|}{\\left(\\int_E |f(y)|^2\\dd y\\right)^{\\!\\frac{1}{2}}\\left(\\int_E |g(y)|^2\\dd y\\right)^{\\!\\frac{1}{2}}} \\;\\le\\; \\frac{|f(x)|^2}{2\\int_E |f(y)|^2\\dd y} + \\frac{|g(x)|^2}{2\\int_E |g(y)|^2\\dd y}',
          takeaway: '💡 La lettera <strong>$y$</strong> al denominatore ti ricorda che è una <strong>COSTANTE numerica</strong> (non dipende da $x$)!',
          subtitle: 'Elevando al quadrato a destra le radici spariscono; i denominatori con la variabile muta y sono costanti rispetto a x.',
          speak: 'Arriviamo ora al passaggio centrale del Teorema due. Passo tre: fissato un generico punto x in E, scegliamo come numero a il rapporto tra il modulo di f di x e la norma N con f, e in modo analogo scegliamo b per la funzione g. Osserviamo con cura perché abbiamo scritto la variabile y negli integrali al denominatore. In un integrale definito la variabile di integrazione è muta, e scrivere y ci ricorda immediatamente che quei denominatori sono semplici costanti numeriche che non dipendono da x. Sostituendo a e b nella disuguaglianza del passo precedente, a destra le radici quadrate ai denominatori si eliminano elevando al quadrato.',
        },
        {
          eyebrow: 'PASSO 4 · IL MOMENTO MAGICO!',
          headline: 'Integriamo in $\\dd x$ su $E$: le frazioni si semplificano in $\\frac{1}{2} + \\frac{1}{2} = 1$!',
          theme: 'amber',
          tex: '\\frac{\\int_E |f(x)\\,g(x)|\\dd x}{\\left(\\int_E |f(y)|^2\\dd y\\right)^{\\!\\frac{1}{2}}\\left(\\int_E |g(y)|^2\\dd y\\right)^{\\!\\frac{1}{2}}} \\;\\le\\; \\frac{\\cancel{\\int_E |f(x)|^2\\dd x}}{2\\cancel{\\int_E |f(y)|^2\\dd y}} + \\frac{\\cancel{\\int_E |g(x)|^2\\dd x}}{2\\cancel{\\int_E |g(y)|^2\\dd y}} = \\frac{1}{2} + \\frac{1}{2} = \\mathbf{1}',
          takeaway: '💡 $\\int_E |f(x)|^2\\dd x$ e $\\int_E |f(y)|^2\\dd y$ sono lo <strong>STESSO numero positivo</strong> ⇒ si elidono!',
          subtitle: 'Portando fuori i denominatori costanti, ogni frazione a destra si semplifica a 1/2: e 1/2 + 1/2 fa esattamente 1!',
          speak: 'Passo quattro, il momento più elegante della dimostrazione. Integriamo entrambi i membri rispetto ad x sull’insieme E. Poiché tutti i denominatori sono costanti, possiamo portarli fuori dagli integrali in de x. Guardiamo adesso cosa resta a destra: nella prima frazione, al numeratore abbiamo l’integrale in de x del modulo di f di x al quadrato, e al denominatore abbiamo due volte lo stesso identico integrale scritto nella variabile muta y. Poiché rappresentano esattamente lo stesso numero positivo, si semplificano lasciando un mezzo. Lo stesso accade per la seconda frazione relativa a g. E un mezzo più un mezzo fa esattamente uno.',
        },
        {
          eyebrow: 'PASSO 5 · CONCLUSIONE DEL TEOREMA 2 ■',
          headline: 'Moltiplichiamo per il denominatore positivo e chiudiamo Schwarz!',
          theme: 'emerald',
          prevTex: '\\frac{\\int_E |f(x)\\,g(x)|\\dd x}{N_f \\cdot N_g} \\le 1',
          tex: '\\int_E |f(x)\\,g(x)|\\dd x \\;\\le\\; \\left(\\int_E |f(x)|^2\\dd x\\right)^{\\!\\frac{1}{2}}\\left(\\int_E |g(x)|^2\\dd x\\right)^{\\!\\frac{1}{2}} < \\infty \\quad \\blacksquare',
          takeaway: '💡 Uguaglianza esatta $\\iff a = b$ q.o., cioè quando $|f(x)|$ e $|g(x)|$ sono <strong>proporzionali</strong>!',
          subtitle: 'Moltiplicando per il denominatore positivo (il verso ≤ non cambia) otteniamo esattamente la Disuguaglianza di Schwarz!',
          speak: 'Siamo all’ultimo passaggio del Teorema due. Moltiplichiamo entrambi i membri per il denominatore di sinistra, che è un numero strettamente positivo e dunque conserva il verso minore o uguale, e rinominiamo la variabile muta y di nuovo in x. Otteniamo esattamente la tesi della Disuguaglianza di Schwarz. Inoltre, essendo il membro destro prodotto di due numeri finiti, resta dimostrato allo stesso tempo che il prodotto f di x per g di x è sommabile, ossia appartiene ad L di E.',
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 6: RIPASSO 30 SECONDI & 3 TRAPPOLE ESERCIZI (2 SLIDE)
       ====================================================================== */
    {
      id: 'schema-orale-esercizi',
      shortTitle: 'Ripasso 30s',
      topic: 'Schema Orale & Trappole',
      title: 'Schema in 30 secondi e 3 trappole degli esercizi',
      beats: [
        {
          eyebrow: 'SCHEMA ORALE IN 30 SECONDI',
          headline: 'Le 2 sole mosse da ricordare a foglio bianco per Th. 1 e Th. 2',
          theme: 'cyan',
          tex: '\\text{Th. 1: } 0 \\le |f_1 - f_2|^2 \\;\\to\\; (\\star) \\;\\to\\; \\mathbf{2}|f_1|^2 + \\mathbf{2}|f_2|^2 \\qquad|\\qquad \\text{Th. 2: } ab \\le \\frac{a^2+b^2}{2} \\;\\to\\; \\frac{1}{2}+\\frac{1}{2}=1',
          takeaway: '💡 Due dimostrazioni cortissime: se ricordi queste due leve, le ricostruisci in 2 minuti all’orale!',
          subtitle: 'Teorema 1: |f₁−f₂|² ≥ 0 → stima (★) → fattore 2. Teorema 2: caso banale → ab ≤ (a²+b²)/2 → 1/2 + 1/2 = 1.',
          speak: 'Facciamo infine un breve riepilogo ordinato per fissare entrambi i teoremi nella memoria. Nel Teorema uno si parte da zero minore o uguale al modulo al quadrato della differenza tra f uno ed f due, si isolano i termini incrociati nella stima stellina, la si sostituisce nel quadrato della somma ottenendo il fattore due, e infine si integra su E. Nel Teorema due si esclude prima il caso banale nullo quasi ovunque, si usa a per b minore o uguale ad a quadro mezzi più b quadro mezzi, si scelgono a e b normalizzati con variabile muta y, si integra ottenendo un mezzo più un mezzo uguale a uno, e si moltiplica per il denominatore.',
        },
        {
          eyebrow: 'PRIMA DEGLI ESERCIZI · 3 TRAPPOLE D’ESAME',
          headline: 'Ricorda queste 3 trappole negli esercizi del Capitolo 1!',
          theme: 'amber',
          tex: 'P_{A\\cos(2\\pi f_0 t + \\varphi)} = \\frac{A^2}{2}, \\qquad P_{A\\,u(t)} = \\frac{A^2}{2}, \\qquad \\sinc(t) \\in \\mathcal{L}^2(\\R) \\setminus \\mathcal{L}^1(\\R)',
          takeaway: '💡 Ora scorri sotto: prova il <strong>Lab interattivo</strong>, svolgi i <strong>6 esercizi d’esame</strong> e spunta Th. 1 e Th. 2!',
          subtitle: 'Cosinusoide → P = A²/2; gradino su mezzo asse → P = A²/2; sinc(t) sta in L² ma NON in L¹!',
          speak: 'Prima di passare agli esercizi qui sotto, teniamo a mente tre insidie classiche del Capitolo uno. Prima: una cosinusoide di ampiezza A ha potenza media uguale ad A al quadrato diviso due. Seconda: una costante A definita soltanto su metà dell’asse reale, come il segnale gradino A per u di t, ha anch’essa potenza media pari ad A al quadrato diviso due, e non A al quadrato. Terza: la funzione sinc di t, disegnata qui sopra, è l’esempio fondamentale richiesto all’orale, perché appartiene ad L due ma non appartiene ad L uno. Ora puoi esercitarti con il laboratorio e i sei esercizi d’esame.',
          buildSvg: svgSincTrap
        }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     2. 5 GRAFICI VETTORIALI SVG WIDE (760x185) SINCRONIZZATI CON GSAP A 1 SLIDE
     ------------------------------------------------------------------------ */
  function svgL1Area(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const axes = S.addAxes(root, 40, 22, 720, 162, 160, 142, 'x', '|f(x)|');
    const tx = (u) => 160 + (u / 4.2) * 520;
    const ty = (y) => 142 - y * 102;
    const fn = (u) => Math.exp(-0.95 * u) * (0.65 + 0.35 * Math.abs(Math.cos(2.3 * u)));
    const area = S.el('path', { d: S.areaPath(fn, 0, 4.2, 110, tx, ty, 142), fill: C.cyanSoft, opacity: 0 }, root);
    const curve = S.el('path', { d: S.curvePath(fn, 0, 4.2, 110, tx, ty), fill: 'none', stroke: C.cyan, 'stroke-width': 3, filter: 'url(#vlGlow)' }, root);
    const lbl = S.addText(root, 470, 56, 'Area totale ∫ |f(x)| dx = numero FINITO (< ∞)', { fill: C.cyan, size: 13, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.5);
    S.animDraw(tl, curve, Math.min(2.0, dur * 0.35), dur * 0.12);
    tl.to(area, { opacity: 1, duration: 0.9, ease: 'power2.out' }, dur * 0.42);
    S.animReveal(tl, lbl, dur * 0.55, 0.5);
    return tl;
  }

  function svgL2Decay(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const axes = S.addAxes(root, 40, 22, 720, 162, 160, 142, 't', '|s(t)|²');
    const tx = (u) => 160 + (u / 4.0) * 520;
    const ty = (y) => 142 - y * 104;
    const fn = (u) => Math.exp(-1.45 * u);
    const area = S.el('path', { d: S.areaPath(fn, 0, 4.0, 100, tx, ty, 142), fill: C.emeraldSoft, opacity: 0 }, root);
    const curve = S.el('path', { d: S.curvePath(fn, 0, 4.0, 100, tx, ty), fill: 'none', stroke: C.emerald, 'stroke-width': 3.2, filter: 'url(#vlGlow)' }, root);
    const lbl = S.addText(root, 465, 56, 'Energia E = ∫ |s(t)|² dt < ∞   ⇒   s(t) ∈ L²(ℝ) ✓', { fill: C.emerald, size: 13, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.5);
    S.animDraw(tl, curve, Math.min(2.0, dur * 0.35), dur * 0.12);
    tl.to(area, { opacity: 1, duration: 0.9, ease: 'power2.out' }, dur * 0.42);
    S.animReveal(tl, lbl, dur * 0.55, 0.5);
    return tl;
  }

  function svgEnergyVsPower(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    S.el('line', { x1: 380, y1: 16, x2: 380, y2: 170, stroke: 'rgba(148,163,184,0.28)', 'stroke-dasharray': '4 4' }, root);

    // Sinistra: Energia finita
    const lAx = S.addAxes(root, 24, 24, 356, 156, 80, 138, 't', '|s|²');
    const lTx = (u) => 80 + (u / 3.5) * 260;
    const lTy = (y) => 138 - y * 92;
    const lFn = (u) => Math.exp(-1.55 * u);
    const lArea = S.el('path', { d: S.areaPath(lFn, 0, 3.5, 70, lTx, lTy, 138), fill: C.emeraldSoft, opacity: 0 }, root);
    const lCur = S.el('path', { d: S.curvePath(lFn, 0, 3.5, 70, lTx, lTy), fill: 'none', stroke: C.emerald, 'stroke-width': 2.8 }, root);
    const lLbl = S.addText(root, 195, 168, 'ENERGIA FINITA (E < ∞, P = 0)', { fill: C.emerald, size: 11.5, mono: true });

    // Destra: Potenza finita
    const rAx = S.addAxes(root, 404, 24, 736, 156, 570, 138, 't', '|s|²');
    const rTx = (u) => 414 + u * 310;
    const rTy = (y) => 138 - y * 86;
    const rFn = (u) => { const c = Math.cos(u * Math.PI * 5); return c * c; };
    const rArea = S.el('path', { d: S.areaPath(rFn, 0, 1, 130, rTx, rTy, 138), fill: C.amberSoft, opacity: 0 }, root);
    const rCur = S.el('path', { d: S.curvePath(rFn, 0, 1, 130, rTx, rTy), fill: 'none', stroke: C.amber, 'stroke-width': 2.6 }, root);
    const rLbl = S.addText(root, 570, 168, 'POTENZA FINITA (E = ∞, P = A²/2)', { fill: C.amber, size: 11.5, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g], 0.05, 0.45);
    S.animDraw(tl, lCur, 1.3, dur * 0.10);
    tl.to(lArea, { opacity: 1, duration: 0.7 }, dur * 0.25);
    S.animReveal(tl, lLbl, dur * 0.30, 0.4);
    S.animDraw(tl, rCur, 1.5, dur * 0.48);
    tl.to(rArea, { opacity: 1, duration: 0.7 }, dur * 0.65);
    S.animReveal(tl, rLbl, dur * 0.70, 0.4);
    return tl;
  }

  function svgFactor2Bars(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const baseY = 148;
    S.el('line', { x1: 70, y1: baseY, x2: 690, y2: baseY, stroke: C.axis, 'stroke-width': 1.6 }, root);

    const b1 = S.el('rect', { x: 116, y: baseY - 102, width: 140, height: 102, rx: 10, fill: C.cyanSoft, stroke: C.cyan, 'stroke-width': 2.4 }, root);
    const b2 = S.el('rect', { x: 310, y: baseY - 51, width: 140, height: 51, rx: 10, fill: C.coralSoft, stroke: C.coral, 'stroke-width': 2.4 }, root);
    const b3 = S.el('rect', { x: 504, y: baseY - 102, width: 140, height: 102, rx: 10, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 2.8 }, root);

    const t1 = S.addText(root, 186, baseY - 116, '|1 + 1|² = 4', { fill: C.cyan, size: 13, mono: true });
    const t2 = S.addText(root, 380, baseY - 65, '1² + 1² = 2  ✗', { fill: C.coral, size: 13, mono: true });
    const t3 = S.addText(root, 574, baseY - 116, '2(1² + 1²) = 4  ✓', { fill: C.emerald, size: 13, mono: true });
    S.addText(root, 186, baseY + 18, 'Valore vero', { fill: C.muted, size: 11.5 });
    S.addText(root, 380, baseY + 18, 'Refuso PDF (FALSO!)', { fill: C.coral, size: 11.5 });
    S.addText(root, 574, baseY + 18, 'Teorema 1 (VERO!)', { fill: C.emerald, size: 11.5 });

    tl.fromTo(b1, { scaleY: 0, transformOrigin: 'bottom center' }, { scaleY: 1, duration: 0.7, ease: 'power2.out' }, dur * 0.12);
    S.animReveal(tl, t1, dur * 0.18, 0.4);
    tl.fromTo(b2, { scaleY: 0, transformOrigin: 'bottom center' }, { scaleY: 1, duration: 0.7, ease: 'power2.out' }, dur * 0.36);
    S.animReveal(tl, t2, dur * 0.42, 0.4);
    tl.fromTo(b3, { scaleY: 0, transformOrigin: 'bottom center' }, { scaleY: 1, duration: 0.7, ease: 'power2.out' }, dur * 0.62);
    S.animReveal(tl, t3, dur * 0.68, 0.4);
    return tl;
  }

  function svgAbIneq(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const axes = S.addAxes(root, 60, 20, 700, 162, 110, 144, 'b (con a = 1)', 'valore');
    const tx = (b) => 110 + (b / 2.2) * 560;
    const ty = (y) => 144 - (y / 3.0) * 114;

    const lineAb = S.el('path', { d: S.curvePath((b) => b, 0, 2.2, 80, tx, ty), fill: 'none', stroke: C.cyan, 'stroke-width': 2.8 }, root);
    const curveQuad = S.el('path', { d: S.curvePath((b) => 0.5 + 0.5 * b * b, 0, 2.2, 100, tx, ty), fill: 'none', stroke: C.emerald, 'stroke-width': 3.2, filter: 'url(#vlGlow)' }, root);
    const dotEq = S.el('circle', { cx: tx(1), cy: ty(1), r: 5.5, fill: C.amber, opacity: 0 }, root);
    const lblTop = S.addText(root, tx(1.65), ty(2.35), '(a² + b²)/2  sempre SOPRA! (≥ ab)', { fill: C.emerald, size: 12, mono: true });
    const lblBot = S.addText(root, tx(1.75), ty(1.2), 'a · b  sotto', { fill: C.cyan, size: 12, mono: true });
    const lblEq = S.addText(root, tx(1), ty(1) + 20, 'uguali solo se a = b', { fill: C.amber, size: 11, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.45);
    S.animDraw(tl, lineAb, 1.1, dur * 0.15);
    S.animReveal(tl, lblBot, dur * 0.28, 0.4);
    S.animDraw(tl, curveQuad, 1.3, dur * 0.40);
    S.animReveal(tl, lblTop, dur * 0.55, 0.4);
    tl.to(dotEq, { opacity: 1, duration: 0.4 }, dur * 0.68);
    S.animReveal(tl, lblEq, dur * 0.72, 0.4);
    return tl;
  }

  function svgSincTrap(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const axes = S.addAxes(root, 44, 20, 716, 166, 380, 128, 't', 'sinc(t)');
    const tx = (t) => 380 + (t / 6.0) * 320;
    const ty = (y) => 128 - y * 92;
    const sincFn = (t) => (Math.abs(t) < 1e-4 ? 1 : Math.sin(Math.PI * t) / (Math.PI * t));
    const curve = S.el('path', { d: S.curvePath(sincFn, -6, 6, 260, tx, ty), fill: 'none', stroke: C.cyan, 'stroke-width': 2.8, filter: 'url(#vlGlow)' }, root);
    const badge = S.addPill(root, 555, 22, 'sinc(t):  ∫|sinc|² dt = 1 (∈ L²)  ma  ∫|sinc| dt = ∞ (∉ L¹)!', C.amber, 360);

    S.animReveal(tl, axes.g, 0.05, 0.45);
    S.animDraw(tl, curve, 1.8, dur * 0.25);
    S.animPop(tl, badge, dur * 0.60, 0.55);
    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
