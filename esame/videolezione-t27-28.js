/* ==========================================================================
   VIDEOLEZIONE CINEMA 16:9 — MODULO 9 (Th. 27 s.d.p. · Th. 28 PSD · SSS/WSS)
   Versione snella Fascia S · 6 Capitoli · 18 Slide · 4 SVG GSAP
   Voce calda e posata da professore (it-IT-DiegoNeural MP3)
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    /* ======================================================================
       CAPITOLO 1: DA ZERO — s(t,ζ) E AUTOCORRELAZIONE R_s (3 SLIDE)
       ====================================================================== */
    {
      id: 'da-zero-aleatori',
      shortTitle: 'Da Zero · R_s',
      topic: 'Segnali Aleatori & Autocorrelazione',
      title: 'Doppia lettura di s(t, ζ), notazione di Garbo e proprietà di R_s',
      beats: [
        {
          eyebrow: 'DA ZERO · COS’È UN SEGNALE ALEATORIO s(t, ζ)?',
          headline: 'Fissato $t$ è una variabile aleatoria; fissato $\\zeta$ è una <em>manifestazione</em> nel tempo!',
          theme: 'cyan',
          tex: 's(t, \\zeta): \\quad t \\text{ fisso} \\Rightarrow \\text{v.a. su } \\Omega \\qquad|\\qquad \\zeta \\text{ fisso} \\Rightarrow \\text{curva del tempo (manifestazione)}',
          takeaway: '💡 Notazione di Garbo: $\\overline{\\,\\cdot\\,}$ è la <strong>media statistica</strong> (rispetto a $\\zeta$, equivalente a $\\E\\{\\cdot\\}$); $\\langle \\cdot \\rangle$ è la <strong>media temporale</strong>!',
          subtitle: 'Segnale aleatorio s(t, ζ): fissato t è una variabile aleatoria, fissato ζ è una manifestazione (realizzazione) determinata nel tempo.',
          speak: 'Benvenuto nel Modulo nove, l’ultimo modulo di teoria del nostro percorso rapido! Partiamo da zero: un segnale aleatorio si scrive s di t, zeta, dove t è il tempo e zeta è l’esito di un esperimento casuale. Se fissi un istante t, ottieni una singola variabile aleatoria; se invece fissi l’esito zeta, ottieni una normale funzione del tempo, che Garbo chiama manifestazione. Ricorda i due simboli chiave: la barra sopra indica la media statistica rispetto a zeta, mentre le parentesi angolari indicano la media temporale.'
        },
        {
          eyebrow: 'CONVENZIONE DI GARBO · FUNZIONE DI AUTOCORRELAZIONE R_s',
          headline: 'In Garbo è coniugato il <strong>PRIMO</strong> fattore: $R_s(t_1, t_2) = \\overline{s^*(t_1, \\zeta)\\,s(t_2, \\zeta)}$!',
          theme: 'violet',
          tex: 'R_s(t_1, t_2) = \\overline{s^*(t_1, \\zeta)\\,s(t_2, \\zeta)} \\qquad \\xrightarrow{\\;\\text{WSS, } \\tau = t_2 - t_1\\;} \\qquad R_s(\\tau) = \\overline{s^*(t, \\zeta)\\,s(t + \\tau, \\zeta)}',
          takeaway: '💡 Stessa identica convenzione del caso determinato $\\gamma(\\tau) = \\int s(t + \\tau)s^*(t)\\dd t$! E per $t_1 = t_2 = t$, $R_s(t, t) = \\overline{|s(t, \\zeta)|^2} \\ge 0$!',
          subtitle: 'Garbo Eq. 21.1.1: R_s(t₁, t₂) coniuga il primo fattore s*(t₁, ζ). Nel caso WSS dipende solo da τ = t₂ − t₁.',
          speak: 'Fissiamo subito la convenzione esatta di Garbo per la funzione di autocorrelazione, equazione ventuno uno uno: R con s di t uno, t due è la media statistica di s coniugato di t uno per s di t due. È coniugato il primo fattore! Quando il segnale è stazionario in senso lato, ponendo tau uguale t due meno t uno, diventa R con s di tau, uguale alla media di s coniugato di t per s di t più tau, esattamente la stessa convenzione di Wiener-Khinchine per i segnali determinati.'
        },
        {
          eyebrow: 'PROPRIETÀ CHIAVE DI R_s (ORALE 25/06/2021)',
          headline: 'Valore in $0$, simmetria hermitiana e massimo assoluto nell’origine',
          theme: 'emerald',
          tex: 'R_s(0) = \\overline{|s(t)|^2} \\ge 0 \\qquad|\\qquad R_s(-\\tau) = R_s^*(\\tau) \\qquad|\\qquad |R_s(\\tau)| \\le R_s(0)',
          takeaway: '💡 Se il segnale è <strong>reale</strong>, la simmetria hermitiana diventa parità semplice: $R_s(-\\tau) = R_s(\\tau)$! E se $s$ non è WSS, $|R_s(t_1, t_2)| \\le \\sqrt{R_s(t_1, t_1)R_s(t_2, t_2)}$!',
          subtitle: 'Proprietà di R_s(τ) (WSS): R_s(0) ≥ 0 è la potenza media, R_s(−τ) = R_s*(τ) (pari se reale), e |R_s(τ)| ≤ R_s(0).',
          speak: 'Le proprietà fondamentali di R con s da ricordare in cinque secondi sono quattro: nell’origine vale la media del modulo quadro, sempre maggiore o uguale a zero; gode di simmetria hermitiana, cioè scambiando t uno e t due si ottiene il complesso coniugato, e nel caso reale e stazionario è una funzione pari; è semidefinita positiva, che è il Teorema ventisette; e da questo segue che il modulo di R con s di tau non supera mai R con s di zero.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 2: STAZIONARIETÀ (SSS/WSS), ERGODICITÀ & REFUSI (3 SLIDE)
       ====================================================================== */
    {
      id: 'stazionari-ergodici',
      shortTitle: 'SSS / WSS / Erg.',
      topic: 'Stazionarietà & Ergodicità (7×!)',
      title: 'Definizioni lampo di SSS, WSS, ergodicità e i refusi critici dei PDF',
      beats: [
        {
          eyebrow: 'STAZIONARIETÀ SSS & WSS (🔥 5× · WSS SERVE IN TH. 28!)',
          headline: 'SSS: invariano TUTTE le pdf di ordine $n$; WSS: bastano media costante e $R_s(t_2 - t_1)$!',
          theme: 'cyan',
          tex: '\\text{WSS:} \\quad \\overline{s(t, \\zeta)} = \\text{cost.} \\quad\\land\\quad R_s(t_1, t_2) = R_s(t_2 - t_1) \\qquad\\Big(\\text{SSS} \\Rightarrow \\text{WSS}; \\; \\text{Gauss: } \\Longleftrightarrow!\\Big)',
          takeaway: '💡 Controesempio sicuro WSS ma NON SSS: $\\cos(2\\pi f_0 t + \\varphi)$ con $\\varphi$ uniforme su $\\{0, \\pi/2, \\pi, 3\\pi/2\\}$! (NON usare Garbo Es. 19.4, che contiene un errore di calcolo!)',
          subtitle: 'SSS: tutte le pdf congiunte invarianti per traslazione T. WSS: media costante e autocorrelazione funzione del solo τ = t₂ − t₁.',
          speak: 'Passiamo alle due definizioni di stazionarietà, chieste cinque volte agli orali. Un segnale è stazionario in senso stretto se le sue densità di probabilità di qualsiasi ordine n restano identiche traslando tutti gli istanti di un qualunque T. È invece stazionario in senso lato, o WSS, se bastano due condizioni: valor medio costante nel tempo, e autocorrelazione che dipende solo dalla differenza t due meno t uno. Senso stretto implica senso lato, ma non viceversa, con la celebre eccezione dei segnali gaussiani dove le due nozioni coincidono!'
        },
        {
          eyebrow: 'ERGODICITÀ (🔥 2× — ORALE 21/01: «È STAZIONARIO?»)',
          headline: 'Ergodico = media temporale uguale media statistica $\\implies$ è <strong>SEMPRE</strong> stazionario!',
          theme: 'amber',
          tex: '\\langle s(t) \\rangle = \\lim_{T \\to \\infty} \\frac{1}{2T}\\int_{-T}^{T} s(t, \\zeta)\\dd t = \\overline{s(t, \\zeta)} \\qquad\\Big(\\text{Ergodico} \\Rightarrow \\text{SSS},\\; \\text{NON viceversa!}\\Big)',
          takeaway: '💡 Controesempio SSS ma NON ergodico: $s(t, \\zeta) = A(\\zeta)$ (costante aleatoria)! Ogni curva è piatta con $\\langle s \\rangle = A(\\zeta) \\neq \\overline{A}$!',
          subtitle: 'Ergodico: qualsiasi media temporale su una singola manifestazione coincide con la media statistica (richiede la stazionarietà!).',
          speak: 'Infine, cos’è un segnale ergodico? È un segnale in cui qualsiasi media temporale calcolata su una singola manifestazione coincide con la corrispondente media statistica d’insieme, come vedi nel grafico. Se il professore ti chiede: un processo ergodico è stazionario? Rispondi subito sì! La stazionarietà in senso stretto è condizione necessaria per l’ergodicità. Non vale invece il viceversa: pensa al segnale costante aleatorio A di zeta. È perfettamente stazionario, ma la media temporale di una singola curva vale A di zeta, che cambia da curva a curva e non coincide con la media statistica!',
          buildSvg: svgEnsembleVsTime
        },
        {
          eyebrow: 'OCCHIO AI REFUSI DEI PDF SU TH. 27 & TH. 28',
          headline: 'Attento a $R_s(t_1, t_2)$, ai segni meno nell’esponente e a $\\F^{-1}[W_s(f)]$!',
          theme: 'coral',
          tex: '\\text{Th. 27: } R_s(t_1, t_2)\\dd t_1\\dd t_2 \\ge 0 \\qquad|\\qquad \\text{Th. 28: } e^{\\mathbf{-}j2\\pi f(t_2 - t_1)}, \\quad \\F^{-1}[W_s(f)] = R_s(\\tau)',
          takeaway: '💡 <code>Teoremi teoria</code> p. 44 stampa $R_s(x, y)$ invece di $R_s(t_1, t_2)$ e p. 45 perde il segno $-$ in $e^{-j2\\pi f(t_2 - t_1)}$; <code>Blocco Teoremi</code> p. 5 stampa l’assurdo $w_s(f, \\zeta) = R_s(\\tau)$!',
          subtitle: 'Refusi corretti: pedici mancanti in Blocco Teoremi p. 4, R_s(x,y) a p. 44, segni meno persi a p. 45, e w_s(f,ζ) = R_s(τ) a p. 5.',
          speak: 'Un avviso rapido prima delle due dimostrazioni: non fidarti ciecamente dei riassunti! Teoremi teoria a pagina quarantaquattro scrive R con s di x, y invece di t uno, t due; e a pagina quarantacinque perde il segno meno nell’esponente di W con s. Peggio ancora, Blocco Teoremi a pagina cinque conclude scrivendo w minuscolo di f, zeta uguale R con s di tau, confondendo la singola manifestazione con l’antitrasformata di W grande! Qui li scriviamo impeccabili.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 3: TEOREMA 27 — AUTOCORRELAZIONE S.D.P. (🔥 3×!)
       ====================================================================== */
    {
      id: 'teorema27-sdp',
      shortTitle: 'Th. 27 · s.d.p. 🔥',
      topic: 'Teorema 27 · Autocorr. s.d.p. (3×!)',
      title: 'Dimostrazione completa in 6 righe di ∬ φ(t₁) R_s(t₁,t₂) φ*(t₂) dt₁dt₂ ≥ 0',
      beats: [
        {
          eyebrow: 'TEOREMA 27 · PASSI 1 E 2 (VARIABILE AUSILIARIA S_φ)',
          headline: 'Costruiamo $S_\\phi(\\zeta) = \\int \\phi(t)s^*(t, \\zeta)\\dd t$: il suo modulo quadro medio è $\\ge 0$!',
          theme: 'cyan',
          tex: 'S_\\phi(\\zeta) = \\int_{-\\infty}^{+\\infty} \\phi(t)\\,s^*(t, \\zeta)\\dd t \\quad (\\phi \\in \\Ltwo) \\;\\Longrightarrow\\; \\overline{|S_\\phi(\\zeta)|^2} \\ge 0',
          takeaway: '💡 Scegliamo $s^*(t, \\zeta)$ coniugato proprio per ritrovare subito $R_s(t_1, t_2) = \\overline{s^*(t_1, \\zeta)s(t_2, \\zeta)}$! E di’ sempre «<em>secondo</em> momento assoluto del <em>primo</em> ordine»!',
          subtitle: 'Passi 1–2 del Teorema 27: introduciamo S_φ(ζ) con φ ∈ L²(R) e partiamo da |S_φ(ζ)|² medio ≥ 0.',
          speak: 'Veniamo al Teorema ventisette, chiesto tre volte: la funzione di autocorrelazione di un segnale aleatorio è semidefinita positiva, anche senza ipotesi di stazionarietà. Fissiamo una qualunque funzione determinata fi di t a quadrato sommabile, e costruiamo la variabile aleatoria ausiliaria S con fi di zeta uguale all’integrale da meno infinito a più infinito di fi di t per s coniugato di t, zeta in de t. Siccome il modulo quadro di un numero complesso è sempre maggiore o uguale a zero, anche la sua media statistica, il secondo momento assoluto del primo ordine, è maggiore o uguale a zero.'
        },
        {
          eyebrow: 'TEOREMA 27 · PASSI 3, 4 E 5 (DUE VARIABILI t₁, t₂ & FUBINI)',
          headline: 'Scriviamo $|z|^2 = z \\cdot z^*$ con $t_1$ e $t_2$ distinte, poi portiamo dentro la media!',
          theme: 'emerald',
          prevTex: '\\overline{\\left(\\int_{-\\infty}^{+\\infty} \\phi(t_1)\\,s^*(t_1, \\zeta)\\dd t_1\\right)\\left(\\int_{-\\infty}^{+\\infty} \\phi^*(t_2)\\,s(t_2, \\zeta)\\dd t_2\\right)}',
          tex: '\\overline{|S_\\phi(\\zeta)|^2} = \\iint_{\\R^2} \\phi(t_1)\\,\\underbrace{\\overline{s^*(t_1, \\zeta)\\,s(t_2, \\zeta)}}_{=\\,R_s(t_1, t_2)}\\,\\phi^*(t_2)\\dd t_1\\dd t_2 = \\iint_{\\R^2} \\phi(t_1)\\,R_s(t_1, t_2)\\,\\phi^*(t_2)\\dd t_1\\dd t_2 \\ge 0 \\quad \\blacksquare',
          takeaway: '💡 Quando coniughi il secondo integrale, $\\phi(t_2)$ diventa $\\phi^*(t_2)$ e $s^*(t_2, \\zeta)$ torna $s(t_2, \\zeta)$! Poi $\\phi(t_1)$ e $\\phi^*(t_2)$ escono dalla media perché sono determinate!',
          subtitle: 'Passi 3–6: accorpiamo in integrale doppio, scambiamo media statistica e integrale e riconosciamo R_s(t₁, t₂).',
          speak: 'Ora scriviamo il modulo quadro come prodotto tra l’integrale e il suo complesso coniugato, usando due variabili mute distinte t uno e t due per non confonderle quando le accorpiamo. Nel secondo integrale la coniugazione trasforma fi di t due in fi coniugato di t due, e s coniugato torna semplicemente s di t due. Accorpiamo in un unico integrale doppio su R due e portiamo la media statistica dentro per linearità: fi di t uno e fi coniugato di t due sono determinate e restano fuori, mentre la media di s coniugato di t uno per s di t due è proprio R con s di t uno, t due. Fine della dimostrazione!'
        },
        {
          eyebrow: 'COROLLARIO DA 30 E LODE · MASSIMO IN τ = 0',
          headline: 'Con $\\phi(t) = \\lambda\\delta(t - t_1) + \\mu\\delta(t - t_2)$ si dimostra $|R_s(\\tau)| \\le R_s(0)$!',
          theme: 'amber',
          tex: '\\phi(t) = \\lambda\\delta(t - t_1) + \\mu\\delta(t - t_2) \\;\\xRightarrow{\\;\\det \\ge 0\\;}\\; |R_s(t_1, t_2)| \\le \\sqrt{R_s(t_1, t_1)R_s(t_2, t_2)} \\;\\xrightarrow{\\text{WSS}}\\; |R_s(\\tau)| \\le R_s(0)',
          takeaway: '💡 È <em>semi</em>definita ($\\ge 0$) e non definita ($> 0$) perché per un processo costante o sinusoidale può risultare $S_\\phi(\\zeta) = 0$ anche con $\\phi \\not\\equiv 0$!',
          subtitle: 'Dal Teorema 27 discende subito la disuguaglianza |R_s(τ)| ≤ R_s(0): il massimo assoluto del modulo è nell’origine!',
          speak: 'Aggiungi questo dettaglio da trenta e lode: scegliendo in senso distribuzionale fi di t uguale lambda delta di t meno t uno più mu delta di t meno t due, l’integrale doppio diventa una forma hermitiana semidefinita positiva, il cui determinante maggiore o uguale a zero dimostra proprio che il modulo di R con s di t uno, t due non supera la radice di R con s di t uno, t uno per R con s di t due, t due — e nel caso stazionario che modulo di R con s di tau è sempre minore o uguale a R con s di zero, come vedi nel grafico.',
          buildSvg: svgSdpMaxZero
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 4: TEOREMA 28 — PSD: IMPOSTAZIONE & R_s (🔥 4×!)
       ====================================================================== */
    {
      id: 'teorema28-impostazione',
      shortTitle: 'Th. 28 · Parte 1 🔥',
      topic: 'Teorema 28 · PSD (4×!)',
      title: 'Troncamento s_T, definizione di W_s(f) e comparsa di R_s(t₁, t₂)',
      beats: [
        {
          eyebrow: 'TEOREMA 28 · PASSI 1 E 2 (TRUNCAMENTO & w_s(f, ζ))',
          headline: 'Tronchiamo ogni manifestazione su $[-T/2, T/2]$ e calcoliamo $W_s(f) = \\overline{w_s(f, \\zeta)}$',
          theme: 'cyan',
          prevTex: 's_T(t, \\zeta) = s(t, \\zeta)\\,\\Pi\\!\\left(\\frac{t}{T}\\right) \\;\\Longrightarrow\\; S_T(f, \\zeta) = \\int_{-T/2}^{T/2} s(t, \\zeta)\\,e^{-j2\\pi f t}\\dd t',
          tex: 'w_s(f, \\zeta) = \\lim_{T \\to \\infty} \\frac{|S_T(f, \\zeta)|^2}{T} \\qquad\\Longrightarrow\\qquad W_s(f) = \\overline{w_s(f, \\zeta)} = \\overline{\\lim_{T \\to \\infty} \\frac{|S_T(f, \\zeta)|^2}{T}}',
          takeaway: '💡 Ipotesi: quasi tutte le manifestazioni hanno <strong>potenza specifica finita</strong> (l’insieme delle altre ha probabilità nulla). Nota: $W_s(f) \\ge 0$ subito perché $|S_T|^2 \\ge 0$!',
          subtitle: 'Passi 1–2 del Teorema 28: PSD della singola manifestazione w_s(f, ζ) e media statistica W_s(f).',
          speak: 'Veniamo ora al Teorema ventotto, chiesto quattro volte in quattro appelli su cinque: la densità spettrale di potenza di un segnale aleatorio, cioè Wiener-Khinchine per processi aleatori. Supponiamo che quasi tutte le manifestazioni abbiano potenza specifica finita. Tronchiamo la generica manifestazione con una finestra rettangolare di durata T, ottenendo s con T e la sua trasformata S grande con T. Come nel caso determinato, la densità spettrale di potenza della singola manifestazione è il limite per T che tende a infinito del modulo quadro di S con T diviso T. La densità spettrale di potenza W grande con s del segnale aleatorio è la sua media statistica.'
        },
        {
          eyebrow: 'TEOREMA 28 · PASSO 3 (SCAMBIO LIMITE/MEDIA & SEGNO MENO!)',
          headline: 'Scriviamo $S_T^*(f, \\zeta)\\,S_T(f, \\zeta)$ con $t_1, t_2$: esce <strong>$e^{-j2\\pi f(t_2 - t_1)}$</strong>!',
          theme: 'violet',
          prevTex: 'S_T^*(f, \\zeta) = \\int_{-T/2}^{T/2} s^*(t_1, \\zeta)\\,e^{+j2\\pi f t_1}\\dd t_1, \\qquad S_T(f, \\zeta) = \\int_{-T/2}^{T/2} s(t_2, \\zeta)\\,e^{-j2\\pi f t_2}\\dd t_2',
          tex: 'W_s(f) = \\lim_{T \\to \\infty} \\frac{1}{T}\\,\\overline{\\int_{-T/2}^{T/2}\\int_{-T/2}^{T/2} s^*(t_1, \\zeta)\\,s(t_2, \\zeta)\\,e^{-j2\\pi f(t_2 - t_1)}\\dd t_1\\dd t_2}',
          takeaway: '💡 Controlla il segno: $e^{+j2\\pi f t_1} \\cdot e^{-j2\\pi f t_2} = e^{-j2\\pi f(t_2 - t_1)}$! (In <code>Teoremi teoria</code> p. 45 manca il meno!) E scambiando limite e media evitiamo le oscillazioni del periodogramma!',
          subtitle: 'Passo 3: scambiamo limite e media statistica e sviluppiamo |S_T|² = S_T* S_T con due variabili t₁ e t₂.',
          speak: 'Adesso scambiamo il limite per T che tende a infinito con la media statistica — operazione che è addirittura più rigorosa perché evita le oscillazioni del singolo periodogramma — e scriviamo modulo quadro di S con T come S con T coniugato per S con T. Usiamo t uno nel fattore coniugato, dove l’esponenziale prende il segno più, e t due nel secondo fattore, dove resta il segno meno. Unendo gli esponenziali esce e elevato a meno j due pi greco f per t due meno t uno. Attento a non perdere quel segno meno!'
        },
        {
          eyebrow: 'TEOREMA 28 · PASSO 4 (INGRESSO DELLA MEDIA STATISTICA)',
          headline: 'Portiamo $\\overline{\\,\\cdot\\,}$ dentro l’integrale: compare $R_s(t_1, t_2)$!',
          theme: 'emerald',
          tex: 'W_s(f) = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2}\\int_{-T/2}^{T/2} R_s(t_1, t_2)\\,e^{-j2\\pi f(t_2 - t_1)}\\dd t_1\\dd t_2',
          takeaway: '💡 L’esponenziale $e^{-j2\\pi f(t_2 - t_1)}$ non dipende da $\\zeta$ ed esce dalla media; resta $\\overline{s^*(t_1, \\zeta)s(t_2, \\zeta)} = R_s(t_1, t_2)$! Vale anche per segnali <strong>non</strong> stazionari!',
          subtitle: 'Passo 4 (Garbo Eq. 21.2.6): W_s(f) espressa direttamente tramite R_s(t₁, t₂) (valida in generale!).',
          speak: 'Portiamo la media statistica dentro l’integrale doppio per linearità. L’esponenziale è determinato, quindi esce dalla media, e la media di s coniugato di t uno per s di t due diventa esattamente R con s di t uno, t due. Otteniamo così l’equazione ventuno due sei di Garbo, che vale già per qualunque segnale aleatorio, anche non stazionario!'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 5: TEOREMA 28 — ANTITRASFORMATA, δ & CHIUSURA WSS (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema28-chiusura',
      shortTitle: 'Th. 28 · Chiusura 🔥',
      topic: 'Teorema 28 · Antitrasformata & WSS',
      title: 'Il trucco di Garbo: F⁻¹[W_s(f)], δ(t₂ − t₁ − τ) e ipotesi WSS',
      beats: [
        {
          eyebrow: 'TEOREMA 28 · PASSI 5 E 6 (ANTITRASFORMATA & DELTA DI DIRAC)',
          headline: 'Calcoliamo $\\F^{-1}[W_s(f)]$ e integriamo in $f$: spunta $\\delta(t_2 - t_1 - \\tau)$!',
          theme: 'cyan',
          prevTex: '-j2\\pi f(t_2 - t_1) + j2\\pi f\\tau = -j2\\pi f(t_2 - t_1 - \\tau)',
          tex: '\\F^{-1}[W_s(f)] = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2}\\int_{-T/2}^{T/2} R_s(t_1, t_2) \\underbrace{\\left(\\int_{-\\infty}^{+\\infty} e^{-j2\\pi f(t_2 - t_1 - \\tau)}\\dd f\\right)}_{=\\,\\delta(t_2 - t_1 - \\tau)} \\dd t_1\\dd t_2',
          takeaway: '💡 L’integrale interno in $f$ è la trasformata di Fourier della costante $1$ valutata in $t_2 - t_1 - \\tau$, cioè proprio $\\delta(t_2 - t_1 - \\tau)$ (in senso distribuzionale)!',
          subtitle: 'Passi 5–6: antitrasformando W_s(f) rispetto a f (con exp(+j2πfτ)) compare la delta δ(t₂ − t₁ − τ).',
          speak: 'Ecco il trucco elegante di Garbo per andare avanti: calcoliamo l’antitrasformata di Fourier di W con s di f nella variabile tau, cioè moltiplichiamo per e elevato a più j due pi greco f tau e integriamo in de f da meno infinito a più infinito. Scambiando l’ordine di integrazione, l’integrale interno in de f è l’integrale di e elevato a meno j due pi greco f per t due meno t uno meno tau: nel senso delle distribuzioni è la trasformata della costante uno, cioè la delta di Dirac di t due meno t uno meno tau!',
          buildSvg: svgPsdDelta
        },
        {
          eyebrow: 'TEOREMA 28 · PASSO 7 (CAMPIONAMENTO IN t₂ & ESTREMI)',
          headline: 'La $\\delta$ fissa $t_2 = t_1 + \\tau$; la fascia di bordo $O(|\\tau|/T) \\to 0$!',
          theme: 'amber',
          tex: '\\int_{-\\infty}^{+\\infty} W_s(f)\\,e^{j2\\pi f\\tau}\\dd f = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} R_s(t, t + \\tau)\\dd t \\qquad \\Big(\\text{estremi esatti: } T - |\\tau|\\Big)',
          takeaway: '💡 Perché la $\\delta$ cada dentro $[-T/2, T/2]$ serve $t_1 + \\tau \\in [-T/2, T/2]$: resta un intervallo di lunghezza $T - |\\tau|$, e il bordo mancante diviso $T$ va a $0$ per $T \\to \\infty$!',
          subtitle: 'Passo 7 (Garbo Eq. 21.2.9): integrando in t₂ e ponendo t₁ = t resta la media temporale di R_s(t, t + τ).',
          speak: 'Integriamo ora in de t due: la delta campiona R con s di t uno, t due nel punto t due uguale t uno più tau. Per essere super precisi, questo succede quando t uno più tau resta dentro l’intervallo meno T mezzi, più T mezzi, cioè su una lunghezza T meno modulo di tau; la piccola fascia di bordo esclusa ha ampiezza modulo di tau e, divisa per T, sparisce quando T tende a infinito. Rinominiamo t uno in t e otteniamo il limite per T che tende a infinito di uno su T per l’integrale di R con s di t, t più tau in de t.'
        },
        {
          eyebrow: 'TEOREMA 28 · PASSO 8 (IPOTESI WSS & TESI FINALE!)',
          headline: 'Se il segnale è WSS, $R_s(t, t + \\tau) = R_s(\\tau)$ esce dall’integrale!',
          theme: 'emerald',
          prevTex: '\\lim_{T \\to \\infty} \\frac{T - |\\tau|}{T}\\,R_s(\\tau) = \\lim_{T \\to \\infty} \\left(1 - \\frac{|\\tau|}{T}\\right) R_s(\\tau) = R_s(\\tau)',
          tex: '\\F^{-1}[W_s(f)] = R_s(\\tau) \\qquad\\Longrightarrow\\qquad W_s(f) = \\F[R_s(\\tau)] = \\int_{-\\infty}^{+\\infty} R_s(\\tau)\\,e^{-j2\\pi f\\tau}\\dd\\tau \\quad \\blacksquare',
          takeaway: '💡 E per $\\tau = 0$ ottieni subito la potenza media totale: $R_s(0) = \\overline{|s(t, \\zeta)|^2} = \\int_{-\\infty}^{+\\infty} W_s(f)\\dd f$!',
          subtitle: 'Passo 8: con la stazionarietà WSS, F⁻¹[W_s(f)] = R_s(τ), da cui W_s(f) = F[R_s(τ)]!',
          speak: 'Ultimo passaggio! Ora introduciamo l’ipotesi di stazionarietà almeno in senso lato: R con s di t, t più tau diventa R con s di tau, non dipende più da t ed esce dall’integrale! Il fattore T meno modulo di tau diviso T tende esattamente a uno per T che tende a infinito. Dunque l’antitrasformata di W grande con s di f è uguale a R con s di tau — e trasformando entrambi i membri otteniamo la tesi del Teorema ventotto: W grande con s di f è la trasformata di Fourier di R con s di tau!'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 6: COROLLARI & RECAP FINALE MODULO 9 (3 SLIDE)
       ====================================================================== */
    {
      id: 'corollari-recap-m9',
      shortTitle: 'Corollari & Recap',
      topic: 'Corollari & Recap Modulo 9',
      title: 'Casi non stazionario/ergodico, energia finita e recap da 30 e lode',
      beats: [
        {
          eyebrow: 'COROLLARI IMMEDIATI · GARBO EQ. 21.2.12–21.2.15',
          headline: 'Non stazionario: $\\F[\\phi_s(\\tau)]$; ergodico: $\\F[\\gamma_s(\\tau)]$; energia finita: MAI stazionario!',
          theme: 'violet',
          tex: '\\text{Non staz.: } W_s(f) = \\F\\!\\left[\\lim_{T \\to \\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} R_s(t, t + \\tau)\\dd t\\right] \\qquad|\\qquad \\text{Ergodico: } W_s(f) = \\F[\\gamma_s(\\tau)]',
          takeaway: '💡 Un segnale ad energia finita ha $W_s(f) \\equiv 0$: se fosse WSS seguirebbe $R_s(0) = \\overline{|s(t)|^2} = 0$ (nullo quasi certamente)!',
          subtitle: 'Dal Passo 7 seguono subito i casi non stazionario (media temporale φ_s(τ)) ed ergodico (γ_s(τ) da una sola manifestazione).',
          speak: 'Ricorda tre corollari di una riga che fanno impazzire il professore. Primo: se il segnale non è stazionario, dal passo sette segue che W con s è la trasformata della media temporale di R con s di t, t più tau. Secondo: se è ergodico in autocorrelazione, puoi calcolare W con s trasformando l’autocorrelazione temporale gamma di una singola manifestazione. Terzo: un segnale ad energia finita non può mai essere stazionario, perché avendo W con s identicamente nulla seguirebbe R con s di zero uguale a zero!'
        },
        {
          eyebrow: 'COPPIE NOTEVOLI R_s(τ) ↔ W_s(f)',
          headline: 'Verifica visiva: $R_s(\\tau)$ è pari con picco in $0$, e $W_s(f)$ è sempre $\\ge 0$!',
          theme: 'cyan',
          tex: 'e^{-\\alpha|\\tau|} \\;\\leftrightarrow\\; \\frac{2\\alpha}{\\alpha^2 + (2\\pi f)^2} \\qquad|\\qquad \\frac{N_0}{2}\\delta(\\tau) \\;\\leftrightarrow\\; \\frac{N_0}{2} \\qquad|\\qquad \\frac{A^2}{2}\\cos(2\\pi f_0\\tau) \\;\\leftrightarrow\\; \\frac{A^2}{4}[\\delta(f-f_0)+\\delta(f+f_0)]',
          takeaway: '💡 Tutte e tre hanno $W_s(f) \\ge 0$ ovunque e area totale uguale a $R_s(0)$ (per il rumore bianco ideale $N_0/2$ la potenza totale è infinita: modello limite!).',
          subtitle: 'Tre coppie classiche R_s(τ) ↔ W_s(f): Gauss–Markov, rumore bianco N₀/2 e coseno a fase casuale.',
          speak: 'Guarda tre coppie classiche che ritrovi ovunque: l’esponenziale bilatero e alla meno alfa modulo di tau trasforma nella lorentziana due alfa diviso alfa quadro più due pi greco f al quadrato; il rumore bianco ha delta di tau in autocorrelazione e spettro piatto N con zero mezzi; il coseno a fase casuale ha A quadro mezzi coseno in autocorrelazione e due delta in più e meno f con zero. Tutte rigorosamente reali e non negative!',
          buildSvg: svgPsdPairs
        },
        {
          eyebrow: 'FINE TEORIA! · ORA SI PASSA AL RIPASSO E AGLI ESERCIZI!',
          headline: 'Tutti i teoremi chiave dell’esame (inclusi 25, 27 e 28) sono completati!',
          theme: 'emerald',
          tex: '\\text{Th. 25 (4}\\times\\text{): Chebyshev} \\quad\\checkmark\\qquad \\text{Th. 27 (3}\\times\\text{): } R_s \\text{ s.d.p.} \\quad\\checkmark\\qquad \\text{Th. 28 (4}\\times\\text{): } W_s = \\F[R_s] \\quad\\checkmark',
          takeaway: '💡 Spunta i Teoremi 27 e 28 qui sotto, ripassa gli schemi mentali da 30 secondi e parti subito con gli esercizi d’esame!',
          subtitle: 'Hai completato tutto il Modulo 9: Teoremi 27 e 28 e definizioni SSS/WSS/ergodico. Ottimo lavoro!',
          speak: 'Complimenti davvero! Con il Teorema ventisette e il Teorema ventotto hai chiuso l’ultimo blocco di teoria per l’esame. Ricorda i tre pilastri di questa lezione: SSS, WSS ed ergodicità; S con fi di zeta per dimostrare che R con s è semidefinita positiva; e l’antitrasformata di W grande con s per far uscire la delta di Dirac e arrivare a W con s uguale trasformata di R con s. Spunta il progresso qui sotto e ora buttati su ripasso ed esercizi: in bocca al lupo!'
        }
      ]
    }
  ];

  /* ========================================================================
     4 GRAFICI VETTORIALI SVG WIDE (760x185) SINCRONIZZATI CON GSAP
     ======================================================================== */

  function svgEnsembleVsTime(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: s(t,ζ) = A(ζ) (SSS, NON ergodico)
    const lAx = S.addAxes(root, 20, 22, 356, 148, 36, 90, 't', 's(t,ζ)');
    const ys = [46, 70, 96, 120, 136];
    const cols = [C.cyan, C.violet, C.amber, C.emerald, C.coral];
    const lLines = ys.map((y, i) => S.el('line', { x1: 42, y1: y, x2: 344, y2: y, stroke: cols[i], 'stroke-width': 2.0 }, root));
    const lMean = S.el('line', { x1: 188, y1: 36, x2: 188, y2: 144, stroke: C.bright, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, root);
    const lLbl = S.addText(root, 188, 168, 'A(ζ): SSS ✓, NON ergodico ✗ (⟨s⟩ ≠ m)', { fill: C.coral, size: 11, mono: true });

    // Destra: cos(2πf₀t + φ) (SSS & ergodico)
    const rAx = S.addAxes(root, 404, 22, 740, 148, 420, 90, 't', 's(t,ζ)');
    const rTx = (t) => 420 + (t / 4.0) * 308;
    const rTy = (y) => 90 - y * 44;
    const rCurves = [0, 1.3, 2.6, 3.9].map((ph, i) =>
      S.el('path', { d: S.curvePath((t) => Math.cos(2.4 * t + ph), 0, 4.0, 100, rTx, rTy), fill: 'none', stroke: cols[i], 'stroke-width': 1.7 }, root)
    );
    const rLbl = S.addText(root, 572, 168, 'cos(2πf₀t+φ): SSS ✓ & ergodico ✓ (⟨s⟩ = 0)', { fill: C.emerald, size: 11, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g], 0.05, 0.35);
    S.animReveal(tl, [...lLines, lMean, lLbl], dur * 0.22, 0.45);
    S.animReveal(tl, [...rCurves, rLbl], dur * 0.56, 0.45);
    return tl;
  }

  function svgSdpMaxZero(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const axes = S.addAxes(root, 60, 22, 700, 150, 380, 128, 'τ', 'R_s(τ)');
    const tx = (t) => 380 + (t / 4.0) * 290;
    const ty = (y) => 128 - y * 82;

    const roof = S.el('line', { x1: 80, y1: ty(1), x2: 680, y2: ty(1), stroke: C.amber, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, root);
    const curve = S.el('path', { d: S.curvePath((t) => Math.exp(-0.55 * Math.abs(t)) * Math.cos(2.2 * t), -4.0, 4.0, 220, tx, ty), fill: 'none', stroke: C.cyan, 'stroke-width': 2.6, filter: 'url(#vlGlow)' }, root);
    const dot = S.el('circle', { cx: tx(0), cy: ty(1), r: 5.5, fill: C.amber }, root);
    const lbl = S.addText(root, 380, 170, '|R_s(τ)| ≤ R_s(0) = |s(t)|² medio  (massimo assoluto in τ = 0!)', { fill: C.amber, size: 11.2, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.35);
    S.animDraw(tl, roof, 0.7, dur * 0.16);
    S.animDraw(tl, curve, 1.2, dur * 0.28);
    S.animPop(tl, dot, dur * 0.56, 0.4);
    S.animReveal(tl, lbl, dur * 0.64, 0.35);
    return tl;
  }

  function svgPsdDelta(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: quadrato [-T/2, T/2]^2 con diagonale t_2 = t_1 + tau
    const lAx = S.addAxes(root, 56, 20, 316, 152, 186, 86, 't₁', 't₂');
    const sq = S.el('rect', { x: 116, y: 34, width: 140, height: 104, fill: C.cyanSoft, stroke: C.cyan, 'stroke-width': 1.8 }, root);
    const diag = S.el('line', { x1: 116, y1: 110, x2: 222, y2: 34, stroke: C.amber, 'stroke-width': 2.8, filter: 'url(#vlGlow)' }, root);
    const lLbl = S.addText(root, 186, 168, 'δ(t₂ − t₁ − τ) taglia il quadrato [−T/2, T/2]²', { fill: C.amber, size: 10.6, mono: true });

    const arr = S.addArrow(root, 328, 86, 392, 86, 'emerald', { width: 2.8, label: 'T → ∞', ldx: -32, ldy: -16 });

    // Destra: card risultato WSS
    const card = S.addCard(root, 408, 34, 320, 108, {
      color: C.emerald,
      tag: 'CHIUSURA WSS (GARBO EQ. 21.2.10–11)',
      line1: '(1 − |τ|/T) · R_s(τ)  →  R_s(τ)',
      line2: '⇒  F⁻¹[W_s(f)] = R_s(τ)  ⇒  W_s(f) = F[R_s(τ)]',
      size1: 12.2,
      size2: 11.2,
      mono2: true
    });
    const rLbl = S.addText(root, 568, 168, 'Fascia esclusa di bordo = O(|τ|/T) → 0 ✓', { fill: C.emerald, size: 10.8, mono: true });

    S.animReveal(tl, [lAx.g, sq], 0.05, 0.4);
    S.animDraw(tl, diag, 0.9, dur * 0.22); S.animReveal(tl, lLbl, dur * 0.34, 0.35);
    S.animDraw(tl, arr.line, 0.45, dur * 0.48); S.animReveal(tl, arr.g, dur * 0.48, 0.25, 0);
    S.animPop(tl, card.g, dur * 0.58, 0.5); S.animReveal(tl, rLbl, dur * 0.72, 0.35);
    return tl;
  }

  function svgPsdPairs(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const cards = [
      { x: 24, col: C.cyan, tag: 'GAUSS–MARKOV', l1: 'R_s(τ) = e⁻ᵅ|τ|', l2: 'W_s(f) = 2α / (α² + 4π²f²)' },
      { x: 266, col: C.emerald, tag: 'RUMORE BIANCO', l1: 'R_s(τ) = (N₀/2) δ(τ)', l2: 'W_s(f) = N₀/2  (piatta!)' },
      { x: 508, col: C.amber, tag: 'COSENO FASE CASUALE', l1: 'R_s(τ) = (A²/2) cos(2πf₀τ)', l2: 'W_s(f) = (A²/4)[δ(f−f₀)+δ(f+f₀)]' }
    ];
    cards.forEach((c, i) => {
      const card = S.addCard(root, c.x, 30, 228, 108, { color: c.col, tag: c.tag, line1: c.l1, line2: c.l2, size1: 11.4, size2: 10.6, mono2: true });
      S.animPop(tl, card.g, dur * (0.12 + i * 0.22), 0.5);
    });
    const foot = S.addText(root, 380, 166, 'Sempre reale e non negativa: W_s(f) ≥ 0, con potenza media R_s(0) = ∫ W_s(f) df!', { fill: C.text, size: 11.2, mono: true });
    S.animReveal(tl, foot, dur * 0.74, 0.35);
    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
