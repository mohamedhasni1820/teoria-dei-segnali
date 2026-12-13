/* ==========================================================================
   VIDEOLEZIONE CINEMA 16:9 — MODULO 5A (Teoremi 13 & 14 · Formula di Poisson 🔥 6×)
   Funzioni di Prova D · Th. 13 (Derivata) · Th. 14 (Poisson 5/5!) · Supporti Conv.
   Formato 1 Formula per Volta · 6 Capitoli · 18 Slide sincronizzate
   Voce calda e posata da professore (it-IT-DiegoNeural MP3) + SVG GSAP
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    /* ======================================================================
       CAPITOLO 1: DA ZERO — FUNZIONI DI PROVA D, DISTRIBUZIONI & 6 REFUSI
       ====================================================================== */
    {
      id: 'da-zero-distribuzioni',
      shortTitle: 'Da Zero · D e δ',
      topic: 'Funzioni di Prova D & δ(t)',
      title: 'Come sono fatte le funzioni di prova D, la Delta e i 6 refusi PDF',
      beats: [
        {
          eyebrow: 'DA ZERO · FUNZIONI DI PROVA D (ORALE 09/07/2021!)',
          headline: 'Una funzione di prova $\\phi \\in \\mathcal{D}$ è $C^\\infty(\\R)$ e a supporto limitato',
          theme: 'cyan',
          tex: '\\phi \\in \\mathcal{D} \\;\\Longleftrightarrow\\; \\phi \\in C^\\infty(\\R) \\;\\text{ e }\\; \\operatorname{supp}(\\phi)\\text{ limitato} \\qquad \\Big(\\text{es. } e^{\\frac{a^2}{t^2-a^2}}\\,\\Pi\\!\\left(\\frac{t}{2a}\\right)\\Big)',
          takeaway: '💡 Esempio classico di Garbo Eq. 5.1.2: la campana $e^{-1/(1-t^2)}\\Pi(t/2)$ sta in $\\mathcal{D}$; invece la gaussiana $e^{-t^2}$ <strong>NON sta in $\\mathcal{D}$</strong> perché ha supporto illimitato!',
          subtitle: 'Le funzioni di prova φ ∈ D sono infinitamente derivabili e identicamente nulle fuori da un intervallo finito.',
          speak: 'Benvenuto nel Modulo cinque A, dedicato a uno dei teoremi più richiesti di tutto l’esame: la Formula di Poisson, uscita ben sei volte su cinque appelli. Cominciamo dalle basi delle distribuzioni, rispondendo subito alla domanda reale d’orale del nove luglio duemilaventuno: come sono fatte le funzioni di prova? Una funzione di prova fi appartenente allo spazio D deve soddisfare esattamente due requisiti: essere infinitamente derivabile su tutta la retta reale, ed avere supporto limitato, cioè valere identicamente zero fuori da un intervallo finito. Osserva nel grafico sopra la celebre campana liscissima di Garbo, che sta in D, mentre la gaussiana e alla meno t quadro non ci sta perché non si annulla mai.',
          buildSvg: svgBumpAndDelta
        },
        {
          eyebrow: 'DISTRIBUZIONI REGOLARI vs SINGOLARI & DELTA DI DIRAC',
          headline: 'Una distribuzione $T \\in \\mathcal{D}\\prime$ è un funzionale lineare e continuo su $\\mathcal{D}$',
          theme: 'violet',
          tex: '\\inner{T_f}{\\phi} = \\int_{-\\infty}^{+\\infty} f(t)\\,\\phi(t)\\dd t \\;\\;(\\text{NO coniugato!}), \\qquad \\inner{\\delta_{t_0}}{\\phi} = \\phi(t_0), \\qquad \\delta(at-b) = \\frac{1}{|a|}\\delta\\!\\left(t-\\frac{b}{a}\\right)',
          takeaway: '💡 Ricorda: nel pairing $\\inner{T_f}{\\phi}$ non c’è mai il coniugato su $\\phi$! E la Delta $\\delta(t)$ è il limite in $\\mathcal{D}\\prime$ della sequenza regolare $n\\,\\Pi(nt)$ (non in $\\Ltwo$!).',
          subtitle: 'Distribuzione regolare T_f(φ) = ∫ f(t)φ(t) dt (senza coniugato); distribuzione singolare δ(t) con ⟨δ, φ⟩ = φ(0).',
          speak: 'Una distribuzione T è semplicemente una macchina lineare e continua che prende una funzione di prova fi e restituisce un numero, indicato con le parentesi angolari T virgola fi. Se questo numero nasce da un integrale con una funzione localmente sommabile f di t, la distribuzione si dice regolare; attenzione, qui non c’è nessun complesso coniugato su fi. Altrimenti si dice singolare: il caso fondamentale è la Delta di Dirac centrata in t con zero, che campiona il valore fi di t con zero. Ricorda anche la comoda formula di scalatura per gli esercizi: delta di a t meno b è uguale a uno su modulo di a per delta di t meno b su a.'
        },
        {
          eyebrow: 'ATTENZIONE AI 6 REFUSI CRITICI DEI PDF UFFICIALI',
          headline: 'Errori gravissimi di Blocco Teoremi e Garbo da NON ripetere mai all’orale!',
          theme: 'coral',
          tex: '\\frac{1}{T}\\sum_{n=-\\infty}^{+\\infty} e^{j2\\pi n \\frac{t}{T}} = \\sum_{k=-\\infty}^{+\\infty}\\delta(t-kT) \\qquad (\\text{estremi } \\pm\\infty,\\; \\text{NON } -N\\dots N!)',
          takeaway: '💡 In <code>Blocco Teoremi</code> pp. 2–3 mancano $\\lim_{N\\to\\infty}$ e $\\pm\\infty$ nella formula finale di Poisson, usa $f_n$ minuscolo e isola $k$ invece di $t\\prime = t - kT$! Qui tutto è 100% rigoroso.',
          subtitle: 'In Blocco Teoremi p. 3 la Formula di Poisson ha estremi finiti −N, N senza limite: è un errore grave! Deve tendere a ±∞.',
          speak: 'Prima delle dimostrazioni, un controllo prezioso sui refusi dei PDF ufficiali. Nel riassunto Blocco Teoremi a pagina tre, la Formula di Poisson finale è scritta con gli estremi finiti da meno N a più N senza il limite, ma una somma finita di esponenziali è liscissima e non può mai essere un treno di impulsi di Dirac! Inoltre a pagina due usa il pedice f con n minuscolo, dimentica il limite e isola k invece di t primo uguale t meno k T. Anche sul libro di Garbo, all’equazione cinque cinque quattro, viene saltato il cambio d’indice m uguale meno n. Qui vedremo tutti i passaggi esatti.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 2: TEOREMA 13 — DERIVATA DISTRIBUZIONALE & FORMULA DEI SALTI
       ====================================================================== */
    {
      id: 'teorema13-derivata',
      shortTitle: 'Th. 13 · Derivata',
      topic: 'Teorema 13 · Derivata & Salti',
      title: 'Integrazione per parti, derivata k-esima e formula dei salti',
      beats: [
        {
          eyebrow: 'TEOREMA 13 · PASSI 1 E 2 (INTEGRAZIONE PER PARTI PER f ∈ C¹)',
          headline: 'Il termine di bordo $[f(t)\\phi(t)]_{-\\infty}^{+\\infty}$ vale ZERO per il supporto compatto di $\\phi$',
          theme: 'cyan',
          tex: '\\inner{f\\prime}{\\phi} = \\int_{-\\infty}^{+\\infty} f\\prime(t)\\,\\phi(t)\\dd t = \\underbrace{\\Big[f(t)\\,\\phi(t)\\Big]_{-\\infty}^{+\\infty}}_{=\\,0\\text{ (supp. compatto!)}} - \\int_{-\\infty}^{+\\infty} f(t)\\,\\phi\\prime(t)\\dd t = \\inner{f}{-\\phi\\prime}',
          takeaway: '💡 Non è un limite indeterminato: fuori dal supporto compatto $[-M, M]$ di $\\phi \\in \\mathcal{D}$ si ha $\\phi(t) \\equiv 0$, quindi il termine di bordo si annulla <strong>identicamente</strong>!',
          subtitle: 'Per f ∈ C¹, integrando per parti si ottiene ⟨f′, φ⟩ = ⟨f, −φ′⟩ perché φ(t) ≡ 0 fuori da un intervallo finito.',
          speak: 'Veniamo al Teorema tredici, la derivata di una distribuzione. Per una funzione classica f di classe C uno, scriviamo l’integrale di f primo di t per fi di t e integriamo per parti. Il termine ai bordi, f di t per fi di t valutato tra meno infinito e più infinito, è identicamente nullo: poiché fi appartiene allo spazio D, ha supporto compatto e vale esattamente zero fuori da un intervallo finito. Resta dunque meno l’integrale di f per fi primo, ovvero f applicata a meno fi primo.'
        },
        {
          eyebrow: 'TEOREMA 13 · ESTENSIONE PER DEFINIZIONE A OGNI T ∈ D′',
          headline: 'Spostando la derivata su $\\phi \\in C^\\infty$, OGNI distribuzione diventa infinitamente derivabile!',
          theme: 'violet',
          tex: '\\inner{T^{(k)}}{\\phi} \\triangleq (-1)^k\\,\\inner{T}{\\phi^{(k)}} \\quad \\forall\\,\\phi \\in \\mathcal{D} \\;\\Longrightarrow\\; u\\prime(t) = \\delta(t), \\quad \\inner{\\delta^{(k)}}{\\phi} = (-1)^k\\phi^{(k)}(0)',
          takeaway: '💡 Usa sempre le <strong>parentesi tonde</strong> $T^{(k)}, \\phi^{(k)}$ (non $T^k$ come in <code>Teoremi teoria</code> p. 21)! E nota: per $f \\in C^1$ è un <em>teorema</em>, per $T \\in \\mathcal{D}\\prime$ è una <em>definizione</em>!',
          subtitle: 'Definendo ⟨T⁽ᵏ⁾, φ⟩ = (−1)ᵏ ⟨T, φ⁽ᵏ⁾⟩, ogni distribuzione è C∞; in particolare u′(t) = δ(t) e ⟨δ′, φ⟩ = −φ′(0).',
          speak: 'Ecco il colpo di genio della teoria delle distribuzioni: poiché se fi appartiene a D anche meno fi primo appartiene a D, assumiamo questa identità come definizione della derivata per qualsiasi distribuzione T, anche discontinua o singolare. Iterando k volte, la derivata k-esima di T applicata a fi vale meno uno alla k per T applicata alla derivata k-esima di fi. Ricorda di scrivere sempre le parentesi tonde attorno a k per non confonderlo con una potenza. Come conseguenza immediata, la derivata del gradino u di t è esattamente la Delta di Dirac.'
        },
        {
          eyebrow: 'FORMULA DEI SALTI · BASE DEGLI ESERCIZI GRAFICI',
          headline: 'Ogni discontinuità di prima specie $\\sigma_i = g(t_i^+) - g(t_i^-)$ genera un impulso $\\sigma_i\\delta(t - t_i)$',
          theme: 'emerald',
          tex: 'g\\prime(t) = g_1\\prime(t) + \\sum_i \\sigma_i\\,\\delta(t - t_i), \\qquad \\sigma_i \\triangleq g(t_i^+) - g(t_i^-)',
          takeaway: '💡 Occhio al segno del salto: sempre <strong>valore dopo MENO valore prima</strong>! (Se un segnale sale da $-A$ a $0$, il salto è $0 - (-A) = +A$, positivo verso l’alto!)',
          subtitle: 'La derivata distribuzionale di una funzione con salti somma la derivata ordinaria g₁′(t) agli impulsi σᵢ δ(t − tᵢ).',
          speak: 'Scomponendo un segnale a tratti g di t nella sua parte continua g uno di t più un gradino per ogni salto, otteniamo la celebre formula dei salti. La derivata distribuzionale g primo di t è uguale alla derivata ordinaria g uno primo di t nei tratti regolari, più un impulso di Dirac in ogni punto di salto moltiplicato per l’ampiezza del salto sigma con i, uguale al valore subito dopo meno il valore subito prima. Osserva nel grafico sopra come un gradino verso l’alto produce una freccia positiva e un gradino verso il basso una freccia negativa.',
          buildSvg: svgJumpDerivative
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 3: TEOREMA 14 — FORMULA DI POISSON (PASSI 1–4) (🔥 6×!)
       ====================================================================== */
    {
      id: 'poisson-passi1-4',
      shortTitle: 'Th. 14 · Passi 1–4',
      topic: 'Teorema 14 · Poisson (Passi 1–4)',
      title: 'Famiglia f_N(t), spezzamento su [kT,(k+1)T], cambio t′ = t − kT e φ̃_T',
      beats: [
        {
          eyebrow: 'TEOREMA 14 · PASSI 1 E 2 (🔥 CHIESTO 6× SU 5/5 APPELLI!)',
          headline: 'Partiamo dalla somma finita $f_N(t)$ e spezziamo $\\R$ in intervalli di ampiezza $T$',
          theme: 'cyan',
          prevTex: 'f_N(t) \\triangleq \\frac{1}{T}\\sum_{n=-N}^{N} e^{j2\\pi n \\frac{t}{T}} \\qquad (T > 0,\\; \\phi \\in \\mathcal{D})',
          tex: '\\inner{f_N}{\\phi} = \\frac{1}{T}\\sum_{n=-N}^{N} \\int_{-\\infty}^{+\\infty} \\phi(t)\\,e^{j2\\pi n \\frac{t}{T}}\\dd t = \\frac{1}{T}\\sum_{n=-N}^{N}\\sum_{k=-\\infty}^{+\\infty} \\int_{kT}^{(k+1)T} \\phi(t)\\,e^{j2\\pi n \\frac{t}{T}}\\dd t',
          takeaway: '💡 Passo 1: applica $f_N$ (con $N$ MAIUSCOLO!) a $\\phi \\in \\mathcal{D}$ e porta fuori la somma finita su $n$. Passo 2: spezza $(-\\infty, +\\infty)$ nei pezzi $[kT, (k+1)T]$.',
          subtitle: 'Passi 1–2 di Poisson: applichiamo f_N a φ ∈ D e spezziamo l’integrale su ℝ nella somma sugli intervalli [kT, (k+1)T].',
          speak: 'Entriamo ora nella dimostrazione ufficiale del Teorema quattordici, la Formula di Poisson, chiesta sei volte su cinque appelli. Passo uno: definiamo la distribuzione regolare f con pedice N maiuscolo di t, uguale a uno su T per la somma da meno N a più N di e alla j due pi greco n t su T, e la applichiamo a una generica funzione di prova fi appartenente a D, portando fuori la somma finita su n. Passo due: spezziamo l’integrale su tutta la retta reale nella somma su tutti gli interi k degli integrali sugli intervalli lunghi T, da k T a k più uno per T.'
        },
        {
          eyebrow: 'TEOREMA 14 · PASSO 3 (CAMBIO DI VARIABILE t′ = t − kT)',
          headline: 'Gli estremi diventano $[0, T]$ e il termine periodico $e^{j2\\pi nk}$ vale esattamente $1$!',
          theme: 'amber',
          prevTex: 't\\prime = t - kT \\;\\Longleftrightarrow\\; t = t\\prime + kT, \\quad \\dd t = \\dd t\\prime, \\quad e^{j2\\pi n \\frac{t\\prime + kT}{T}} = e^{j2\\pi n \\frac{t\\prime}{T}}\\underbrace{e^{j2\\pi nk}}_{=\\,1}',
          tex: '\\inner{f_N}{\\phi} = \\frac{1}{T}\\sum_{n=-N}^{N}\\sum_{k=-\\infty}^{+\\infty} \\int_{0}^{T} \\phi(t\\prime + kT)\\,e^{j2\\pi n \\frac{t\\prime}{T}}\\dd t\\prime',
          takeaway: '💡 Ecco la correzione a <code>Blocco Teoremi</code>: si isola <strong>$t\\prime = t - kT$</strong> (NON $k$!), così $t=kT \\Rightarrow t\\prime=0$ e $t=(k+1)T \\Rightarrow t\\prime=T$, mentre $e^{j2\\pi nk} = 1$ sparisce!',
          subtitle: 'Passo 3: con t′ = t − kT, ogni integrale si riporta su [0, T] e il fattore exp(j2πnk) = 1 si semplifica.',
          speak: 'Passo tre, pulitissimo: eseguiamo il cambio di variabile t primo uguale a t meno k T, cioè t uguale t primo più k T e de t uguale de t primo. Quando t vale k T, t primo vale zero; quando t vale k più uno per T, t primo vale T. Inoltre l’esponenziale diventa e alla j due pi greco n t primo su T moltiplicato per e alla j due pi greco n k, che vale esattamente uno perché n e k sono interi. Tutti gli integrali ora condividono gli stessi estremi da zero a T.'
        },
        {
          eyebrow: 'TEOREMA 14 · PASSO 4 (SCAMBIO & RIPETIZIONE PERIODICA φ̃_T)',
          headline: 'Su $[0, T]$ solo FINITI termini sono non nulli: scambiamo $\\sum_k$ e $\\int_0^T$ e isoliamo $\\tilde{\\phi}_T(t)$!',
          theme: 'violet',
          tex: '\\tilde{\\phi}_T(t) \\triangleq \\sum_{k=-\\infty}^{+\\infty} \\phi(t + kT) \\;\\Longrightarrow\\; \\inner{f_N}{\\phi} = \\frac{1}{T}\\sum_{n=-N}^{N} \\int_{0}^{T} \\tilde{\\phi}_T(t)\\,e^{j2\\pi n \\frac{t}{T}}\\dd t',
          takeaway: '💡 <strong>Giustificazione da 30L all’orale:</strong> lo scambio tra $\\sum_k$ e $\\int_0^T$ è lecito senza problemi perché $\\phi \\in \\mathcal{D}$ ha <strong>supporto compatto</strong>, quindi su $[0, T]$ la somma su $k$ è FINITA!',
          subtitle: 'Passo 4: per il supporto compatto di φ possiamo scambiare ∑_k e ∫₀ᵀ, rinominare t′ → t e definire la periodica φ̃_T(t).',
          speak: 'Passo quattro: adesso portiamo la somma su k dentro l’integrale da zero a T e rinominiamo per comodità la variabile muta t primo di nuovo in t. Perché questo scambio tra somma infinita e integrale è perfettamente rigoroso? Perché fi appartiene allo spazio D e ha supporto limitato: quindi, per t compreso tra zero e T, soltanto un numero finito di termini fi di t più k T è diverso da zero! Chiamiamo questa somma fi tilde con pedice T di t, la ripetizione periodica di periodo T della nostra funzione di prova.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 4: TEOREMA 14 — FORMULA DI POISSON (PASSI 5–7 & CHIUSURA)
       ====================================================================== */
    {
      id: 'poisson-passi5-7',
      shortTitle: 'Th. 14 · Passi 5–7',
      topic: 'Teorema 14 · Chiusura Poisson',
      title: 'Serie di Fourier di φ̃_T ∈ C∞, cambio m = −n e limite N → ∞ in D′',
      beats: [
        {
          eyebrow: 'TEOREMA 14 · PASSO 5 (SERIE DI FOURIER DI φ̃_T ∈ C∞)',
          headline: 'Poiché $\\tilde{\\phi}_T \\in C^\\infty(\\R)$ è periodica senza salti, la sua Serie converge puntualmente in $t = 0$!',
          theme: 'cyan',
          tex: '\\tilde{\\phi}_T(t) = \\sum_{m=-\\infty}^{+\\infty} \\tilde{S}_{T_m}\\,e^{j2\\pi m \\frac{t}{T}} \\;\\xrightarrow{\\;t = 0\\;}\\; \\tilde{\\phi}_T(0) = \\sum_{m=-\\infty}^{+\\infty} \\tilde{S}_{T_m} = \\sum_{k=-\\infty}^{+\\infty} \\phi(kT)',
          takeaway: '💡 Ecco perché serviva $\\phi \\in C^\\infty(\\R)$: una generica funzione di $\\Ltwo$ non garantisce convergenza puntuale in $t = 0$, mentre $\\tilde{\\phi}_T \\in C^\\infty$ sì!',
          subtitle: 'Passo 5: φ̃_T è periodica e C∞, quindi la sua serie di Fourier converge puntualmente in t = 0 al valore φ̃_T(0) = Σ φ(kT).',
          speak: 'Passo cinque: la ripetizione periodica fi tilde con pedice T è una funzione periodica di periodo T ed è infinitamente derivabile senza alcuna discontinuità, perché è localmente una somma finita di funzioni C infinito. Perciò la sua Serie di Fourier in forma esponenziale converge puntualmente in ogni punto, e in particolare in t uguale a zero: la somma di tutti i coefficienti S tilde con pedice T m è uguale esattamente a fi tilde in zero, cioè alla somma finita dei campioni fi di k T.'
        },
        {
          eyebrow: 'TEOREMA 14 · PASSO 6 (CAMBIO D’INDICE SIMMETRICO m = −n)',
          headline: 'Sostituendo $m = -n$ nella somma simmetrica da $-N$ a $+N$ riconosciamo i coefficienti $\\tilde{S}_{T_m}$!',
          theme: 'amber',
          prevTex: '\\inner{f_N}{\\phi} = \\sum_{n=-N}^{N} \\frac{1}{T}\\int_{0}^{T} \\tilde{\\phi}_T(t)\\,e^{\\mathbf{+}j2\\pi n \\frac{t}{T}}\\dd t \\qquad (\\text{poniamo } m = -n!)',
          tex: '\\inner{f_N}{\\phi} = \\sum_{m=-N}^{N} \\underbrace{\\frac{1}{T}\\int_{0}^{T} \\tilde{\\phi}_T(t)\\,e^{\\mathbf{-}j2\\pi m \\frac{t}{T}}\\dd t}_{=\\,\\tilde{S}_{T_m}} = \\sum_{m=-N}^{N} \\tilde{S}_{T_m}',
          takeaway: '💡 Passaggio esplicito (saltato in Garbo Eq. 5.5.4!): senza $m = -n$ l’esponenziale col $+$ darebbe $\\tilde{S}_{T,-n}$, ma siccome la somma è simmetrica su $[-N, N]$ il risultato è la somma parziale $\\sum_{m=-N}^{N}\\tilde{S}_{T_m}$!',
          subtitle: 'Passo 6: cambiando indice m = −n, l’esponente + diventa − e l’integrale diventa il coefficiente di Fourier S̃_{T,m}.',
          speak: 'Passo sei, un dettaglio che ti farà brillare all’orale: nella formula del passo quattro l’esponenziale dentro l’integrale aveva il segno più, mentre nei coefficienti di Fourier serve il segno meno. Siccome però la sommatoria va simmetricamente da meno N a più N, ci basta cambiare indice ponendo m uguale a meno n: gli estremi restano meno N e più N, all’esponente compare il segno meno, e l’integrale diventa esattamente il coefficiente S tilde T m. Dunque f con pedice N applicata a fi vale proprio la somma parziale da meno N a più N dei coefficienti di Fourier.'
        },
        {
          eyebrow: 'TEOREMA 14 · PASSO 7 (LIMITE N → ∞ IN D′ & FORMULA DI POISSON!)',
          headline: 'Al limite $N \\to \\infty$ otteniamo $\\sum \\phi(kT) = \\inner{\\sum \\delta(t - kT)}{\\phi}$: Formula di Poisson dimostrata!',
          theme: 'emerald',
          prevTex: '\\lim_{N\\to\\infty}\\inner{f_N}{\\phi} = \\lim_{N\\to\\infty}\\sum_{m=-N}^{N}\\tilde{S}_{T_m} = \\tilde{\\phi}_T(0) = \\sum_{k=-\\infty}^{+\\infty}\\phi(kT) = \\inner{\\sum_{k=-\\infty}^{+\\infty}\\delta(t-kT)}{\\phi}',
          tex: '\\frac{1}{T}\\sum_{n=-\\infty}^{+\\infty} e^{j2\\pi n \\frac{t}{T}} = \\sum_{k=-\\infty}^{+\\infty} \\delta(t - kT) \\qquad (\\text{in } \\mathcal{D}\\prime) \\quad \\blacksquare',
          takeaway: '💡 Osserva nel grafico qui sopra il nucleo $f_N(t)$ restringersi in picchi sempre più alti e stretti su $t = kT$ mentre $N$ cresce: è la convergenza in $\\mathcal{D}\\prime$!',
          subtitle: 'Passo 7: passando al limite N → ∞ in D′ si dimostra la Formula di Poisson (1/T) ∑ exp(j2πnt/T) = ∑ δ(t − kT).',
          speak: 'Passo sette, la conclusione. Facciamo tendere N all’infinito: la somma parziale dei coefficienti S tilde converge esattamente a fi tilde in zero, cioè alla somma su k di fi calcolata nei punti k T. Ma quella somma di campioni è proprio il risultato che si ottiene applicando il pettine di impulsi di Dirac alla funzione di prova fi. Poiché l’uguaglianza vale per ogni funzione di prova in D, abbiamo dimostrato nel senso delle distribuzioni la celebre Formula di Poisson: uno su T per la somma su tutti gli interi n di e alla j due pi greco n t su T è uguale alla somma su k di delta di t meno k T.',
          buildSvg: svgPoissonDirichlet
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 5: CONDIZIONI SUI SUPPORTI & APPLICAZIONE PETTINE DI DIRAC
       ====================================================================== */
    {
      id: 'supporti-convoluzione',
      shortTitle: 'Supporti Conv.',
      topic: 'Supporti Convoluzione (Orale 21/01)',
      title: 'Criterio geometrico nel piano (τ, ϑ), i 3 casi sufficienti e spettro del pettine',
      beats: [
        {
          eyebrow: 'SUPPORTO & CRITERIO GEOMETRICO (ORALE 17/09 & 21/01!)',
          headline: 'La convoluzione $U * V$ esiste certamente se $(\\Omega_U \\times \\Omega_V) \\cap \\{a \\le \\tau + \\vartheta \\le b\\}$ è limitata',
          theme: 'violet',
          tex: '\\inner{U * V}{\\phi} = \\inner{U_\\tau}{\\inner{V_\\vartheta}{\\phi(\\tau + \\vartheta)}}, \\qquad (\\Omega_U \\times \\Omega_V) \\cap \\{(\\tau,\\vartheta): a \\le \\tau + \\vartheta \\le b\\}\\text{ limitata}',
          takeaway: '💡 Ricorda anche la definizione di <strong>supporto</strong> (Garbo p. 76): complementare dell’unione degli <em>aperti</em> su cui $T$ si annulla! Se è compatto, $T \\in \\mathcal{E}\\prime$.',
          subtitle: 'In Garbo §5.4 la convoluzione U * V esiste certamente quando Ω_U × Ω_V interseca la striscia obliqua in un insieme limitato.',
          speak: 'Passiamo ora a un’altra domanda reale d’orale del ventuno gennaio duemilaventidue: le condizioni sui supporti di una convoluzione tra distribuzioni. Dalla definizione, U convolto V applicata a fi agisce sulla funzione a due variabili fi di tau più teta. Se fi ha supporto nell’intervallo a virgola b, nel piano tau teta la funzione fi di tau più teta vive dentro la striscia obliqua compresa tra le rette tau più teta uguale a e tau più teta uguale b. La convoluzione esiste certamente se l’intersezione tra il prodotto dei supporti omega U per omega V e questa striscia obliqua è un insieme limitato nel piano.'
        },
        {
          eyebrow: 'I 3 CASI SUFFICIENTI DI GARBO FIG. 5.6 (vs CASO CHE DIVERGE!)',
          headline: '(a) Uno limitato · (b) Entrambi limitati a sinistra · (c) Entrambi limitati a destra',
          theme: 'coral',
          tex: 'u(t)*u(t) = t\\,u(t)\\;\\checkmark \\quad|\\quad u(-t)*u(-t) = (-t)u(-t)\\;\\checkmark \\quad|\\quad u(t)*u(-t) = +\\infty\\;\\text{✗}',
          takeaway: '💡 <strong>Bonus da 30L:</strong> la condizione sui supporti è <strong>SUFFICIENTE ma NON NECESSARIA</strong> — ad esempio $e^{-\\alpha|t|} * e^{-\\alpha|t|}$ ha supporti $\\R\\times\\R$ eppure esiste perché sta in $\\Lone$!',
          subtitle: 'Sinistra: u(t)*u(t) ha intersezione triangolare limitata (ESISTE). Destra: u(t)*u(−t) scappa all’infinito (DIVERGE)!',
          speak: 'Questa condizione geometrica si traduce nei tre casi classici da elencare subito all’orale: primo, almeno una delle due distribuzioni ha supporto limitato; secondo, entrambe hanno supporto limitato a sinistra, come u di t convolto u di t, che vedi a sinistra nel grafico qui sopra con intersezione triangolare verde limitata; terzo, entrambe hanno supporto limitato a destra. Al contrario, se una è limitata a sinistra e l’altra a destra, come u di t convolto u di meno t nel grafico a destra, la striscia scappa all’infinito nel quarto quadrante e la convoluzione diverge. Ricorda infine che è una condizione sufficiente ma non necessaria.',
          buildSvg: svgSupportStrip
        },
        {
          eyebrow: 'APPLICAZIONE REGINA DI POISSON · SPETTRO DEL PETTINE DI DIRAC',
          headline: 'La Trasformata di un pettine di passo $T$ è un pettine in frequenza di passo $1/T$!',
          theme: 'emerald',
          tex: '\\F\\!\\left[\\sum_{k=-\\infty}^{+\\infty} \\delta(t - kT)\\right] = \\sum_{k=-\\infty}^{+\\infty} e^{-j2\\pi k f T} \\;\\stackrel{\\text{Poisson}}{=}\\; \\frac{1}{T}\\sum_{n=-\\infty}^{+\\infty} \\delta\\!\\left(f - \\frac{n}{T}\\right)',
          takeaway: '💡 Combinata con la convoluzione ($x(t) = \\Pi(t/\\tau) * \\sum\\delta(t-kT)$), ricava lo spettro di qualsiasi segnale periodico in 2 righe ed è il motore del <strong>Campionamento (Modulo 7)</strong>!',
          subtitle: 'Con la Formula di Poisson dimostriamo in una riga che la trasformata del pettine di passo T è (1/T) ∑ δ(f − n/T).',
          speak: 'Guarda subito l’applicazione più potente della Formula di Poisson, che ritroverai sia negli esercizi sia nel Modulo sette sul Campionamento: qual è la Trasformata di Fourier di un pettine di impulsi di Dirac di passo T? Trasformando termine a termine otteniamo la somma degli esponenziali e alla meno j due pi greco k f T. Applicando la Formula di Poisson nella variabile f con passo uno su T, scopriamo che la trasformata di un pettine di passo T è ancora un pettine in frequenza, ma con passo uno su T e peso uno su T.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 6: RIEPILOGO ORALE IN 30 SECONDI & ESERCIZI REALI
       ====================================================================== */
    {
      id: 'riepilogo-mod5a',
      shortTitle: 'Riepilogo Orale',
      topic: 'Schema Orale in 30 Secondi',
      title: 'Scaletta completa per l’orale su D, Th. 13, Poisson (6×) e Supporti',
      beats: [
        {
          eyebrow: 'SCHEMA ORALE IN 30 SECONDI · D & TEOREMA 13',
          headline: 'Funzioni di prova $\\mathcal{D}$, integrazione per parti e formula dei salti',
          theme: 'cyan',
          tex: '\\phi \\in \\mathcal{D} \\;(C^\\infty + \\text{comp.}) \\;\\to\\; \\inner{T^{(k)}}{\\phi} = (-1)^k\\inner{T}{\\phi^{(k)}} \\;\\to\\; g\\prime = g_1\\prime + \\sum \\sigma_i\\delta(t-t_i)',
          takeaway: '💡 Specifica sempre: per $f \\in C^1$ è un <em>teorema</em> (termine ai bordi nullo per supporto compatto), per $T \\in \\mathcal{D}\\prime$ diventa <em>definizione</em>, e $g_1\\prime$ è la parte regolare!',
          subtitle: 'φ ∈ D: C∞ a supporto compatto; Th. 13: per parti → definizione di derivata k-esima; salti: σᵢ = g(tᵢ⁺) − g(tᵢ⁻).',
          speak: 'Chiudiamo il Modulo cinque A con la scaletta orale in trenta secondi. Se esce la domanda sulle funzioni di prova D, rispondi subito: funzioni C infinito a supporto limitato, con l’esempio della campana e la precisazione che la gaussiana non sta in D. Per il Teorema tredici, integri per parti con il termine ai bordi identicamente nullo per il supporto compatto, estendi per definizione a ogni distribuzione con le parentesi tonde attorno a k, e ricordi la formula dei salti con sigma uguale valore dopo meno valore prima.'
        },
        {
          eyebrow: 'SCHEMA ORALE IN 30 SECONDI · FORMULA DI POISSON (6×)',
          headline: 'Tutti i 7 passi del Teorema 14 in una sola catena mentale',
          theme: 'emerald',
          tex: 'f_N \\to \\sum_k\\int_{kT}^{(k+1)T} \\xrightarrow{t\\prime=t-kT} \\tilde{\\phi}_T \\in C^\\infty \\xrightarrow{m=-n} \\sum_{-N}^{N}\\tilde{S}_{T_m} \\xrightarrow{N\\to\\infty} \\tilde{\\phi}_T(0) = \\sum_k \\phi(kT) \\;\\blacksquare',
          takeaway: '💡 I 3 dettagli che valgono il 30 e lode: (1) supporto compatto giustifica scambio $\\sum_k$ e $\\int_0^T$; (2) $\\tilde{\\phi}_T \\in C^\\infty$ garantisce convergenza puntuale in $t=0$; (3) cambio simmetrico $m = -n$!',
          subtitle: 'Catena Poisson: f_N → spezza su [kT,(k+1)T] → t′=t−kT → φ̃_T ∈ C∞ → m=−n → lim N→∞ dà Σφ(kT) = ⟨Σδ, φ⟩.',
          speak: 'Per la Formula di Poisson, segui questa catena di sette anelli: parti da f con pedice N maiuscolo, spezzi l’integrale sugli intervalli lunghi T, fai il cambio t primo uguale t meno k T semplificando e alla j due pi greco n k uguale uno, scambi somma su k e integrale grazie al supporto compatto isolando la periodica fi tilde di classe C infinito, sviluppi fi tilde in serie di Fourier che converge puntualmente in zero, cambi indice m uguale meno n riconoscendo i coefficienti S tilde, e al limite per N che tende a infinito in D primo ottieni la somma di fi di k T, cioè il pettine di Dirac.'
        },
        {
          eyebrow: 'METÀ ESAME SUPERATA · LAB LIVE & 6 ESERCIZI UFFICIALI!',
          headline: '15 / 30 Teoremi pronti! Ora usa il Lab e i 6 esercizi (3 domande orali reali!)',
          theme: 'violet',
          tex: '\\text{15 / 30 Teoremi Pronti (50\\%!) } \\quad \\text{Prossimo: Modulo 5B — TF di una Distribuzione (Th. 15 } \\bigstar\\text{ 8}\\times\\text{ · #1!)}',
          takeaway: '💡 Scorri qui sotto: sperimenta Poisson $f_N$ e i Supporti nel Lab Live, svolgi i <strong>6 esercizi reali d’esame</strong> e spunta Th. 13 e Th. 14!',
          subtitle: 'Hai superato metà programma d’esame! Prova il Lab Poisson & Supporti, risolvi i 6 esercizi e spunta Th. 13 e 14.',
          speak: 'Complimenti: con il Modulo cinque A hai raggiunto quindici teoremi su trenta, esattamente metà del percorso d’esame, coprendo uno dei teoremi più chiesti in assoluto. Adesso prova il laboratorio interattivo qui sotto sia nella modalità Formula di Poisson sia nel test geometrico sui supporti, allenati sui sei esercizi ufficiali e spunta i Teoremi tredici e quattordici. Nel prossimo modulo di Fascia S affronteremo la domanda numero uno dell’intero esame: la Trasformata di Fourier di una distribuzione.'
        }
      ]
    }
  ];

  /* ========================================================================
     4 GRAFICI VETTORIALI SVG WIDE (760x185) SINCRONIZZATI CON GSAP
     ======================================================================== */

  function svgBumpAndDelta(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: funzione di prova bump phi(t) ∈ D (supporto compatto [-1, 1])
    const lAx = S.addAxes(root, 24, 24, 344, 152, 184, 134, 't', 'φ(t) ∈ D');
    const lTx = (t) => 184 + (t / 1.8) * 140;
    const lTy = (y) => 134 - y * 86;
    const bump = (t) => (Math.abs(t) >= 1 ? 0 : Math.exp(1 - 1 / (1 - t * t)));
    const bumpD = S.curvePath(bump, -1.6, 1.6, 160, lTx, lTy);
    const bumpArea = S.el('path', { d: `M ${lTx(-1.6)} 134 ${bumpD.replace(/^M/, 'L')} L ${lTx(1.6)} 134 Z`, fill: C.cyanSoft, stroke: 'none' }, root);
    const bumpLine = S.el('path', { d: bumpD, fill: 'none', stroke: C.cyan, 'stroke-width': 2.8, filter: 'url(#vlGlow)' }, root);
    const lLbl = S.addText(root, 184, 170, 'C∞ + supp. [−1, 1] (compatto ✓)', { fill: C.cyan, size: 11.5, mono: true });

    // Destra: approssimazione n Π(nt) → δ(t) in D'
    const rAx = S.addAxes(root, 416, 24, 736, 152, 576, 134, 't', 'n Π(nt)');
    const r1 = S.el('rect', { x: 526, y: 102, width: 100, height: 32, fill: C.amberSoft, stroke: C.amber, 'stroke-width': 2.0 }, root);
    const r2 = S.el('rect', { x: 556, y: 66, width: 40, height: 68, fill: C.violetSoft, stroke: C.violet, 'stroke-width': 2.2 }, root);
    const dArr = S.addArrow(root, 576, 134, 576, 36, 'emerald', { width: 3.2, label: 'δ(t)', ldx: 24, ldy: 10 });
    const rLbl = S.addText(root, 576, 170, 'n → ∞  ⇒  n Π(nt) → δ(t) in D′', { fill: C.emerald, size: 11.5, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g], 0.05, 0.4);
    S.animDraw(tl, bumpLine, 1.1, dur * 0.12);
    S.animReveal(tl, [bumpArea, lLbl], dur * 0.24, 0.45);
    S.animPop(tl, r1, dur * 0.42, 0.4);
    S.animPop(tl, r2, dur * 0.56, 0.4);
    S.animDraw(tl, dArr.line, 0.6, dur * 0.70); S.animReveal(tl, [dArr.g, rLbl], dur * 0.72, 0.4, 0);
    return tl;
  }

  function svgJumpDerivative(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: segnale g(t) con salto +A in -1 e salto -A in +1
    const lAx = S.addAxes(root, 24, 24, 336, 152, 180, 128, 't', 'g(t)');
    const gLine = S.el('path', {
      d: 'M 42 128 L 114 128 L 114 54 L 246 78 L 246 128 L 318 128',
      fill: 'none', stroke: C.cyan, 'stroke-width': 2.8, filter: 'url(#vlGlow)'
    }, root);
    const lLbl = S.addText(root, 180, 170, 'Salti σ₁ > 0 e σ₂ < 0 + tratto regolare', { fill: C.cyan, size: 11, mono: true });

    const arr = S.addArrow(root, 348, 92, 412, 92, 'amber', { width: 3, label: 'd/dt', ldx: -34, ldy: -16 });

    // Destra: derivata g'(t) = g1'(t) + σ1 δ(t-t1) + σ2 δ(t-t2)
    const rAx = S.addAxes(root, 424, 24, 736, 152, 580, 108, 't', 'g′(t)');
    const regPart = S.el('rect', { x: 514, y: 108, width: 132, height: 18, fill: C.violetSoft, stroke: C.violet, 'stroke-width': 2.0 }, root);
    const imp1 = S.addArrow(root, 514, 108, 514, 36, 'emerald', { width: 3.0, label: '+σ₁δ', ldx: -24, ldy: 10 });
    const imp2 = S.addArrow(root, 646, 108, 646, 154, 'coral', { width: 3.0, label: '−|σ₂|δ', ldx: 28, ldy: -10 });
    const rLbl = S.addText(root, 580, 172, 'g′(t) = g₁′(t) + Σ σᵢ δ(t − tᵢ)', { fill: C.emerald, size: 11.5, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g], 0.05, 0.4);
    S.animDraw(tl, gLine, 1.1, dur * 0.14); S.animReveal(tl, lLbl, dur * 0.24, 0.4);
    S.animDraw(tl, arr.line, 0.5, dur * 0.38); S.animReveal(tl, arr.g, dur * 0.38, 0.35, 0);
    S.animPop(tl, regPart, dur * 0.50, 0.4);
    S.animDraw(tl, imp1.line, 0.55, dur * 0.62); S.animReveal(tl, imp1.g, dur * 0.62, 0.3, 0);
    S.animDraw(tl, imp2.line, 0.55, dur * 0.72); S.animReveal(tl, [imp2.g, rLbl], dur * 0.72, 0.4, 0);
    return tl;
  }

  function svgPoissonDirichlet(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const axes = S.addAxes(root, 40, 20, 720, 152, 380, 134, 't', 'f_N(t)');
    const tx = (t) => 380 + (t / 2.4) * 310;
    const ty = (y) => 134 - y * 92;

    const dir = (N) => (t) => {
      const s = Math.sin(Math.PI * t);
      if (Math.abs(s) < 1e-4) return 1.0;
      return Math.sin((2 * N + 1) * Math.PI * t) / ((2 * N + 1) * s);
    };

    const lowN = S.el('path', { d: S.curvePath(dir(2), -2.4, 2.4, 240, tx, ty), fill: 'none', stroke: C.amber, 'stroke-width': 2.2 }, root);
    const highN = S.el('path', { d: S.curvePath(dir(12), -2.4, 2.4, 420, tx, ty), fill: 'none', stroke: C.cyan, 'stroke-width': 2.6, filter: 'url(#vlGlow)' }, root);

    // Pettine limite verde su k = -2, -1, 0, 1, 2
    const combG = S.el('g', {}, root);
    for (const k of [-2, -1, 0, 1, 2]) {
      S.addArrow(combG, tx(k), 134, tx(k), 34, 'emerald', { width: 2.6, label: k === 0 ? '0' : `${k}T`, ldx: 14, ldy: 10 });
    }
    const lbl = S.addText(root, 380, 172, 'N → ∞  ⇒  f_N(t) si concentra in picchi strettissimi = Σ δ(t − kT)!', { fill: C.emerald, size: 11.5, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.4);
    S.animDraw(tl, lowN, 1.0, dur * 0.12);
    tl.to(lowN, { opacity: 0.25, duration: 0.5 }, dur * 0.40);
    S.animDraw(tl, highN, 1.3, dur * 0.42);
    S.animReveal(tl, [combG, lbl], dur * 0.68, 0.55);
    return tl;
  }

  function svgSupportStrip(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // SINISTRA: u(t)*u(t) -> 1° quadrante ∩ striscia = triangolo verde limitato (ESISTE ✓)
    const lBox = S.el('g', {}, root);
    S.el('rect', { x: 42, y: 26, width: 296, height: 126, rx: 10, fill: 'rgba(15,23,42,0.75)', stroke: C.emerald, 'stroke-width': 1.8 }, lBox);
    // Assi (origine in 155, 114)
    S.el('line', { x1: 60, y1: 114, x2: 320, y2: 114, stroke: C.axis, 'stroke-width': 1.3 }, lBox);
    S.el('line', { x1: 155, y1: 36, x2: 155, y2: 144, stroke: C.axis, 'stroke-width': 1.3 }, lBox);
    // 1° quadrante azzurro
    S.el('rect', { x: 155, y: 36, width: 165, height: 78, fill: C.cyanSoft }, lBox);
    // Striscia obliqua 0 <= x+y <= 55 nel 1° quadrante -> triangolo verde compatto!
    const triOk = S.el('polygon', { points: '155,114 218,114 155,51', fill: 'rgba(52,211,153,0.62)', stroke: C.emerald, 'stroke-width': 2.2 }, lBox);
    S.el('line', { x1: 110, y1: 69, x2: 245, y2: 144, stroke: C.amber, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }, lBox);
    S.el('line', { x1: 140, y1: 36, x2: 248, y2: 144, stroke: C.amber, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }, lBox);
    S.addText(lBox, 190, 170, 'u(t) * u(t): intersezione LIMITATA ✓', { fill: C.emerald, size: 11.5, mono: true });

    // DESTRA: u(t)*u(-t) -> 4° quadrante ∩ striscia = semistriscia rossa verso ∞ (DIVERGE ✗)
    const rBox = S.el('g', {}, root);
    S.el('rect', { x: 422, y: 26, width: 296, height: 126, rx: 10, fill: 'rgba(15,23,42,0.75)', stroke: C.coral, 'stroke-width': 1.8 }, rBox);
    // Assi (origine in 535, 66)
    S.el('line', { x1: 440, y1: 66, x2: 700, y2: 66, stroke: C.axis, 'stroke-width': 1.3 }, rBox);
    S.el('line', { x1: 535, y1: 36, x2: 535, y2: 144, stroke: C.axis, 'stroke-width': 1.3 }, rBox);
    // 4° quadrante azzurro
    S.el('rect', { x: 535, y: 66, width: 165, height: 78, fill: C.cyanSoft }, rBox);
    // Intersezione rossa illimitata lungo la diagonale del 4° quadrante
    const stripBad = S.el('polygon', { points: '535,66 565,66 643,144 613,144', fill: 'rgba(248,113,113,0.58)', stroke: C.coral, 'stroke-width': 2.2 }, rBox);
    S.addText(rBox, 668, 132, '→ ∞ !', { fill: C.coral, size: 13, mono: true, weight: 800 });
    S.addText(rBox, 570, 170, 'u(t) * u(−t): scappa a ∞ (DIVERGE ✗)', { fill: C.coral, size: 11.5, mono: true });

    S.animPop(tl, lBox, dur * 0.14, 0.5);
    S.animPop(tl, triOk, dur * 0.30, 0.45);
    S.animPop(tl, rBox, dur * 0.50, 0.5);
    S.animPop(tl, stripBad, dur * 0.66, 0.45);
    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
