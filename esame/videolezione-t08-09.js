/* ==========================================================================
   VIDEOLEZIONE CINEMA 16:9 — MODULO 4A (Teoremi 8 & 9 · Trasformata di Fourier)
   Teorema 8 (Deduzione Euristica 🔥 4× Orale) + Teorema 9 (Trasformata in L¹)
   Formato 1 Formula per Volta · 6 Capitoli · 18 Slide sincronizzate
   Voce calda e posata da professore (it-IT-DiegoNeural MP3) + SVG GSAP
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    /* ======================================================================
       CAPITOLO 1: DA ZERO — SERIE vs TRASFORMATA (3 SLIDE)
       ====================================================================== */
    {
      id: 'trasformata-da-zero',
      shortTitle: 'Da Zero',
      topic: 'Dalla Serie alla Trasformata',
      title: 'Che cosa cambia quando un segnale NON è periodico?',
      beats: [
        {
          eyebrow: 'DA ZERO · DAL PERIODICO ALL’IMPULSO SINGOLO',
          headline: 'Facendo $T \\to \\infty$, le bacchette discrete si fondono in una curva continua $S(f)$!',
          theme: 'cyan',
          tex: 'f_n = \\frac{n}{T} \\;\\longrightarrow\\; f \\in \\R, \\qquad \\Delta f = \\frac{1}{T} \\;\\longrightarrow\\; \\dd f, \\qquad \\sum_{n=-\\infty}^{+\\infty}(\\cdot)\\frac{1}{T} \\;\\longrightarrow\\; \\int_{-\\infty}^{+\\infty}(\\cdot)\\dd f',
          takeaway: '💡 Più il periodo $T$ è grande, più le righe spettrali $\\Delta f = 1/T$ si schiacciano una contro l’altra!',
          subtitle: 'Allargando il periodo T verso infinito, la spaziatura Δf = 1/T tende a zero e lo spettro discreto diventa continuo.',
          speak: 'Benvenuto nel Modulo quattro A, dedicato ai Teoremi otto e nove sulla Trasformata di Fourier. Cominciamo capendo in modo intuitivo cosa stiamo facendo. Nel Modulo tre abbiamo scomposto segnali periodici in una somma di righe discrete spaziate di uno su T. Adesso abbiamo un segnale non periodico, un impulso singolo che accade una volta sola. L’idea è pensarlo come un segnale periodico il cui periodo T tende all’infinito. Osserva il grafico qui sopra: quando T cresce, la distanza delta f uguale uno su T tra due righe vicine si rimpicciolisce fino a fonderle tutte in una curva continua S di f.',
          buildSvg: svgDiscreteToContinuous
        },
        {
          eyebrow: 'IPOTESI DEL TEOREMA 8 (🔥 CHIESTO 4× ALL’ORALE!)',
          headline: 'Partiamo da $s(t) \\in \\Lone(\\R) \\cap \\Ltwo(\\R)$ e dal suo troncamento $s_T(t)$',
          theme: 'violet',
          tex: 's_T(t) \\triangleq s(t)\\,\\Pi\\!\\left(\\frac{t}{T}\\right) \\in S_T \\subset \\Ltwo(\\R)',
          takeaway: '💡 $s_T(t)$ coincide con $s(t)$ dentro $(-T/2, T/2)$ e vale $0$ fuori: quando $T \\to \\infty$, $s_T(t) \\to s(t)$!',
          subtitle: 'Ritagliamo il segnale aperiodico s(t) con una finestra larga T: così s_T(t) vive nel sottospazio S_T del Modulo 3.',
          speak: 'Vediamo ora come impostare il Teorema otto, uno dei più richiesti in assoluto all’esame orale, comparso ben quattro volte negli appelli raccolti. Prendiamo un segnale non periodico s di t, sommabile e ad energia finita, e consideriamo il suo troncamento s con pedice T di t, ottenuto moltiplicando s di t per la finestra rettangolare larga T. Questo segnale troncato vive nel sottospazio S grande T, dove sappiamo già usare la Serie di Fourier.'
        },
        {
          eyebrow: '🚨 ATTENZIONE AI 4 REFUSI DEI PDF UFFICIALI',
          headline: 'Errori da evitare all’orale su Teorema 8 e Teorema 9!',
          theme: 'coral',
          tex: 'S\\!\\left(\\frac{n}{T}\\right) = \\sqrt{T}\\,\\alpha_n \\;\\;\\text{(il }\\frac{1}{T}\\text{ resta FUORI!)}, \\qquad \\Delta f = \\frac{1}{T} \\to \\dd f \\;\\;\\text{(NON } f \\to 0\\text{!)}',
          takeaway: '💡 In <code>Blocco Teoremi</code> p. 2 ci sono errori su $S(n/T)$ e $\\Delta f$, e manca la limitatezza nel Th. 9: qui impari la versione 100% corretta!',
          subtitle: 'Nel Teorema 8 il fattore 1/T deve restare FUORI da S(n/T) per diventare df; inoltre Δf = 1/T, non f!',
          speak: 'Prima di entrare nei calcoli, segnaliamo un errore molto insidioso presente nel PDF Blocco Teoremi a pagina due. Lì si scrive di inglobare uno su radice di T dentro S di n su T, ma è un errore algebrico: come vedremo tra un attimo, il fattore uno su T deve restare fuori da S di n su T, perché sarà proprio quel fattore uno su T, ovvero il passo delta f, a trasformarsi nel differenziale de f al limite.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 2: TEOREMA 8 — PASSI 1, 2, 3 (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema8-parte1',
      shortTitle: 'Th. 8 (Passi 1–3)',
      topic: 'Teorema 8 · Deduzione (🔥 4×)',
      title: 'Base ortonormale di S_T, sviluppo di s_T(t) e fusione 1/T',
      beats: [
        {
          eyebrow: 'TEOREMA 8 · PASSO 1 (BASE ORTONORMALE DI S_T)',
          headline: 'In $S_T$ usiamo la solita base ortonormale di esponenziali troncati $\\{u_n(t)\\}$',
          theme: 'cyan',
          tex: 'u_n(t) = \\frac{1}{\\sqrt{T}}\\,e^{j2\\pi n \\frac{t}{T}}\\,\\Pi\\!\\left(\\frac{t}{T}\\right), \\qquad n = 0, \\pm 1, \\pm 2, \\dots',
          takeaway: '💡 È esattamente la stessa base ortonormale completa del Modulo 3, con periodo chiamato $T$!',
          subtitle: 'Nel sottospazio S_T dei segnali nulli fuori da (−T/2, T/2) fissiamo la base ortonormale uₙ(t).',
          speak: 'Iniziamo i sei passi esatti del Teorema otto. Passo uno: nel sottospazio S grande T scegliamo la base ortonormale completa u con n di t, uguale a uno su radice di T per e alla j due pi greco n t su T per la finestra rettangolare larga T, con n intero relativo.'
        },
        {
          eyebrow: 'TEOREMA 8 · PASSO 2 (SVILUPPO DI s_T E COEFFICIENTI αₙ)',
          headline: 'Sviluppiamo $s_T(t)$ nella base $\\{u_n(t)\\}$ e calcoliamo $\\alpha_n = \\inner{s_T}{u_n}$',
          theme: 'violet',
          tex: 's_T(t) = \\frac{1}{\\sqrt{T}}\\,\\Pi\\!\\left(\\frac{t}{T}\\right)\\sum_{n=-\\infty}^{+\\infty}\\alpha_n\\,e^{j2\\pi n \\frac{t}{T}}, \\qquad \\alpha_n = \\frac{1}{\\sqrt{T}}\\int_{-T/2}^{T/2} s(\\tau)\\,e^{-j2\\pi n \\frac{\\tau}{T}}\\dd\\tau',
          takeaway: '💡 Nota i <strong>due fattori $\\frac{1}{\\sqrt{T}}$</strong>: uno fuori dalla somma e uno dentro $\\alpha_n$!',
          subtitle: 'Scriviamo s_T(t) = Σ αₙ uₙ(t) e calcoliamo le coordinate αₙ = ⟨s_T, uₙ⟩ con la variabile di integrazione τ.',
          speak: 'Passo due: sviluppiamo il segnale troncato s con pedice T nella base ortonormale, ottenendo uno su radice di T per la finestra rettangolare, moltiplicato per la somma su n di alfa con n per l’esponenziale col più. I coefficienti alfa con n sono dati dal prodotto scalare tra s T ed u con n, cioè uno su radice di T per l’integrale da meno T mezzi a più T mezzi di s di tau per l’esponenziale col meno in de tau.'
        },
        {
          eyebrow: 'TEOREMA 8 · PASSO 3 (FUSIONE DELLE DUE RADICI)',
          headline: 'Sostituiamo $\\alpha_n$ dentro la serie: $\\frac{1}{\\sqrt{T}}\\cdot\\frac{1}{\\sqrt{T}} = \\frac{1}{T}$!',
          theme: 'amber',
          prevTex: 's_T(t) = \\frac{1}{\\sqrt{T}}\\Pi\\!\\left(\\frac{t}{T}\\right)\\sum \\alpha_n e^{j2\\pi n \\frac{t}{T}}',
          tex: 's_T(t) = \\Pi\\!\\left(\\frac{t}{T}\\right)\\sum_{n=-\\infty}^{+\\infty} \\frac{1}{T}\\left[\\int_{-T/2}^{T/2} s(\\tau)\\,e^{-j2\\pi n \\frac{\\tau}{T}}\\dd\\tau\\right] e^{j2\\pi n \\frac{t}{T}}',
          takeaway: '💡 Guarda bene la parentesi quadra e il fattore <strong>$\\frac{1}{T}$</strong> davanti: ora siamo a un passo dal limite!',
          subtitle: 'Inserendo αₙ nella sommatoria, i due fattori 1/√T si moltiplicano formando 1/T davanti alla parentesi quadra.',
          speak: 'Passo tre: sostituiamo l’espressione integrale di alfa con n direttamente dentro la sommatoria. I due fattori uno su radice di T si moltiplicano tra loro generando esattamente uno su T davanti alla parentesi quadra. Tutto il cuore della deduzione sta proprio in questa formula qui al centro.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 3: TEOREMA 8 — PASSI 4, 5, 6 (LIMITE & EURISTICA) (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema8-parte2',
      shortTitle: 'Th. 8 (Passi 4–6)',
      topic: 'Teorema 8 · Limite T → ∞',
      title: 'Funzione ausiliaria S(n/T), limite T → ∞ e perché è euristica',
      beats: [
        {
          eyebrow: 'TEOREMA 8 · PASSO 4 (FUNZIONE SPETTRALE S(n/T))',
          headline: 'Chiamiamo $S\\!\\left(\\frac{n}{T}\\right)$ la parentesi quadra (lasciando $\\frac{1}{T}$ FUORI!)',
          theme: 'cyan',
          tex: 'S\\!\\left(\\frac{n}{T}\\right) \\triangleq \\int_{-T/2}^{T/2} s(\\tau)\\,e^{-j2\\pi n \\frac{\\tau}{T}}\\dd\\tau \\;\\Longrightarrow\\; s_T(t) = \\Pi\\!\\left(\\frac{t}{T}\\right)\\sum_{n=-\\infty}^{+\\infty}\\frac{1}{T}\\,S\\!\\left(\\frac{n}{T}\\right)e^{j2\\pi\\frac{n}{T}t}',
          takeaway: '💡 Osserva: $S\\!\\left(\\frac{n}{T}\\right) = \\sqrt{T}\\,\\alpha_n$, e il fattore $\\frac{1}{T} = \\Delta f$ resta libero accanto alla somma!',
          subtitle: 'Definendo S(n/T) uguale all’integrale nella parentesi quadra, la serie assume la forma di una somma di Riemann.',
          speak: 'Passo quattro: diamo un nome alla parentesi quadra e la chiamiamo S grande calcolata in n su T. Riscrivendo la formula del passo precedente otteniamo la finestra rettangolare per la somma su n di uno su T, per S di n su T, per e alla j due pi greco n su T per t. Riconosci subito la struttura tipica di una somma di Riemann con passo uno su T.'
        },
        {
          eyebrow: 'TEOREMA 8 · PASSI 5–6 (PASSAGGIO AL LIMITE T → ∞)',
          headline: 'Facendo $T \\to \\infty$ otteniamo Trasformata e Antitrasformata di Fourier!',
          theme: 'emerald',
          prevTex: '\\frac{n}{T} \\to f, \\quad \\frac{1}{T} = \\Delta f \\to \\dd f, \\quad \\Pi\\!\\left(\\frac{t}{T}\\right) \\to 1',
          tex: 'S(f) = \\int_{-\\infty}^{+\\infty} s(t)\\,e^{-j2\\pi f t}\\dd t, \\qquad s(t) = \\int_{-\\infty}^{+\\infty} S(f)\\,e^{j2\\pi f t}\\dd f',
          takeaway: '💡 Attenzione ai segni: nella <strong>Trasformata diretta</strong> esponente <strong>$-$</strong>; nell’<strong>Antitrasformata</strong> esponente <strong>$+$</strong>!',
          subtitle: 'Al limite T → ∞ otteniamo la coppia Trasformata di Fourier S(f) e Antitrasformata s(t).',
          speak: 'Passi cinque e sei: facciamo tendere T all’infinito. Allora s con pedice T tende ad s di t, la finestra rettangolare tende a uno, gli estremi dell’integrale diventano meno infinito e più infinito, le frequenze discrete n su T si addensano nella variabile continua f, il passo uno su T diventa il differenziale de f, e la sommatoria diventa un integrale. Nascono così la Trasformata di Fourier a sinistra e l’Antitrasformata a destra.'
        },
        {
          eyebrow: 'DOMANDA CLASSICA D’ORALE · PERCHÉ È EURISTICA?',
          headline: 'Non abbiamo dimostrato rigorosamente il limite (e $\\Ltwo(\\R) \\not\\subset \\Lone(\\R)$!)',
          theme: 'amber',
          tex: '\\text{Deduzione euristica} \\;\\Longrightarrow\\; \\text{serve teoria rigorosa: prima } \\Lone(\\R) \\text{ (Th. 9), poi } \\Ltwo(\\R) \\text{ (Plancherel)}',
          takeaway: '💡 Dire spontaneamente questo commento al termine del Teorema 8 ti fa guadagnare subito punti preziosi all’orale!',
          subtitle: 'Il passaggio al limite non è dimostrato rigorosamente e per s ∈ L² \\ L¹ l’integrale diretto può non esistere.',
          speak: 'Alla fine della dimostrazione il professore chiede spesso perché si parli di deduzione euristica. La risposta è chiarissima: non abbiamo dimostrato rigorosamente che sia lecito scambiare il limite per T che tende a infinito con la sommatoria e con l’integrale; inoltre, un segnale di energia finita in L due potrebbe non essere sommabile in L uno, quindi l’integrale diretto potrebbe nemmeno esistere secondo Lebesgue. Ecco perché adesso studiamo la teoria rigorosa, iniziando dallo spazio L uno nel Teorema nove.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 4: TEOREMA 9 — LIMITATEZZA & II TEOREMA DI LEBESGUE (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema9-parte1',
      shortTitle: 'Th. 9 · Limitatezza',
      topic: 'Teorema 9 · Trasformata in L¹',
      title: 'Esistenza e limitatezza uniforme |S(f)| ≤ ||s||₁',
      beats: [
        {
          eyebrow: 'TEOREMA 9 · ENUNCIATO (TRASFORMATA IN L¹)',
          headline: 'Se $s(t) \\in \\Lone(\\R)$, allora $S(f)$ esiste, è <strong>limitata</strong> ed è <strong>continua</strong>!',
          theme: 'cyan',
          tex: 's(t) \\in \\Lone(\\R) \\;\\Longrightarrow\\; \\text{(a) } |S(f)| < \\infty \\;\\;\\forall f \\in \\R, \\qquad \\text{(b) } S(f) \\text{ continua su } \\R',
          takeaway: '💡 Ricorda: $s(t) \\in \\Lone(\\R)$ significa semplicemente $\\int_{-\\infty}^{+\\infty} |s(t)|\\dd t < \\infty$!',
          subtitle: 'Per ogni segnale sommabile s(t) ∈ L¹(ℝ), la sua Trasformata di Fourier S(f) esiste, è limitata ed è continua.',
          speak: 'Passiamo al Teorema nove, dedicato alla Trasformata di Fourier nello spazio L uno dei segnali sommabili. Ipotesi: sia s di t una funzione sommabile su tutta la retta reale, cioè con integrale del valore assoluto finito. Tesi: vogliamo dimostrare rigorosamente due proprietà fondamentali: primo, che la Trasformata S di f esiste ed è limitata per ogni frequenza f; secondo, che S di f è una funzione continua in ogni punto f con zero.'
        },
        {
          eyebrow: 'DIMOSTRAZIONE PARTE (a) · EXISTENZA & LIMITATEZZA',
          headline: 'Il modulo di $e^{-j2\\pi f t}$ vale sempre $1$: dunque $|S(f)| \\le \\int |s(t)|\\dd t$!',
          theme: 'emerald',
          tex: '|S(f)| = \\left|\\int_{-\\infty}^{+\\infty} s(t)\\,e^{-j2\\pi f t}\\dd t\\right| \\le \\int_{-\\infty}^{+\\infty} |s(t)|\\underbrace{\\left|e^{-j2\\pi f t}\\right|}_{=\\,1}\\dd t = \\int_{-\\infty}^{+\\infty} |s(t)|\\dd t < \\infty',
          takeaway: '💡 Il tetto $k_0 = \\int_{-\\infty}^{+\\infty}|s(t)|\\dd t$ <strong>non dipende da $f$</strong>: $S(f)$ è limitata <em>uniformemente</em> su tutto $\\R$!',
          subtitle: 'Portando il modulo dentro l’integrale e usando |e^(−j2πft)| = 1, il modulo |S(f)| non supera mai l’area di |s(t)|.',
          speak: 'Dimostriamo la parte a, cioè esistenza e limitatezza. Prendiamo il modulo dell’integrale di Fourier e applichiamo la disuguaglianza triangolare integrale: il modulo dell’integrale è minore o uguale all’integrale del modulo. Ora osserviamo il fattore esponenziale: e alla meno j due pi greco f t sta sempre sulla circonferenza unitaria, quindi il suo modulo è identicamente uguale a uno. Rimane dunque l’integrale di modulo di s di t in de t, che è finito per ipotesi. Come vedi nel grafico, |S di f| resta sempre sotto il tetto orizzontale dato dall’area di |s di t|.',
          buildSvg: svgBoundedBound
        },
        {
          eyebrow: 'RICHIAMO LAMPO · II TEOREMA DI LEBESGUE',
          headline: 'Quando è lecito scambiare limite e integrale? Quando c’è un <strong>tetto fisso $\\varphi(t)$</strong>!',
          theme: 'violet',
          tex: '|f_n(t)| \\le \\varphi(t) \\in \\Lone(E) \\;\\;(\\forall n) \\quad\\Longrightarrow\\quad \\lim_{n\\to\\infty}\\int_E f_n(t)\\dd t = \\int_E \\left(\\lim_{n\\to\\infty} f_n(t)\\right)\\dd t',
          takeaway: '💡 Il tetto $\\varphi(t)$ deve essere sommabile e <strong>indipendente dall’indice del limite</strong>!',
          subtitle: 'Il II Teorema di Lebesgue (Convergenza Dominata) consente di portare il limite dentro l’integrale se esiste un tetto sommabile fisso.',
          speak: 'Per dimostrare la continuità nella parte b ci serve il Secondo Teorema di Lebesgue, detto anche Teorema della Convergenza Dominata. Esso afferma una regola molto intuitiva: se una famiglia di funzioni converge puntualmente ed è sempre schiacciata sotto un tetto fisso sommabile fi di t, che non dipende dal parametro del limite, allora è perfettamente lecito portare il limite dentro il segno di integrale.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 5: TEOREMA 9 — CONTINUITÀ & CONTROESEMPIO (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema9-parte2',
      shortTitle: 'Th. 9 · Continuità',
      topic: 'Teorema 9 · Lebesgue & Controesempio',
      title: 'Continuità di S(f) e perché L¹ non è chiuso rispetto a F',
      beats: [
        {
          eyebrow: 'DIMOSTRAZIONE PARTE (b) · VERIFICA DEL TETTO FISSO',
          headline: 'La nostra integranda $s(t)e^{-j2\\pi f t}$ è dominata dal tetto fisso $|s(t)| \\in \\Lone(\\R)$!',
          theme: 'amber',
          tex: '\\left|s(t)\\,e^{-j2\\pi f t}\\right| = |s(t)| \\cdot 1 = |s(t)| \\in \\Lone(\\R) \\qquad \\forall\\,f \\in \\R',
          takeaway: '💡 Il tetto $\\varphi(t) = |s(t)|$ è sommabile per ipotesi e <strong>non dipende dalla frequenza $f$</strong>!',
          subtitle: 'Verifichiamo sempre esplicitamente l’ipotesi di dominazione del II Teorema di Lebesgue prima di scambiare limite e integrale!',
          speak: 'Applichiamo subito il Secondo Teorema di Lebesgue alla nostra integranda s di t per e alla meno j due pi greco f t. Prima di scambiare limite e integrale, verifichiamo esplicitamente il tetto fisso: il modulo di s di t per l’esponenziale è sempre uguale al modulo di s di t, che per ipotesi è una funzione sommabile in L uno e non dipende affatto dalla frequenza f. Tutte le ipotesi del Secondo Teorema di Lebesgue sono quindi verificate.',
          buildSvg: svgDominatedRoof
        },
        {
          eyebrow: 'DIMOSTRAZIONE PARTE (b) · PASSAGGIO AL LIMITE ■',
          headline: 'Portiamo $\\lim_{f \\to f_0}$ dentro l’integrale e otteniamo $S(f_0)$!',
          theme: 'emerald',
          prevTex: '\\left|s(t)e^{-j2\\pi f t}\\right| = |s(t)| \\in \\Lone(\\R)',
          tex: '\\lim_{f \\to f_0} S(f) = \\lim_{f \\to f_0}\\int_{-\\infty}^{+\\infty} s(t)\\,e^{-j2\\pi f t}\\dd t \\stackrel{\\text{II Th. Leb.}}{=} \\int_{-\\infty}^{+\\infty}\\left(\\lim_{f \\to f_0} s(t)\\,e^{-j2\\pi f t}\\right)\\dd t = S(f_0) \\;\\blacksquare',
          takeaway: '💡 Poiché $f \\mapsto e^{-j2\\pi f t}$ è continua, il limite interno vale $s(t)e^{-j2\\pi f_0 t}$ ⇒ $S(f)$ è continua in ogni $f_0 \\in \\R$!',
          subtitle: 'Portando il limite dentro l’integrale otteniamo esattamente S(f₀): dunque S(f) è continua su tutta la retta reale.',
          speak: 'Possiamo dunque portare il limite per f che tende ad f con zero dentro il segno di integrale. Poiché per ogni t fissato l’esponenziale complesso è una funzione continua di f, il limite interno vale semplicemente s di t per e alla meno j due pi greco f con zero t. L’integrale risultante è esattamente S di f con zero. Abbiamo così dimostrato che S di f è continua in ogni punto. Il Teorema nove è completo.'
        },
        {
          eyebrow: '🔥 LIMITE DI L¹(ℝ) · CONTROESEMPIO FONDAMENTALE',
          headline: '$\\Lone(\\R)$ NON è chiuso rispetto a $\\F$: il rettangolo sta in $\\Lone$, ma $\\sinc$ NO!',
          theme: 'coral',
          tex: 's(t) = \\Pi\\!\\left(\\frac{t}{T}\\right) \\in \\Lone(\\R) \\quad\\xleftrightarrow{\\;\\F\\;}\\quad S(f) = T\\,\\sinc(fT) \\notin \\Lone(\\R)',
          takeaway: '💡 Ecco perché nel Modulo 4B estenderemo la Trasformata a <strong>$\\Ltwo(\\R)$ (Plancherel)</strong>, che invece è perfettamente simmetrico!',
          subtitle: 'Il rettangolo è sommabile, ma la sua trasformata T sinc(fT) non sta in L¹(ℝ): per l’inversione perfetta servirà L²(ℝ)!',
          speak: 'Concludiamo il Teorema nove con un’osservazione fondamentale per il collegamento al modulo successivo. Lo spazio L uno non è chiuso rispetto alla Trasformata di Fourier. Guarda l’esempio più celebre del corso: l’impulso rettangolare sta sicuramente in L uno perché ha area finita T, ma la sua trasformata è T per sinc di f T, il cui valore assoluto ha area infinita e dunque non sta in L uno. Ecco perché, per avere una corrispondenza biunivoca perfetta tra tempo e frequenza, nel Modulo quattro B costruiremo la trasformata in L due.',
          buildSvg: svgRectToSinc
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 6: COPPIE NOTEVOLI, PROPRIETÀ & SCHEMA 30s (3 SLIDE)
       ====================================================================== */
    {
      id: 'riepilogo-modulo-4a',
      shortTitle: 'Coppie & Schema 30s',
      topic: 'Coppie Notevoli & Orale',
      title: 'Coppie notevoli, proprietà e schema orale in 30 secondi',
      beats: [
        {
          eyebrow: 'LE 4 COPPIE D’ORO PER GLI ESERCIZI SCRITTI',
          headline: 'Rettangolo, Triangolo, Esponenziali e Gaussiana',
          theme: 'cyan',
          tex: '\\Pi\\!\\left(\\frac{t}{T}\\right) \\leftrightarrow T\\sinc(fT), \\quad \\operatorname{tri}\\!\\left(\\frac{t}{T}\\right) \\leftrightarrow T\\sinc^2(fT), \\quad e^{-at}u(t) \\leftrightarrow \\frac{1}{a+j2\\pi f}, \\quad e^{-\\alpha t^2} \\leftrightarrow \\sqrt{\\frac{\\pi}{\\alpha}}e^{-\\frac{\\pi^2 f^2}{\\alpha}}',
          takeaway: '💡 Ricorda anche l’esponenziale bilatero: $e^{-a|t|} \\longleftrightarrow \\frac{2a}{a^2 + (2\\pi f)^2}$ (usato con Dualità nell’Es. 3)!',
          subtitle: 'Queste coppie notevoli, unite a linearità, traslazione, dualità e derivazione, risolvono quasi tutti gli esercizi scritti.',
          speak: 'Per affrontare gli esercizi scritti del Capitolo quattro senza impazzire negli integrali, tieni sempre a portata di mano queste coppie notevoli: il rettangolo trasforma in sinc, il triangolo su meno T più T trasforma in sinc al quadrato, l’esponenziale causale trasforma in uno su a più j due pi greco f, e la gaussiana trasforma ancora in una gaussiana.'
        },
        {
          eyebrow: 'LE 4 PROPRIETÀ CHE SBLOCCANO OGNI ESERCIZIO',
          headline: 'Dualità, Traslazione, Modulazione e Derivazione',
          theme: 'violet',
          tex: 'S(t) \\leftrightarrow s(-f), \\quad s(t-t_0) \\leftrightarrow e^{-j2\\pi f t_0}S(f), \\quad e^{j2\\pi f_0 t}s(t) \\leftrightarrow S(f-f_0), \\quad s^{(n)}(t) \\leftrightarrow (j2\\pi f)^n S(f)',
          takeaway: '💡 Controllo salva-voto dopo ogni esercizio: verifica sempre <strong>$S(0) = \\int_{-\\infty}^{+\\infty} s(t)\\dd t$</strong> (area del segnale)!',
          subtitle: 'Controlla sempre il risultato di un esercizio calcolando S(0): deve coincidere con l’area totale di s(t)!',
          speak: 'Abbina quelle coppie alle quattro proprietà fondamentali qui al centro: dualità, traslazione temporale che aggiunge una fase esponenziale, modulazione che sposta lo spettro in frequenza, e derivazione temporale che moltiplica per j due pi greco f. E ricorda sempre il test salva-voto: il valore della trasformata in f uguale zero deve coincidere esattamente con l’area totale del segnale nel tempo.'
        },
        {
          eyebrow: 'SCHEMA ORALE IN 30 SECONDI · MODULO 4A',
          headline: 'Teorema 8 (🔥 4× Orale) e Teorema 9 pronti per l’esame!',
          theme: 'emerald',
          tex: '\\text{Th. 8: } s_T \\to \\{u_n\\} \\to \\frac{1}{T} S\\!\\left(\\frac{n}{T}\\right) \\xrightarrow{T\\to\\infty} \\F, \\F^{-1} \\qquad|\\qquad \\text{Th. 9: } |e^{-j2\\pi ft}|=1 \\;\\text{ e II Th. Lebesgue}',
          takeaway: '💡 Ora gioca con il <strong>Lab $T \\to \\infty$</strong> qui sotto, svolgi i <strong>6 esercizi ufficiali</strong> e spunta Th. 8 e Th. 9 (9/30 pronti)!',
          subtitle: 'Th. 8: troncamento s_T → fusione 1/T fuori da S(n/T) → limite T → ∞; Th. 9: modulo ≤ ||s||₁ + continuità con Lebesgue.',
          speak: 'Chiudiamo il Modulo quattro A con lo schema orale in trenta secondi. Nel Teorema otto tronchi il segnale con la finestra larga T, lo sviluppi nella base u con n, sostituisci alfa con n lasciando uno su T fuori da S di n su T, passi euristicamente al limite per T che tende a infinito e spieghi perché la deduzione è euristica. Nel Teorema nove dimostri la limitatezza usando il modulo unitario dell’esponenziale, e la continuità verificando il tetto fisso modulo di s di t per il Secondo Teorema di Lebesgue. Ora sperimenta il laboratorio T che tende a infinito e allenati sui sei esercizi qui sotto!'
        }
      ]
    }
  ];

  /* --- 4 Grafici SVG wide (760x185) per il Modulo 4A --- */
  function sinc(x) { return Math.abs(x) < 1e-4 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x); }

  function svgDiscreteToContinuous(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const axes = S.addAxes(root, 40, 20, 720, 164, 380, 134, 'f', 'S(f)');
    const tx = (f) => 380 + (f / 3.2) * 320;
    const ty = (y) => 134 - y * 92;

    const env = S.el('path', {
      d: S.curvePath(sinc, -3.2, 3.2, 240, tx, ty),
      fill: 'none', stroke: C.emerald, 'stroke-width': 3.0, filter: 'url(#vlGlow)'
    }, root);

    // Righe rade (T=2) -> poi righe fitte (T=8)
    const sparseG = S.el('g', {}, root);
    for (let n = -6; n <= 6; n++) {
      const f = n / 2;
      S.addStem(sparseG, tx(f), 134, ty(sinc(f)), C.amber, '');
    }
    const denseG = S.el('g', { opacity: 0 }, root);
    for (let n = -24; n <= 24; n++) {
      const f = n / 8;
      const x = tx(f), y = ty(sinc(f));
      S.el('line', { x1: x, y1: 134, x2: x, y2: y, stroke: C.cyan, 'stroke-width': 1.6 }, denseG);
      S.el('circle', { cx: x, cy: y, r: 2.2, fill: C.cyan }, denseG);
    }
    const lbl = S.addText(root, 585, 36, 'Δf = 1/T → 0  ⇒  curva continua S(f)', { fill: C.emerald, size: 12, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.45);
    S.animReveal(tl, sparseG, dur * 0.14, 0.6);
    tl.to(sparseG, { opacity: 0.18, duration: 0.6 }, dur * 0.44);
    tl.to(denseG, { opacity: 1, duration: 0.8 }, dur * 0.46);
    S.animDraw(tl, env, 1.5, dur * 0.62);
    S.animReveal(tl, lbl, dur * 0.74, 0.45);
    return tl;
  }

  function svgBoundedBound(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const axes = S.addAxes(root, 44, 20, 716, 166, 380, 146, 'f', '|S(f)|');
    const tx = (f) => 380 + (f / 4) * 320;
    const ty = (y) => 146 - y * 98;

    const roofLine = S.el('line', { x1: 56, y1: ty(1.0), x2: 704, y2: ty(1.0), stroke: C.amber, 'stroke-width': 2.2, 'stroke-dasharray': '7 5' }, root);
    const roofLbl = S.addText(root, 560, ty(1.0) - 14, 'Tetto fisso: ∫ |s(t)| dt < ∞', { fill: C.amber, size: 12, mono: true });
    const specFn = (f) => 0.82 / (1 + 0.6 * f * f) + 0.12 * Math.abs(Math.sin(2.4 * f)) / (1 + 0.5 * f * f);
    const spec = S.el('path', { d: S.curvePath(specFn, -4, 4, 220, tx, ty), fill: 'none', stroke: C.emerald, 'stroke-width': 3.0, filter: 'url(#vlGlow)' }, root);

    S.animReveal(tl, axes.g, 0.05, 0.45);
    S.animDraw(tl, roofLine, 1.0, dur * 0.18);
    S.animReveal(tl, roofLbl, dur * 0.25, 0.45);
    S.animDraw(tl, spec, 1.5, dur * 0.46);
    return tl;
  }

  function svgDominatedRoof(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const axes = S.addAxes(root, 44, 20, 716, 166, 380, 108, 't', 'ampiezza');
    const tx = (t) => 380 + (t / 4.2) * 310;
    const ty = (y) => 108 - y * 76;

    const envTop = S.el('path', { d: S.curvePath((t) => Math.exp(-0.65 * Math.abs(t)), -4.2, 4.2, 160, tx, ty), fill: 'none', stroke: C.amber, 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, root);
    const envBot = S.el('path', { d: S.curvePath((t) => -Math.exp(-0.65 * Math.abs(t)), -4.2, 4.2, 160, tx, ty), fill: 'none', stroke: C.amber, 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, root);
    const osc = S.el('path', { d: S.curvePath((t) => Math.exp(-0.65 * Math.abs(t)) * Math.cos(6.2 * t), -4.2, 4.2, 260, tx, ty), fill: 'none', stroke: C.cyan, 'stroke-width': 2.6, filter: 'url(#vlGlow)' }, root);
    const lbl = S.addText(root, 565, 32, '±|s(t)|: tetto fisso indipendente da f!', { fill: C.amber, size: 12, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.45);
    S.animDraw(tl, envTop, 1.1, dur * 0.14);
    S.animDraw(tl, envBot, 1.1, dur * 0.18);
    S.animReveal(tl, lbl, dur * 0.28, 0.45);
    S.animDraw(tl, osc, 1.6, dur * 0.46);
    return tl;
  }

  function svgRectToSinc(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: Π(t/T) in L¹
    const lAx = S.addAxes(root, 24, 24, 320, 156, 172, 134, 't', 'Π(t/T)');
    const rBox = S.el('rect', { x: 112, y: 54, width: 120, height: 80, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 2.6 }, root);
    const lLbl = S.addText(root, 172, 168, 'Area = T < ∞  (∈ L¹ ✓)', { fill: C.emerald, size: 11.5, mono: true });

    const arr = S.addArrow(root, 330, 96, 404, 96, 'amber', { width: 3, label: 'F', ldx: -42, ldy: -16 });

    // Destra: T sinc(fT) non in L¹
    const rAx = S.addAxes(root, 416, 24, 736, 156, 576, 126, 'f', 'T sinc(fT)');
    const rTx = (f) => 576 + (f / 5) * 146;
    const rTy = (y) => 126 - y * 80;
    const sc = S.el('path', { d: S.curvePath(sinc, -5, 5, 220, rTx, rTy), fill: 'none', stroke: C.coral, 'stroke-width': 2.8, filter: 'url(#vlGlow)' }, root);
    const rLbl = S.addText(root, 576, 168, '∫|sinc| df = ∞  (∉ L¹ ✗)', { fill: C.coral, size: 11.5, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g], 0.05, 0.45);
    S.animPop(tl, rBox, dur * 0.14, 0.55); S.animReveal(tl, lLbl, dur * 0.22, 0.4);
    S.animDraw(tl, arr.line, 0.6, dur * 0.38); S.animReveal(tl, arr.g, dur * 0.38, 0.35, 0);
    S.animDraw(tl, sc, 1.5, dur * 0.50); S.animReveal(tl, rLbl, dur * 0.68, 0.45);
    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
