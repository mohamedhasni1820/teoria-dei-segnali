/* ==========================================================================
   VIDEOLEZIONE CINEMA 16:9 — MODULO 4C (Teorema 17 · Wiener-Khinchine 🔥 5/5)
   Autocorrelazione γ(τ), Proprietà, Teorema 17 (Wiener-Khinchine), Mutua & LTI
   Formato 1 Formula per Volta · 6 Capitoli · 18 Slide sincronizzate
   Voce calda e posata da professore (it-IT-DiegoNeural MP3) + SVG GSAP
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    /* ======================================================================
       CAPITOLO 1: DA ZERO — COS'È γ(τ), WIENER-KHINCHINE & 5 REFUSI (3 SLIDE)
       ====================================================================== */
    {
      id: 'da-zero-wiener',
      shortTitle: 'Da Zero · γ(τ)',
      topic: 'Autocorrelazione da Zero',
      title: 'Cos’è γ(τ), cosa dice il Teorema 17 e i 5 refusi PDF da evitare',
      beats: [
        {
          eyebrow: 'DA ZERO · CHE COS’È L’AUTOCORRELAZIONE?',
          headline: 'Spostiamo una copia del segnale di $\\tau$ e misuriamo quanto si sovrappone',
          theme: 'cyan',
          tex: '\\gamma(\\tau) \\triangleq \\int_{-\\infty}^{+\\infty} s(t+\\tau)\\,s^*(t)\\dd t = \\int_{-\\infty}^{+\\infty} s(u)\\,s^*(u-\\tau)\\dd u',
          takeaway: '💡 Le due scritture sono identiche (basta porre $u = t + \\tau$): $\\gamma(\\tau)$ misura la <strong>somiglianza</strong> tra $s(t)$ e sé stesso spostato di $\\tau$.',
          subtitle: 'L’autocorrelazione γ(τ) è l’area del prodotto fra il segnale s(t) e la sua copia spostata di τ.',
          speak: 'Benvenuto nel Modulo quattro C, dedicato al Teorema diciassette, il Teorema di Wiener-Khinchine, uno dei pilastri assoluti dell’esame orale, uscito letteralmente in cinque appelli su cinque. Prima di dimostrarlo, capiamo in modo intuitivo che cos’è la funzione di autocorrelazione gamma di tau. Prendi un segnale di energia finita s di t, creane una copia spostata nel tempo di una quantità tau, moltiplica le due curve e integra su tutto l’asse dei tempi. Come vedi nel grafico sopra, quell’area verde misura quanto il segnale somiglia a sé stesso dopo uno spostamento tau.',
          buildSvg: svgShiftOverlap
        },
        {
          eyebrow: 'IL PONTE DI WIENER-KHINCHINE (🔥 FASCIA S · 5/5 APPELLI!)',
          headline: 'La Trasformata di Fourier dell’autocorrelazione è la densità spettrale $W(f)$',
          theme: 'emerald',
          tex: '\\F[\\gamma(\\tau)] = \\int_{-\\infty}^{+\\infty} \\gamma(\\tau)\\,e^{-j2\\pi f\\tau}\\dd\\tau = |S(f)|^2 = W(f)',
          takeaway: '💡 $\\gamma(\\tau)$ e $W(f) = |S(f)|^2$ formano una <strong>coppia di Fourier</strong>: tutto ciò che accade alla forma dell’energia nel tempo corrisponde allo spettro di energia in frequenza.',
          subtitle: 'Il Teorema 17 dimostra che trasformando l’autocorrelazione γ(τ) rispetto a τ si ottiene la densità spettrale di energia W(f) = |S(f)|².',
          speak: 'Che cosa collega questa funzione nel dominio degli spostamenti tau al dominio della frequenza? Proprio il Teorema di Wiener-Khinchine. Esso afferma che la Trasformata di Fourier dell’autocorrelazione gamma di tau coincide esattamente con la densità spettrale di energia W grande di f, cioè il modulo di S di f al quadrato. In altre parole, gamma di tau e W di f sono l’una la trasformata di Fourier dell’altra.'
        },
        {
          eyebrow: 'ATTENZIONE AI 5 REFUSI CRITICI DEI PDF UFFICIALI',
          headline: 'Errori da non ripetere mai all’orale e allo scritto sul Teorema 17',
          theme: 'coral',
          tex: 's(\\tau + t) = \\text{ANTICIPO di } t \\;\\Longrightarrow\\; S(f)\\,e^{\\mathbf{+}j2\\pi f t} \\qquad (\\text{NON ritardo!})',
          takeaway: '💡 In <code>Blocco Teoremi</code> p. 3 lo chiamano erroneamente "ritardo di $t$", il <code>Formulario</code> confonde la definizione di $W(f)$ col teorema, e in <code>Esercizi Garbo</code> p. 4 sbagliano un coniugato!',
          subtitle: 'Errore critico di Blocco Teoremi p. 3: s(τ + t) è un ANTICIPO di t (esponente +j2πft), non un ritardo!',
          speak: 'Prima di entrare nei calcoli, segnaliamo subito una trappola insidiosa presente nel PDF Blocco Teoremi a pagina tre. Lì c’è scritto che trasformando s di t più tau esce fuori come ritardo di t l’esponenziale e alla più j due pi greco f t. Ma attenzione: come funzione di tau, s di tau più t è un anticipo di t, non un ritardo! È proprio perché si tratta di un anticipo che compare il segno più all’esponente. Se fosse un ritardo avremmo il segno meno e la dimostrazione non si chiuderebbe mai.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 2: PROPRIETÀ DI γ(τ) — DOMANDA ORALE 25/06/2021 (3 SLIDE)
       ====================================================================== */
    {
      id: 'proprieta-gamma',
      shortTitle: 'Proprietà γ(τ)',
      topic: 'Proprietà di γ(τ) (Orale 25/06)',
      title: 'Energia in 0, Simmetria Hermitiana, Massimo via Schwarz e Convoluzione',
      beats: [
        {
          eyebrow: 'PROPRIETÀ 1 E 2 · ENERGIA IN 0 & SIMMETRIA HERMITIANA',
          headline: 'In $\\tau = 0$ vale tutta l’energia $E$; ribaltando $\\tau$ si coniuga',
          theme: 'cyan',
          tex: '\\gamma(0) = \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t = E \\ge 0, \\qquad \\gamma(-\\tau) = \\gamma^*(\\tau) \\;\\;\\Big(s \\in \\R \\Rightarrow \\gamma(-\\tau)=\\gamma(\\tau)\\Big)',
          takeaway: '💡 Se il segnale $s(t)$ è <strong>reale</strong>, l’autocorrelazione $\\gamma(\\tau)$ è sempre <strong>reale e PARI</strong>! (Dimostrazione di $\\gamma(-\\tau) = \\gamma^*(\\tau)$: basta porre $t\\prime = t - \\tau$.)',
          subtitle: 'γ(0) coincide con l’energia E ≥ 0; γ(−τ) = γ*(τ), quindi per segnali reali l’autocorrelazione è sempre reale e pari.',
          speak: 'Vediamo ora tutte le proprietà della funzione di autocorrelazione, chieste esplicitamente all’orale del venticinque giugno duemilaventuno. Prima proprietà: valutata in tau uguale a zero, gamma di zero è l’integrale del modulo di s di t al quadrato, cioè esattamente l’energia totale E del segnale, sempre reale e non negativa. Seconda proprietà: sostituendo meno tau nell’integrale e ponendo t primo uguale a t meno tau, si dimostra subito la simmetria hermitiana, cioè gamma di meno tau è uguale a gamma coniugato di tau. Nel caso comunissimo di un segnale reale, gamma di tau è quindi sempre reale e pari.'
        },
        {
          eyebrow: 'PROPRIETÀ 3 · MASSIMO IN MODULO NELL’ORIGINE (VIA SCHWARZ)',
          headline: 'Per ogni $\\tau \\in \\R$, il modulo di $\\gamma(\\tau)$ non può mai superare $\\gamma(0) = E$',
          theme: 'violet',
          prevTex: '|\\gamma(\\tau)| = \\left|\\int_{-\\infty}^{+\\infty} s(t+\\tau)\\,s^*(t)\\dd t\\right|',
          tex: '|\\gamma(\\tau)| \\;\\stackrel{\\text{Schwarz}}{\\le}\\; \\sqrt{\\int_{-\\infty}^{+\\infty}|s(t+\\tau)|^2\\dd t}\\,\\sqrt{\\int_{-\\infty}^{+\\infty}|s(t)|^2\\dd t} = \\sqrt{E\\cdot E} = \\gamma(0)',
          takeaway: '💡 Per segnali reali vale anche la distanza quadratica $d^2(\\tau) = \\int[s(t)-s(t+\\tau)]^2\\dd t = 2[\\gamma(0) - \\gamma(\\tau)] \\ge 0$: il picco massimo è sempre in $\\tau = 0$!',
          subtitle: 'Applicando la Disuguaglianza di Schwarz (Teorema 2) si dimostra immediatamente che |γ(τ)| ≤ γ(0) = E per ogni τ.',
          speak: 'Terza proprietà fondamentale: il massimo del modulo di gamma di tau si raggiunge sempre nell’origine. Per dimostrarlo alla lavagna basta applicare la Disuguaglianza di Schwarz del Teorema due ai due fattori s di t più tau ed s asterisco di t. La prima norma al quadrato vale comunque l’energia E, perché traslare un segnale nel tempo non cambia la sua energia; la seconda norma al quadrato vale ancora E. Il prodotto delle due radici fa esattamente E, cioè gamma di zero.'
        },
        {
          eyebrow: 'PROPRIETÀ 4 E 5 · LEGAME CON LA CONVOLUZIONE & TRASLAZIONI',
          headline: 'L’autocorrelazione è la convoluzione tra $s(\\tau)$ e la versione ribaltata-coniugata $s^*(-\\tau)$',
          theme: 'amber',
          tex: '\\gamma(\\tau) = s(\\tau) * s^*(-\\tau), \\qquad s_1(t) = s(t - t_0) \\;\\Longrightarrow\\; \\gamma_1(\\tau) = \\gamma(\\tau),\\; W_1(f) = W(f)',
          takeaway: '💡 Se $s(t)$ è <strong>reale e pari</strong>, allora $\\gamma(\\tau) = (s * s)(\\tau)$! Inoltre traslare un segnale nel tempo NON cambia né $\\gamma(\\tau)$ né $W(f)$: si perde la fase!',
          subtitle: 'γ(τ) = s(τ) * s*(−τ) (uguale a s * s solo se s è reale e pari), ed è invariante rispetto alle traslazioni temporali.',
          speak: 'Quarta e quinta proprietà, indispensabili negli esercizi. Confrontando la seconda forma di gamma di tau con la definizione di convoluzione, scopriamo che gamma di tau è esattamente la convoluzione tra s di tau ed s coniugato di meno tau. In particolare, se il segnale è reale e pari, l’autocorrelazione coincide direttamente con s convolto s. Infine, se trasli il segnale nel tempo di un ritardo t con zero, il suo spettro guadagna solo un fattore di fase di modulo unitario, quindi sia la densità spettrale W di f sia l’autocorrelazione gamma di tau restano del tutto invariate.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 3: TEOREMA 17 — PASSI 1, 2, 3 (IMPOSTAZIONE E FUBINI) (3 SLIDE)
       ====================================================================== */
    {
      id: 'wiener-passi1-3',
      shortTitle: 'Th. 17 (Passi 1–3)',
      topic: 'Teorema 17 · Passi 1–3',
      title: 'Enunciato rigoroso, sostituzione di γ(τ) e scambio degli integrali',
      beats: [
        {
          eyebrow: 'TEOREMA 17 · ENUNCIATO COMPLETO (5/5 APPELLI)',
          headline: 'Ipotesi $s(t) \\in \\Ltwo$ (con Fubini su $\\Lone \\cap \\Ltwo$) e Tesi $\\F[\\gamma(\\tau)] = W(f)$',
          theme: 'cyan',
          tex: 's(t) \\in \\Ltwo, \\quad \\gamma(\\tau) = \\int_{-\\infty}^{+\\infty} s(t+\\tau)\\,s^*(t)\\dd t \\;\\Longrightarrow\\; \\F[\\gamma(\\tau)] = |S(f)|^2 = W(f)',
          takeaway: '💡 All’orale esplicita sempre prima l’ipotesi $s(t) \\in \\Ltwo$ e la definizione di $W(f) \\triangleq |S(f)|^2$: dimostra subito padronanza completa.',
          subtitle: 'Enunciato del Teorema 17: dato s ∈ L² con autocorrelazione γ(τ), la sua trasformata di Fourier è W(f) = |S(f)|².',
          speak: 'Entriamo adesso nel cuore della dimostrazione ufficiale del Teorema diciassette, Wiener-Khinchine, seguendo i sei passi precisi di Teoremi teoria a pagina ventisette e del libro di Garbo al paragrafo sette punto tre. Enunciamo sempre bene le ipotesi: sia s di t un segnale determinato ad energia finita in L due di R, con trasformata S di f, densità spettrale di energia W di f uguale modulo di S di f al quadrato, e funzione di autocorrelazione gamma di tau. Vogliamo dimostrare che la trasformata di Fourier di gamma di tau è uguale a W grande di f.'
        },
        {
          eyebrow: 'TEOREMA 17 · PASSI 1 E 2 (DEFINIZIONE & SOSTITUZIONE)',
          headline: 'Scriviamo $\\F[\\gamma(\\tau)]$ e sostituiamo l’integrale che definisce $\\gamma(\\tau)$',
          theme: 'violet',
          prevTex: '\\F[\\gamma(\\tau)] = \\int_{-\\infty}^{+\\infty} \\gamma(\\tau)\\,e^{-j2\\pi f\\tau}\\dd\\tau',
          tex: '\\F[\\gamma(\\tau)] = \\int_{-\\infty}^{+\\infty} e^{-j2\\pi f\\tau}\\left(\\int_{-\\infty}^{+\\infty} s(t+\\tau)\\,s^*(t)\\dd t\\right)\\dd\\tau',
          takeaway: '💡 Attenzione alle due variabili di integrazione: l’integrale esterno è in <strong>$\\dd\\tau$</strong>, quello interno (dentro $\\gamma(\\tau)$) è in <strong>$\\dd t$</strong>.',
          subtitle: 'Passi 1–2: partiamo dalla trasformata di γ(τ) in dτ e inseriamo al suo posto ∫ s(t + τ) s*(t) dt.',
          speak: 'Passi uno e due. Scriviamo la definizione di Trasformata di Fourier di gamma di tau rispetto alla variabile tau: integrale da meno infinito a più infinito di gamma di tau per e alla meno j due pi greco f tau in de tau. Subito dopo, al posto di gamma di tau, sostituiamo la sua definizione integrale in de t, ovvero l’integrale di s di t più tau per s asterisco di t in de t.'
        },
        {
          eyebrow: 'TEOREMA 17 · PASSO 3 (SCAMBIO CON FUBINI)',
          headline: 'Scambiamo l’ordine di integrazione portando $s^*(t)$ fuori dall’integrale in $\\dd\\tau$',
          theme: 'amber',
          tex: '\\F[\\gamma(\\tau)] = \\int_{-\\infty}^{+\\infty} s^*(t)\\left(\\int_{-\\infty}^{+\\infty} s(t+\\tau)\\,e^{-j2\\pi f\\tau}\\dd\\tau\\right)\\dd t',
          takeaway: '💡 $s^*(t)$ non dipende da $\\tau$, quindi esce pulito fuori dalla parentesi interna! (Lo scambio è garantito da Fubini su $\\Lone \\cap \\Ltwo$, poi esteso a $\\Ltwo$.)',
          subtitle: 'Passo 3: scambiamo gli integrali isolando s*(t) fuori e lasciando dentro la trasformata di s(t + τ) rispetto a τ.',
          speak: 'Passo tre: scambiamo l’ordine dei due integrali applicando il Teorema di Fubini. Siccome il fattore s asterisco di t dipende soltanto da t e non da tau, lo portiamo fuori dall’integrale interno in de tau. Dentro la parentesi tonda rimane così un’espressione molto familiare: l’integrale in de tau di s di t più tau per e alla meno j due pi greco f tau.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 4: TEOREMA 17 — PASSI 4, 5, 6 & ESEMPIO VISIVO (3 SLIDE)
       ====================================================================== */
    {
      id: 'wiener-passi4-6',
      shortTitle: 'Th. 17 (Passi 4–6)',
      topic: 'Teorema 17 · Passi 4–6',
      title: 'L’anticipo u = t + τ, raccolta del coniugato e chiusura W(f)',
      beats: [
        {
          eyebrow: 'TEOREMA 17 · PASSO 4 (LA MOSSA CHIAVE — ANTICIPO DI t!)',
          headline: 'Poniamo $u = t + \\tau \\implies \\tau = u - t$: l’integrale interno vale $S(f)\\,e^{+j2\\pi f t}$',
          theme: 'coral',
          prevTex: '\\int_{-\\infty}^{+\\infty} s(t+\\tau)\\,e^{-j2\\pi f\\tau}\\dd\\tau \\qquad (u = t + \\tau,\\; \\tau = u - t,\\; \\dd\\tau = \\dd u)',
          tex: '= \\int_{-\\infty}^{+\\infty} s(u)\\,e^{-j2\\pi f(u - t)}\\dd u = e^{+j2\\pi f t}\\underbrace{\\int_{-\\infty}^{+\\infty} s(u)\\,e^{-j2\\pi f u}\\dd u}_{=\\,S(f)} = S(f)\\,e^{+j2\\pi f t}',
          takeaway: '💡 Mostra questo cambio di variabile alla lavagna! Giustifica da solo il segno <strong>$+$</strong> nell’esponente $e^{+j2\\pi f t}$ perché $-j2\\pi f(u - t) = -j2\\pi fu + j2\\pi ft$.',
          subtitle: 'Passo 4: con u = t + τ otteniamo exp(+j2πft) moltiplicato per la trasformata S(f), perché s(τ + t) è un anticipo di t.',
          speak: 'Passo quattro, il passaggio decisivo di tutta la dimostrazione. Per calcolare l’integrale interno senza alcuna esitazione sul segno, eseguiamo esplicitamente il cambio di variabile u uguale a t più tau, quindi tau uguale a u meno t e de tau uguale a de u. Sostituendo all’esponente abbiamo meno j due pi greco f che moltiplica u meno t, ovvero meno j due pi greco f u più j due pi greco f t. Il fattore e alla più j due pi greco f t non dipende da u, quindi esce fuori dall’integrale, lasciando dentro esattamente S grande di f.'
        },
        {
          eyebrow: 'TEOREMA 17 · PASSI 5 E 6 (CONIUGATO & CHIUSURA)',
          headline: 'Portiamo fuori $S(f)$, raccogliamo il coniugato e riconosciamo $S^*(f)$',
          theme: 'emerald',
          prevTex: '\\F[\\gamma(\\tau)] = S(f)\\int_{-\\infty}^{+\\infty} s^*(t)\\,e^{+j2\\pi f t}\\dd t, \\qquad (e^{-j2\\pi f t})^* = e^{+j2\\pi f t}',
          tex: '\\F[\\gamma(\\tau)] = S(f)\\underbrace{\\left[\\int_{-\\infty}^{+\\infty} s(t)\\,e^{-j2\\pi f t}\\dd t\\right]^{\\!*}_{=\\,S^*(f)}} = S(f)\\,S^*(f) = |S(f)|^2 = W(f) \\quad \\blacksquare',
          takeaway: '💡 Proprio come in Parseval, $(e^{-j2\\pi f t})^* = e^{+j2\\pi f t}$ permette di portare il coniugato fuori dall’integrale e chiudere in $S(f)S^*(f) = W(f)$!',
          subtitle: 'Passi 5–6: portando S(f) fuori e raccogliendo il coniugato sull’integrale in dt si ottiene S(f)S*(f) = |S(f)|² = W(f).',
          speak: 'Passi cinque e sei per chiudere il teorema. Sostituendo S di f per e alla più j due pi greco f t nell’integrale in de t, portiamo S di f fuori perché non dipende da t. Resta l’integrale di s asterisco di t per e alla più j due pi greco f t. Come già visto nel Teorema di Parseval, e alla più j due pi greco f t è il complesso coniugato di e alla meno j due pi greco f t, perciò possiamo raccogliere l’asterisco di coniugazione fuori dall’intera parentesi quadra. Dentro la parentesi compare la trasformata diretta S di f, quindi col coniugato otteniamo S asterisco di f. Moltiplicando S di f per S asterisco di f troviamo modulo di S di f al quadrato, cioè la densità spettrale di energia W di f. Teorema dimostrato.'
        },
        {
          eyebrow: 'ESEMPIO CANONICO & COROLLARIO DI PARSEVAL',
          headline: 'Impulso $\\Pi(t/T) \\implies \\gamma(\\tau) = T\\operatorname{tri}(\\tau/T) \\longleftrightarrow T^2\\sinc^2(fT) = W(f)$',
          theme: 'cyan',
          tex: '\\gamma(\\tau) = \\int_{-\\infty}^{+\\infty} W(f)\\,e^{j2\\pi f\\tau}\\dd f \\;\\xrightarrow{\\;\\tau = 0\\;}\\; \\gamma(0) = E = \\int_{-\\infty}^{+\\infty} |S(f)|^2\\dd f',
          takeaway: '💡 Antitrasformando Wiener-Khinchine e ponendo $\\tau = 0$ si riottiene subito il <strong>Teorema di Parseval</strong> come corollario di 1 riga!',
          subtitle: 'Per un rettangolo largo T, γ(τ) è un triangolo e W(f) è una sinc² sempre ≥ 0; in τ = 0 si ritrova Parseval.',
          speak: 'Guarda nel grafico qui sopra l’esempio canonico che puoi disegnare subito all’orale: per un impulso rettangolare largo T, l’autocorrelazione gamma di tau è un triangolo di base due T e altezza T, mentre la sua trasformata di Fourier è T quadro per sinc quadro di f T, una curva reale, pari e sempre non negativa. E nota questo elegante corollario da citare al professore: se antitrasformi Wiener-Khinchine e calcoli l’integrale in tau uguale a zero, ritrovi immediatamente il Teorema di Parseval.',
          buildSvg: svgWienerTriangle
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 5: MUTUA CORRELAZIONE, TRAPPOLA NON PARI & LTI (3 SLIDE)
       ====================================================================== */
    {
      id: 'mutua-e-lti',
      shortTitle: 'Mutua & LTI',
      topic: 'Mutua Correlazione & Sistemi LTI',
      title: 'γ₁₂(τ) vs Convoluzione (trappola non pari!) e uscita LTI W_y(f)',
      beats: [
        {
          eyebrow: 'MUTUA CORRELAZIONE · SCORRELATI vs ORTOGONALI',
          headline: '$\\gamma_{12}(\\tau) = s_1(\\tau) * s_2^*(-\\tau) \\longleftrightarrow W_{12}(f) = S_1(f)S_2^*(f)$',
          theme: 'violet',
          tex: '\\gamma_{12}(\\tau) = \\gamma_{21}^*(-\\tau), \\qquad \\gamma_{12}(0) = \\inner{s_1}{s_2}, \\qquad |\\gamma_{12}(\\tau)|^2 \\le E_1 E_2',
          takeaway: '💡 <strong>Scorrelati</strong> significa $\\gamma_{12}(\\tau) \\equiv 0\\;\\forall\\tau \\iff W_{12}(f) \\equiv 0$; <strong>ortogonali</strong> significa solo $\\gamma_{12}(0) = 0$! Scorrelati $\\implies$ ortogonali, ma NON viceversa.',
          subtitle: 'La mutua correlazione non è pari in sé ma soddisfa γ₁₂(τ) = γ₂₁*(−τ) e si trasforma in W₁₂(f) = S₁(f)S₂*(f).',
          speak: 'Estendiamo ora il risultato a due segnali diversi s uno ed s due, come nel paragrafo sette punto cinque del libro di Garbo. La mutua correlazione gamma uno due di tau è uguale ad s uno convolto s due coniugato di meno tau, e la sua trasformata è lo spettro incrociato S uno di f per S due coniugato di f. Ricorda due differenze essenziali rispetto all’autocorrelazione: gamma uno due non è pari, ma scambia gli indici con gamma due uno coniugato di meno tau; inoltre due segnali sono scorrelati se gamma uno due è identicamente nulla per ogni tau, mentre sono ortogonali se si annulla soltanto in tau uguale a zero.'
        },
        {
          eyebrow: 'TRAPPOLA D’ESAME · QUANDO γ₁₂ COINCIDE CON LA CONVOLUZIONE?',
          headline: 'Solo se $s_2$ è reale e pari! Altrimenti devi RIBALTARE $s_2$ ($s_2(-\\tau)$)!',
          theme: 'coral',
          tex: 's_2(\\tau) = s_2^*(-\\tau) \\;\\Longrightarrow\\; \\gamma_{12} = s_1 * s_2 \\qquad|\\qquad \\text{altrimenti } \\operatorname{supp}(\\gamma_{12}) = \\operatorname{supp}(s_1) + \\big(-\\operatorname{supp}(s_2)\\big)',
          takeaway: '💡 Nell’<strong>Esercizio 4</strong> ($s_1$ su $[-T, T]$, $s_2$ su $[2T, 3T]$), $\\gamma_{12}$ vive su <strong>$[-4T, -T]$</strong>, mentre la convoluzione $s_1 * s_2$ vive su <strong>$[+T, +4T]$</strong>!',
          subtitle: 'Se s₂ non è pari, ribaltarlo sposta completamente il supporto di γ₁₂ rispetto alla convoluzione s₁ * s₂.',
          speak: 'Attenzione a una trappola classica degli scritti di Garbo, che trovi negli Esercizi tre e quattro di questa pagina. Quando la mutua correlazione gamma uno due coincide con la semplice convoluzione s uno convolto s due? Esclusivamente quando il secondo segnale s due è reale e pari! Se invece s due non è pari, come nel grafico qui sopra dove s due vive su due T, tre T, ribaltandolo in s due di meno tau il suo supporto diventa meno tre T, meno due T. Così la mutua correlazione vive su meno quattro T, meno T, completamente dall’altra parte rispetto alla convoluzione!',
          buildSvg: svgCorrVsConv
        },
        {
          eyebrow: 'SISTEMI LTI (GARBO §7.4) · FILTRAGGIO DELL’ENERGIA',
          headline: 'In un filtro LTI con risposta $H(f)$, la densità spettrale si moltiplica per $|H(f)|^2$',
          theme: 'emerald',
          tex: 'y(t) = (h * x)(t) \\;\\Longrightarrow\\; W_y(f) = |H(f)|^2\\,W_x(f) \\;\\Longleftrightarrow\\; \\gamma_y(\\tau) = (\\gamma_h * \\gamma_x)(\\tau)',
          takeaway: '💡 Formula usatissima negli esercizi di filtraggio energetico (vedi <strong>Esercizio 5</strong>: un passabasso ideale che taglia metà banda del triangolo conserva comunque l’$87.5\\%$ dell’energia!).',
          subtitle: 'All’uscita di un sistema LTI: W_y(f) = |H(f)|² W_x(f) in frequenza, e γ_y(τ) = (γ_h * γ_x)(τ) nel tempo.',
          speak: 'Chiudiamo la teoria con la formula dei sistemi lineari tempo-invarianti del paragrafo sette punto quattro. Quando un segnale x di t attraversa un filtro di risposta impulsiva h di t e risposta in frequenza H grande di f, lo spettro in uscita è H di f per X di f. Prendendo il modulo al quadrato otteniamo subito che la densità spettrale di energia in uscita W con y di f è uguale al modulo di H di f al quadrato per W con x di f. Antitrasformando tramite Wiener-Khinchine, l’autocorrelazione in uscita è la convoluzione tra gamma di h e gamma di x.',
          buildSvg: svgLtiFilter
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 6: RIEPILOGO ORALE IN 30 SECONDI & ESERCIZI (3 SLIDE)
       ====================================================================== */
    {
      id: 'riepilogo-mod4c',
      shortTitle: 'Riepilogo Orale',
      topic: 'Schema Orale in 30 Secondi',
      title: 'Scaletta perfetta per prendere 30 sul Teorema 17 all’orale',
      beats: [
        {
          eyebrow: 'SCHEMA ORALE IN 30 SECONDI · PROPRIETÀ DI γ(τ)',
          headline: 'Le 5 proprietà da elencare con sicurezza se esce la domanda del 25/06',
          theme: 'cyan',
          tex: '\\gamma(0)=E\\ge 0, \\quad \\gamma(-\\tau)=\\gamma^*(\\tau), \\quad |\\gamma(\\tau)|\\le\\gamma(0), \\quad \\gamma(\\tau)=s(\\tau)*s^*(-\\tau)',
          takeaway: '💡 Ricorda anche l’invarianza rispetto alle traslazioni nel tempo e la differenza tra segnali <em>scorrelati</em> ($\\gamma_{12} \\equiv 0$) e <em>ortogonali</em> ($\\gamma_{12}(0) = 0$).',
          subtitle: 'Le 4 identità chiave di γ(τ): energia nell’origine, simmetria Hermitiana, massimo via Schwarz e legame con la convoluzione.',
          speak: 'Ricapitoliamo tutto nello schema orale in trenta secondi. Se il professore ti chiede la funzione di autocorrelazione e le sue proprietà, scrivi subito gamma di tau uguale integrale di s di t più tau per s asterisco di t in de t, poi dimostri in poche righe che in zero vale l’energia E, che soddisfa la simmetria hermitiana e quindi è reale e pari per segnali reali, che per la disuguaglianza di Schwarz il suo modulo non supera mai gamma di zero, e infine che si scrive come convoluzione tra s di tau ed s coniugato di meno tau.'
        },
        {
          eyebrow: 'SCHEMA ORALE IN 30 SECONDI · TEOREMA 17 (5/5 APPELLI)',
          headline: 'I 6 passi di Wiener-Khinchine senza mai sbagliare un segno',
          theme: 'emerald',
          tex: '\\F[\\gamma] \\to \\iint s(t+\\tau)s^*(t)e^{-j2\\pi f\\tau} \\xrightarrow{\\text{Fubini}} \\int s^*(t)\\underbrace{S(f)e^{+j2\\pi ft}}_{u=t+\\tau} \\to S(f)S^*(f) = W(f) \\;\\blacksquare',
          takeaway: '💡 Bonus da 30 e lode: (1) sottolinea che $s(\\tau+t)$ è un <strong>anticipo</strong>; (2) aggiungi la prova lampo via convoluzione $s * s^*(-\\tau)$; (3) cita Parseval in $\\tau = 0$!',
          subtitle: 'Catena dei 6 passi: F[γ] → sostituisci γ → Fubini → u = t + τ dà S(f)exp(+j2πft) → raccogli coniugato → |S(f)|² = W(f).',
          speak: 'Per il Teorema di Wiener-Khinchine, segui a memoria questa sequenza cristallina: scrivi la trasformata di gamma di tau, sostituisci la definizione integrale di gamma di tau, scambi gli integrali con Fubini portando fuori s asterisco di t, fai il cambio di variabile u uguale t più tau che produce S di f per e alla più j due pi greco f t perché è un anticipo, porti fuori S di f, raccogli il coniugato sull’integrale residuo e ottieni S di f per S coniugato di f, cioè W di f.'
        },
        {
          eyebrow: 'PRONTO PER L’ESAME · LAB LIVE & 6 ESERCIZI UFFICIALI',
          headline: 'Gioca col Lab Scorrimento, risolvi i 6 esercizi e spunta il Teorema 17!',
          theme: 'violet',
          tex: '\\text{13 / 30 Teoremi Pronti! } \\quad \\text{Prossimo Fascia S: Modulo 5A (Formula di Poisson · Th. 14 } \\bigstar\\text{ 6}\\times\\text{)}',
          takeaway: '💡 Scorri qui sotto: prova lo scorrimento live di $\\gamma(\\tau)$, svolgi i <strong>6 esercizi ufficiali</strong> (incluso il refuso di <code>Esercizi Garbo</code> e l’orale del 09/07/2021) e spunta il Th. 17!',
          subtitle: 'Ora usa il Lab Scorrimento γ(τ), allenati sui 6 esercizi ufficiali d’esame e spunta il Teorema 17 nella checklist.',
          speak: 'Benissimo: hai appena padroneggiato uno dei teoremi più richiesti di tutto l’esame. Ora scorri qui sotto per vedere dal vivo lo scorrimento di autocorrelazione nel laboratorio interattivo, allenati sui sei esercizi ufficiali tratti dagli scritti e dagli orali e spunta il Teorema diciassette nella tua checklist. Nel prossimo modulo di Fascia S passeremo al Capitolo cinque con la celeberrima Formula di Poisson.'
        }
      ]
    }
  ];

  /* ========================================================================
     4 GRAFICI VETTORIALI SVG WIDE (760x185) SINCRONIZZATI CON GSAP
     ======================================================================== */

  function sinc(x) { return Math.abs(x) < 1e-4 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x); }

  function svgShiftOverlap(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const axes = S.addAxes(root, 44, 24, 716, 152, 380, 132, 't', 'ampiezza');
    // s(t) fisso centrato su 380 (largo 160 -> da 300 a 460)
    const sFixed = S.el('rect', { x: 300, y: 48, width: 160, height: 84, fill: C.cyanSoft, stroke: C.cyan, 'stroke-width': 2.6 }, root);
    // s(t+tau) mobile che parte spostato a sinistra e scorre verso destra
    const sMove = S.el('rect', { x: 180, y: 48, width: 160, height: 84, fill: 'none', stroke: C.amber, 'stroke-width': 2.6, 'stroke-dasharray': '7 4' }, root);
    // Area di sovrapposizione verde (si espande quando i due rettangoli si sovrappongono!)
    const overlap = S.el('rect', { x: 300, y: 48, width: 40, height: 84, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 2.0 }, root);

    const lblFixed = S.addText(root, 380, 34, 's(t) fisso', { fill: C.cyan, size: 12, mono: true });
    const lblMove = S.addText(root, 260, 34, 's(t + τ)', { fill: C.amber, size: 12, mono: true });
    const lblArea = S.addText(root, 380, 170, 'Area verde di sovrapposizione = γ(τ)   [massima quando τ = 0!]', { fill: C.emerald, size: 11.5, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.4);
    S.animPop(tl, sFixed, dur * 0.10, 0.45);
    S.animReveal(tl, lblFixed, dur * 0.14, 0.35);
    S.animReveal(tl, [sMove, lblMove, overlap], dur * 0.24, 0.45);
    // Scorre s(t+tau) fino a sovrapporsi completamente in tau = 0 (x: 180 -> 300)
    tl.to(sMove, { attr: { x: 300 }, duration: dur * 0.36, ease: 'power2.inOut' }, dur * 0.36);
    tl.to(lblMove, { attr: { x: 430 }, duration: dur * 0.36, ease: 'power2.inOut' }, dur * 0.36);
    tl.to(overlap, { attr: { width: 160 }, duration: dur * 0.36, ease: 'power2.inOut' }, dur * 0.36);
    S.animReveal(tl, lblArea, dur * 0.68, 0.45);
    return tl;
  }

  function svgWienerTriangle(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: γ(τ) = T tri(τ/T)
    const lAx = S.addAxes(root, 24, 24, 326, 152, 175, 134, 'τ', 'γ(τ)');
    const triPath = 'M 55 134 L 175 46 L 295 134 Z';
    const triFill = S.el('path', { d: triPath, fill: C.emeraldSoft, stroke: 'none' }, root);
    const triLine = S.el('path', { d: 'M 40 134 L 55 134 L 175 46 L 295 134 L 310 134', fill: 'none', stroke: C.emerald, 'stroke-width': 2.8, filter: 'url(#vlGlow)' }, root);
    const lLbl = S.addText(root, 175, 170, 'γ(τ) = T tri(τ/T)   [γ(0) = T = E]', { fill: C.emerald, size: 11.5, mono: true });

    // Freccia centrale Wiener-Khinchine
    const arr = S.addArrow(root, 338, 92, 422, 92, 'amber', { width: 3, label: 'F  (W-K)', ldx: -42, ldy: -16 });

    // Destra: W(f) = T² sinc²(fT)
    const rAx = S.addAxes(root, 434, 24, 736, 152, 585, 134, 'f', 'W(f)');
    const rTx = (f) => 585 + (f / 2.8) * 136;
    const rTy = (y) => 134 - y * 88;
    const wFn = (f) => { const v = sinc(f); return v * v; };
    const wD = S.curvePath(wFn, -2.8, 2.8, 180, rTx, rTy);
    const wArea = S.el('path', { d: `M ${rTx(-2.8)} 134 ${wD.replace(/^M/, 'L')} L ${rTx(2.8)} 134 Z`, fill: C.violetSoft, stroke: 'none' }, root);
    const wLine = S.el('path', { d: wD, fill: 'none', stroke: C.violet, 'stroke-width': 2.8, filter: 'url(#vlGlow)' }, root);
    const rLbl = S.addText(root, 585, 170, 'W(f) = T² sinc²(fT) ≥ 0', { fill: C.violet, size: 11.5, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g], 0.05, 0.4);
    S.animDraw(tl, triLine, 1.0, dur * 0.14);
    S.animReveal(tl, [triFill, lLbl], dur * 0.28, 0.45);
    S.animDraw(tl, arr.line, 0.6, dur * 0.42); S.animReveal(tl, arr.g, dur * 0.42, 0.35, 0);
    S.animDraw(tl, wLine, 1.3, dur * 0.54);
    S.animReveal(tl, [wArea, rLbl], dur * 0.70, 0.45);
    return tl;
  }

  function svgCorrVsConv(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const axes = S.addAxes(root, 40, 22, 720, 152, 380, 102, 'τ', 'ampiezza');
    const tx = (v) => 380 + (v / 4.4) * 320;
    const ty = (y) => 102 - y * 62;

    // Mutua correlazione γ₁₂(τ) su [-4T, -T]: sale a +1 in -3, scende a -1 in -2, chiude a 0 in -1
    const corrD = `M ${tx(-4)} ${ty(0)} L ${tx(-3)} ${ty(1)} L ${tx(-2)} ${ty(-1)} L ${tx(-1)} ${ty(0)}`;
    const corr = S.el('path', { d: corrD, fill: 'none', stroke: C.emerald, 'stroke-width': 3.0, filter: 'url(#vlGlow)' }, root);
    const corrLbl = S.addText(root, tx(-2.5), 28, 'γ₁₂(τ) = s₁ * s₂(−τ)   [supp. −4T, −T]', { fill: C.emerald, size: 11.5, mono: true });

    // Convoluzione (s₁ * s₂)(τ) su [+T, +4T]: sale a +1 in +2, scende a -1 in +3, chiude a 0 in +4
    const convD = `M ${tx(1)} ${ty(0)} L ${tx(2)} ${ty(1)} L ${tx(3)} ${ty(-1)} L ${tx(4)} ${ty(0)}`;
    const conv = S.el('path', { d: convD, fill: 'none', stroke: C.coral, 'stroke-width': 2.6, 'stroke-dasharray': '7 4' }, root);
    const convLbl = S.addText(root, tx(2.5), 28, '(s₁ * s₂)(τ)   [supp. +T, +4T]', { fill: C.coral, size: 11.5, mono: true });

    const note = S.addText(root, 380, 172, 's₂ NON è pari ⇒ supporti completamente diversi! Ricorda di ribaltare s₂(−τ)!', { fill: C.amber, size: 11.5, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.4);
    S.animDraw(tl, corr, 1.2, dur * 0.16);
    S.animReveal(tl, corrLbl, dur * 0.28, 0.45);
    S.animDraw(tl, conv, 1.2, dur * 0.48);
    S.animReveal(tl, [convLbl, note], dur * 0.64, 0.5);
    return tl;
  }

  function svgLtiFilter(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const axes = S.addAxes(root, 44, 22, 716, 152, 380, 136, 'f', 'W(f)');
    const tx = (f) => 380 + (f / 2.4) * 300;
    const ty = (y) => 136 - y * 92;

    // W_x(f) = (1 - |f|/2)^2 su [-2, 2]
    const wxFn = (f) => { const a = Math.abs(f); return a >= 2 ? 0 : Math.pow(1 - a / 2, 2); };
    const wxFull = S.el('path', { d: S.curvePath(wxFn, -2.2, 2.2, 180, tx, ty), fill: 'none', stroke: C.cyan, 'stroke-width': 2.4, 'stroke-dasharray': '5 4' }, root);

    // Finestra passabasso |H(f)|^2 = Π(f/2) su [-1, 1]
    const hBox = S.el('rect', { x: tx(-1), y: ty(1.04), width: tx(1) - tx(-1), height: ty(0) - ty(1.04), fill: 'none', stroke: C.amber, 'stroke-width': 2.2, 'stroke-dasharray': '6 4' }, root);

    // W_y(f) = |H|^2 W_x dentro [-1, 1] (87.5% dell'energia!)
    const wyCurveD = S.curvePath(wxFn, -1, 1, 120, tx, ty);
    const wyArea = S.el('path', { d: `M ${tx(-1)} 136 ${wyCurveD.replace(/^M/, 'L')} L ${tx(1)} 136 Z`, fill: C.emeraldSoft, stroke: 'none' }, root);
    const wyLine = S.el('path', { d: wyCurveD, fill: 'none', stroke: C.emerald, 'stroke-width': 3.0, filter: 'url(#vlGlow)' }, root);

    const lblH = S.addText(root, 380, 26, 'Filtro |H(f)|² = Π(f/2B)', { fill: C.amber, size: 11.5, mono: true });
    const lblOut = S.addText(root, 380, 172, 'W_y(f) = |H(f)|² W_x(f)   ·   Energia passata: E_y / E_x = 7/8 = 87.5%', { fill: C.emerald, size: 11.5, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.4);
    S.animDraw(tl, wxFull, 1.1, dur * 0.14);
    S.animPop(tl, hBox, dur * 0.36, 0.45); S.animReveal(tl, lblH, dur * 0.40, 0.4);
    S.animDraw(tl, wyLine, 1.1, dur * 0.56);
    S.animReveal(tl, [wyArea, lblOut], dur * 0.68, 0.45);
    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
