/* ==========================================================================
   VIDEOLEZIONE CINEMA 16:9 — MODULO 5B (Teoremi 15 & 16 · DOMANDA #1 🔥 8×!)
   Spazio S · Th. 15 (TF Distrib. 8×!) · Th. 16 (E'→C∞) · sgn, u, Primitiva
   Formato 1 Formula per Volta · 7 Capitoli · 21 Slide sincronizzate
   Voce calda e posata da professore (it-IT-DiegoNeural MP3) + SVG GSAP
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    /* ======================================================================
       CAPITOLO 1: DA ZERO — PERCHÉ D NON BASTA & SPAZIO S (3 SLIDE)
       ====================================================================== */
    {
      id: 'spazio-s-temperate',
      shortTitle: 'Spazio S',
      topic: 'Funzioni Temperate S (Orale 25/06)',
      title: 'Perché D non basta, lo spazio S di Schwartz e i 6 refusi PDF',
      beats: [
        {
          eyebrow: 'DA ZERO · PERCHÉ LO SPAZIO D NON BASTA PER LA TRASFORMATA?',
          headline: 'Una funzione di prova $\\phi \\in \\mathcal{D}$ ha trasformata $\\Phi \\notin \\mathcal{D}$: $\\mathcal{D}$ non è chiuso!',
          theme: 'coral',
          tex: '\\phi \\in \\mathcal{D}\\;(\\text{supporto limitato}) \\;\\Longrightarrow\\; \\Phi = \\F[\\phi] \\;\\text{ha banda ILLIMITATA} \\;\\Longrightarrow\\; \\Phi \\notin \\mathcal{D}',
          takeaway: '💡 Un segnale non nullo non può avere contemporaneamente durata limitata e banda limitata: quindi non possiamo definire $\\inner{\\F[T]}{\\phi} = \\inner{T}{\\Phi}$ su $\\mathcal{D}$!',
          subtitle: 'Poiché D non è chiuso rispetto alla Trasformata di Fourier, serve uno spazio di funzioni di prova leggermente più ampio: S.',
          speak: 'Benvenuto nel Modulo cinque B, il cuore dell’esame orale di Teoria dei Segnali. Il Teorema quindici che stiamo per studiare è letteralmente la domanda numero uno del professor Garbo, uscita otto volte su cinque appelli, spesso due volte nello stesso giorno. Partiamo dal problema di base: vorremmo definire la Trasformata di Fourier di una distribuzione spostando la trasformata sulla funzione di prova, proprio come abbiamo fatto per la derivata. Ma nello spazio D nasce un ostacolo: se fi ha supporto compatto, la sua trasformata Fi grande ha supporto illimitato, quindi esce fuori da D. Lo spazio D non è chiuso rispetto alla trasformata.'
        },
        {
          eyebrow: 'SPAZIO S DELLE FUNZIONI TEMPERATE (ORALE 25/06 · GARBO TEO. 5.1)',
          headline: 'In $\\mathcal{S}$ tutte le derivate decrescono più velocemente di ogni potenza $|t|^{-k}$',
          theme: 'cyan',
          tex: '\\phi \\in \\mathcal{S} \\;\\Longleftrightarrow\\; \\phi \\in C^\\infty(\\R)\\;\\text{ e }\\; \\lim_{|t|\\to\\infty}\\left|t^k\\,\\phi^{(p)}(t)\\right| = 0 \\quad \\forall\\,k,p \\in \\N_0',
          takeaway: '💡 <strong>Teorema 5.1 (Garbo):</strong> $\\phi \\in \\mathcal{S} \\iff \\F[\\phi] \\in \\mathcal{S}$! E ricorda l’inversione nei duali: $\\mathcal{D} \\subsetneq \\mathcal{S} \\subsetneq \\mathcal{E} \\implies \\mathcal{E}\\prime \\subsetneq \\mathcal{S}\\prime \\subsetneq \\mathcal{D}\\prime$!',
          subtitle: 'Lo spazio S è chiuso sotto la Trasformata di Fourier: e^(−t²) ∈ S \\ D, mentre e^(+t²) ∈ D′ \\ S′ (non temperata!).',
          speak: 'La soluzione geniale di Schwartz è lo spazio S delle funzioni temperate, o a decrescenza rapida, chieste anche all’orale del venticinque giugno. Sono le funzioni C infinito tali che, moltiplicate per qualsiasi potenza t alla k, loro e tutte le loro derivate tendono a zero all’infinito. Per il Teorema cinque punto uno di Garbo, lo spazio S è chiuso rispetto alla Trasformata di Fourier. Guarda lo schema sopra: gli spazi di prova si allargano da D ad S ad E, e di conseguenza gli spazi delle distribuzioni si stringono in senso opposto, da E primo ad S primo a D primo. La gaussiana e alla meno t quadro è l’esempio principe di funzione in S ma non in D.',
          buildSvg: svgSpaceHierarchy
        },
        {
          eyebrow: 'ATTENZIONE AI 6 REFUSI CRITICI DEI PDF UFFICIALI',
          headline: 'Errori gravissimi dei formulari e degli appunti da NON ripetere mai!',
          theme: 'amber',
          tex: 'S(f) = \\frac{s(+\\infty)\\;\\mathbf{+}\\;s(-\\infty)}{2}\\,\\delta(f) + S_D(f)\\,\\Pf\\!\\left(\\frac{1}{j2\\pi f}\\right) \\qquad (\\text{segno } \\mathbf{+},\\; \\text{NON } -\\text{!})',
          takeaway: '💡 In <code>Teoremi teoria</code> p. 59 mettono il <strong>meno</strong> (per $s=1$ farebbe $0$!), p. 26 stampa $\\C^\\infty$ invece di $C^\\infty$, Comitini mette $\\pi$ invece di $\\frac{1}{2}$, e Garbo Es. 5.4 ha un fattore 2 di troppo!',
          subtitle: 'Correggiamo 6 sviste critiche: il segno + nella formula della primitiva, C∞ nel Th. 16 e il fattore 1/2 (non π) in frequenza f.',
          speak: 'Prima delle dimostrazioni, segnaliamo subito i refusi più pericolosi nei PDF ufficiali. Nel formulario a pagina cinquantanove di Teoremi teoria c’è un segno meno nella formula della primitiva al posto del segno più, che per il segnale costante uno darebbe zero invece di delta di f! Inoltre a pagina ventisei il Teorema sedici stampa C complesso alla infinito invece di C infinito e dimentica di iterare la derivata all’ordine n; negli appunti di Comitini compare pi greco invece di un mezzo; e in Blocco Teoremi c’è un’implicazione falsa sulle funzioni localmente sommabili. Qui impari tutto nella versione cento per cento corretta.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 2: TEOREMA 15 — TRASFORMATA DI UNA DISTRIBUZIONE (8× · #1!)
       ====================================================================== */
    {
      id: 'teorema15-tf-distrib',
      shortTitle: 'Th. 15 (#1 · 8× 🔥)',
      topic: 'Teorema 15 · Domanda #1 (8×!)',
      title: 'Dimostrazione completa in 5 passi di ⟨F[T], φ_f⟩ = ⟨T, Φ_t⟩',
      beats: [
        {
          eyebrow: 'TEOREMA 15 · PASSI 1 E 2 (CASO REGOLARE & SCAMBIO INTEGRALI)',
          headline: 'Partiamo da $X(f) = \\F[x(t)]$ regolare, sostituiamo $X(f)$ e scambiamo gli integrali',
          theme: 'cyan',
          prevTex: '\\inner{X(f)}{\\phi_f} = \\int_{-\\infty}^{+\\infty} X(f)\\,\\phi(f)\\dd f, \\qquad X(f) = \\int_{-\\infty}^{+\\infty} x(t)\\,e^{-j2\\pi f t}\\dd t',
          tex: '\\inner{\\F[x(t)]}{\\phi_f} = \\int_{-\\infty}^{+\\infty} \\phi(f)\\left(\\int_{-\\infty}^{+\\infty} x(t)\\,e^{-j2\\pi f t}\\dd t\\right)\\dd f = \\int_{-\\infty}^{+\\infty} x(t)\\left(\\int_{-\\infty}^{+\\infty} \\phi(f)\\,e^{-j2\\pi f t}\\dd f\\right)\\dd t',
          takeaway: '💡 Passi 1–2: per un segnale $x(t) \\in \\Lone$, sostituiamo la definizione di $X(f)$ e applichiamo Fubini per isolare l’integrale in $\\dd f$!',
          subtitle: 'Passi 1–2 del Teorema 15: scriviamo ⟨X(f), φ_f⟩, inseriamo l’integrale di Fourier di x(t) e scambiamo d t con d f.',
          speak: 'Ecco la dimostrazione ufficiale del Teorema quindici, la più chiesta di tutto il corso, in cinque passi limpidi. Passo uno: prendiamo un segnale classico x di t in L uno, la cui trasformata X grande di f genera una distribuzione regolare applicata a una funzione di prova fi di f. Passo due: sostituiamo X grande di f con il suo integrale di Fourier in de t, e scambiamo l’ordine di integrazione con Fubini, portando x di t fuori dall’integrale interno in de f.'
        },
        {
          eyebrow: 'TEOREMA 15 · PASSO 3 (GUARDA LA STRUTTURA, NON I NOMI!)',
          headline: 'L’integrale interno con esponente $-j2\\pi f t$ è la Trasformata DIRETTA $\\Phi(t) = \\F[\\phi_f]$!',
          theme: 'amber',
          tex: '\\Phi(t) \\triangleq \\int_{-\\infty}^{+\\infty} \\phi(f)\\,e^{\\mathbf{-}j2\\pi f t}\\dd f = \\F[\\phi_f] \\;\\Longrightarrow\\; \\inner{\\F[x(t)]}{\\phi_f} = \\int_{-\\infty}^{+\\infty} x(t)\\,\\Phi(t)\\dd t = \\inner{x(t)}{\\Phi_t}',
          takeaway: '💡 Trucco d’oro all’orale: NON farti ingannare dal fatto che la variabile risultante si chiama $t$! Poiché l’esponente ha il <strong>meno</strong>, $\\Phi(t)$ è la trasformata <strong>diretta</strong> di $\\phi_f$!',
          subtitle: 'Passo 3: l’integrale interno in df ha esponente −j2πft, quindi è proprio la trasformata diretta Φ(t) = F[φ_f].',
          speak: 'Passo tre, il punto che incanta sempre il professore se lo spieghi bene: guarda la parentesi interna in de f nel diagramma sopra. La variabile di integrazione è f e la variabile libera è t, ma l’esponente ha il segno meno, meno j due pi greco f t. Quindi, guardando la struttura dell’integrale e non il nome delle lettere, quella parentesi è esattamente la Trasformata di Fourier diretta della funzione di prova fi, valutata in t, che chiamiamo Fi grande di t. Otteniamo così l’identità fondamentale: F di x applicata a fi di f è uguale ad x applicata a Fi grande di t.',
          buildSvg: svgSwappedVariables
        },
        {
          eyebrow: 'TEOREMA 15 · PASSI 4 E 5 (PASSAGGIO A S′ & ANTITRASFORMATA)',
          headline: 'Assunto $\\mathcal{S}$ come spazio di prova, estendiamo per definizione a ogni $T \\in \\mathcal{S}\\prime$!',
          theme: 'emerald',
          tex: '\\inner{\\F[T]}{\\phi_f} \\triangleq \\inner{T}{\\Phi_t}, \\qquad \\inner{\\F^{-1}[T]}{\\phi_t} \\triangleq \\inner{T}{\\F^{-1}[\\phi_t]} \\qquad \\forall\\,T \\in \\mathcal{S}\\prime,\\; \\forall\\,\\phi \\in \\mathcal{S} \\quad \\blacksquare',
          takeaway: '💡 Frase perfetta da dire all’orale: <em>"$\\F[T]$ opera sulla funzione di prova $\\phi_f \\in \\mathcal{S}$ come $T$ opererebbe sulla trasformata $\\Phi_t$ di $\\phi_f$!"</em> E subito verifica $\\F^{-1}[\\F[T]] = T$!',
          subtitle: 'Passi 4–5: su S la chiusura F(S) = S rende ben posta la definizione ⟨F[T], φ_f⟩ = ⟨T, Φ_t⟩ per ogni distribuzione temperata T ∈ S′.',
          speak: 'Passi quattro e cinque per concludere in modo impeccabile. Qui spieghi perché D non funziona, perché fi in D produce una Fi grande fuori da D, e introduci lo spazio S delle funzioni temperate chiuso per il Teorema cinque punto uno. A questo punto assumiamo l’equazione del passo tre come definizione della Trasformata di Fourier di qualsiasi distribuzione temperata T in S primo, anche singolare: F di T opera su fi di f esattamente come T opera sulla trasformata Fi grande di t. E per completezza da trenta e lode aggiungi la formula duale dell’antitrasformata.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 3: APPLICAZIONI DIRETTE DEL TEOREMA 15 (3 SLIDE)
       ====================================================================== */
    {
      id: 'trasformate-classiche',
      shortTitle: 'Coppie in S′',
      topic: 'Trasformate Notevoli dal Th. 15',
      title: 'Ricavare F[δ(t−t₀)], F[1], F[δ⁽ᵏ⁾] e F[cos] direttamente dal Teorema 15',
      beats: [
        {
          eyebrow: 'USO DIRETTO DEL TEOREMA 15 · δ(t − t₀) E COSTANTE 1',
          headline: 'In 2 righe rigorose: $\\F[\\delta(t - t_0)] = e^{-j2\\pi f t_0}$ e $\\F[1] = \\delta(f)$!',
          theme: 'cyan',
          tex: '\\inner{\\F[\\delta_{t_0}]}{\\phi_f} = \\Phi(t_0) = \\int \\phi(f)e^{-j2\\pi f t_0}\\dd f, \\qquad \\inner{\\F[1]}{\\phi_f} = \\int \\Phi(t)\\dd t = \\F^{-1}[\\Phi](0) = \\phi(0)',
          takeaway: '💡 Per $\\F[1] = \\delta(f)$ usa il trucco pulito di valutare l’antitrasformata $\\int \\Phi(t)e^{+j2\\pi f t}\\dd t$ in $f = 0$ (correggendo il segno $-$ in Garbo Eq. 5.8.1)!',
          subtitle: 'Dal Teorema 15 discendono subito F[δ(t − t₀)] = exp(−j2πft₀), F[δ(t)] = 1 e F[1] = δ(f).',
          speak: 'Vediamo quanto diventa elegante calcolare le trasformate fondamentali applicando direttamente il Teorema quindici. Per delta di t meno t con zero, F di delta applicata a fi vale delta applicata a Fi grande, cioè Fi grande in t con zero, che per definizione è l’integrale di fi di f per e alla meno j due pi greco f t con zero: dunque la trasformata è proprio e alla meno j due pi greco f t con zero. Per la costante uno, invece, otteniamo l’integrale su t di Fi grande di t, che è l’antitrasformata di Fi grande valutata in f uguale a zero, ovvero fi di zero, cioè delta di f.'
        },
        {
          eyebrow: 'DERIVATE DELLA DELTA & ESPONENZIALI COMPLESSI',
          headline: '$\\F[\\delta^{(k)}(t)] = (j2\\pi f)^k$ e $\\F[e^{j2\\pi f_0 t}] = \\delta(f - f_0)$',
          theme: 'violet',
          tex: '\\inner{\\F[\\delta^{(k)}]}{\\phi_f} = (-1)^k\\Phi^{(k)}(0) = \\int (j2\\pi f)^k\\phi(f)\\dd f, \\qquad \\inner{\\F[e^{j2\\pi f_0 t}]}{\\phi_f} = \\F^{-1}[\\Phi](f_0) = \\phi(f_0)',
          takeaway: '💡 In $\\Phi^{(k)}(0)$ scendono $k$ fattori $(-j2\\pi f)$ che si moltiplicano con $(-1)^k$ eliminando il meno: resta esattamente $(+j2\\pi f)^k$!',
          subtitle: 'Dalla definizione del Teorema 15 si ricavano immediatamente F[δ⁽ᵏ⁾(t)] = (j2πf)ᵏ e F[exp(j2πf₀t)] = δ(f − f₀).',
          speak: 'Allo stesso modo, per la derivata k-esima della Delta abbiamo meno uno alla k per la derivata k-esima di Fi grande in zero. Derivando k volte l’esponenziale e alla meno j due pi greco f t rispetto a t scende meno j due pi greco f alla k; moltiplicato per meno uno alla k il segno meno sparisce, dando più j due pi greco f alla k. E per l’esponenziale complesso e alla j due pi greco f con zero t, l’integrale di e alla più j due pi greco f con zero t per Fi grande di t è proprio l’antitrasformata di Fi grande in f con zero, cioè fi di f con zero, ossia delta di f meno f con zero.'
        },
        {
          eyebrow: 'COSENO, SENO & RIEPILOGO COPPIE DISTRIBUZIONALI',
          headline: 'Con Eulero otteniamo subito le righe spettrali di $\\cos(2\\pi f_0 t)$ e $\\sin(2\\pi f_0 t)$',
          theme: 'emerald',
          tex: '\\F[\\cos(2\\pi f_0 t)] = \\frac{1}{2}\\big[\\delta(f - f_0) + \\delta(f + f_0)\\big], \\qquad \\F[\\sin(2\\pi f_0 t)] = \\frac{1}{2j}\\big[\\delta(f - f_0) - \\delta(f + f_0)\\big]',
          takeaway: '💡 Queste 6 coppie ($\\delta$, $1$, $\\delta^{(k)}$, $e^{j2\\pi f_0 t}$, $\\cos$, $\\sin$) ti aprono metà degli esercizi di modulazione, segnali periodici e campionamento!',
          subtitle: 'Per linearità dalle formule di Eulero, coseno e seno si trasformano in coppie di impulsi di Dirac in ±f₀.',
          speak: 'Applicando la linearità alle formule di Eulero, il coseno di due pi greco f con zero t si trasforma nella semisomma di due impulsi in più f con zero e meno f con zero, mentre il seno si trasforma nella differenza divisa per due j. Tienile sempre pronte a memoria insieme a delta, uno ed esponenziale.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 4: TEOREMA 16 — DISTRIBUZIONE A SUPPORTO LIMITATO E' (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema16-supporto',
      shortTitle: 'Th. 16 · Supp. Lim.',
      topic: 'Teorema 16 · Supporto Limitato E′',
      title: 'T ∈ E′ ⇒ F[T](f) = ⟨T_t, e^(−j2πft)⟩ è una funzione C∞(ℝ)!',
      beats: [
        {
          eyebrow: 'TEOREMA 16 · FORMULA DIRETTA IN E′ (ORALE 17/09/2021)',
          headline: 'Se $T \\in \\mathcal{E}\\prime$ ha supporto limitato, $\\F[T](f)$ è una funzione ordinaria valutata su $e^{-j2\\pi f t}$!',
          theme: 'cyan',
          tex: 'T \\in \\mathcal{E}\\prime \\;\\Longrightarrow\\; \\F[T](f) = \\inner{T_t}{e^{-j2\\pi f t}}, \\qquad \\F^{-1}[T](t) = \\inner{T_f}{e^{+j2\\pi f t}}',
          takeaway: '💡 Perché funziona anche se $e^{-j2\\pi f t}$ NON decade all’infinito? Perché $e^{-j2\\pi f t} \\in \\mathcal{E} = C^\\infty(\\R)$, e su una distribuzione a <strong>supporto limitato</strong> $T \\in \\mathcal{E}\\prime$ basta $C^\\infty$!',
          subtitle: 'Per T ∈ E′ (supporto limitato), il pairing ⟨T_t, exp(−j2πft)⟩ è ben definito e fornisce direttamente la funzione F[T](f).',
          speak: 'Passiamo al Teorema sedici, chiesto all’orale del diciassette settembre duemilaventuno: la Trasformata di Fourier di una distribuzione T a supporto limitato, cioè appartenente a E primo. Siccome il supporto di T è racchiuso in un intervallo finito, non abbiamo bisogno che la funzione di prova decada all’infinito: basta che sia di classe C infinito. Ma per ogni frequenza f fissata, l’esponenziale e alla meno j due pi greco f t è proprio C infinito! Quindi F di T è una funzione ordinaria di f, data direttamente dall’azione di T su e alla meno j due pi greco f t.'
        },
        {
          eyebrow: 'TEOREMA 16 · DIMOSTRAZIONE COL RAPPORTO INCREMENTALE Δf → 0',
          headline: 'Per linearità e continuità di $T \\in \\mathcal{E}\\prime$ portiamo $\\lim_{\\Delta f \\to 0}$ dentro $\\inner{T_t}{\\cdot}$!',
          theme: 'violet',
          prevTex: '\\frac{\\F[T](f+\\Delta f) - \\F[T](f)}{\\Delta f} = \\inner{T_t}{\\frac{e^{-j2\\pi(f+\\Delta f)t} - e^{-j2\\pi f t}}{\\Delta f}}',
          tex: '\\frac{\\dd}{\\dd f}\\F[T](f) = \\inner{T_t}{\\lim_{\\Delta f \\to 0}\\frac{e^{-j2\\pi(f+\\Delta f)t} - e^{-j2\\pi f t}}{\\Delta f}} = \\inner{T_t}{-j2\\pi t\\,e^{-j2\\pi f t}}',
          takeaway: '💡 Poiché $-j2\\pi t\\,e^{-j2\\pi f t} \\in \\mathcal{E}$, il limite esiste finito per ogni $f \\in \\R$: quindi $\\F[T](f)$ è derivabile (e continua)!',
          subtitle: 'Sfruttando linearità e continuità di T ∈ E′, portiamo il limite Δf → 0 dentro il pairing e deriviamo l’esponenziale.',
          speak: 'Dimostriamo ora che questa funzione è infinitamente derivabile. Costruiamo il rapporto incrementale rispetto alla frequenza f: grazie alla linearità di T riuniamo la differenza in un unico pairing. Poi passiamo al limite per delta f che tende a zero: grazie alla continuità di T sullo spazio E, possiamo portare il limite dentro le parentesi angolari, ottenendo T applicata alla derivata dell’esponenziale rispetto ad f, cioè meno j due pi greco t per e alla meno j due pi greco f t. Poiché questa funzione sta ancora in E, la derivata prima esiste finita ovunque.'
        },
        {
          eyebrow: 'TEOREMA 16 · ITERAZIONE ALL’ORDINE n ⇒ F[T] ∈ C∞(ℝ)!',
          headline: 'Iterando $n$ volte con $(-j2\\pi t)^n e^{-j2\\pi f t} \\in \\mathcal{E}$, proviamo che $\\F[T] \\in C^\\infty(\\R)$!',
          theme: 'emerald',
          tex: '\\frac{\\dd^n}{\\dd f^n}\\F[T](f) = \\inner{T_t}{(-j2\\pi t)^n\\,e^{-j2\\pi f t}} \\quad \\forall\\,n \\in \\N \\;\\Longrightarrow\\; \\F[T] \\in C^\\infty(\\R) \\quad \\blacksquare',
          takeaway: '💡 Questo passaggio finale (omesso in <code>Teoremi teoria</code> p. 26, che stampa anche $\\C^\\infty$ invece di $C^\\infty$!) chiude davvero la tesi: <strong>supporto compatto nel tempo $\\implies$ spettro liscissimo $C^\\infty$ (zero $\\delta$, zero poli)!</strong>',
          subtitle: 'Iterando all’ordine n si conclude che F[T] ∈ C∞(ℝ): una distribuzione a supporto limitato ha sempre spettro liscissimo.',
          speak: 'Non fermarti alla derivata prima come fa Teoremi teoria a pagina ventisei! Aggiungi la frase conclusiva del libro di Garbo: iterando lo stesso identico procedimento n volte, poiché meno j due pi greco t alla n per e alla meno j due pi greco f t appartiene ancora a E per ogni n, tutte le derivate di qualsiasi ordine esistono finite su tutto R. Dunque F di T appartiene a C infinito di R: come vedi nel grafico sopra, una distribuzione a supporto compatto ha sempre uno spettro liscissimo, senza mai impulsi né poli.',
          buildSvg: svgSupportSmooth
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 5: F[sgn(t)] E F[u(t)] (DOMANDE ORALI REALI 17/09/2021!)
       ====================================================================== */
    {
      id: 'sgn-e-gradino',
      shortTitle: 'F[sgn] & F[u]',
      topic: 'Trasformate sgn & u (Orale 17/09)',
      title: 'Dimostrazione rigorosa di F[sgn(t)] e F[u(t)] + controllo u′ = δ',
      beats: [
        {
          eyebrow: 'DOMANDA ORALE REALE (17/09/2021) · TRASFORMATA DI sgn(t)',
          headline: 'Da $\\sgn\\prime(t) = 2\\delta(t)$ troviamo $S(f) = \\Pf\\!\\left(\\frac{1}{j\\pi f}\\right) + C\\delta(f)$, ma $C = 0$ per disparità!',
          theme: 'violet',
          prevTex: '\\sgn\\prime(t) = 2\\delta(t) \\;\\Longrightarrow\\; j2\\pi f\\,S(f) = 2 \\;\\Longrightarrow\\; S(f) = \\Pf\\!\\left(\\frac{1}{j\\pi f}\\right) + C\\,\\delta(f)',
          tex: '\\sgn(-t) = -\\sgn(t) \\;\\Longrightarrow\\; S(-f) = -S(f) \\;\\Longrightarrow\\; C = 0 \\;\\Longrightarrow\\; \\F[\\sgn(t)] = \\Pf\\!\\left(\\frac{1}{j\\pi f}\\right)',
          takeaway: '💡 Perché all’orale NON devi dimenticare $+C\\delta(f)$? Perché $f\\cdot\\delta(f) = 0$! Dimostrare che $C = 0$ usando la disparità (o Garbo §5.8 con Riemann-Lebesgue) vale 30L!',
          subtitle: 'Dividendo j2πf S(f) = 2 nasce la costante arbitraria C δ(f), che si annulla perché sgn(t) è dispari mentre δ(f) è pari.',
          speak: 'Veniamo a due domande reali dell’appello del diciassette settembre duemilaventuno: la trasformata della funzione segno e quella del gradino unitario. Per la funzione segno, la derivata distribuzionale è due delta di t, quindi j due pi greco f per S di f fa due. Attenzione al dettaglio da trenta e lode: dividendo per j due pi greco f nel senso delle distribuzioni compare sempre una costante arbitraria C per delta di f, perché f per delta di f vale zero. Come eliminiamo C? Poiché la funzione segno è reale e dispari, anche il suo spettro deve essere dispari; ma delta di f è pari, quindi necessariamente C vale zero, e resta la pseudofunzione uno su j pi greco f.'
        },
        {
          eyebrow: 'DOMANDA ORALE REALE (17/09/2021) · TRASFORMATA DEL GRADINO u(t)',
          headline: 'Scrivendo $u(t) = \\frac{1}{2} + \\frac{1}{2}\\sgn(t)$ troviamo l’impulso $\\frac{1}{2}\\delta(f)$ più il polo!',
          theme: 'emerald',
          tex: 'u(t) = \\frac{1}{2} + \\frac{1}{2}\\sgn(t) \\;\\Longrightarrow\\; \\F[u(t)] = \\frac{1}{2}\\delta(f) + \\Pf\\!\\left(\\frac{1}{j2\\pi f}\\right)',
          takeaway: '💡 Guarda il grafico sopra: il termine $\\frac{1}{2}\\delta(f)$ rappresenta proprio il <strong>valore medio (componente continua)</strong> del gradino unitario, che vale $0$ a sinistra e $1$ a destra!',
          subtitle: 'Scomponendo u(t) = 1/2 + (1/2) sgn(t) otteniamo subito F[u(t)] = (1/2) δ(f) + Pf(1/(j2πf)).',
          speak: 'Adesso la trasformata del gradino unitario u di t diventa immediata in una sola riga: scriviamo u di t uguale a un mezzo più un mezzo per segno di t. Trasformando per linearità e ricordando che la trasformata di uno è delta di f, otteniamo un mezzo delta di f più la pseudofunzione uno su j due pi greco f. Osserva nel grafico sopra il significato fisico cristallino: quel mezzo impulso in f uguale a zero rappresenta esattamente il valore medio del gradino tra meno infinito e più infinito.',
          buildSvg: svgSgnAndStep
        },
        {
          eyebrow: 'VERIFICA IMMEDIATA CON u′(t) = δ(t)',
          headline: 'Moltiplicando $\\F[u(t)]$ per $j2\\pi f$, l’impulso si annulla e torna $1 = \\F[\\delta(t)]$!',
          theme: 'cyan',
          tex: '\\F[u\\prime(t)] = j2\\pi f\\left[\\frac{1}{2}\\delta(f) + \\Pf\\!\\left(\\frac{1}{j2\\pi f}\\right)\\right] = \\underbrace{j\\pi f\\,\\delta(f)}_{=\\,0} + 1 = 1 = \\F[\\delta(t)] \\quad \\checkmark',
          takeaway: '💡 Ecco perché la derivata perde la componente continua: moltiplicare per $f$ cancella qualunque impulso $C\\delta(f)$ in $f = 0$! E ora vediamo come recuperarlo nella Primitiva!',
          subtitle: 'Controllo di coerenza: j2πf U(f) = 0 + 1 = F[δ(t)], mostrando come la derivata cancelli il termine δ(f).',
          speak: 'Facciamo subito un controllo lampo: moltiplichiamo la trasformata del gradino per j due pi greco f per calcolare la trasformata della sua derivata. Il termine con la delta si azzera perché f per delta di f fa zero, mentre il secondo termine si semplifica esattamente in uno, che è proprio la trasformata della Delta di Dirac. Tutto torna alla perfezione.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 6: TRASFORMATA DELLA PRIMITIVA (GARBO EQ. 5.9.9+) & TH. 18
       ====================================================================== */
    {
      id: 'primitiva-e-th18',
      shortTitle: 'Primitiva (5.9.9)',
      topic: 'Primitiva (Orale 12/11) & Th. 18',
      title: 'Da s(t) = (s′ * u)(t) + s(−∞) alla formula regina Garbo Eq. 5.9.12',
      beats: [
        {
          eyebrow: 'BOX RAPIDO · TEOREMA 18 (FORMULA OPERATIVA PER LA PRIMITIVA)',
          headline: 'Se $U \\in \\mathcal{S}\\prime$ e $V \\in \\mathcal{E}\\prime$, la convoluzione in tempo diventa prodotto in frequenza',
          theme: 'violet',
          tex: 'U \\in \\mathcal{S}\\prime,\\; V \\in \\mathcal{E}\\prime \\;(\\text{o } v \\in \\mathcal{S}) \\;\\Longrightarrow\\; \\F[U * V] = \\F[U]\\cdot\\F[V]',
          takeaway: '💡 Il Teorema 18 non è mai uscito come dimostrazione nei 5 appelli (0×), ma ci serve subito come ponte per dimostrare la Trasformata della Primitiva (chiesta il 12/11)!',
          subtitle: 'Formula operativa del Teorema 18: per U temperata e V a supporto limitato vale F[U * V] = F[U] · F[V].',
          speak: 'Prima di dimostrare la Trasformata della primitiva chiesta all’orale del dodici novembre duemilaventuno, fissiamo la formula operativa del Teorema diciotto: se U è una distribuzione temperata e V ha supporto limitato, oppure appartiene a S, allora la trasformata della convoluzione U convolto V è il prodotto delle trasformate F di U per F di V.'
        },
        {
          eyebrow: 'DOMANDA ORALE (12/11/2021) · GARBO EQS. 5.9.9–5.9.11',
          headline: 'Scriviamo $s(t) = (s\\prime * u)(t) + s(-\\infty)$ e applichiamo Th. 18, $\\F[u]$ e Th. 16!',
          theme: 'cyan',
          prevTex: 's(t) = \\int_{-\\infty}^{t} s\\prime(\\tau)\\dd\\tau + s(-\\infty) = (s\\prime * u)(t) + s(-\\infty) \\qquad (s\\prime \\in \\mathcal{E}\\prime)',
          tex: 'S(f) = S_D(f)\\left[\\frac{1}{2}\\delta(f) + \\Pf\\!\\left(\\frac{1}{j2\\pi f}\\right)\\right] + s(-\\infty)\\delta(f) = \\left[\\frac{1}{2}S_D(0) + s(-\\infty)\\right]\\delta(f) + S_D(f)\\Pf\\!\\left(\\frac{1}{j2\\pi f}\\right)',
          takeaway: '💡 Perché possiamo scrivere $S_D(f)\\delta(f) = S_D(0)\\delta(f)$? Perché $s\\prime \\in \\mathcal{E}\\prime \\implies S_D(f) \\in C^\\infty(\\R)$ per il <strong>Teorema 16</strong> (quindi è continua in $f = 0$)!',
          subtitle: 'Eqs. 5.9.9–5.9.11: da s = s′ * u + s(−∞), trasformando e usando S_D(f)δ(f) = S_D(0)δ(f) (Th. 16), isoliamo l’impulso in 0.',
          speak: 'Ecco la dimostrazione esatta dal libro di Garbo, equazioni cinque nove nove fino a cinque nove tredici. Passo uno: scriviamo il segnale s di t come integrale da meno infinito a t della sua derivata s primo di tau, più il limite a meno infinito s di meno infinito. Ma integrare fino a t equivale esattamente alla convoluzione tra s primo e il gradino unitario u di t. Passo due: trasformiamo con il Teorema diciotto, moltiplicando la trasformata della derivata S con D di f per la trasformata del gradino, e aggiungendo s di meno infinito per delta di f. Passo tre: poiché s primo ha supporto limitato, per il Teorema sedici S con D di f è continua in zero, quindi S con D di f per delta di f diventa S con D in zero per delta di f.'
        },
        {
          eyebrow: 'GARBO EQS. 5.9.12–5.9.13 · LA FORMULA REGINA (CON IL SEGNO +!)',
          headline: 'Con $S_D(0) = s(+\\infty) - s(-\\infty)$, il peso di $\\delta(f)$ diventa la media $\\frac{s(+\\infty)+s(-\\infty)}{2}$!',
          theme: 'emerald',
          prevTex: 'S_D(0) = \\int_{-\\infty}^{+\\infty} s\\prime(\\tau)\\dd\\tau = s(+\\infty) - s(-\\infty) \\;\\Longrightarrow\\; \\frac{1}{2}S_D(0) + s(-\\infty) = \\frac{s(+\\infty) + s(-\\infty)}{2}',
          tex: 'S(f) = \\frac{s(+\\infty) + s(-\\infty)}{2}\\,\\delta(f) + S_D(f)\\,\\Pf\\!\\left(\\frac{1}{j2\\pi f}\\right) \\quad \\blacksquare',
          takeaway: '💡 Verifica immediata: (1) energia finita $s(\\pm\\infty)=0 \\implies S(f) = \\frac{S_D(f)}{j2\\pi f}$; (2) segnale costante $s(t)=1 \\implies \\frac{1+1}{2}\\delta(f) = \\delta(f)$ ✓ (smentendo il segno $-$ del formulario p. 59!).',
          subtitle: 'Eqs. 5.9.12–5.9.13: S_D(0) = s(+∞) − s(−∞), quindi il peso della delta è la semisomma (s(+∞) + s(−∞))/2!',
          speak: 'Passo quattro, la chiusura: calcoliamo S con D in zero integrando s primo su tutto R, e troviamo esattamente il salto complessivo s di più infinito meno s di meno infinito. Sostituendo nella parentesi quadra, un mezzo s di più infinito meno un mezzo s di meno infinito più s di meno infinito fa esattamente la semisomma: s di più infinito più s di meno infinito, tutto diviso due! Ecco la formula completa dell’equazione cinque nove dodici, illustrata sopra: l’impulso in continua ha peso uguale alla media dei due limiti asintotici, più S con D di f per la pseudofunzione uno su j due pi greco f.',
          buildSvg: svgPrimitiveFormula
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 7: RIEPILOGO ORALE IN 30 SECONDI & ESERCIZI REALI (3 SLIDE)
       ====================================================================== */
    {
      id: 'riepilogo-mod5b',
      shortTitle: 'Riepilogo Orale',
      topic: 'Schema Orale in 30 Secondi',
      title: 'Scaletta perfetta per dominare la Domanda #1 (8×) e tutto il Modulo 5B',
      beats: [
        {
          eyebrow: 'SCHEMA ORALE IN 30 SECONDI · SPAZIO S & TEOREMA 15 (8×!)',
          headline: 'La catena dei 5 passi per prendere 30 sulla domanda più chiesta dell’esame',
          theme: 'cyan',
          tex: '\\int X\\phi \\xrightarrow{\\text{Fubini}} \\int x\\Phi \\;\\to\\; \\mathcal{D}\\text{ non chiuso} \\;\\to\\; \\mathcal{S}\\text{ (Teo. 5.1)} \\;\\to\\; \\inner{\\F[T]}{\\phi_f} = \\inner{T}{\\Phi_t}',
          takeaway: '💡 Non dimenticare mai: (1) $\\Phi(t) = \\F[\\phi_f]$ con esponente $-$; (2) $e^{-t^2} \\in \\mathcal{S}\\setminus\\mathcal{D}$ e $e^{t^2} \\in \\mathcal{D}\\prime\\setminus\\mathcal{S}\\prime$; (3) aggiungi anche $\\F^{-1}[T]$!',
          subtitle: 'Catena Th. 15: ⟨X, φ_f⟩ → Fubini → Φ_t = F[φ_f] → D non chiuso → spazio S (Teo. 5.1) → definizione su S′.',
          speak: 'Chiudiamo il Modulo cinque B con lo schema orale in trenta secondi. Quando esce il Teorema quindici, la domanda numero uno del corso, parti da una distribuzione regolare X di f, sostituisci la trasformata di x di t, scambi gli integrali con Fubini e riconosci la trasformata diretta Fi grande di t con esponente meno. Spieghi perché D non è chiuso rispetto alla trasformata, definisci lo spazio S delle funzioni temperate citando la gaussiana e il Teorema cinque punto uno, ed estendi per definizione F di T su fi di f uguale a T su Fi grande di t per ogni distribuzione temperata in S primo.'
        },
        {
          eyebrow: 'SCHEMA ORALE IN 30 SECONDI · TH. 16, sgn, u & PRIMITIVA',
          headline: 'Supporto limitato $\\mathcal{E}\\prime \\implies C^\\infty$ e la catena della Primitiva (5.9.9)',
          theme: 'emerald',
          tex: 'T \\in \\mathcal{E}\\prime \\xrightarrow{\\Delta f\\to 0,\\; n\\text{ volte}} \\F[T] \\in C^\\infty \\qquad|\\qquad s = s\\prime * u + s(-\\infty) \\implies \\frac{s(+\\infty)+s(-\\infty)}{2}\\delta + S_D\\Pf\\!\\left(\\frac{1}{j2\\pi f}\\right)',
          takeaway: '💡 Per $\\F[\\sgn]$ ricorda $+C\\delta(f)$ annullato per disparità; per $\\F[u]$ usa $\\frac{1}{2} + \\frac{1}{2}\\sgn$; per la Primitiva ricorda il segno <strong>$+$</strong> nella semisomma!',
          subtitle: 'Th. 16: rapporto incrementale Δf → 0 iterato n volte ⇒ C∞; Primitiva: s′ * u + s(−∞) ⇒ semisomma δ(f) + S_D Pf(1/(j2πf)).',
          speak: 'Per il Teorema sedici, scrivi F di T uguale T applicata a e alla meno j due pi greco f t, calcoli il rapporto incrementale portando il limite dentro per continuità di T, e iteri n volte dimostrando che F di T è C infinito. Infine, per segno, gradino e primitiva: per il segno annulli C delta di f tramite disparità; per il gradino sommi un mezzo; e per la primitiva scrivi s uguale s primo convolto u più s di meno infinito fino alla semisomma col segno più.'
        },
        {
          eyebrow: '60% DEL PROGRAMMA COPERTO · LAB & 6 ESERCIZI REALI D’ORALE!',
          headline: '18 / 30 Teoremi pronti! Usa il Lab e svolgi i 6 esercizi (4 domande reali d’orale!)',
          theme: 'violet',
          tex: '\\text{18 / 30 Teoremi Pronti (60\\%!) } \\quad \\text{Prossimo: Modulo 6 — Modulo Passabasso (Th. 21 } \\bigstar\\text{ 3}\\times\\text{) & BIBO (3}\\times\\text{)}',
          takeaway: '💡 Scorri qui sotto: sperimenta lo spazio $\\mathcal{S}$ e la formula della primitiva nel Lab Live, svolgi i <strong>6 esercizi ufficiali</strong> e spunta i Teoremi 15, 16 e 18!',
          subtitle: 'Hai dominato la domanda #1 dell’orale! Ora testa il Lab Spazio S & Primitiva, risolvi i 6 esercizi e spunta Th. 15, 16, 18.',
          speak: 'Ottimo lavoro: hai appena completato il modulo più chiesto dell’intero esame, portandoti a diciotto teoremi su trenta, cioè al sessanta per cento del percorso. Adesso scorri qui sotto, prova il laboratorio interattivo sul decadimento nello spazio S e sulla formula della primitiva, svolgi con calma i sei esercizi tratti dagli appelli ufficiali e spunta i Teoremi quindici, sedici e diciotto. Nel prossimo modulo passeremo al Capitolo sei con il Modulo di un segnale passabasso e la Stabilità BIBO.'
        }
      ]
    }
  ];

  /* ========================================================================
     5 GRAFICI VETTORIALI SVG WIDE (760x185) SINCRONIZZATI CON GSAP
     ======================================================================== */

  function svgSpaceHierarchy(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: Funzioni di prova D ⊂ S ⊂ E (cerchi/rettangoli concentrici)
    const lG = S.el('g', {}, root);
    const eBox = S.el('rect', { x: 26, y: 18, width: 320, height: 138, rx: 16, fill: 'rgba(148,163,184,0.08)', stroke: C.muted, 'stroke-width': 1.8 }, lG);
    S.addText(lG, 186, 34, 'E = C∞(ℝ)   [es. 1/(1+t²), e^(t²)]', { fill: C.muted, size: 11, mono: true });
    const sBox = S.el('rect', { x: 54, y: 48, width: 264, height: 96, rx: 14, fill: C.cyanSoft, stroke: C.cyan, 'stroke-width': 2.2 }, lG);
    S.addText(lG, 186, 65, 'S  (Temperate · F(S) = S!  es. e^(−t²))', { fill: C.cyan, size: 11, mono: true, weight: 800 });
    const dBox = S.el('rect', { x: 92, y: 82, width: 188, height: 50, rx: 12, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 2.2 }, lG);
    S.addText(lG, 186, 108, 'D  (C∞ + compatto)', { fill: C.emerald, size: 11.5, mono: true, weight: 800 });
    S.addText(lG, 186, 172, 'FUNZIONI DI PROVA:  D ⊂ S ⊂ E', { fill: C.cyan, size: 11, mono: true });

    // Freccia centrale dualità
    const arr = S.addArrow(root, 354, 88, 404, 88, 'amber', { width: 2.8, label: 'duali', ldx: -26, ldy: -16 });

    // Destra: Distribuzioni E' ⊂ S' ⊂ D' (ordine invertito!)
    const rG = S.el('g', {}, root);
    const dpBox = S.el('rect', { x: 414, y: 18, width: 320, height: 138, rx: 16, fill: 'rgba(248,113,113,0.08)', stroke: C.coral, 'stroke-width': 1.8 }, rG);
    S.addText(rG, 574, 34, 'D′  (Tutte le distrib. · es. e^(t²))', { fill: C.coral, size: 11, mono: true });
    const spBox = S.el('rect', { x: 442, y: 48, width: 264, height: 96, rx: 14, fill: C.violetSoft, stroke: C.violet, 'stroke-width': 2.2 }, rG);
    S.addText(rG, 574, 65, 'S′  (Temperate · 1, sgn, u, cos, ∑δ)', { fill: C.violet, size: 11, mono: true, weight: 800 });
    const epBox = S.el('rect', { x: 480, y: 82, width: 188, height: 50, rx: 12, fill: C.amberSoft, stroke: C.amber, 'stroke-width': 2.2 }, rG);
    S.addText(rG, 574, 108, 'E′  (Supp. limitato · δ, Π)', { fill: C.amber, size: 11, mono: true, weight: 800 });
    S.addText(rG, 574, 172, 'DISTRIBUZIONI:  E′ ⊂ S′ ⊂ D′', { fill: C.violet, size: 11, mono: true });

    S.animPop(tl, eBox, dur * 0.08, 0.35);
    S.animPop(tl, sBox, dur * 0.18, 0.4);
    S.animPop(tl, dBox, dur * 0.28, 0.4);
    S.animReveal(tl, lG, 0.05, 0.3);
    S.animDraw(tl, arr.line, 0.45, dur * 0.44); S.animReveal(tl, arr.g, dur * 0.44, 0.3, 0);
    S.animReveal(tl, rG, dur * 0.52, 0.3);
    S.animPop(tl, dpBox, dur * 0.54, 0.35);
    S.animPop(tl, spBox, dur * 0.64, 0.4);
    S.animPop(tl, epBox, dur * 0.74, 0.4);
    return tl;
  }

  function svgSwappedVariables(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const b1 = S.el('g', {}, root);
    S.el('rect', { x: 26, y: 28, width: 306, height: 116, rx: 14, fill: C.cyanSoft, stroke: C.cyan, 'stroke-width': 2.2 }, b1);
    S.addText(b1, 179, 54, 'LATO FREQUENZA', { fill: C.cyan, size: 12.5, weight: 800 });
    S.addText(b1, 179, 86, '⟨ F[T] ,  φ_f ⟩', { fill: C.bright, size: 17, mono: true, weight: 800 });
    S.addText(b1, 179, 118, 'F agisce sulla distribuzione T', { fill: C.text, size: 11.5 });

    const eq = S.el('g', {}, root);
    S.el('circle', { cx: 380, cy: 86, r: 24, fill: '#0f172a', stroke: C.amber, 'stroke-width': 2.6 }, eq);
    S.addText(eq, 380, 93, '=', { fill: C.amber, size: 24, weight: 800 });
    S.addText(eq, 380, 128, 'FUBINI', { fill: C.amber, size: 9.5, mono: true, weight: 700 });

    const b2 = S.el('g', {}, root);
    S.el('rect', { x: 428, y: 28, width: 306, height: 116, rx: 14, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 2.2 }, b2);
    S.addText(b2, 581, 54, 'LATO TEMPO', { fill: C.emerald, size: 12.5, weight: 800 });
    S.addText(b2, 581, 86, '⟨ T ,  Φ_t = F[φ_f] ⟩', { fill: C.bright, size: 16, mono: true, weight: 800 });
    S.addText(b2, 581, 118, 'Φ(t) = ∫ φ(f) exp(−j2πft) df  (segno −!)', { fill: C.amber, size: 11, mono: true });

    const foot = S.addText(root, 380, 170, 'Regola d’oro: guarda la STRUTTURA dell’integrale (esponente −j2πft), NON i nomi t e f!', { fill: C.amber, size: 11.5, mono: true });

    S.animPop(tl, b1, dur * 0.12, 0.5);
    S.animPop(tl, eq, dur * 0.36, 0.45);
    S.animPop(tl, b2, dur * 0.52, 0.5);
    S.animReveal(tl, foot, dur * 0.72, 0.45);
    return tl;
  }

  function svgSupportSmooth(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: T ∈ E' (supporto compatto: dipolo δ(t+1) - δ(t-1) + rettangolo)
    const lAx = S.addAxes(root, 24, 24, 326, 152, 175, 120, 't', 'T ∈ E′');
    const compBand = S.el('rect', { x: 115, y: 38, width: 120, height: 108, fill: C.amberSoft, stroke: C.amber, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, root);
    const impL = S.addArrow(root, 115, 120, 115, 48, 'cyan', { width: 3, label: '+δ', ldx: -18, ldy: 8 });
    const impR = S.addArrow(root, 235, 120, 235, 148, 'coral', { width: 3, label: '−δ', ldx: 18, ldy: -6 });
    const lLbl = S.addText(root, 175, 170, 'Supporto compatto [−T, +T]', { fill: C.amber, size: 11.5, mono: true });

    const arr = S.addArrow(root, 338, 92, 422, 92, 'emerald', { width: 3, label: 'Th. 16', ldx: -38, ldy: -16 });

    // Destra: F[T](f) = 2j sin(2πfT) ∈ C∞(ℝ) (liscissima ovunque!)
    const rAx = S.addAxes(root, 434, 24, 736, 152, 585, 92, 'f', 'F[T](f)');
    const rTx = (f) => 585 + (f / 2.2) * 136;
    const rTy = (y) => 92 - y * 48;
    const sinLine = S.el('path', {
      d: S.curvePath((f) => Math.sin(Math.PI * f), -2.2, 2.2, 180, rTx, rTy),
      fill: 'none', stroke: C.emerald, 'stroke-width': 3.0, filter: 'url(#vlGlow)'
    }, root);
    const rLbl = S.addText(root, 585, 170, 'F[T](f) ∈ C∞(ℝ)  (zero δ, zero poli!)', { fill: C.emerald, size: 11.5, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g], 0.05, 0.4);
    S.animPop(tl, compBand, dur * 0.14, 0.4);
    S.animDraw(tl, impL.line, 0.45, dur * 0.24); S.animReveal(tl, impL.g, dur * 0.24, 0.25, 0);
    S.animDraw(tl, impR.line, 0.45, dur * 0.30); S.animReveal(tl, [impR.g, lLbl], dur * 0.30, 0.3, 0);
    S.animDraw(tl, arr.line, 0.55, dur * 0.44); S.animReveal(tl, arr.g, dur * 0.44, 0.3, 0);
    S.animDraw(tl, sinLine, 1.3, dur * 0.56); S.animReveal(tl, rLbl, dur * 0.72, 0.45);
    return tl;
  }

  function svgSgnAndStep(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: u(t) = 1/2 + 1/2 sgn(t)
    const lAx = S.addAxes(root, 24, 24, 326, 152, 175, 128, 't', 'u(t)');
    const stepL = S.el('path', { d: 'M 42 128 L 175 128 L 175 56 L 308 56', fill: 'none', stroke: C.cyan, 'stroke-width': 2.8, filter: 'url(#vlGlow)' }, root);
    const midLine = S.el('line', { x1: 42, y1: 92, x2: 308, y2: 92, stroke: C.emerald, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }, root);
    const lLbl = S.addText(root, 175, 170, 'u(t) = ½ (media!) + ½ sgn(t)', { fill: C.cyan, size: 11.5, mono: true });

    const arr = S.addArrow(root, 338, 92, 422, 92, 'amber', { width: 3, label: 'F', ldx: -42, ldy: -16 });

    // Destra: (1/2) δ(f) + Pf(1/(j2πf))
    const rAx = S.addAxes(root, 434, 24, 736, 152, 585, 102, 'f', 'U(f)');
    const rTx = (f) => 585 + (f / 2.2) * 134;
    const rTy = (y) => 102 - y * 44;
    const hypL = S.el('path', { d: S.curvePath((f) => -0.22 / f, -2.2, -0.20, 80, rTx, rTy), fill: 'none', stroke: C.amber, 'stroke-width': 2.2 }, root);
    const hypR = S.el('path', { d: S.curvePath((f) => -0.22 / f, 0.20, 2.2, 80, rTx, rTy), fill: 'none', stroke: C.amber, 'stroke-width': 2.2 }, root);
    const impDC = S.addArrow(root, 585, 102, 585, 34, 'emerald', { width: 3.4, label: '½ δ(f)', ldx: 28, ldy: 10 });
    const rLbl = S.addText(root, 585, 170, '½ δ(f) + Pf(1/(j2πf))', { fill: C.emerald, size: 11.5, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g], 0.05, 0.4);
    S.animDraw(tl, stepL, 1.0, dur * 0.14); S.animReveal(tl, [midLine, lLbl], dur * 0.26, 0.4);
    S.animDraw(tl, arr.line, 0.55, dur * 0.40); S.animReveal(tl, arr.g, dur * 0.40, 0.3, 0);
    S.animDraw(tl, hypL, 0.7, dur * 0.52); S.animDraw(tl, hypR, 0.7, dur * 0.56);
    S.animDraw(tl, impDC.line, 0.65, dur * 0.68); S.animReveal(tl, [impDC.g, rLbl], dur * 0.70, 0.45, 0);
    return tl;
  }

  function svgPrimitiveFormula(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Schema visivo dei 2 addendi della formula regina Garbo Eq. (5.9.12)
    const b1 = S.el('g', {}, root);
    S.el('rect', { x: 24, y: 22, width: 326, height: 128, rx: 14, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 2.2 }, b1);
    S.addText(b1, 187, 48, '1. IMPULSO IN CONTINUA (f = 0)', { fill: C.emerald, size: 12, weight: 800 });
    S.addText(b1, 187, 84, '( s(+∞) + s(−∞) ) / 2 · δ(f)', { fill: C.bright, size: 14.5, mono: true, weight: 800 });
    S.addText(b1, 187, 118, 'Media dei limiti asintotici (SEGNO + !)', { fill: C.amber, size: 11.5, mono: true });

    const plus = S.el('g', {}, root);
    S.el('circle', { cx: 380, cy: 86, r: 20, fill: '#0f172a', stroke: C.amber, 'stroke-width': 2.2 }, plus);
    S.addText(plus, 380, 92, '+', { fill: C.amber, size: 22, weight: 800 });

    const b2 = S.el('g', {}, root);
    S.el('rect', { x: 410, y: 22, width: 326, height: 128, rx: 14, fill: C.violetSoft, stroke: C.violet, 'stroke-width': 2.2 }, b2);
    S.addText(b2, 573, 48, '2. PARTE DERIVATA S_D(f) = F[s′(t)]', { fill: C.violet, size: 12, weight: 800 });
    S.addText(b2, 573, 84, 'S_D(f) · Pf( 1 / (j2πf) )', { fill: C.bright, size: 14.5, mono: true, weight: 800 });
    S.addText(b2, 573, 118, 'Se s(±∞) = 0 ⇒ S_D(0) = 0 (no polo!)', { fill: C.cyan, size: 11.5, mono: true });

    const foot = S.addText(root, 380, 170, 'Garbo Eqs. (5.9.9)–(5.9.13): nasce da s(t) = (s′ * u)(t) + s(−∞) con Th. 18 e Th. 16!', { fill: C.text, size: 11.5, mono: true });

    S.animPop(tl, b1, dur * 0.12, 0.5);
    S.animPop(tl, plus, dur * 0.36, 0.4);
    S.animPop(tl, b2, dur * 0.50, 0.5);
    S.animReveal(tl, foot, dur * 0.72, 0.45);
    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
