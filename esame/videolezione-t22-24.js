/* ==========================================================================
   VIDEOLEZIONE CINEMA 16:9 — MODULO 7 (Th. 22 Nyquist · Th. 23 Nat. · Th. 24 Ist.)
   Fascia S (5/5 appelli, Istantaneo 6×, Naturale 2×!) · 6 Capitoli · 18 Slide
   Voce calda e posata da professore (it-IT-DiegoNeural MP3) + 4 SVG GSAP
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    /* ======================================================================
       CAPITOLO 1: DA ZERO — MAPPA, SIMBOLI GARBO & REFUSI PDF (3 SLIDE)
       ====================================================================== */
    {
      id: 'da-zero-mod7',
      shortTitle: 'Da Zero · Simboli',
      topic: 'Mappa Modulo 7 & Simboli Garbo',
      title: 'Perché il campionamento esce 5 appelli su 5, notazione Garbo e refusi PDF',
      beats: [
        {
          eyebrow: 'FASCIA S · PRESENTE IN 5 APPELLI SU 5 (9 OCCORRENZE TOTALI!)',
          headline: 'Il re del modulo è il Campionamento Istantaneo (Th. 24 · 6×!), poi Naturale (2×)',
          theme: 'cyan',
          tex: '\\text{Th. 24 Istantaneo: } \\mathbf{6\\times} \\quad|\\quad \\text{Th. 23 Naturale: } \\mathbf{2\\times} \\quad|\\quad \\text{Th. 22 Nyquist + } S_c(f): \\text{base}',
          takeaway: '💡 In tutti e 5 gli appelli reali di <code>Domande Orale</code> c’è almeno una domanda sul campionamento: il Teorema 24 esce 6 volte (4 appelli su 5)!',
          subtitle: 'Modulo 7 — Fascia S: Campionamento Istantaneo (6×), Naturale (2×) e Nyquist–Shannon come base indispensabile.',
          speak: 'Benvenuto nel Modulo sette, dedicato al campionamento dei segnali: uno dei capitoli più redditizi in assoluto per l’orale del professor Garbo, presente in tutti e cinque gli appelli reali con ben nove domande. In testa c’è il campionamento istantaneo, il Teorema ventiquattro, chiesto sei volte in quattro appelli su cinque; segue il campionamento naturale, Teorema ventitré, chiesto due volte; e alla base di tutto c’è il teorema di Nyquist-Shannon, Teorema ventidue.'
        },
        {
          eyebrow: 'NOTAZIONE UFFICIALE DI GARBO (MAI CONFONDERE T E T_c!)',
          headline: '$T_c = 1/f_c$ è il periodo di campionamento; $T < T_c$ è la durata dell’impulso $\\Pi(t/T)$',
          theme: 'violet',
          tex: 'T_c = \\frac{1}{f_c}\\;\\text{(passo)} \\qquad|\\qquad T < T_c\\;\\text{(durata impulso)} \\qquad|\\qquad p(t) = \\Pi\\!\\left(\\frac{t}{T}\\right) \\;\\leftrightarrow\\; T\\sinc(fT)',
          takeaway: '💡 Nel caso <strong>ideale</strong> Garbo mette $T_c$ nel tempo (così $S_c(f) = \\sum S(f - nf_c)$), mentre Mangione mette $1/T_c$ in frequenza; nei casi <strong>reali</strong> (Th. 23 e 24) entrambi hanno $1/T_c$!',
          subtitle: 'Notazione di Garbo: T_c = periodo di campionamento, T = durata dell’impulso rettangolare centrato Π(t/T), f_m = banda passabasso.',
          speak: 'Prima di iniziare, fissiamo subito i simboli esatti del libro di Garbo per non fare mai confusione. T con c indica il periodo di campionamento, cioè l’inverso di f con c. T senza pedice, invece, indica la durata del singolo impulso campionatore, sempre minore di T con c, e per l’impulso rettangolare Garbo usa il rettangolo centrato pi greco di t su T, la cui trasformata è T sinc di f per T. Infine f con m è la banda massima del segnale passabasso.'
        },
        {
          eyebrow: 'ATTENZIONE AI REFUSI PIÙ PERICOLOSI DEI PDF UFFICIALI',
          headline: 'Th. 23 manca in Garbo 2024 ed è troncato in Blocco Teoremi; occhio a $P(nf_c)$ e $\\delta$!',
          theme: 'coral',
          tex: '\\text{Th. 23: } V_{0n} = \\frac{P(nf_c)}{T_c}\\;(\\text{NON } P(nf_c T)!) \\qquad|\\qquad \\text{Th. 24: } \\Pi\\!\\left(\\frac{t}{T}\\right) * \\Big(s(t)\\sum \\delta(t - nT_c)\\Big)',
          takeaway: '💡 Inoltre in <code>Teoremi teoria</code> p. 41 manca del tutto l’equalizzatore $H_{\\text{eq}}(f)$, e <code>Blocco Teoremi</code> p. 3 scrive una giustificazione falsa su $S_c(f)$ periodica e dimezza la banda a $[-f_m/2, f_m/2]$!',
          subtitle: 'Refusi critici evitati: Th. 23 troncato in Blocco Teoremi, P(nf_c T) errato a p. 38, Π al posto di δ a p. 41, e banda dimezzata a p. 3.',
          speak: 'Fai molta attenzione ai PDF su questo capitolo, perché contengono trappole serissime. Il Teorema ventitré manca del tutto nell’edizione duemilaventiquattro di Garbo ed è troncato a metà frase in Blocco Teoremi. Inoltre Teoremi teoria a pagina trentotto stampa P di n f con c per T invece di P di n f con c, e a pagina quarantuno scrive un rettangolo al posto della delta di Dirac, dimenticando completamente il filtro equalizzatore. Qui studiamo tutto pulito e rigoroso.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 2: TEOREMA 22 — NYQUIST-SHANNON (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema22-nyquist',
      shortTitle: 'Th. 22 · Nyquist',
      topic: 'Teorema 22 · Nyquist–Shannon',
      title: 'Dimostrazione completa della formula di interpolazione di Shannon',
      beats: [
        {
          eyebrow: 'TEOREMA 22 · PASSI 1 E 2 (REPLICHE SPETTRALI & f_c ≥ 2f_m)',
          headline: 'Ripetiamo $S(f)$ ogni $f_c$: se $f_c \\ge 2f_m$, le repliche non si toccano!',
          theme: 'cyan',
          tex: 'S_c(f) = \\sum_{n=-\\infty}^{+\\infty} S(f - nf_c) \\;\\xRightarrow{\\;f_c \\ge 2f_m\\;}\\; S(f) = S_c(f)\\,\\Pi\\!\\left(\\frac{f}{f_c}\\right)',
          takeaway: '💡 La replica $n = 0$ occupa $[-f_m, f_m]$, quella $n = 1$ parte da $f_c - f_m$: niente sovrapposizione $\\iff f_m \\le f_c - f_m \\iff f_c \\ge 2f_m$!',
          subtitle: 'Passi 1–2 del Teorema 22: con f_c ≥ 2f_m le repliche spettrali sono separate e Π(f/f_c) isola esattamente S(f).',
          speak: 'Partiamo dal Teorema ventidue, Nyquist-Shannon. Supponiamo che s di t sia un segnale di energia finita rigorosamente passabasso, cioè S di f vale zero fuori da meno f con m, più f con m. Costruiamo S con c di f ripetendo S di f periodicamente ogni f con c. Come vedi nel grafico, affinché la replica centrale non tocchi la replica successiva che inizia in f con c meno f con m, deve valere f con c maggiore o uguale a due f con m. In tal caso, una semplice finestra rettangolare pi greco di f su f con c isola esattamente S di f.',
          buildSvg: svgNyquistReplicas
        },
        {
          eyebrow: 'TEOREMA 22 · PASSI 3 E 4 (SERIE DI FOURIER & COEFFICIENTI C_n)',
          headline: 'Il passaggio chiave: prima $S_c = S$ su $(-f_c/2, f_c/2)$, poi estendiamo $S$ a $\\pm\\infty$!',
          theme: 'emerald',
          prevTex: 'S_c(f) = \\sum_{n=-\\infty}^{+\\infty} C_n\\,e^{+j2\\pi n \\frac{f}{f_c}}',
          tex: 'C_n = \\frac{1}{f_c}\\int_{-f_c/2}^{f_c/2} S_c(f)\\,e^{-j2\\pi n \\frac{f}{f_c}}\\dd f = \\frac{1}{f_c}\\int_{-f_c/2}^{f_c/2} S(f)\\,e^{-j2\\pi n \\frac{f}{f_c}}\\dd f = \\frac{1}{f_c}\\int_{-\\infty}^{+\\infty} S(f)\\,e^{+j2\\pi f\\left(-\\frac{n}{f_c}\\right)}\\dd f = \\frac{1}{f_c}\\,s\\!\\left(-\\frac{n}{f_c}\\right)',
          takeaway: '💡 MAI dire «estendo perché $S_c$ è periodica»! Prima sostituisci $S_c(f) = S(f)$ grazie a $f_c \\ge 2f_m$, poi estendi perché $S(f) = 0$ fuori da $[-f_m, f_m]$!',
          subtitle: 'Passi 3–4: i coefficienti di Fourier di S_c(f) sono proprio i campioni del segnale s(−n/f_c) divisi per f_c!',
          speak: 'Poiché S con c di f è periodica di periodo f con c, la sviluppiamo in serie di Fourier esponenziale. Calcoliamo il coefficiente C con n tra meno f con c mezzi e più f con c mezzi. Qui c’è il passaggio d’oro che devi dire benissimo all’orale: prima sostituiamo S con c di f con S di f, perché dentro quell’intervallo non c’è sovrapposizione; poi estendiamo gli estremi da meno infinito a più infinito, perché S di f vale zero fuori da meno f con m, più f con m. Riconosciamo subito l’antitrasformata di S calcolata in meno n su f con c, quindi C con n vale uno su f con c per s di meno n su f con c.'
        },
        {
          eyebrow: 'TEOREMA 22 · PASSI 5 E 6 (ANTITRASFORMATA & FORMULA DI SHANNON)',
          headline: 'Cambiamo $n \\to -n$ e antitrasformiamo: $\\frac{1}{f_c} \\cdot f_c$ si semplifica!',
          theme: 'amber',
          prevTex: 'S(f) = \\frac{1}{f_c}\\,\\Pi\\!\\left(\\frac{f}{f_c}\\right)\\sum_{n=-\\infty}^{+\\infty} s\\!\\left(\\frac{n}{f_c}\\right) e^{-j2\\pi n \\frac{f}{f_c}}',
          tex: 's(t) = \\frac{1}{f_c}\\sum_{n=-\\infty}^{+\\infty} s\\!\\left(\\frac{n}{f_c}\\right)\\int_{-\\infty}^{+\\infty} \\Pi\\!\\left(\\frac{f}{f_c}\\right) e^{+j2\\pi f\\left(t - \\frac{n}{f_c}\\right)}\\dd f = \\sum_{n=-\\infty}^{+\\infty} s\\!\\left(\\frac{n}{f_c}\\right)\\sinc\\!\\left[f_c\\!\\left(t - \\frac{n}{f_c}\\right)\\right] \\quad \\blacksquare',
          takeaway: '💡 Occhio al segno <strong>$+$</strong> all’esponente (refuso a p. 35 di <code>Teoremi teoria</code>!). Il limite $f_c = 2f_m$ è la <em>frequenza di Nyquist</em>; $T_c = 1/(2f_m)$ è il <em>periodo massimo</em> (di Nyquist)!',
          subtitle: 'Passi 5–6: formula di interpolazione di Shannon e definizione di frequenza e periodo di Nyquist.',
          speak: 'Sostituiamo C con n in S di f e facciamo il cambio di indice n va in meno n, così s di meno n su f con c diventa s di n su f con c. Ora antitrasformiamo rispetto a f: unendo gli esponenziali otteniamo e elevato a più j due pi greco f per t meno n su f con c, attento al segno più! Siccome l’antitrasformata di pi greco di f su f con c è f con c per sinc di f con c per t, il fattore uno su f con c si semplifica con f con c, lasciando la celebre formula di interpolazione di Shannon. Il valore minimo f con c uguale due f con m è la frequenza di Nyquist, e il periodo massimo uno su due f con m è il periodo di Nyquist.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 3: TEOREMA 23 — CAMPIONAMENTO NATURALE (🔥 2×!)
       ====================================================================== */
    {
      id: 'teorema23-naturale',
      shortTitle: 'Th. 23 · Naturale 🔥',
      topic: 'Teorema 23 · Naturale (2×!)',
      title: 'Campionatore ideale v₀(t), campionamento naturale e ricostruzione',
      beats: [
        {
          eyebrow: 'PREMESSA COMUNE · GARBO EQ. 9.3.1–9.3.4 (POISSON!)',
          headline: 'Nel tempo il campionamento ideale usa un treno di $\\delta$ — irrealizzabile!',
          theme: 'cyan',
          tex: 's_c(t) = s(t)\\,v_0(t), \\qquad v_0(t) = \\sum_{n=-\\infty}^{+\\infty} e^{j2\\pi n f_c t} \\;\\stackrel{\\text{Poisson}}{=}\\; T_c \\sum_{n=-\\infty}^{+\\infty} \\delta(t - nT_c)',
          takeaway: '💡 Non possiamo generare impulsi $\\delta$ di Dirac in laboratorio! Sostituiamo ogni $\\delta(t - nT_c)$ con un impulso reale $p(t - nT_c)$ di durata finita $T < T_c$!',
          subtitle: 'Antitrasformando S_c(f) e applicando la formula di Poisson si ottiene la funzione campionatrice ideale v_0(t) = T_c Σ δ(t − nT_c).',
          speak: 'Per passare ai casi reali, antitrasformiamo S con c di f: otteniamo s di t moltiplicato per la somma di esponenziali e elevato a j due pi greco n f con c t, che Garbo chiama v con zero di t. Per la formula di Poisson, v con zero di t è un pettine di impulsi di Dirac moltiplicato per T con c. Poiché in laboratorio non possiamo fabbricare impulsi di Dirac, dobbiamo rimpiazzarli con impulsi reali p di t di durata finita T minore di T con c.'
        },
        {
          eyebrow: 'TEOREMA 23 · CAMPIONAMENTO NATURALE (🔥 CHIESTO 2×!)',
          headline: 'Moltiplichiamo $s(t)$ per il treno periodico $\\tilde{v}_0(t) = \\sum p(t - nT_c)$',
          theme: 'emerald',
          prevTex: '\\tilde{s}_c(t) = s(t)\\sum_{n=-\\infty}^{+\\infty} p(t - nT_c) \\;\\Longrightarrow\\; \\tilde{S}_c(f) = S(f) * \\tilde{V}_0(f)',
          tex: 'V_{0n} = \\frac{1}{T_c}\\int_{-T/2}^{T/2} p(t)\\,e^{-j2\\pi nf_c t}\\dd t = \\frac{P(nf_c)}{T_c} \\;\\Longrightarrow\\; \\tilde{S}_c(f) = \\frac{1}{T_c}\\sum_{n=-\\infty}^{+\\infty} P(nf_c)\\,S(f - nf_c)',
          takeaway: '💡 Convolvendo $S(f)$ con $\\tilde{V}_0(f) = \\frac{1}{T_c}\\sum P(nf_c)\\delta(f - nf_c)$, ogni replica $S(f - nf_c)$ viene pesata dalla <strong>costante</strong> $P(nf_c)/T_c$ (senza $T$ dentro $P$)!',
          subtitle: 'Th. 23 (caso generale): sviluppando il treno periodico in serie di Fourier si ottiene S̃_c(f) = (1/T_c) Σ P(nf_c) S(f − nf_c).',
          speak: 'Il primo modo è il campionamento naturale, Teorema ventitré: moltiplichiamo s di t per il treno periodico v tilde con zero di t formato da copie di p di t traslate ogni T con c. In frequenza questo prodotto diventa la convoluzione tra S di f e V tilde con zero di f. Essendo il treno periodico di periodo T con c e senza sovrapposizioni, lo sviluppiamo in serie di Fourier: il coefficiente V con zero n vale esattamente P di n f con c diviso T con c, ricordati senza T dentro P! Trasformando e convolvendo con S di f, otteniamo uno su T con c per la somma di P di n f con c per S di f meno n f con c.'
        },
        {
          eyebrow: 'TEOREMA 23 · CASO RETTANGOLARE, RICOSTRUZIONE & LIMITE PRATICO',
          headline: 'Con $p(t) = \\Pi(t/T)$: nessuna distorsione, ma il tetto è curvo (solo TDM)!',
          theme: 'amber',
          prevTex: '\\tilde{S}_c(f) = \\frac{T}{T_c}\\sum_{n=-\\infty}^{+\\infty} \\sinc(nf_c T)\\,S(f - nf_c)',
          tex: '\\text{In } \\left(-\\frac{f_c}{2},\\,\\frac{f_c}{2}\\right): \\; \\tilde{S}_c(f) = \\frac{T}{T_c}\\,S(f) \\quad\\Longrightarrow\\quad H(f) = \\frac{T_c}{T}\\,\\Pi\\!\\left(\\frac{f}{f_c}\\right)',
          takeaway: '💡 $\\sinc(nf_c T)$ sta <strong>DENTRO</strong> la somma e per $n = 0$ vale $1$: zero distorsione! Però ogni impulso ha il tetto curvo che segue $s(t)$, quindi non è quantizzabile in bit!',
          subtitle: 'Caso rettangolare: nessuna distorsione di forma (basta LPF con guadagno T_c/T), ma non è un campionamento in senso stretto.',
          speak: 'Nel caso particolare dell’impulso rettangolare pi greco di t su T, abbiamo P di f uguale T sinc di f T, quindi lo spettro diventa T su T con c per la somma di sinc di n f con c T per S di f meno n f con c. Se f con c è almeno due f con m, in banda base resta solo il termine n uguale zero: cioè T su T con c per S di f. Siccome è una costante, non c’è nessuna distorsione di forma e basta un filtro passabasso di guadagno T con c su T. Qual è il difetto? Ogni impulso ha il tetto curvo che segue ancora s di t, quindi non possiamo quantizzarlo per un convertitore digitale: serve solo per la multiplazione analogica TDM.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 4: TEOREMA 24 — CAMPIONAMENTO ISTANTANEO (🔥 #1 · 6×!)
       ====================================================================== */
    {
      id: 'teorema24-istantaneo',
      shortTitle: 'Th. 24 · Istantaneo 🔥',
      topic: 'Teorema 24 · Istantaneo (#1 · 6×!)',
      title: 'Dimostrazione completa del campionamento istantaneo (flat-top)',
      beats: [
        {
          eyebrow: 'TEOREMA 24 · #1 DEL MODULO (🔥 CHIESTO 6× SU 5 APPELLI!)',
          headline: 'Pesiamo ogni impulso con il solo campione $s(nT_c)$: tetto piatto (flat-top)!',
          theme: 'cyan',
          tex: '\\tilde{s}_c(t) = \\sum_{n=-\\infty}^{+\\infty} s(nT_c)\\,p(t - nT_c) = p(t) * \\left(s(t)\\sum_{n=-\\infty}^{+\\infty} \\delta(t - nT_c)\\right)',
          takeaway: '💡 Due passi pulitissimi: (1) $p(t - nT_c) = p(t) * \\delta(t - nT_c)$ ed estraggo $p(t)$; (2) uso $s(nT_c)\\delta(t - nT_c) = s(t)\\delta(t - nT_c)$ ed estraggo $s(t)$!',
          subtitle: 'Th. 24 (passi 1–2): il campionamento istantaneo equivale a un campionatore ideale seguito da un filtro con risposta impulsiva p(t).',
          speak: 'Arriviamo al protagonista assoluto dell’esame: il campionamento istantaneo, o flat-top, Teorema ventiquattro, chiesto sei volte! Qui ogni impulso p di t meno n T con c ha ampiezza costante pari al singolo campione s di n T con c: come vedi nel grafico, il tetto è piatto e possiamo quantizzarlo facilmente. Come si dimostra? Riscriviamo p di t meno n T con c come convoluzione tra p di t e delta di t meno n T con c, e portiamo fuori p di t per linearità. Poi applichiamo la proprietà di campionamento della delta: s di n T con c per delta è uguale a s di t per delta, così portiamo fuori anche s di t dalla sommatoria!',
          buildSvg: svgNatVsInst
        },
        {
          eyebrow: 'TEOREMA 24 · PASSI 3 E 4 (TRASFORMATA & POISSON — EQ. 9.3.9)',
          headline: 'La convoluzione con $p(t)$ porta $P(f)$ <strong>FUORI</strong> dalla sommatoria!',
          theme: 'emerald',
          prevTex: '\\F\\!\\left[\\sum_{n=-\\infty}^{+\\infty} \\delta(t - nT_c)\\right] = \\sum_{n=-\\infty}^{+\\infty} e^{-j2\\pi nf T_c} = \\frac{1}{T_c}\\sum_{n=-\\infty}^{+\\infty} \\delta(f - nf_c)',
          tex: '\\tilde{S}_c(f) = P(f)\\left[S(f) * \\frac{1}{T_c}\\sum_{n=-\\infty}^{+\\infty} \\delta(f - nf_c)\\right] = \\frac{P(f)}{T_c}\\sum_{n=-\\infty}^{+\\infty} S(f - nf_c)',
          takeaway: '💡 Confronta col Th. 23: lì $P(nf_c)$ era <strong>dentro</strong> la somma; qui $P(f)$ è <strong>fuori</strong> e varia con $f$ su tutta la replica centrale!',
          subtitle: 'Th. 24 (passi 3–4): usando la trasformata del pettine di Dirac (da Poisson), P(f) moltiplica l’intera somma delle repliche!',
          speak: 'Ora trasformiamo secondo Fourier! La convoluzione esterna con p di t diventa il prodotto per P grande di f. All’interno, il prodotto tra s di t e il pettine di Dirac diventa una convoluzione in frequenza. Ricordiamo grazie a Poisson che la trasformata del pettine di Dirac di passo T con c è uno su T con c per il pettine di Dirac in frequenza di passo f con c. Convolvendo con S di f, otteniamo il risultato generale di Garbo, equazione nove tre nove: P di f diviso T con c, tutto fuori dalla sommatoria, che moltiplica la somma delle repliche S di f meno n f con c.'
        },
        {
          eyebrow: 'TEOREMA 24 · CASO RETTANGOLARE (GARBO EQ. 9.3.10)',
          headline: 'Con $p(t) = \\Pi(t/T)$: $\\sinc(fT)$ compare in banda base e deforma $S(f)$!',
          theme: 'amber',
          prevTex: '\\tilde{s}_c(t) = \\sum_{n=-\\infty}^{+\\infty} s(nT_c)\\,\\Pi\\!\\left(\\frac{t - nT_c}{T}\\right), \\qquad P(f) = T\\,\\sinc(fT)',
          tex: '\\tilde{S}_c(f) = \\frac{T}{T_c}\\,\\sinc(fT)\\sum_{n=-\\infty}^{+\\infty} S(f - nf_c) \\;\\xrightarrow{\\;(-f_c/2,\\,f_c/2)\\;}\\; \\frac{T}{T_c}\\,\\sinc(fT)\\,S(f) \\quad \\blacksquare',
          takeaway: '💡 Poiché $\\sinc(fT)$ dipende da $f$ (vale $1$ in $f = 0$ e cala verso $\\pm f_m$), lo spettro subisce una <strong>distorsione lineare di ampiezza</strong> chiamata <em>effetto apertura</em>!',
          subtitle: 'Caso rettangolare del Th. 24: in banda base resta (T/T_c) sinc(fT) S(f), che introduce distorsione di apertura.',
          speak: 'Sostituendo l’impulso rettangolare centrato pi greco di t su T, la sua trasformata è T per sinc di f T. Otteniamo quindi T su T con c per sinc di f T, per la somma delle repliche di S. Sotto l’ipotesi f con c maggiore o uguale a due f con m, in banda base resta soltanto il termine n uguale zero: T su T con c per sinc di f T per S di f. A differenza del campionamento naturale, ora sinc di f T dipende dalla frequenza f: vale uno in zero e scende verso f con m, quindi attenua le alte frequenze più delle basse. Questo è il famoso effetto apertura.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 5: EFFETTO APERTURA, EQUALIZZATORE & CASO CAUSALE (3 SLIDE)
       ====================================================================== */
    {
      id: 'apertura-equalizzatore',
      shortTitle: 'Apertura & H_eq',
      topic: 'Equalizzatore & Compromesso T ≪ T_c',
      title: 'Filtro equalizzatore H_eq(f), assenza di poli e compromesso T ≪ T_c',
      beats: [
        {
          eyebrow: 'RICOSTRUZIONE ESATTA · EQUALIZZATORE (GARBO P. 128!)',
          headline: 'Per cancellare l’effetto apertura moltiplichiamo per $1/P(f)$ su $(-f_c/2, f_c/2)$!',
          theme: 'emerald',
          tex: 'H_{\\text{eq}}(f) = \\frac{T_c}{P(f)}\\,\\Pi\\!\\left(\\frac{f}{f_c}\\right) \\;\\xrightarrow{\\;\\Pi(t/T)\\;}\\; H_{\\text{eq}}(f) = \\frac{T_c}{T\\,\\sinc(fT)}\\,\\Pi\\!\\left(\\frac{f}{f_c}\\right)',
          takeaway: '💡 <strong>Dillo sempre all’orale</strong> (anche se manca in <code>Teoremi teoria</code> p. 41!): un semplice LPF piatto non basta; serve un LPF equalizzato con risposta inversamente proporzionale a $P(f)$!',
          subtitle: 'Equalizzatore di ricostruzione H_eq(f) = T_c / [T sinc(fT)] su (−f_c/2, f_c/2): compensa sia l’attenuazione T/T_c sia la curva sinc(fT).',
          speak: 'Come eliminiamo la distorsione di apertura per ricostruire esattamente s di t? Questo dettaglio manca in Teoremi teoria, ma è nel libro di Garbo a pagina centoventotto e ti fa prendere il massimo: usiamo un filtro passabasso equalizzatore la cui risposta in banda base è T con c diviso P di f, cioè nel caso rettangolare T con c diviso T per sinc di f T. Come vedi nel grafico, la curva verde uno su sinc sale esattamente quanto la curva ambra sinc scende, riportando il prodotto totale piatto e uguale a uno.',
          buildSvg: svgApertureEq
        },
        {
          eyebrow: 'DOMANDA DA 30 E LODE · ASSENZA DI POLI & COMPROMESSO T ≪ T_c',
          headline: 'Nessun polo perché $\\frac{1}{T} \\ge f_c > \\frac{f_c}{2}$! E con $T \\ll T_c$ cala la distorsione, MA cresce l’attenuazione!',
          theme: 'amber',
          tex: '\\text{1° zero: } |f| = \\frac{1}{T} \\ge f_c > \\frac{f_c}{2} \\qquad|\\qquad T \\ll T_c \\;\\Longrightarrow\\; \\underbrace{\\sinc(fT) \\approx 1}_{\\text{poca distorsione}}, \\quad \\underbrace{\\frac{T}{T_c} \\ll 1}_{\\text{forte attenuazione!}}',
          takeaway: '💡 Persino al limite ZOH ($T = T_c$), a $|f| = f_c/2$ vale $\\sinc(1/2) = 2/\\pi \\approx 0.637 \\neq 0$! E attenzione: per $T \\ll T_c$ il fattore $\\frac{T}{T_c}\\sinc(fT)$ NON è «irrilevante» — attenua fortemente!',
          subtitle: 'L’equalizzatore è sempre ben definito (nessun polo in banda). Per T ≪ T_c sparisce la distorsione ma il segnale si attenua molto.',
          speak: 'Due domande che il professore fa spesso proprio qui. Prima: siamo sicuri di non dividere per zero nell’equalizzatore? Sì! Il primo zero di sinc di f T sta a frequenza uno su T. Siccome T è minore o uguale a T con c, uno su T è almeno f con c, quindi sempre strettamente fuori dalla banda meno f con c mezzi, più f con c mezzi. Seconda domanda: cosa succede se prendiamo T molto piccolo rispetto a T con c? Svanisce la distorsione, perché sinc di f T tende a uno, ma attenzione al refuso di Blocco Teoremi: il fattore T su T con c diventa piccolissimo, quindi il segnale subisce una forte attenuazione e va amplificato!'
        },
        {
          eyebrow: 'DETTAGLIO PRATICO · IMPULSO CAUSALE (SAMPLE-AND-HOLD REALE)',
          headline: 'Con $p(t) = \\Pi\\!\\left(\\frac{t - T/2}{T}\\right)$ compare $e^{-j\\pi fT}$: puro ritardo $T/2$!',
          theme: 'violet',
          tex: 'P(f) = T\\,\\sinc(fT)\\,e^{-j\\pi fT} \\;\\Longrightarrow\\; \\text{senza } e^{+j\\pi fT} \\text{ in } H_{\\text{eq}} \\text{ si ottiene } s\\!\\left(t - \\frac{T}{2}\\right)',
          takeaway: '💡 A differenza del campionamento naturale (dove per $n = 0$ la fase $e^{-j\\pi n f_c T} = 1$ sparisce!), qui la fase lineare $-\\pi fT$ introduce un semplice ritardo $T/2$ senza distorcere la forma d’onda!',
          subtitle: 'Impulso rettangolare causale: l’esponenziale exp(−jπfT) produce un ritardo di gruppo costante T/2, innocuo per la forma d’onda.',
          speak: 'Infine, nota cosa cambia se l’impulso rettangolare è causale, cioè centrato in T mezzi come in un vero circuito sample-and-hold. Per la proprietà di traslazione, la trasformata P di f acquista il fattore esponenziale e elevato a meno j pi greco f T. È una fase lineare: se non la compensiamo nell’equalizzatore, in uscita otteniamo esattamente s di t meno T mezzi, cioè la stessa forma d’onda non distorta, semplicemente ritardata di metà durata dell’impulso.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 6: ALIASING, PREFILTRO & ESERCIZI CHIAVE (3 SLIDE)
       ====================================================================== */
    {
      id: 'aliasing-esercizi',
      shortTitle: 'Aliasing & Es.',
      topic: 'Aliasing §9.4 & Trappole d’Esame',
      title: 'Teorema del prefiltro anti-aliasing, caso critico f_c = 2f_0 e recap',
      beats: [
        {
          eyebrow: 'GARBO §9.4 · TEOREMA DEL PREFILTRO ANTI-ALIASING',
          headline: 'Senza prefiltro l’errore somma code + aliasing; prefiltrare conviene sempre ($e \\ge \\tilde{e}$)!',
          theme: 'coral',
          tex: 'e = \\int_{-\\infty}^{+\\infty} |s(t) - \\tilde{s}(t)|^2\\dd t = \\underbrace{\\int_{|f| > f_m} |S(f)|^2\\dd f}_{\\tilde{e}\\;(\\text{inevitabile})} + \\underbrace{\\int_{-f_m}^{f_m} |S(f) - \\tilde{S}(f)|^2\\dd f}_{\\text{aliasing } \\ge\\,0} \\;\\ge\\; \\tilde{e}',
          takeaway: '💡 Nota: $e$ è l’energia dell’errore, cioè il <strong>quadrato</strong> della distanza euclidea! Nell’esercizio di Mangione ($2B\\sinc^2(2Bt)$ a $f_c = 2B$), il prefiltro dimezza l’errore da $25\\%$ a $12.5\\%$ ($+3\\text{ dB}$)!',
          subtitle: 'Per Parseval, tagliare le code |f| > f_m prima di campionare annulla il secondo integrale (aliasing), garantendo sempre e ≥ ẽ.',
          speak: 'Chiudiamo con il paragrafo nove punto quattro sull’aliasing. Se il segnale ha ancora code spettrali oltre f con m e lo campioniamo a f con c uguale due f con m, per Parseval l’energia dell’errore di ricostruzione — cioè il quadrato della distanza euclidea — si spezza in due pezzi: l’energia inevitabile delle code fuori banda, più l’energia dell’aliasing dentro banda dovuta alle repliche sovrapposte. Come vedi nel grafico, inserendo un prefiltro passabasso anti-aliasing prima del campionatore, annulliamo il secondo integrale: quindi prefiltrare riduce sempre l’errore!',
          buildSvg: svgAliasingPrefilter
        },
        {
          eyebrow: 'TRAPPOLA CLASSICA · CASO CRITICO f_c = 2f_0 & SEGNALI COMPOSTI',
          headline: 'A $f_c = 2f_0$ i campioni di $\\sin(2\\pi f_0 t)$ sono TUTTI ZERO! Per $s^2(t)$ la banda raddoppia!',
          theme: 'amber',
          tex: 's(nT_c) = \\cos(\\pi n + \\phi) = (-1)^n \\cos\\phi \\;\\xrightarrow{\\;\\phi = \\pi/2\\;}\\; 0 \\qquad|\\qquad s^2(t) \\;\\Longrightarrow\\; f_{c,\\min} = 4B',
          takeaway: '💡 Con impulsi di Dirac in $\\pm f_m$ (es. sinusoidi pure) serve strettamente <strong>$f_c > 2f_m$</strong>! Inoltre: prodotto nel tempo = somma delle bande; somma nel tempo = massimo delle bande!',
          subtitle: 'Caso critico f_c = 2f_0: il seno si annulla in tutti i campioni (serve f_c > 2f_0). Per s²(t) la banda raddoppia a 2B (f_c ≥ 4B).',
          speak: 'Attento a due trappole frequentissime negli esercizi e alle domande flash. Prima: se campioni una sinusoide coseno di due pi greco f con zero t più fi esattamente a due f con zero, i campioni valgono meno uno alla n per coseno di fi. Se fi è novanta gradi, cioè un seno puro, ogni singolo campione cade esattamente sullo zero e il segnale scompare! Ecco perché in presenza di impulsi ai bordi serve f con c strettamente maggiore di due f con m. Seconda: quando elevi al quadrato un segnale di banda B, in frequenza fai una convoluzione, quindi la banda raddoppia a due B e la frequenza di Nyquist sale a quattro B.'
        },
        {
          eyebrow: 'RECAP LAMPO DA 30 E LODE · MODULO 7 COMPLETO!',
          headline: 'Naturale = $\\sinc(nf_c T)$ <strong>DENTRO</strong> (no dist.); Istantaneo = $\\sinc(fT)$ <strong>FUORI</strong> ($H_{\\text{eq}}$)!',
          theme: 'cyan',
          tex: '\\text{Nat.: } \\frac{T}{T_c}\\sum \\sinc(nf_c T)\\,S(f - nf_c) \\qquad\\text{vs}\\qquad \\text{Ist.: } \\frac{T}{T_c}\\sinc(fT)\\sum S(f - nf_c)',
          takeaway: '💡 Ora gioca con il <strong>Lab 3-in-1</strong> qui sotto (prova l’aliasing, l’equalizzatore e $\\phi = 90^\\circ$!) e risolvi i <strong>6 esercizi</strong> prima di passare alla Parte II (Chebyshev &amp; Probabilità)!',
          subtitle: 'Recap finale: ricorda la posizione della sinc rispetto alla sommatoria e sei pronto a dominare qualsiasi domanda sul campionamento!',
          speak: 'Chiudiamo con l’immagine mentale che ti salva sempre all’orale: confronta le due formule finali. Nel campionamento naturale, sinc di n f con c T sta dentro la sommatoria: è un numero costante su ogni replica, quindi nessuna distorsione di forma, ma il tetto è curvo e non si quantizza. Nel campionamento istantaneo, sinc di f T sta fuori dalla sommatoria: dipende da f, distorce per effetto apertura, ma il tetto è piatto e lo recuperi perfettamente con l’equalizzatore uno su sinc di f T. Ora sperimenta il laboratorio interattivo e i sei esercizi: il Modulo sette è tuo!'
        }
      ]
    }
  ];

  /* ========================================================================
     4 GRAFICI VETTORIALI SVG WIDE (760x185) SINCRONIZZATI CON GSAP
     ======================================================================== */

  function sinc(x) { return Math.abs(x) < 1e-5 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x); }

  function svgNyquistReplicas(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: f_c >= 2f_m (OK, repliche separate)
    const lAx = S.addAxes(root, 20, 22, 356, 148, 188, 134, 'f', 'S_c(f)');
    const lFx = (f) => 188 + (f / 4.2) * 150;
    const triPts = (fxFn, c, bw, baseY, h) =>
      `M ${fxFn(c - bw).toFixed(1)} ${baseY} L ${fxFn(c).toFixed(1)} ${baseY - h} L ${fxFn(c + bw).toFixed(1)} ${baseY} Z`;

    const lpf = S.el('rect', { x: lFx(-1.4), y: 50, width: lFx(1.4) - lFx(-1.4), height: 84, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 1.5, 'stroke-dasharray': '5 3' }, root);
    const lt0 = S.el('path', { d: triPts(lFx, 0, 1.0, 134, 72), fill: C.cyanSoft, stroke: C.cyan, 'stroke-width': 2.3 }, root);
    const lt1 = S.el('path', { d: triPts(lFx, 2.8, 1.0, 134, 72), fill: 'rgba(148,163,184,0.12)', stroke: C.muted, 'stroke-width': 1.8 }, root);
    const ltm = S.el('path', { d: triPts(lFx, -2.8, 1.0, 134, 72), fill: 'rgba(148,163,184,0.12)', stroke: C.muted, 'stroke-width': 1.8 }, root);
    const lLbl = S.addText(root, 188, 168, 'f_c ≥ 2f_m : separate ✓  (Π isola S(f))', { fill: C.emerald, size: 11.2, mono: true });

    // Destra: f_c < 2f_m (Aliasing!)
    const rAx = S.addAxes(root, 404, 22, 740, 148, 572, 134, 'f', 'S_c(f)');
    const rFx = (f) => 572 + (f / 4.2) * 150;
    const rt0 = S.el('path', { d: triPts(rFx, 0, 1.2, 134, 72), fill: C.cyanSoft, stroke: C.cyan, 'stroke-width': 2.1 }, root);
    const rt1 = S.el('path', { d: triPts(rFx, 1.7, 1.2, 134, 72), fill: 'rgba(148,163,184,0.12)', stroke: C.muted, 'stroke-width': 1.7 }, root);
    const rtm = S.el('path', { d: triPts(rFx, -1.7, 1.2, 134, 72), fill: 'rgba(148,163,184,0.12)', stroke: C.muted, 'stroke-width': 1.7 }, root);
    const ov1 = S.el('path', { d: triPts(rFx, 0.85, 0.35, 134, 21), fill: 'rgba(248,113,113,0.65)', stroke: C.coral, 'stroke-width': 2.0 }, root);
    const ov2 = S.el('path', { d: triPts(rFx, -0.85, 0.35, 134, 21), fill: 'rgba(248,113,113,0.65)', stroke: C.coral, 'stroke-width': 2.0 }, root);
    const rLbl = S.addText(root, 572, 168, 'f_c < 2f_m : ALIASING! ✗ (sovrapposizione)', { fill: C.coral, size: 11.2, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g], 0.05, 0.35);
    S.animReveal(tl, [lt0, ltm, lt1], dur * 0.14, 0.45);
    S.animReveal(tl, [lpf, lLbl], dur * 0.32, 0.4);
    S.animReveal(tl, [rt0, rtm, rt1], dur * 0.50, 0.45);
    S.animPop(tl, [ov1, ov2], dur * 0.66, 0.4);
    S.animReveal(tl, rLbl, dur * 0.72, 0.35);
    return tl;
  }

  function svgNatVsInst(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const f = (t) => 0.58 * Math.cos(1.3 * t - 0.3) + 0.32 * Math.sin(2.5 * t) + 0.22;

    // Sinistra: Naturale (tetto curvo)
    const lAx = S.addAxes(root, 20, 22, 356, 148, 36, 128, 't', 's̃_c(t)');
    const lTx = (t) => 36 + (t / 4.2) * 304;
    const lTy = (y) => 128 - y * 76;
    const lEnv = S.el('path', { d: S.curvePath(f, 0, 4.2, 120, lTx, lTy), fill: 'none', stroke: C.muted, 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }, root);
    const natG = S.el('g', {}, root);
    for (let k = 0; k < 5; k++) {
      const a = 0.25 + k * 0.8, b = a + 0.42;
      const d = S.areaPath(f, a, b, 18, lTx, lTy, 128);
      S.el('path', { d, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 2.0 }, natG);
    }
    const lLbl = S.addText(root, 188, 168, 'NATURALE (Th. 23): tetto CURVO s(t)·Π', { fill: C.emerald, size: 11.2, mono: true });

    // Destra: Istantaneo (tetto piatto)
    const rAx = S.addAxes(root, 404, 22, 740, 148, 420, 128, 't', 's̃_c(t)');
    const rTx = (t) => 420 + (t / 4.2) * 304;
    const rEnv = S.el('path', { d: S.curvePath(f, 0, 4.2, 120, rTx, lTy), fill: 'none', stroke: C.muted, 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }, root);
    const instG = S.el('g', {}, root);
    for (let k = 0; k < 5; k++) {
      const a = 0.25 + k * 0.8, b = a + 0.42, mid = (a + b) / 2;
      const y = f(mid);
      const yTop = Math.min(128, lTy(y)), h = Math.abs(lTy(y) - 128);
      S.el('rect', { x: rTx(a), y: yTop, width: rTx(b) - rTx(a), height: h, fill: C.amberSoft, stroke: C.amber, 'stroke-width': 2.0 }, instG);
      S.el('circle', { cx: rTx(mid), cy: lTy(y), r: 3.0, fill: C.amber }, instG);
    }
    const rLbl = S.addText(root, 572, 168, 'ISTANTANEO (Th. 24): tetto PIATTO s(nT_c)·Π', { fill: C.amber, size: 11.2, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g, lEnv, rEnv], 0.05, 0.4);
    S.animReveal(tl, [natG, lLbl], dur * 0.22, 0.45);
    S.animReveal(tl, [instG, rLbl], dur * 0.52, 0.45);
    return tl;
  }

  function svgApertureEq(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const axes = S.addAxes(root, 46, 20, 714, 150, 46, 138, 'f / f_c', 'Modulo norm.');
    const fx = (f) => 46 + (f / 1.15) * 650;
    const fy = (v) => 138 - (v / 1.65) * 108;

    const band = S.el('rect', { x: fx(0), y: 28, width: fx(0.5) - fx(0), height: 110, fill: C.emeraldSoft, opacity: 0.45 }, root);
    const oneLine = S.el('line', { x1: fx(0), y1: fy(1), x2: fx(0.5), y2: fy(1), stroke: C.cyan, 'stroke-width': 1.8, 'stroke-dasharray': '5 3' }, root);
    const sincC = S.el('path', { d: S.curvePath((f) => Math.abs(sinc(f)), 0, 1.15, 180, fx, fy), fill: 'none', stroke: C.amber, 'stroke-width': 2.6 }, root);
    const eqC = S.el('path', { d: S.curvePath((f) => 1 / sinc(f), 0, 0.5, 90, fx, fy), fill: 'none', stroke: C.emerald, 'stroke-width': 2.8, filter: 'url(#vlGlow)' }, root);

    const tEq = S.addText(root, 240, 44, 'H_eq(f) ∝ 1/sinc(fT)', { fill: C.emerald, size: 11.2, mono: true });
    const tProd = S.addText(root, 195, fy(1) - 10, 'prodotto = 1.0 ✓', { fill: C.cyan, size: 10.5, mono: true });
    const tSinc = S.addText(root, 465, 92, 'sinc(fT)  [caso ZOH: 1° zero a f = 1/T]', { fill: C.amber, size: 11, mono: true });
    const tCut = S.addText(root, fx(0.5), 152, '0.5 (f_c/2)', { fill: C.emerald, size: 10, mono: true });
    const foot = S.addText(root, 380, 171, 'Nessun polo in [0, f_c/2] perché 1/T ≥ f_c > f_c/2 (anche per T = T_c: sinc(0.5) = 2/π)!', { fill: C.text, size: 10.8, mono: true });

    S.animReveal(tl, [axes.g, band, tCut], 0.05, 0.4);
    S.animDraw(tl, sincC, 1.0, dur * 0.16); S.animReveal(tl, tSinc, dur * 0.30, 0.35);
    S.animDraw(tl, eqC, 0.9, dur * 0.46); S.animReveal(tl, [tEq, oneLine, tProd], dur * 0.60, 0.4);
    S.animReveal(tl, foot, dur * 0.74, 0.35);
    return tl;
  }

  function svgAliasingPrefilter(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const tri = (x) => { const a = Math.abs(x); return a < 1 ? 1 - a : 0; };

    // Sinistra: SENZA prefiltro
    const lAx = S.addAxes(root, 20, 22, 356, 148, 188, 134, 'f', '|S(f)|');
    const lFx = (f) => 188 + (f / 2.2) * 146;
    const lFy = (v) => 134 - v * 84;
    const lOrig = S.el('path', { d: S.areaPath((f) => tri(f / 1.8), -1.8, 1.8, 140, lFx, lFy, 134), fill: C.cyanSoft, stroke: C.cyan, 'stroke-width': 2.0 }, root);
    const lTailR = S.el('path', { d: S.areaPath((f) => tri(f / 1.8), 1.0, 1.8, 40, lFx, lFy, 134), fill: 'rgba(251,191,36,0.45)', stroke: C.amber, 'stroke-width': 1.2 }, root);
    const lTailL = S.el('path', { d: S.areaPath((f) => tri(f / 1.8), -1.8, -1.0, 40, lFx, lFy, 134), fill: 'rgba(251,191,36,0.45)', stroke: C.amber, 'stroke-width': 1.2 }, root);
    const lAliasR = S.el('path', { d: S.areaPath((f) => tri((f - 2.0) / 1.8), 0.2, 1.0, 40, lFx, lFy, 134), fill: 'rgba(248,113,113,0.58)', stroke: C.coral, 'stroke-width': 1.6 }, root);
    const lAliasL = S.el('path', { d: S.areaPath((f) => tri((f + 2.0) / 1.8), -1.0, -0.2, 40, lFx, lFy, 134), fill: 'rgba(248,113,113,0.58)', stroke: C.coral, 'stroke-width': 1.6 }, root);
    const lLbl = S.addText(root, 188, 168, 'SENZA prefiltro: e = code + aliasing', { fill: C.coral, size: 11.2, mono: true });

    // Destra: CON prefiltro
    const rAx = S.addAxes(root, 404, 22, 740, 148, 572, 134, 'f', '|S(f)|');
    const rFx = (f) => 572 + (f / 2.2) * 146;
    const rOrig = S.el('path', { d: S.areaPath((f) => tri(f / 1.8), -1.0, 1.0, 100, rFx, lFy, 134), fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 2.2 }, root);
    const rTailR = S.el('path', { d: S.areaPath((f) => tri(f / 1.8), 1.0, 1.8, 40, rFx, lFy, 134), fill: 'rgba(251,191,36,0.38)', stroke: C.amber, 'stroke-width': 1.2, 'stroke-dasharray': '3 2' }, root);
    const rTailL = S.el('path', { d: S.areaPath((f) => tri(f / 1.8), -1.8, -1.0, 40, rFx, lFy, 134), fill: 'rgba(251,191,36,0.38)', stroke: C.amber, 'stroke-width': 1.2, 'stroke-dasharray': '3 2' }, root);
    const rLbl = S.addText(root, 572, 168, 'CON prefiltro: ẽ = solo code (e ≥ ẽ ✓)', { fill: C.emerald, size: 11.2, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g], 0.05, 0.35);
    S.animReveal(tl, [lOrig, lTailL, lTailR], dur * 0.14, 0.4);
    S.animPop(tl, [lAliasL, lAliasR], dur * 0.30, 0.4);
    S.animReveal(tl, lLbl, dur * 0.36, 0.35);
    S.animReveal(tl, [rOrig, rTailL, rTailR, rLbl], dur * 0.56, 0.45);
    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
