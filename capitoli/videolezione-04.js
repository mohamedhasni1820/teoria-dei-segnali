/* ==========================================================================
   VIDEOLEZIONE INTERATTIVA — CAPITOLO 04 (Teoria dei Segnali, 9 CFU)
   Teoria delle Distribuzioni e Calcolo Generalizzato
   12 step approfonditi e spiegati da zero (zero abbreviazioni pigre,
   ogni passaggio algebrico e ogni dimostrazione d'orale spiegati con calma):
   - Voce unica italiana più fluida e naturale tramite videolezione-engine.js
   - Barra temporale slide stile YouTube con anteprima e micro-step
   - Comparsa progressiva delle formule KaTeX + 12 lavagne Canvas 2D animate
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. I 12 STEP APPROFONDITI DELLA VIDEOLEZIONE (CAPITOLO 04)
     ------------------------------------------------------------------------ */
  const STEPS = [
    {
      id: 'perche-distribuzioni',
      topic: '4.1 · Motivazione & Prerequisiti di Analisi',
      title: 'Perché servono le Distribuzioni? I 2 Muri della Matematica Classica',
      analogy: 'Non puoi misurare il peso di un fulmine con una bilancia da cucina: serve uno strumento nuovo che misuri l’effetto del segnale su funzioni di prova lisce!',
      canvasTag: 'Gradino u(t) vs Convergenza Uniforme',
      jumpHref: '#sec-spazi-prove',
      jumpLabel: 'Vai agli appunti §4.1 ↓',
      tip: '<strong>Prima regola anti-confusione:</strong> in questo capitolo $\\inner{T}{\\phi}$ <strong>NON</strong> è il prodotto scalare con il coniugato del Capitolo 2, ma la <em>coppia duale</em> (senza asterisco $*$): $\\int_{-\\infty}^{+\\infty} f(t)\\phi(t)\\dd t$!',
      beats: [
        {
          phase: 0,
          label: '1 · Muro 1: come si deriva un interruttore che scatta (il gradino $u(t)$)?',
          text: 'Nel Capitolo 1 abbiamo visto segnali con <strong>salti bruschi</strong>, come il gradino unitario $u(t)$ ($0$ per $t < 0$, $1$ per $t \\ge 0$). Se proviamo a fare la derivata classica $\\frac{\\dd u(t)}{\\dd t}$, otteniamo $0$ per ogni $t \\neq 0$, ma in $t = 0$ c’è un muro verticale con pendenza $+\\infty$! Nessuna funzione ordinaria può valere $0$ ovunque tranne in un solo punto e avere allo stesso tempo area totale uguale a $1$, perché nell’integrale di Lebesgue un singolo punto ha misura zero!',
          speak: 'Benvenuto nella videolezione completa del Capitolo quattro: Teoria delle Distribuzioni e Calcolo Generalizzato! Questo è in assoluto uno dei capitoli più affascinanti e più richiesti all’esame orale, quindi lo affrontiamo con la massima calma, partendo davvero da zero e senza saltare nemmeno un passaggio. Cominciamo dalla domanda fondamentale: perché i matematici e gli ingegneri hanno dovuto inventare le distribuzioni? Perché la matematica classica delle funzioni ordinarie si schianta contro due muri invalicabili! Il primo muro è derivare un salto: immagina di premere un interruttore all’istante zero, ottenendo il gradino u di t. Prima di zero la pendenza è zero, dopo zero la pendenza è ancora zero, ma esattamente in zero c’è un muro verticale a pendenza infinita! Nessuna funzione classica può essere nulla ovunque tranne in un punto e avere contemporaneamente area uno, perché in Lebesgue un singolo punto ha misura zero!',
          formula: {
            tex: 'u(t) = \\begin{cases} 1, & t \\ge 0 \\\\ 0, & t < 0 \\end{cases} \\qquad\\Longrightarrow\\qquad \\frac{\\dd u(t)}{\\dd t} \\;\\text{ non è una funzione ordinaria!}',
            meaning: 'Anche il secondo muro è enorme: segnali a potenza finita come $1$, $\\cos(2\\pi f_0 t)$ e $u(t)$ non stanno in $\\Lone$ né in $\\Ltwo$, quindi l’integrale classico di Fourier non converge!'
          }
        },
        {
          phase: 1,
          label: '2 · L’idea geniale: descrivere un segnale attraverso gli "strumenti di misura" $\\phi(t)$',
          text: 'Un vero strumento fisico (microfono, voltmetro, oscilloscopio) <strong>non misura mai un segnale in un singolo istante puntuale</strong>: misura sempre una media pesata $\\int_{-\\infty}^{+\\infty} s(t)\\,\\phi(t)\\dd t$ su una finestra liscia $\\phi(t)$ chiamata <strong>funzione di prova</strong>. Laurent Schwartz allora ribaltò il punto di vista: invece di definire un oggetto $T$ dicendo quanto vale punto per punto, lo definiamo dicendo <em>quale numero $T(\\phi) = \\inner{T}{\\phi}$ restituisce</em> per ogni funzione di prova $\\phi(t)$!',
          speak: 'Ecco allora l’idea geniale di Laurent Schwartz! In laboratorio nessuno strumento fisico riesce mai a misurare un segnale in un singolo istante privo di spessore: un voltmetro o un microfono fa sempre una media pesata del segnale contro una propria finestra liscia chiamata funzione di prova, phi di t. Allora cambiamo completamente punto di vista: invece di chiederci quanto vale un impulso infinito nel singolo punto zero, definiamo la nostra distribuzione T semplicemente come la regola che, data in ingresso qualsiasi funzione di prova phi di t, ci restituisce un numero chiamato T di phi, scritto anche tra parentesi angolari T virgola phi!',
          formula: {
            tex: 'T : \\phi(t) \\longmapsto T(\\phi) \\equiv \\inner{T}{\\phi} \\in \\C',
            meaning: 'Occhio: qui $\\inner{T}{\\phi}$ è la <em>coppia duale</em>, SENZA coniugato complesso! La variabile $t$ non appare dentro $\\inner{T}{\\phi}$ perché viene integrata via.'
          }
        },
        {
          phase: 2,
          label: '3 · Prerequisito di Analisi (Comitini Lez. 02): Convergenza puntuale vs uniforme',
          text: 'Per definire la continuità delle distribuzioni serve ricordare la differenza tra due convergenze per una successione $\\{f_m(x)\\}_{m=1}^{\\infty}$ con errore $e_m(x) = |f_m(x) - f(x)|$: nella <strong>convergenza puntuale</strong> ($f_m(x) \\to f(x)$) fissi un $x$ alla volta; nella <strong>convergenza uniforme</strong> ($f_m(x) \\rightrightarrows f(x)$) il <em>massimo errore su tutto l’asse</em> $\\sup_x |f_m(x) - f(x)|$ tende a $0$, cioè l’intero grafico entra in un tubicino stretto $\\pm\\varepsilon$ attorno a $f(x)$! Su un intervallo limitato la convergenza uniforme consente di scambiare limite e integrale (e se convergono uniformemente le derivate $f_m\'$, anche limite e derivata!).',
          speak: 'Prima di costruire lo spazio delle funzioni di prova, richiamiamo un concetto di Analisi che Comitini ripassa subito nella Lezione due: la differenza tra convergenza puntuale e convergenza uniforme. Prendi una successione di funzioni f con m di x e misura l’errore rispetto al limite f di x. Se l’errore va a zero fissando un singolo punto x alla volta, hai convergenza puntuale. Se invece è l’errore massimo su tutto l’asse, cioè il sup di modulo di f con m meno f, a scendere a zero, allora hai convergenza uniforme, indicata con la doppia freccia: graficamente tutta la curva entra in un tubicino stretto attorno al limite! Questa distinzione è cruciale perché nella definizione corretta di convergenza tra funzioni di prova serve proprio la convergenza uniforme di tutte le derivate!',
          formula: {
            tex: 'f_m(x) \\rightrightarrows f(x) \\;\\Longleftrightarrow\\; \\lim_{m\\to\\infty} \\sup_{x \\in \\R} \\left|f_m(x) - f(x)\\right| = 0',
            meaning: 'Esempio di Comitini: $f_m(x) = \\frac{mx}{m^2+x^2} \\to 0$ puntualmente ovunque, ma $\\sup_x |f_m(x)| = \\frac{1}{2}$ in $x=\\pm m$, quindi NON converge uniformemente su $\\R$!'
          }
        }
      ],
      draw: drawStep0
    },
    {
      id: 'spazio-d-prove',
      topic: '4.1 · Funzioni di Prova D e Spazio Duale D\'',
      title: 'Lo Spazio $\\mathcal{D} = C_c^\\infty(\\R)$, la Campana $\\phi_a(t)$ e le Distribuzioni $\\mathcal{D}\'$',
      analogy: 'Le funzioni di prova $\\mathcal{D}$ sono guanti di seta morbidissimi (lisci all’infinito) e cortissimi (fuori da un intervallo sono identicamente zero)!',
      canvasTag: 'Funzione campana φₐ(t) ∈ D · supporto [-a, +a]',
      jumpHref: '#sec-spazi-prove',
      jumpLabel: 'Rileggi Definizioni 5.1–5.3 ↓',
      tip: '<strong>Correzione d’orale su Garbo Eq. (5.1.3):</strong> la convergenza $\\phi_k \\to \\phi$ in $\\mathcal{D}$ richiede supporti contenuti in un unico aperto limitato $A$ <strong>E convergenza UNIFORME</strong> $\\phi_k^{(n)} \\rightrightarrows \\phi^{(n)}$ per ogni $n \\in \\N_0$!',
      beats: [
        {
          phase: 0,
          label: '1 · Definizione 5.3: cosa significa stare nello spazio $\\mathcal{D}$ delle funzioni di prova',
          text: 'Una funzione $\\phi: \\R \\to \\C$ (o $\\R$) appartiene allo spazio <strong>$\\mathcal{D} = C_c^\\infty(\\R)$</strong> delle funzioni di prova se soddisfa <strong>due condizioni severissime</strong>: (1) è <strong>infinitamente derivabile</strong> su tutto $\\R$ ($\\phi^{(n)}(t)$ continua per ogni ordine $n \\in \\N_0$); (2) è a <strong>supporto limitato</strong>, cioè la chiusura dell’insieme $\\{t \\in \\R : \\phi(t) \\neq 0\\}$ è contenuta in un intervallo finito $[-M, M]$. Fuori da quel rettangolo, $\\phi(t)$ e TUTTE le sue derivate valgono identicamente $0$!',
          speak: 'Costruiamo adesso lo spazio D maiuscolo delle funzioni di prova, cioè la Definizione cinque punto tre di Garbo, che viene chiesta spesso anche all’orale! Una funzione phi di t entra nello spazio D solo se supera due test severissimi. Primo: deve essere infinitamente derivabile su tutta la retta reale, cioè liscia all’infinito, senza salti e senza spigoli neppure nelle derivate di ordine centesimo. Secondo: deve avere supporto limitato, cioè deve esistere un intervallo finito fuori dal quale phi di t e tutte le sue derivate sono identicamente uguali a zero! Insomma, è una funzione morbidissima e confinata in una scatola finita.',
          formula: {
            tex: '\\mathcal{D} = C_c^\\infty(\\R) = \\Big\\{\\phi \\in C^\\infty(\\R) \\;:\\; \\operatorname{supp}(\\phi) = \\overline{\\{t \\in \\R : \\phi(t) \\neq 0\\}} \\text{ è limitato}\\Big\\}',
            meaning: 'Un rettangolo $\\Pi(t)$ ha supporto limitato ma ha salti ($\\notin \\mathcal{D}$); una gaussiana $e^{-t^2}$ è $C^\\infty$ ma non si annulla mai ($\\notin \\mathcal{D}$)!'
          }
        },
        {
          phase: 1,
          label: '2 · Lo spazio $\\mathcal{D}$ non è vuoto: la celebre campana $\\phi_a(t)$',
          text: 'Esiste davvero una funzione non identicamente nulla che stia in $\\mathcal{D}$? Sì! È la <strong>funzione campana</strong> (bump function) di Garbo Eq. (5.1.2) con supporto $[-a, +a]$, definita a tratti (così evitiamo la divisione per zero nei bordi $t = \\pm a$): per $|t| < a$ vale $\\exp\\!\\left(\\frac{a^2}{t^2 - a^2}\\right)$, e per $|t| \\ge a$ vale $0$. In $t = 0$ raggiunge il picco $e^{-1} \\approx 0.368$; quando $|t|$ si avvicina ad $a$, $t^2 - a^2 \\to 0^-$, l’esponente precipita a $-\\infty$ e la curva si adagia sull’asse così dolcemente che tutte le sue derivate nei bordi $\\pm a$ sono uguali a $0$!',
          speak: 'A questo punto chiunque si chiede: ma esiste davvero una funzione diversa da zero che sia sia infinitamente liscia sia nulla fuori da un intervallo? I polinomi non si spengono mai, i rettangoli hanno i salti, la gaussiana non tocca mai zero! La risposta è sì, ed è la famosa campana phi con a di t disegnata sulla lavagna! Dentro l’intervallo meno a, più a vale esponenziale di a al quadrato diviso t quadro meno a quadro, mentre fuori vale esattamente zero. Quando t si avvicina ai bordi più o meno a, il denominatore tende a zero da sotto, l’esponente crolla a meno infinito e l’esponenziale schiaccia a zero non solo la funzione ma anche tutte le sue derivate di ogni ordine! Così la giuntura sui bordi è perfettamente liscia all’infinito!',
          formula: {
            tex: '\\phi_a(t) = \\begin{cases} \\exp\\!\\left(\\dfrac{a^2}{t^2 - a^2}\\right), & |t| < a \\\\[6pt] 0, & |t| \\ge a \\end{cases} \\qquad \\operatorname{supp}(\\phi_a) = [-a, a], \\quad \\phi_a(0) = \\frac{1}{e}',
            meaning: 'Garbo la scrive con $\\Pi(t/(2a))$, ma scritta a tratti evita la forma indeterminata $a^2/0$ esattamente in $t = \\pm a$!'
          }
        },
        {
          phase: 2,
          label: '3 · Convergenza in $\\mathcal{D}$ e definizione rigorosa di Distribuzione ($\\mathcal{D}\'$)',
          text: 'Una successione $\\{\\phi_k\\}_{k=0}^{\\infty} \\subset \\mathcal{D}$ converge a $\\phi \\in \\mathcal{D}$ se: (1) tutti i supporti $\\operatorname{supp}(\\phi_k)$ stanno dentro un <strong>unico aperto limitato $A$</strong>; (2) per ogni $n \\in \\N_0$, $\\phi_k^{(n)}(t) \\rightrightarrows \\phi^{(n)}(t)$ <strong>uniformemente</strong> su $\\R$. Una <strong>distribuzione $T$</strong> è allora un qualsiasi funzionale $T: \\mathcal{D} \\to \\C$ che sia <strong>lineare</strong> ($T(\\lambda\\phi_1 + \\mu\\phi_2) = \\lambda T(\\phi_1) + \\mu T(\\phi_2)$) e <strong>continuo</strong> ($\\phi_k \\to \\phi$ in $\\mathcal{D} \\implies T(\\phi_k) \\to T(\\phi)$). L’insieme di tutte le distribuzioni si indica con <strong>$\\mathcal{D}\'$</strong> (spazio duale di $\\mathcal{D}$) ed è uno spazio vettoriale complesso!',
          speak: 'Fissiamo infine le ultime due definizioni di questa sezione. Diciamo che una successione di funzioni di prova phi con k converge a phi dentro D se esistono due garanzie: primo, i supporti di tutte le phi con k restano intrappolati dentro un unico intervallo limitato comune, senza scappare all’infinito; secondo, le funzioni e tutte le loro derivate di ogni ordine convergono uniformemente su tutto l’asse reale! Ricordati questa parola, uniformemente, perché sul libro di Garbo è stata saltata per svista ma all’orale fa fare un figurone! A questo punto, cos’è una distribuzione T? Semplicemente un funzionale lineare e continuo dallo spazio D ai numeri complessi! E tutte le distribuzioni messe insieme formano lo spazio vettoriale duale chiamato D primo.',
          formula: {
            tex: 'T \\in \\mathcal{D}\' \\;\\Longleftrightarrow\\; \\begin{cases} T(\\lambda\\phi_1 + \\mu\\phi_2) = \\lambda T(\\phi_1) + \\mu T(\\phi_2) & \\text{(linearità)} \\\\ \\phi_k \\xrightarrow{\\mathcal{D}} \\phi \\;\\Longrightarrow\\; T(\\phi_k) \\to T(\\phi) & \\text{(continuità)} \\end{cases}',
            meaning: '$\\mathcal{D}\'$ è uno spazio vettoriale complesso con $(T_1+T_2)(\\phi) = T_1(\\phi)+T_2(\\phi)$ e $(\\lambda T)(\\phi) = \\lambda T(\\phi)$.'
          }
        }
      ],
      draw: drawStep1
    },
    {
      id: 'regolari-delta-dirac',
      topic: '4.2 · Regolari, Singolari e Delta di Dirac',
      title: 'Distribuzioni Regolari, la Delta di Dirac $\\delta(t)$, Approssimazione e Scalatura',
      analogy: 'La Delta di Dirac è un martello istantaneo di energia concentrata: stringi la base a zero, alzi il picco all’infinito, ma l’area resta sempre esattamente 1!',
      canvasTag: 'n·Π(nt) → δ(t) + Proprietà campionatrice φ(t₀)',
      jumpHref: '#sec-delta-pf',
      jumpLabel: 'Prova il Lab 1 sulla Delta di Dirac ↓',
      tip: '<strong>Fatto da ricordare (Garbo p. 73):</strong> la successione $f_n(t) = n\\,\\Pi(nt)$ <strong>NON è di Cauchy in $\\Ltwo$</strong> ($\\norm{f_{2n} - f_n}_2^2 = n \\to \\infty$), ma converge benissimo a $\\delta(t)$ nel senso delle distribuzioni $\\mathcal{D}\'$!',
      beats: [
        {
          phase: 0,
          label: '1 · Distribuzioni regolari (da funzioni localmente sommabili) vs singolari',
          text: 'Se $f(t)$ è una funzione ordinaria <strong>localmente sommabile</strong> (cioè $\\int_a^b |f(t)|\\dd t < \\infty$ su ogni intervallo limitato $[a, b]$), essa genera automaticamente una distribuzione <strong>regolare</strong> tramite $T_f(\\phi) = \\int_{-\\infty}^{+\\infty} f(t)\\,\\phi(t)\\dd t$. L’integrale converge sempre perché $\\phi \\in \\mathcal{D}$ si annulla fuori da un $[-M, M]$! Esempio regolare: il gradino $u(t)$ dà $\\inner{u}{\\phi} = \\int_0^{+\\infty} \\phi(t)\\dd t$. Tutte le distribuzioni che NON si possono scrivere in forma integrale con una funzione ordinaria $f(t)$ si chiamano <strong>distribuzioni singolari</strong>!',
          speak: 'Adesso dividiamo le distribuzioni in due grandi famiglie: regolari e singolari. Ogni volta che hai una funzione classica f di t localmente sommabile, cioè con area finita su ogni intervallo chiuso e limitato, puoi trasformarla subito in una distribuzione chiamata distribuzione regolare: basta moltiplicarla per phi di t e integrare da meno infinito a più infinito! Siccome phi di t vive in un intervallo finito ed è limitata, l’integrale viene sempre finito, lineare e continuo! Ad esempio il gradino unitario u di t è una distribuzione regolare che integra phi di t solo da zero a più infinito. Tutte le distribuzioni che invece non possono nascere da nessuna funzione ordinaria si chiamano distribuzioni singolari!',
          formula: {
            tex: 'T_f(\\phi) = \\int_{-\\infty}^{+\\infty} f(t)\\,\\phi(t)\\dd t \\quad (\\text{regolare}), \\qquad \\inner{u}{\\phi} = \\int_{0}^{+\\infty} \\phi(t)\\dd t',
            meaning: 'Funzioni che differiscono su un insieme di misura di Lebesgue nulla generano esattamente la <em>stessa</em> distribuzione regolare!'
          }
        },
        {
          phase: 1,
          label: '2 · La Delta di Dirac $\\delta$: definizione, singolarità e proprietà campionatrice',
          text: 'La <strong>Delta di Dirac $\\delta$</strong> è la regina delle distribuzioni singolari: ad ogni $\\phi \\in \\mathcal{D}$ associa semplicemente il valore nell’origine, $\\inner{\\delta}{\\phi} = \\phi(0)$! È banalmente lineare e continua, ma <strong>non può essere regolare</strong>: se esistesse $f(t)$ tale che $\\int f(t)\\phi(t)\\dd t = \\phi(0)$, allora per ogni $\\phi$ nulla attorno a $0$ avremmo $f(t) = 0$ q.o., ma il singolo punto $\\{0\\}$ ha misura zero quindi l’integrale farebbe sempre $0$, assurdo! Traslata in $t_0$ diventa la <strong>proprietà campionatrice</strong>: $\\int_{-\\infty}^{+\\infty} \\delta(t - t_0)\\phi(t)\\dd t = \\phi(t_0)$.',
          speak: 'Ecco la star dell’intero corso: la Delta di Dirac! La sua definizione rigorosa è disarmante nella sua semplicità: delta applicata alla funzione di prova phi restituisce semplicemente il numero phi di zero, cioè il valore della curva nell’origine! È lineare e continua in un secondo, ma è sicuramente singolare: se per assurdo esistesse una funzione f di t capace di fare questo lavoro, dovrebbe valere zero ovunque per t diverso da zero; ma in Lebesgue il solo punto zero ha misura nulla, quindi l’integrale darebbe sempre zero anche quando phi di zero vale uno, contraddizione! Spostando la delta in un istante t con zero otteniamo la celebre proprietà campionatrice: integrare una curva contro delta di t meno t con zero estrae esattamente il campione phi di t con zero!',
          formula: {
            tex: '\\inner{\\delta}{\\phi} = \\phi(0), \\qquad \\int_{-\\infty}^{+\\infty} \\delta(t - t_0)\\,\\phi(t)\\dd t = \\phi(t_0)',
            meaning: 'L’integrale con $\\delta(t - t_0)$ è una notazione simbolica comodissima che significa "pesca il valore di $\\phi(t)$ nel punto $t = t_0$"!'
          }
        },
        {
          phase: 2,
          label: '3 · Approssimazione $\\lim_{n\\to\\infty} n\\,\\Pi(nt) = \\delta(t)$ e regola di scalatura $\\delta(at) = \\frac{1}{|a|}\\delta(t)$',
          text: 'Considera i rettangoli $f_n(t) = n\\,\\Pi(nt)$ (base $\\frac{1}{n}$, altezza $n$, <strong>area sempre $1$</strong>). Per il Teorema della Media Integrale esiste $\\xi_n \\in (-\\frac{1}{2n}, \\frac{1}{2n})$ tale che $T_n(\\phi) = n\\int_{-1/(2n)}^{1/(2n)} \\phi(t)\\dd t = \\phi(\\xi_n) \\xrightarrow{n\\to\\infty} \\phi(0) = \\delta(\\phi)$! Ecco perché rappresentiamo $\\delta(t)$ come una freccia verticale di area $1$! Infine, negli esercizi usa sempre la <strong>regola di scalatura</strong> (ottenuta col cambio $u = a t$, ricordando che se $a < 0$ gli estremi si invertono cambiando segno!): $\\delta(a t) = \\frac{1}{|a|}\\delta(t)$, da cui $\\delta(-t) = \\delta(t)$ (è pari!) e $\\delta(a t - b) = \\frac{1}{|a|}\\delta(t - b/a)$!',
          speak: 'Perché disegniamo la delta come una freccia verticale alta uno? Guarda l’animazione sulla lavagna! Prendi un rettangolo n per Pi greco di n t: largo uno su n e alto n, quindi la sua area è sempre esattamente uno! Se lo integri contro phi di t, per il teorema della media integrale esce phi di csi con n, con csi con n intrappolato tra meno uno su due n e più uno su due n. Quando n cresce all’infinito, il rettangolo si trasforma in uno spillo e csi con n viene schiacciato su zero, quindi l’integrale converge esattamente a phi di zero! E mi raccomando, non dimenticare la proprietà di scalatura negli esercizi: delta di a per t è uguale a uno su modulo di a per delta di t! Quel modulo esce fuori perché se a è negativo il cambio di variabile inverte gli estremi dell’integrale cambiando il segno! Come bonus scopriamo subito che delta di meno t è uguale a delta di t, quindi la delta è una distribuzione pari!',
          formula: {
            tex: '\\lim_{n\\to\\infty} n\\,\\Pi(nt) = \\delta(t), \\qquad \\delta(a t - b) = \\frac{1}{|a|}\\,\\delta\\!\\left(t - \\frac{b}{a}\\right) \\quad (a \\neq 0)',
            meaning: 'In particolare $\\delta(-t) = \\delta(t)$ (pari) e $\\delta(t/T) = |T|\\,\\delta(t)$!'
          }
        }
      ],
      draw: drawStep2
    },
    {
      id: 'pseudofunzione-vp',
      topic: '4.2 · Pseudofunzione Pf(1/t) e Valore Principale di Cauchy',
      title: 'La Pseudofunzione $\\Pf(t^{-1})$ e il Valore Principale di Cauchy ($\\VP$)',
      analogy: 'Due debiti infiniti di segno opposto ($-\\infty$ a sinistra e $+\\infty$ a destra) si annullano perfettamente solo se li tagli via alla stessa identica distanza $\\varepsilon$ dallo zero!',
      canvasTag: 'Cancellazione simmetrica VP: taglio (-ε, +ε)',
      jumpHref: '#lab-vp-cauchy',
      jumpLabel: 'Sperimenta il Lab 2 sul Valore Principale ↓',
      tip: '<strong>Errore grave evitato (Garbo Eq. 5.2.10):</strong> NON spezzare mai $\\lim_{\\varepsilon\\to 0}(\\int_{-\\infty}^{-\\varepsilon} + \\int_{\\varepsilon}^{+\\infty})$ in due limiti separati, perché ciascuno diverge ($-\\infty + \\infty$)! Tieni SEMPRE un unico limite esterno!',
      beats: [
        {
          phase: 0,
          label: '1 · Perché $f(t) = 1/t$ NON è localmente sommabile attorno a $t = 0$',
          text: 'Proviamo a costruire una distribuzione a partire dalla funzione $f(t) = \\frac{1}{t}$. Attorno a $t = 0$ l’integrale di $\\frac{1}{t}$ diverge logaritmicamente: $\\int_0^1 \\frac{1}{t}\\dd t = [\\ln t]_0^1 = +\\infty$ e $\\int_{-1}^0 \\frac{1}{t}\\dd t = -\\infty$! Dunque se $\\phi(0) \\neq 0$, l’integrale classico $\\int_{-\\infty}^{+\\infty} \\frac{\\phi(t)}{t}\\dd t$ <strong>non esiste</strong>: $1/t$ NON definisce una distribuzione regolare!',
          speak: 'Oltre alla Delta di Dirac esiste una seconda distribuzione singolare che devi conoscere benissimo, perché compare direttamente nella Trasformata di Fourier del gradino e della funzione segno: la Pseudofunzione uno su t! Partiamo dal problema: la funzione uno su t non è localmente sommabile vicino allo zero, perché l’integrale di uno su t è il logaritmo naturale che esplode a più infinito sul lato destro e a meno infinito sul lato sinistro! Quindi, appena phi di zero è diversa da zero, l’integrale ordinario non converge.',
          formula: {
            tex: '\\int_{0}^{1} \\frac{1}{t}\\dd t = +\\infty, \\qquad \\int_{-1}^{0} \\frac{1}{t}\\dd t = -\\infty \\;\\Longrightarrow\\; \\frac{1}{t} \\notin \\mathcal{L}_{\\text{loc}}^1(\\R)',
            meaning: 'Ma guarda il grafico di $1/t$: è perfettamente dispari! La parte positiva e la parte negativa esplodono con la stessa identica velocità!'
          }
        },
        {
          phase: 1,
          label: '2 · Il Valore Principale di Cauchy ($\\VP$): taglio simmetrico $(-\\varepsilon, +\\varepsilon)$',
          text: 'Cauchy ebbe un’idea brillante: tagliamo via un buchetto <strong>perfettamente simmetrico</strong> $(-\\varepsilon, +\\varepsilon)$ attorno all’origine, sommiamo l’area a sinistra $\\int_{-\\infty}^{-\\varepsilon}$ con l’area a destra $\\int_{+\\varepsilon}^{+\\infty}$ <strong>mentre $\\varepsilon > 0$ è ancora fisso</strong>, e SOLO DOPO mandiamo $\\varepsilon \\to 0^+$! Questo limite unico si chiama <strong>Valore Principale di Cauchy ($\\VP$)</strong> e definisce la distribuzione singolare <strong>Pseudofunzione $\\Pf(t^{-1})$</strong>!',
          speak: 'Ecco l’intuizione geniale di Cauchy, che puoi vedere subito sulla lavagna: siccome uno su t è una funzione dispari, l’esplosione verso più infinito a destra e l’esplosione verso meno infinito a sinistra sono perfettamente speculari! Se allora ritagliamo un buchetto simmetrico da meno epsilon a più epsilon attorno allo zero, sommiamo prima i due integrali esterni e solo dopo facciamo tendere epsilon a zero da destra con un unico limite, le due parti infinite si cancellano a vicenda lasciando un numero finito ben definito! Questo funzionale lineare e continuo si chiama Pseudofunzione di t alla meno uno!',
          formula: {
            tex: '\\inner{\\Pf(t^{-1})}{\\phi} = \\VP\\int_{-\\infty}^{+\\infty} \\frac{\\phi(t)}{t}\\dd t \\;\\triangleq\\; \\lim_{\\varepsilon\\to 0^+}\\left(\\int_{-\\infty}^{-\\varepsilon}\\frac{\\phi(t)}{t}\\dd t + \\int_{\\varepsilon}^{+\\infty}\\frac{\\phi(t)}{t}\\dd t\\right)',
            meaning: 'Attenzione: il limite è UNICO fuori dalla parentesi! Non spezzarlo mai in due limiti separati (refuso di Garbo Eq. 5.2.10)!'
          }
        },
        {
          phase: 2,
          label: '3 · Dimostrazione che il limite converge sempre: sostituzione $u = -t$',
          text: 'Nel primo integrale poniamo $t = -u$ ($\\dd t = -\\dd u$, estremi da $+\\infty$ a $+\\varepsilon$): $\\int_{-\\infty}^{-\\varepsilon} \\frac{\\phi(t)}{t}\\dd t = \\int_{+\\infty}^{+\\varepsilon} \\frac{\\phi(-u)}{-u}(-\\dd u) = -\\int_{\\varepsilon}^{+\\infty} \\frac{\\phi(-u)}{u}\\dd u$. Riunendo i due integrali <em>dentro lo stesso limite</em> otteniamo $\\int_0^{+\\infty} \\frac{\\phi(t) - \\phi(-t)}{t}\\dd t$! Vicino a $t = 0$, per Taylor $\\phi(t) - \\phi(-t) \\approx 2\\phi\'(0)\\,t$, quindi la $t$ al denominatore si semplifica e l’integrale è perfettamente finito!',
          speak: 'Dimostriamo in due righe perché questo limite esiste sempre finito per ogni funzione di prova phi! Nel primo integrale, quello da meno infinito a meno epsilon, sostituiamo t uguale meno u: il meno al denominatore e il meno del differenziale si cancellano, mentre invertire gli estremi fa uscire un segno meno davanti all’integrale da epsilon a più infinito di phi di meno u su u. Adesso, rimanendo dentro un unico limite, uniamo i due integrali ottenendo l’integrale da zero a più infinito di phi di t meno phi di meno t, tutto diviso t! Vicino a zero, per la derivabilità di phi, il numeratore si comporta come due volte phi primo di zero per t: la t sopra e la t sotto si semplificano e la singolarità sparisce come per magia!',
          formula: {
            tex: '\\inner{\\Pf(t^{-1})}{\\phi} = \\lim_{\\varepsilon\\to 0^+}\\int_{\\varepsilon}^{+\\infty} \\frac{\\phi(t) - \\phi(-t)}{t}\\dd t = \\int_{0}^{+\\infty} \\frac{\\phi(t) - \\phi(-t)}{t}\\dd t < \\infty',
            meaning: 'Nota bonus: se $\\phi(t)$ è pari ($\\phi(-t) = \\phi(t)$), allora $\\inner{\\Pf(t^{-1})}{\\phi} = 0$! La pseudofunzione $\\Pf(t^{-1})$ è dispari!'
          }
        }
      ],
      draw: drawStep3
    },
    {
      id: 'derivata-debole-th13',
      topic: '4.3 · Teorema 13 (Orale): Derivata Distribuzionale',
      title: '🏆 Teorema 13: Derivata Debole, $u\'(t) = \\delta(t)$, $\\sgm\'(t) = 2\\delta(t)$ e $\\delta\'(t)$',
      analogy: 'Non riesci a derivare la curva spigolosa $T$? Scarica la derivata sulla mansueta funzione di prova $\\phi(t)$ pagando un semplice segno meno!',
      canvasTag: 'Integrazione per parti → ⟨T⁽ᵏ⁾, φ⟩ = (-1)ᵏ⟨T, φ⁽ᵏ⁾⟩',
      jumpHref: '#sec-calcolo-derivata',
      jumpLabel: 'Rileggi il Teorema 13 completo ↓',
      tip: '<strong>Conseguenza rivoluzionaria del Teorema 13:</strong> poiché ogni $\\phi \\in \\mathcal{D}$ è $C^\\infty$, nel mondo delle distribuzioni <strong>OGNI distribuzione è derivabile infinite volte</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Dimostrazione del Teorema 13 (integrazione per parti!)',
          text: 'Sia $f(t) \\in C^1(\\R)$ una funzione ordinaria derivabile con derivata continua. Associamole la distribuzione regolare $\\inner{f\'}{\\phi} = \\int_{-\\infty}^{+\\infty} f\'(t)\\phi(t)\\dd t$ e integriamo per parti: $\\inner{f\'}{\\phi} = [f(t)\\phi(t)]_{-\\infty}^{+\\infty} - \\int_{-\\infty}^{+\\infty} f(t)\\phi\'(t)\\dd t$. Poiché $\\phi \\in \\mathcal{D}$ ha <strong>supporto limitato</strong>, si annulla identicamente per $|t|$ grande, quindi il termine di bordo fa <strong>esattamente ZERO</strong>! Resta $\\inner{f\'}{\\phi} = \\inner{f}{-\\phi\'}$!',
          speak: 'Arriviamo al Teorema tredici di Teoremi teoria, la pietra miliare di tutto il calcolo generalizzato: la derivata di una distribuzione! Come la dimostriamo all’orale? Con un’unica, pulitissima integrazione per parti! Parti da una funzione classica derivabile f di t e scrivi l’integrale di f primo di t per phi di t da meno infinito a più infinito. Integra per parti: ottieni il termine di bordo f di t per phi di t calcolato tra meno infinito e più infinito, meno l’integrale di f di t per phi primo di t! Ma attenzione: siccome phi sta in D ha supporto limitato, cioè vale zero da un certo punto in poi sia a destra sia a sinistra! Dunque il termine di bordo sparisce a zero e resta semplicemente f applicata a meno phi primo!',
          formula: {
            tex: '\\inner{f\'}{\\phi} = \\int_{-\\infty}^{+\\infty} f\'(t)\\phi(t)\\dd t = \\underbrace{\\big[f(t)\\phi(t)\\big]_{-\\infty}^{+\\infty}}_{=\\,0\\text{ (supp. lim.)}} - \\int_{-\\infty}^{+\\infty} f(t)\\phi\'(t)\\dd t = \\inner{f}{-\\phi\'}',
            meaning: 'Elevando questa identità a definizione per OGNI $T \\in \\mathcal{D}\'$ e ripetendo $k$ volte otteniamo $\\inner{T^{(k)}}{\\phi} = (-1)^k \\inner{T}{\\phi^{(k)}}$!'
          }
        },
        {
          phase: 1,
          label: '2 · Finalmente! Dimostrazione rigorosa che $\\frac{\\dd u(t)}{\\dd t} = \\delta(t)$ e $\\sgm\'(t) = 2\\delta(t)$',
          text: 'Applichiamo subito la formula del Teorema 13 al gradino unitario $u(t)$: $\\inner{u\'}{\\phi} = \\inner{u}{-\\phi\'} = -\\int_0^{+\\infty} \\phi\'(t)\\dd t = -[\\phi(t)]_0^{+\\infty} = -(\\phi(+\\infty) - \\phi(0)) = -(0 - \\phi(0)) = \\phi(0) = \\inner{\\delta}{\\phi}$! Ecco dimostrato rigorosamente che <strong>$u\'(t) = \\delta(t)$</strong>! E siccome $\\sgm(t) = 2\\,u(t) - 1$ (ha salto $+2$ in $0$), per linearità segue subito <strong>$\\sgm\'(t) = 2\\,\\delta(t)$</strong>!',
          speak: 'Adesso finalmente abbattiamo il primo muro della lezione: calcoliamo la derivata del gradino unitario u di t in tre passaggi pulitissimi! Per il Teorema tredici, u primo applicato a phi è uguale a u applicato a meno phi primo, cioè meno l’integrale da zero a più infinito di phi primo di t. Per il teorema fondamentale del calcolo questo vale meno parentesi phi a più infinito meno phi di zero! Ma phi a più infinito è zero per supporto limitato, quindi meno per meno fa più: otteniamo esattamente phi di zero, cioè delta di phi! Abbiamo dimostrato che la derivata del gradino è la Delta di Dirac! E siccome la funzione segno è due u di t meno uno, la sua derivata è due delta di t!',
          formula: {
            tex: '\\inner{u\'}{\\phi} = -\\int_{0}^{+\\infty} \\phi\'(t)\\dd t = -\\big(0 - \\phi(0)\\big) = \\phi(0) = \\inner{\\delta}{\\phi} \\;\\Longrightarrow\\; u\'(t) = \\delta(t), \\quad \\sgm\'(t) = 2\\,\\delta(t)',
            meaning: 'E traslando in $t_0$: $\\frac{\\dd}{\\dd t} u(t - t_0) = \\delta(t - t_0)$!'
          }
        },
        {
          phase: 2,
          label: '3 · La derivata della Delta: doppietta unitaria $\\delta\'(t)$ e $\\delta^{(k)}(t)$',
          text: 'Poiché ogni distribuzione è $C^\\infty$, possiamo derivare anche la Delta di Dirac stessa! Per il Teorema 13: $\\inner{\\delta\'}{\\phi} = \\inner{\\delta}{-\\phi\'} = -\\phi\'(0)$ (si chiama <strong>doppietta unitaria</strong>: pesca la <em>pendenza</em> di $\\phi$ in $0$ cambiata di segno!). In generale, per la derivata $k$-esima vale $\\inner{\\delta^{(k)}}{\\phi} = (-1)^k \\phi^{(k)}(0)$ (e traslata in $t_0$: $\\int \\delta^{(k)}(t - t_0)\\phi(t)\\dd t = (-1)^k \\phi^{(k)}(t_0)$).',
          speak: 'Ma non ci fermiamo qui: grazie al Teorema tredici possiamo derivare anche la stessa Delta di Dirac! Applichiamo la regola: delta primo applicato a phi è delta applicato a meno phi primo, che fa meno phi primo di zero! Si chiama doppietta unitaria perché fisicamente la puoi immaginare come due impulsi altissimi e vicinissimi di segno opposto: invece di pescare il valore di phi nell’origine, pesca la sua pendenza cambiata di segno! E in generale la derivata k-esima della delta applicata a phi restituisce meno uno alla k per la derivata k-esima di phi calcolata in zero!',
          formula: {
            tex: '\\int_{-\\infty}^{+\\infty} \\delta\'(t - t_0)\\,\\phi(t)\\dd t = -\\phi\'(t_0), \\qquad \\int_{-\\infty}^{+\\infty} \\delta^{(k)}(t - t_0)\\,\\phi(t)\\dd t = (-1)^k \\phi^{(k)}(t_0)',
            meaning: 'Ricorda sempre il fattore $(-1)^k$: per $\\delta\'$ c’è il MENO, per $\\delta\'\'$ c’è il PIÙ!'
          }
        }
      ],
      draw: drawStep4
    },
    {
      id: 'derivata-salti-grafica',
      topic: '4.3 · Derivata con Salti, Prodotto e Calcolo Grafico',
      title: 'Derivata di Funzioni con Salti, Prodotto $\\alpha(t)T$ e Trucchi Grafici di Comitini',
      analogy: 'Per derivare un segnale a pezzi: fai la derivata solita dove è liscio, e in ogni gradino di salto pianta una bandierina $\\sigma_i\\delta(t - t_i)$ alta quanto il salto!',
      canvasTag: 'g(t) = g₁(t) + σ₀·u(t-t₀) → g′(t) = g₁′(t) + σ₀·δ(t-t₀)',
      jumpHref: '#lab-derivata-grafica',
      jumpLabel: 'Prova il Lab 3 — Derivatore Grafico Live ↓',
      tip: '<strong>2 verifiche salva-voto in 5 secondi (Comitini &amp; Esercizi Garbo):</strong> (1) se $s(t)$ è pari $\\Rightarrow s\'(t)$ è dispari (e viceversa); (2) se $s(\\pm\\infty) = 0$, l’area totale di $s\'(t)$ (somma dei pesi delle $\\delta$ + area continua) DEVE fare esattamente $0$!',
      beats: [
        {
          phase: 0,
          label: '1 · Formula generale della derivata con discontinuità di salto (Garbo Eq. 5.3.23)',
          text: 'Sia $g(t)$ regolare a tratti con un salto finito $\\sigma_0 = g(t_0^+) - g(t_0^-)$ in $t_0$ (valore a <strong>destra meno sinistra</strong>!). Sottraendo il salto otteniamo una funzione <strong>continua</strong> $g_1(t) = g(t) - \\sigma_0 u(t - t_0)$, cioè $g(t) = g_1(t) + \\sigma_0 u(t - t_0)$. Derivando per parti su $(-\\infty, t_0)$ e $(t_0, +\\infty)$, i termini di bordo di $g_1$ si cancellano perché $g_1(t_0^+) = g_1(t_0^-)$! Con più salti $\\{t_i\\}_{i \\in I}$ si ottiene la formula regina: $g\'(t) = g_1\'(t) + \\sum_{i \\in I} \\sigma_i\\,\\delta(t - t_i)$!',
          speak: 'Adesso generalizziamo subito: cosa succede se vogliamo derivare una qualsiasi funzione a tratti g di t che ha dei salti finiti nei punti t con i? Il trucco di Garbo è limpidissimo! In un punto di salto t con zero, calcoliamo l’ampiezza del salto sigma con zero come valore subito a destra meno valore subito a sinistra: positivo se il grafico sale, negativo se scende! Poi scomponiamo g di t in una parte continua g uno di t più sigma zero per il gradino traslato in t con zero. Derivando, la parte continua g uno non genera nessuna delta perché i termini di bordo si annullano, mentre il gradino genera esattamente sigma zero per delta di t meno t con zero! Quindi la regola pratica è semplicissima: derivi normalmente nei tratti lisci e aggiungi una delta pesata col salto in ogni discontinuità!',
          formula: {
            tex: 'g\'(t) = g_1\'(t) + \\sum_{i \\in I} \\sigma_i\\,\\delta(t - t_i), \\qquad \\sigma_i = g(t_i^+) - g(t_i^-)',
            meaning: 'Esempio lampo: per il rettangolo $\\Pi(t/T)$ c’è salto $+1$ in $-T/2$ e $-1$ in $+T/2$, quindi $\\Pi\'(t/T) = \\delta(t+T/2) - \\delta(t-T/2)$!'
          }
        },
        {
          phase: 1,
          label: '2 · Prodotto $\\alpha(t)\\,T$ per una funzione liscia $\\alpha \\in \\mathcal{E} = C^\\infty(\\R)$',
          text: 'Non si possono moltiplicare tra loro due distribuzioni singolari (es. $\\delta^2$ non esiste!), ma si può sempre moltiplicare $T \\in \\mathcal{D}\'$ per una funzione $\\alpha(t) \\in \\mathcal{E} = C^\\infty(\\R)$ ponendo $\\inner{\\alpha T}{\\phi} = \\inner{T}{\\alpha\\phi}$. Conseguenze immediate: (1) <strong>$\\alpha(t)\\,\\delta(t - t_0) = \\alpha(t_0)\\,\\delta(t - t_0)$</strong> (congeli $\\alpha$ nel punto $t_0$!); (2) $\\alpha(t)\\,\\delta\'(t - t_0) = \\alpha(t_0)\\delta\'(t - t_0) - \\alpha\'(t_0)\\delta(t - t_0)$; (3) se $\\alpha(0) = 0$, allora $\\alpha(t)\\,\\Pf(t^{-1}) = \\frac{\\alpha(t)}{t}$ (funzione ordinaria, es. $t\\cdot\\Pf(t^{-1}) = 1$!).',
          speak: 'Un’altra operazione essenziale è il prodotto di una funzione liscia alfa di t appartenente allo spazio E per una distribuzione T, definito spostando alfa sulla funzione di prova: alfa T applicato a phi è T applicato ad alfa per phi! Da qui escono tre perle d’esame. Primo: alfa di t per delta di t meno t con zero è uguale ad alfa calcolato nel singolo punto t con zero, per la delta! Cioè la delta congela la funzione davanti a sé nel punto dell’impulso! Secondo: se moltiplichi alfa per delta primo, per la regola della derivata del prodotto esce alfa di t zero per delta primo meno alfa primo di t zero per delta. Terzo: se alfa di zero vale zero, moltiplicarla per la pseudofunzione uno su t elimina la singolarità e lascia la funzione ordinaria alfa di t diviso t!',
          formula: {
            tex: '\\alpha(t)\\,\\delta(t - t_0) = \\alpha(t_0)\\,\\delta(t - t_0), \\qquad \\alpha(t)\\,\\Pf(t^{-1}) = \\frac{\\alpha(t)}{t} \\;\\text{ se }\\alpha(0) = 0',
            meaning: 'Attenzione: $\\delta(t)\\cdot\\delta(t)$ NON ha alcun significato matematico in $\\mathcal{D}\'$!'
          }
        },
        {
          phase: 2,
          label: '3 · Calcolo grafico (Comitini Lez. 02) & Regola di Archimede per le parabole!',
          text: 'Negli esercizi grafici di Comitini ricorda la scala delle forme: <strong>salto $\\leftrightarrow$ delta $\\leftrightarrow$ spigolo</strong>; <strong>costante $\\leftrightarrow$ retta $\\leftrightarrow$ parabola $\\leftrightarrow$ cubica</strong>! E quando integri graficamente un arco di parabola inscritto in un rettangolo di base $a$ e altezza $b$ (con vertice su un lato), applica la <strong>Regola di Archimede</strong>: l’area sotto la punta sottile (lato del vertice) vale <strong>$\\frac{1}{3}ab$</strong>, mentre l’area dalla parte della pancia piena (lato concavo) vale <strong>$\\frac{2}{3}ab$</strong>! E controlla sempre se l’area totale di $\\phi\'(t)$ è diversa da zero: in quel caso l’integrale $\\phi(t)$ NON torna a zero per $t \\to +\\infty$!',
          speak: 'Chiudiamo questo step con i trucchi d’oro di derivazione e integrazione grafica della Lezione due di Comitini! Quando derivi a occhio: un salto diventa una delta, una costante diventa zero, una retta diventa una costante pari alla sua pendenza e una parabola diventa una retta che si annulla nel vertice. Quando invece integri da sinistra verso destra accumulando aree: una costante diventa una retta, una retta diventa una parabola e una parabola diventa una cubica! E per calcolare al volo l’area sotto un arco di parabola chiuso in un rettangolo di base a e altezza b, usa la Regola di Archimede: un terzo di a per b sotto lo spicchio sottile vicino al vertice, due terzi di a per b sotto la pancia concava! Infine ricordati sempre: la concavità dell’integrale dipende dal segno della pendenza di phi primo, e se l’area totale non è zero l’integrale si ferma su un asintoto orizzontale diverso da zero!',
          formula: {
            tex: 'A_{\\text{spicchio (vertice)}} = \\frac{1}{3} a b, \\qquad A_{\\text{pancia (concava)}} = \\frac{2}{3} a b, \\qquad \\phi(+\\infty) = \\int_{-\\infty}^{+\\infty} \\phi\'(\\tau)\\dd\\tau',
            meaning: 'Trovi tutti gli esercizi di Comitini (parabole, salti, asintoti non nulli) svolti passo-passo nella Palestra §4.7!'
          }
        }
      ],
      draw: drawStep5
    },
    {
      id: 'supporto-convoluzione',
      topic: '4.3–4.4 · Supporto E\', Convoluzione e Condizioni Sui Supporti',
      title: 'Supporto ($\\mathcal{E}\'$), Convoluzione $U * V$ e i 3 Casi Sufficienti (Orale!)',
      analogy: 'La convoluzione nel piano $(\\tau, \\vartheta)$ esiste se la striscia diagonale $a \\le \\tau + \\vartheta \\le b$ taglia un pezzetto FINITO del rettangolo dei supporti!',
      canvasTag: 'Piano (τ, ϑ): i 3 casi di esistenza di U * V (Fig. 5.6)',
      jumpHref: '#sec-convoluzione',
      jumpLabel: 'Rileggi §4.4 e l’Esempio 5.1 Π * Λ ↓',
      tip: '<strong>Domanda d’orale reale (21/01/2022):</strong> «Quali sono le condizioni sui supporti affinché esista la convoluzione tra due distribuzioni?» Risposta: i 3 casi geometrici della striscia diagonale $a \\le \\tau + \\vartheta \\le b$!',
      beats: [
        {
          phase: 0,
          label: '1 · Supporto di una distribuzione e spazio $\\mathcal{E}\'$ (a supporto limitato)',
          text: 'Il <strong>supporto</strong> $\\operatorname{supp}(T)$ di una distribuzione $T$ è il complementare dell’unione di tutti gli insiemi <strong>aperti</strong> su cui $T$ è nulla (cioè dove $\\inner{T}{\\phi} = 0$ per ogni $\\phi \\in \\mathcal{D}$ con supporto contenuto nell’aperto). Esempi: $\\operatorname{supp}(\\delta) = \\{0\\}$ (limitato!), $\\operatorname{supp}(u) = [0, +\\infty)$ (non limitato!). Se $T$ ha supporto limitato, possiamo applicarla a <em>qualsiasi</em> $\\alpha \\in \\mathcal{E} = C^\\infty(\\R)$ scegliendo una "coperta" $\\phi \\in \\mathcal{D}$ uguale a $1$ attorno a $\\operatorname{supp}(T)$ e ponendo $\\inner{T}{\\alpha} = \\inner{T}{\\alpha\\phi}$. Le distribuzioni a supporto limitato formano esattamente lo spazio duale <strong>$\\mathcal{E}\' \\subset \\mathcal{D}\'$</strong>!',
          speak: 'Passiamo ora a due concetti richiestissimi agli orali: il supporto limitato, cioè lo spazio E primo, e la convoluzione tra distribuzioni! Cos’è il supporto di una distribuzione T? Prendi tutti gli insiemi aperti su cui T restituisce sempre zero, uniscili tutti, e poi prendi il complementare: quello che resta è la zona viva dove T agisce davvero! Mi raccomando la parola aperti, omessa sul libro di Garbo ma essenziale per il rigore! Ad esempio la delta ha supporto il solo punto zero, che è limitato, mentre il gradino ha supporto da zero a più infinito. Quando una distribuzione ha supporto limitato, possiamo darle in pasto qualsiasi funzione infinitamente derivabile dello spazio E, anche se non si spegne mai, come uno oppure l’esponenziale complesso: basta coprire il supporto con una funzione di prova che lì valga uno! Queste distribuzioni formano lo spazio E primo, sottoinsieme di D primo.',
          formula: {
            tex: '\\operatorname{supp}(\\delta) = \\{0\\} \\implies \\delta \\in \\mathcal{E}\' \\subset \\mathcal{D}\', \\qquad \\inner{T}{\\alpha} = \\inner{T}{\\alpha\\phi} \\quad \\forall\\,\\alpha \\in \\mathcal{E}',
            meaning: 'Ecco perché ha perfettamente senso $\\int_{-\\infty}^{+\\infty} \\delta(t)\\cdot 1\\dd t = \\inner{\\delta}{1} = 1$, anche se la costante $1 \\notin \\mathcal{D}$!'
          }
        },
        {
          phase: 1,
          label: '2 · Convoluzione $U * V$ e i 3 casi sufficienti sui supporti (Orale 21/01/2022!)',
          text: 'Dalla convoluzione regolare con cambio $\\vartheta = t - \\tau$ nasce la definizione $\\inner{U * V}{\\phi} = \\inner{U_\\tau}{\\inner{V_\\vartheta}{\\phi(\\tau + \\vartheta)}}$. Ma attenzione: non sempre esiste! Guardiamo il piano $(\\tau, \\vartheta)$ sulla lavagna: poiché $\\phi \\in \\mathcal{D}$ ha supporto in $[a, b]$, $\\phi(\\tau + \\vartheta)$ è diversa da zero solo nella <strong>striscia diagonale $a \\le \\tau + \\vartheta \\le b$</strong>. La convoluzione esiste certamente se l’intersezione fra $\\Omega_U \\times \\Omega_V$ e questa striscia è <strong>limitata</strong>, cioè nei <strong>3 casi sufficienti</strong>: (a) almeno uno ha supporto limitato; (b) entrambi limitati inferiormente; (c) entrambi limitati superiormente!',
          speak: 'Veniamo alla convoluzione tra due distribuzioni U e V! Sostituendo theta uguale t meno tau nell’integrale classico si ricava la definizione: U convoluto V applicato a phi è U in tau applicato a V in theta applicato a phi di tau più theta. Attenzione però: questa operazione non esiste sempre! Quando è garantita? Guarda il piano cartesiano tau, theta sulla lavagna! Siccome phi ha supporto dentro un intervallo a, b, la funzione phi di tau più theta vive nella striscia diagonale compresa tra le rette tau più theta uguale ad a e tau più theta uguale a b. Perché tutto funzioni, l’intersezione di questa striscia col rettangolo dei supporti Omega U per Omega V deve essere limitata! Questo accade certamente in tre casi che Garbo chiede spesso all’orale: primo, almeno una delle due distribuzioni ha supporto limitato; secondo, entrambe hanno supporto limitato inferiormente; terzo, entrambe hanno supporto limitato superiormente!',
          formula: {
            tex: '\\inner{U * V}{\\phi} = \\inner{U_\\tau}{\\inner{V_\\vartheta}{\\phi(\\tau + \\vartheta)}}, \\qquad \\text{striscia: } a \\le \\tau + \\vartheta \\le b',
            meaning: 'Esempio: $u(t) * u(t) = t\\,u(t)$ esiste (entrambi limitati inferiormente!), mentre $u(t) * u(-t)$ NON esiste!'
          }
        },
        {
          phase: 2,
          label: '3 · Proprietà magiche: $T * \\delta = T$, $T * \\delta^{(k)} = T^{(k)}$ e $(U * V)\' = U\' * V = U * V\'$',
          text: 'Poiché $\\delta^{(k)} \\in \\mathcal{E}\'$ ha supporto $\\{0\\}$, la convoluzione con ogni $T \\in \\mathcal{D}\'$ esiste sempre! Verifichiamo: $\\inner{T * \\delta^{(k)}}{\\phi} = \\inner{T_\\tau}{\\inner{\\delta_\\vartheta^{(k)}}{\\phi(\\tau+\\vartheta)}} = \\inner{T_\\tau}{(-1)^k\\phi^{(k)}(\\tau)} = \\inner{T^{(k)}}{\\phi}$ (correggendo il typo di segno di Garbo Eq. 5.4.13!). Quindi <strong>$T * \\delta = T$</strong> (elemento neutro), <strong>$T * \\delta_{t_0} = T_{t_0}$</strong> (trasla il segnale!) e <strong>$T * \\delta^{(k)} = T^{(k)}$</strong>! Di conseguenza, per derivare una convoluzione basta derivare <em>un solo fattore</em>: $(U * V)\' = U\' * V = U * V\'$ (trucco d’oro nell’Esempio 5.1 $\\Pi * \\Lambda$!).',
          speak: 'Le proprietà che seguono sono pura magia per risparmiare conti negli esercizi! Siccome la delta e tutte le sue derivate stanno in E primo, possiamo sempre convolverle con qualsiasi distribuzione T. Si dimostra in una riga che T convoluto delta è uguale a T, quindi la delta è l’elemento neutro della convoluzione! Convolvere con delta traslata in t con zero semplicemente sposta il segnale in t con zero! E convolvere con la derivata k-esima della delta restituisce la derivata k-esima di T! Da questo discende la proprietà spettacolare della derivata della convoluzione: per derivare U convoluto V ti basta derivare uno solo dei due fattori! Ad esempio nell’Esempio cinque punto uno, per fare rettangolo convoluto triangolo, derivi il rettangolo trasformandolo in due delta opposte, trasli il triangolo in un secondo e poi integri!',
          formula: {
            tex: 'T * \\delta = T, \\qquad T * \\delta^{(k)} = T^{(k)}, \\qquad (U * V)\' = U\' * V = U * V\'',
            meaning: 'Nell’Esempio 5.1: $(\\Pi * \\Lambda)\' = \\Pi\' * \\Lambda = (\\delta(t+T/2)-\\delta(t-T/2)) * \\Lambda(t/T) = \\Lambda(t/T+1/2) - \\Lambda(t/T-1/2)$!'
          }
        }
      ],
      draw: drawStep6
    },
    {
      id: 'formula-di-poisson',
      topic: '4.5 · 🏆 Teorema 14 (Orale ×6!): Formula di Poisson',
      title: '🏆 Teorema 14 (Chiesto in OGNI Appello!): Dimostrazione della Formula di Poisson',
      analogy: 'Sommare infinite onde armoniche $e^{j2\\pi n t/T}$ le fa cancellare a vicenda ovunque tranne nei multipli $t = kT$, dove esplodono in un pettine perfetto di Delta di Dirac!',
      canvasTag: 'f_N(t) = (1/T)Σ e^(j2πnt/T) → Σ δ(t - kT)',
      jumpHref: '#sec-poisson',
      jumpLabel: 'Rileggi i passi del Teorema 14 & Lab 4 ↓',
      tip: '<strong>Il passaggio che Garbo salta in Eq. (5.5.4) e che ti fa prendere 30:</strong> l’integrale $\\frac{1}{T}\\int_0^T \\tilde{\\phi}_T(t) e^{+j2\\pi n t/T}\\dd t$ è $\\tilde{S}_{T,-n}$ (col segno $+$ all’esponente!); grazie alla somma simmetrica $\\sum_{n=-N}^N$, il cambio di indice $n \\to -n$ lo trasforma in $\\sum_{n=-N}^N \\tilde{S}_{T,n}$!',
      beats: [
        {
          phase: 0,
          label: '1 · Enunciato, intuizione e Passo 1: la somma troncata $f_N(t)$',
          text: 'La <strong>Formula di Poisson</strong> (chiesta <strong>6 volte</strong> negli orali registrati!) afferma che nel senso delle distribuzioni $\\frac{1}{T}\\sum_{n=-\\infty}^{+\\infty} e^{j2\\pi n \\frac{t}{T}} = \\sum_{k=-\\infty}^{+\\infty} \\delta(t - kT)$. Per dimostrarla, partiamo dalla distribuzione regolare troncata $f_N(t) = \\frac{1}{T}\\sum_{n=-N}^{N} e^{j2\\pi n t/T}$ e calcoliamo $\\inner{f_N}{\\phi}$ per ogni $\\phi \\in \\mathcal{D}$. Portiamo fuori la somma finita su $n$ e spezziamo $(-\\infty, +\\infty)$ negli intervalli $[kT, (k+1)T]$ ($k \\in \\Z$).',
          speak: 'Eccoci al Teorema quattordici: la Formula di Poisson! Segnatelo in rosso fluorescente perché nelle domande d’orale raccolte compare ben sei volte, praticamente in ogni singolo appello! Cosa dice? Che uno su T per la somma da meno infinito a più infinito di e alla j due pi greco n t su T è uguale, nel senso delle distribuzioni, al pettine di impulsi somma su k di delta di t meno k T! Vediamo la dimostrazione completa senza saltare nemmeno un dettaglio! Passo uno: consideriamo la somma parziale troncata da meno N a più N, chiamata f con N di t, e applichiamola a una generica funzione di prova phi in D. Siccome la somma su n è finita la portiamo fuori dall’integrale, e poi spezziamo tutta la retta reale in infiniti pezzetti lunghi T, da k T a k più uno per T!',
          formula: {
            tex: 'f_N(t) = \\frac{1}{T}\\sum_{n=-N}^{N} e^{j2\\pi n \\frac{t}{T}} \\;\\Longrightarrow\\; \\inner{f_N}{\\phi} = \\sum_{n=-N}^{N}\\sum_{k=-\\infty}^{+\\infty} \\frac{1}{T}\\int_{kT}^{(k+1)T} e^{j2\\pi n \\frac{t}{T}}\\,\\phi(t)\\dd t',
            meaning: 'Ora riportiamo TUTTI gli integrali sullo stesso intervallo $[0, T]$ con un semplice cambio di variabile!'
          }
        },
        {
          phase: 1,
          label: '2 · Passi 2–3: cambio $t = t\' + kT$, scambio somma-integrale e nascita di $\\tilde{\\phi}_T(t)$',
          text: 'In ogni intervallo poniamo $t = t\' + kT$ ($\\dd t = \\dd t\'$, $t\' \\in [0, T]$). Poiché $e^{j2\\pi n k} = 1$, l’esponenziale diventa $e^{j2\\pi n t\'/T}$ indipendente da $k$! Inoltre, poiché $\\phi \\in \\mathcal{D}$ ha <strong>supporto limitato</strong>, per $t\' \\in [0, T]$ solo <em>finiti</em> addendi della somma su $k$ sono diversi da zero: possiamo quindi scambiare $\\sum_k$ con $\\int_0^T$! Chiamiamo $\\tilde{\\phi}_T(t) = \\sum_{k=-\\infty}^{+\\infty} \\phi(t + kT)$ la <strong>ripetizione periodica</strong> di $\\phi$: è periodica di periodo $T$ e di classe $C^\\infty(\\R)$, quindi la sua Serie di Fourier converge <em>puntualmente ovunque</em>!',
          speak: 'Passo due: dentro ciascun integrale da k T a k più uno T facciamo il cambio di variabile t uguale t primo più k T, così tutti gli integrali tornano sull’intervallo da zero a T! E guarda l’esponenziale: e alla j due pi greco n k fa sempre uno, quindi k sparisce dall’esponenziale! Passo tre: perché possiamo portare la sommatoria su k dentro l’integrale? Ricordati di dirlo all’orale! Perché phi sta in D, ha supporto limitato, quindi per t primo tra zero e T solo un numero finito di termini è diverso da zero! Dentro l’integrale nasce così la ripetizione periodica phi tilde con T di t, somma di tutte le copie traslate di phi! Siccome è somma localmente finita di funzioni lisce, phi tilde è periodica e C infinito, quindi la sua Serie di Fourier converge puntualmente in ogni punto!',
          formula: {
            tex: '\\inner{f_N}{\\phi} = \\sum_{n=-N}^{N}\\frac{1}{T}\\int_{0}^{T} e^{j2\\pi n \\frac{t}{T}}\\,\\tilde{\\phi}_T(t)\\dd t, \\qquad \\tilde{\\phi}_T(t) = \\sum_{k=-\\infty}^{+\\infty} \\phi(t + kT) = \\sum_{n=-\\infty}^{+\\infty} \\tilde{S}_{T,n}\\,e^{j2\\pi n \\frac{t}{T}}',
            meaning: 'Ogni $\\tilde{S}_{T,n} = \\frac{1}{T}\\int_0^T \\tilde{\\phi}_T(t)\\,e^{-j2\\pi n t/T}\\dd t$ ha il segno MENO all’esponente!'
          }
        },
        {
          phase: 2,
          label: '3 · Passi 4–5: cambio di indice $n \\to -n$, limite $N \\to \\infty$ e chiusura!',
          text: 'Nell’integrale compare $e^{+j2\\pi n t/T}$, che corrisponde a $\\tilde{S}_{T,-n}$; siccome la somma è simmetrica da $-N$ a $+N$, ponendo $n \\to -n$ otteniamo $\\inner{f_N}{\\phi} = \\sum_{n=-N}^{N} \\tilde{S}_{T,n}$! Ora mandiamo $N \\to \\infty$: la somma dei coefficienti di Fourier di $\\tilde{\\phi}_T$ è esattamente la serie valutata in $t = 0$, cioè $\\tilde{\\phi}_T(0) = \\sum_{k=-\\infty}^{+\\infty} \\phi(kT)$ (somma finita perché $\\phi \\in \\mathcal{D}$)! Ma $\\sum_{k=-\\infty}^{+\\infty} \\phi(kT)$ è esattamente $\\inner{\\sum_{k=-\\infty}^{+\\infty}\\delta(t - kT)}{\\phi}$! Per uguaglianza di distribuzioni, la Formula di Poisson è dimostrata!',
          speak: 'Adesso guarda il dettaglio da trenta e lode che sul libro di Garbo è stato saltato! Nell’integrale abbiamo l’esponenziale col segno più, quindi quell’integrale è il coefficiente di Fourier con indice meno n! Siccome però stiamo sommando in modo simmetrico da meno N a più N, cambiando indice n in meno n otteniamo esattamente la somma da meno N a più N di S tilde con n! Passiamo infine al limite per N che va all’infinito: la somma di tutti i coefficienti di Fourier è la serie di Fourier calcolata nell’istante zero, cioè phi tilde in zero, che vale somma su k di phi di k T! D’altro canto, il pettine di delta somma di delta di t meno k T applicato a phi dà esattamente la stessa somma di phi di k T! Due distribuzioni che danno lo stesso risultato su ogni phi sono uguali: Formula di Poisson dimostrata fino all’ultimo dettaglio!',
          formula: {
            tex: '\\lim_{N\\to\\infty}\\inner{f_N}{\\phi} = \\lim_{N\\to\\infty}\\sum_{n=-N}^{N} \\tilde{S}_{T,n} = \\tilde{\\phi}_T(0) = \\sum_{k=-\\infty}^{+\\infty}\\phi(kT) = \\inner{\\sum_{k=-\\infty}^{+\\infty}\\delta(t-kT)}{\\phi} \\;\\blacksquare',
            meaning: 'Risultato finale: $\\dfrac{1}{T}\\sum_{n=-\\infty}^{+\\infty} e^{j2\\pi n \\frac{t}{T}} = \\sum_{k=-\\infty}^{+\\infty} \\delta(t - kT)$!'
          }
        }
      ],
      draw: drawStep7
    },
    {
      id: 'spazio-s-fourier-th15',
      topic: '4.6 · 🏆 Teorema 15 (Orale ×7!): Spazio S e Fourier in S\'',
      title: '🏆 Teorema 15 (La Domanda n. 1 all’Orale!): Spazio $\\mathcal{S}$ e Trasformata di Distribuzioni',
      analogy: 'Lo spazio $\\mathcal{D}$ è troppo stretto per Fourier (se trasformi una campana a supporto limitato, la coda scappa all’infinito!): serve lo spazio $\\mathcal{S}$ a decrescenza rapida!',
      canvasTag: 'Scala degli spazi: D ⊂ S ⊂ E  ↔  E′ ⊂ S′ ⊂ D′',
      jumpHref: '#sec-fourier-distribuzioni',
      jumpLabel: 'Rileggi i Teoremi 5.1 e 15 ↓',
      tip: '<strong>Consiglio d’oro (<code>Blocco Teoremi</code> p. 3):</strong> in $\\Phi(t) = \\int_{-\\infty}^{+\\infty} \\phi(f)e^{-j2\\pi ft}\\dd f$, guarda la <em>struttura</em> dell’integrale (esponente col segno MENO $\\Rightarrow$ è la trasformata diretta $\\F[\\phi_f]$), non farti confondere dal nome delle lettere $t$ e $f$!',
      beats: [
        {
          phase: 0,
          label: '1 · Deduzione dalla funzione regolare e il muro di $\\mathcal{D}$',
          text: 'Sia $x(t)$ localmente sommabile con trasformata classica $X(f) = \\int_{-\\infty}^{+\\infty} x(t)e^{-j2\\pi ft}\\dd t$. Scambiando l’ordine di integrazione in $\\inner{X(f)}{\\phi_f}$ si trova $\\int_{-\\infty}^{+\\infty} x(t)\\left(\\int_{-\\infty}^{+\\infty} \\phi(f)e^{-j2\\pi ft}\\dd f\\right)\\dd t = \\inner{x(t)}{\\Phi_t}$, dove $\\Phi_t = \\F[\\phi_f]$! Vorremmo usarlo come definizione su $\\mathcal{D}\'$, ma c’è un guaio enorme: <strong>la trasformata di una funzione non nulla a supporto limitato NON ha mai supporto limitato</strong>! Cioè $\\phi \\in \\mathcal{D} \\implies \\Phi \\notin \\mathcal{D}$!',
          speak: 'Eccoci alla domanda numero uno in assoluto agli orali di Teoria dei Segnali, chiesta ben sette volte: come si definisce la Trasformata di Fourier di una distribuzione! Partiamo al solito dal caso regolare: prendi un segnale x di t con trasformata X di f, e applica X di f a una funzione di prova phi di f. Sostituisci la definizione di X di f e scambia l’ordine di integrazione: ottieni l’integrale di x di t moltiplicato per l’integrale di phi di f per e alla meno j due pi greco f t in d f! Quell’integrale interno ha il segno meno all’esponente, quindi è esattamente la Trasformata di Fourier di phi, che chiamiamo Phi maiuscolo di t! Sembra tutto pronto, ma c’è un ostacolo micidiale: una funzione non nulla a supporto limitato non può mai avere trasformata a supporto limitato! Quindi se phi sta in D, la sua trasformata Phi maiuscolo esce fuori da D!',
          formula: {
            tex: '\\inner{\\F[x(t)]}{\\phi_f} = \\int_{-\\infty}^{+\\infty} x(t)\\underbrace{\\left(\\int_{-\\infty}^{+\\infty} \\phi(f)\\,e^{-j2\\pi ft}\\dd f\\right)}_{\\Phi(t)\\,=\\,\\F[\\phi_f](t)}\\dd t = \\inner{x(t)}{\\Phi_t}',
            meaning: 'Se $\\phi \\in \\mathcal{D}$ (non nulla), allora $\\Phi = \\F[\\phi] \\notin \\mathcal{D}$! Dobbiamo allargare lo spazio delle prove!'
          }
        },
        {
          phase: 1,
          label: '2 · Teorema 5.1 & Spazio di Schwartz $\\mathcal{S}$ ("funzioni temperate" in Garbo)',
          text: 'Per risolvere il problema serve uno spazio di prove <strong>chiuso rispetto a $\\F$</strong>! Il <strong>Teorema 5.1</strong> garantisce che lo spazio $\\mathcal{S}$ delle funzioni $\\phi \\in C^\\infty(\\R)$ a <strong>decrescenza rapida</strong> — cioè tali che $\\lim_{|t|\\to\\infty} |t^k \\phi^{(p)}(t)| = 0$ per ogni $k, p \\in \\N_0$ — ha proprio questa proprietà magica: $\\phi \\in \\mathcal{S} \\iff \\Phi = \\F[\\phi] \\in \\mathcal{S}$! Un esempio celebre è la gaussiana $e^{-t^2} \\in \\mathcal{S}$ (la sua trasformata $\\sqrt{\\pi}e^{-\\pi^2 f^2}$ è ancora in $\\mathcal{S}$!). E vale <strong>$\\mathcal{D} \\subset \\mathcal{S} \\subset \\mathcal{E}$</strong>!',
          speak: 'La soluzione arriva dal Teorema cinque punto uno di Garbo e dallo spazio S maiuscolo, lo spazio di Schwartz, che Garbo chiama spazio delle funzioni temperate! Chi abita dentro S? Tutte le funzioni infinitamente derivabili che, insieme a tutte le loro derivate, scendono a zero all’infinito più velocemente di qualunque potenza t alla k! Il Teorema cinque punto uno ci assicura il miracolo: se phi appartiene ad S, allora anche la sua Trasformata di Fourier Phi maiuscolo appartiene ad S! Quindi S è perfettamente chiuso rispetto a Fourier! L’esempio più famoso è la gaussiana e alla meno t quadro, che non sta in D ma sta benissimo in S! Abbiamo così la scala completa delle prove: D contenuto in S, contenuto in E!',
          formula: {
            tex: '\\phi \\in \\mathcal{S} \\;\\Longleftrightarrow\\; \\lim_{|t|\\to\\infty} \\left|t^k \\phi^{(p)}(t)\\right| = 0 \\;\\;\\forall\\,k,p \\in \\N_0 \\qquad (\\text{es. } e^{-t^2} \\in \\mathcal{S})',
            meaning: 'Allargando le funzioni di prova da $\\mathcal{D}$ a $\\mathcal{S}$, lo spazio duale si restringe: $\\mathcal{E}\' \\subset \\mathcal{S}\' \\subset \\mathcal{D}\'$!'
          }
        },
        {
          phase: 2,
          label: '3 · Distribuzioni Temperate $\\mathcal{S}\'$ e definizione finale (Teorema 15!)',
          text: 'I funzionali lineari e continui su $\\mathcal{S}$ si chiamano <strong>distribuzioni temperate</strong> e formano lo spazio <strong>$\\mathcal{S}\'$</strong> ($\\mathcal{E}\' \\subset \\mathcal{S}\' \\subset \\mathcal{D}\'$). Attenzione: una funzione <em>solo</em> localmente sommabile come $e^{t^2}$ sta in $\\mathcal{D}\'$ ma NON in $\\mathcal{S}\'$ (cresce troppo velocemente!); in $\\mathcal{S}\'$ entrano invece tutte le funzioni a crescita al più polinomiale, quindi TUTTI i segnali di energia e di potenza dell’ingegneria! Per ogni $T \\in \\mathcal{S}\'$ definiamo infine: <strong>$\\inner{\\F[T]}{\\phi_f} = \\inner{T}{\\Phi_t}$</strong> e <strong>$\\inner{\\F^{-1}[T]}{\\Phi_t} = \\inner{T}{\\phi_f}$</strong>!',
          speak: 'I funzionali lineari e continui definiti sullo spazio S si chiamano distribuzioni temperate e formano lo spazio S primo. Nota l’inversione delle inclusioni: E primo è contenuto in S primo, che è contenuto in D primo! Una domanda trabocchetto all’orale è questa: una funzione localmente sommabile sta sempre in S primo? No! Ad esempio e alla t quadro sta in D primo ma cresce troppo in fretta per stare in S primo! Ci stanno però tutti i segnali a energia finita e a potenza finita che ci interessano! E finalmente possiamo pronunciare la definizione del Teorema quindici: la Trasformata di Fourier di T è quella distribuzione temperata che agisce su phi di f esattamente come T agirebbe sulla trasformata Phi maiuscolo di t di phi di f!',
          formula: {
            tex: '\\inner{\\F[T]}{\\phi_f} = \\inner{T}{\\Phi_t} \\quad (\\Phi_t = \\F[\\phi_f]), \\qquad \\inner{\\F^{-1}[T]}{\\Phi_t} = \\inner{T}{\\phi_f} \\qquad \\forall\\,\\phi, \\Phi \\in \\mathcal{S}',
            meaning: 'Ora possiamo trasformare $1$, $\\delta$, $\\cos$, $\\sin$, segnali periodici, $\\sgm(t)$ e $u(t)$ con rigore assoluto!'
          }
        }
      ],
      draw: drawStep8
    },
    {
      id: 'supporto-limitato-notevoli',
      topic: '4.6 · 🏆 Teorema 16 (Orale) & Trasformate Notevoli',
      title: '🏆 Teorema 16 ($T \\in \\mathcal{E}\' \\Rightarrow \\F[T] \\in C^\\infty$) e le Trasformate Notevoli',
      analogy: 'Se una distribuzione vive in una scatola finita ($\\mathcal{E}\'$), la sua trasformata è una funzione liscia all’infinito che calcoli in un attimo dando in pasto $e^{-j2\\pi ft}$ a $T$!',
      canvasTag: 'T ∈ E′ → F[T] = ⟨T, e^(-j2πft)⟩ ∈ C^∞ + Trasformate base',
      jumpHref: '#sec-fourier-distribuzioni',
      jumpLabel: 'Rileggi il Teorema 16 e la Tabella 5.1 ↓',
      tip: '<strong>Refuso negli appunti da evitare all’orale:</strong> in <code>Teoremi teoria</code> p. 26 è scritto $\\mathbb{C}^\\infty$ (col simbolo dei numeri complessi!) — la classe delle funzioni infinitamente derivabili si scrive <strong>$C^\\infty$</strong> (cioè lo spazio $\\mathcal{E}$)!',
      beats: [
        {
          phase: 0,
          label: '1 · Teorema 16 (Passo 1): formula $\\F[T](f) = \\inner{T}{e^{-j2\\pi ft}}$ per $T \\in \\mathcal{E}\'$',
          text: 'Se $x(t) \\in \\Lone$ ha supporto limitato, $\\inner{\\F[x]}{\\phi_f} = \\int_{-\\infty}^{+\\infty} \\big(\\int_{-\\infty}^{+\\infty} x(t)e^{-j2\\pi ft}\\dd t\\big)\\phi(f)\\dd f$. Poiché per ogni $f$ fissato la funzione $t \\mapsto e^{-j2\\pi ft}$ appartiene a $\\mathcal{E} = C^\\infty(\\R)$, per ogni distribuzione a supporto limitato <strong>$T \\in \\mathcal{E}\'$</strong> ha perfettamente senso definire la <strong>funzione ordinaria di $f$</strong>: $\\F[T](f) = \\inner{T}{e^{-j2\\pi ft}}$ (e analogamente $\\F^{-1}[T](t) = \\inner{T}{e^{+j2\\pi ft}}$)!',
          speak: 'Passiamo subito al Teorema sedici, un altro classico dell’orale: cosa succede quando la distribuzione T ha supporto limitato, cioè abita in E primo? Siccome per ogni frequenza f fissata l’esponenziale complesso e alla meno j due pi greco f t è una funzione liscia di classe C infinito rispetto a t, cioè abita in E, una distribuzione T di E primo può mangiarselo direttamente! Dunque la sua Trasformata di Fourier non è solo una distribuzione astratta, ma una vera e propria funzione ordinaria di f data semplicemente dalla coppia duale T applicata ad e alla meno j due pi greco f t! E allo stesso modo l’antitrasformata è T applicata ad e alla più j due pi greco f t!',
          formula: {
            tex: '\\F[T](f) = \\inner{T}{e^{-j2\\pi ft}}, \\qquad \\F^{-1}[T](t) = \\inner{T}{e^{+j2\\pi ft}} \\qquad \\forall\\,T \\in \\mathcal{E}\'',
            meaning: 'Esempi immediati in un secondo: $\\F[\\delta] = \\inner{\\delta}{e^{-j2\\pi ft}} = e^0 = 1$, e $\\F[\\delta(t - t_0)] = e^{-j2\\pi f t_0}$!'
          }
        },
        {
          phase: 1,
          label: '2 · Teorema 16 (Passo 2): dimostrazione che $\\F[T](f) \\in C^\\infty(\\R)$!',
          text: 'Calcoliamo la derivata di $\\F[T](f)$ col limite del rapporto incrementale! Grazie a linearità e continuità di $T \\in \\mathcal{E}\'$, possiamo portare $\\frac{1}{\\Delta f}$ e $\\lim_{\\Delta f \\to 0}$ <strong>dentro</strong> la coppia duale: $\\frac{\\dd}{\\dd f}\\F[T](f) = \\inner{T}{\\lim_{\\Delta f \\to 0}\\frac{e^{-j2\\pi(f+\\Delta f)t} - e^{-j2\\pi ft}}{\\Delta f}} = \\inner{T}{-j2\\pi t\\,e^{-j2\\pi ft}}$. Poiché anche $-j2\\pi t\\,e^{-j2\\pi ft} \\in \\mathcal{E}$, la derivata esiste finita ovunque (quindi $\\F[T]$ è derivabile e continua!). Iterando $n$ volte, $(-j2\\pi t)^n e^{-j2\\pi ft} \\in \\mathcal{E}$: dunque <strong>$\\F[T] \\in C^\\infty(\\R)$</strong>!',
          speak: 'Adesso dimostriamo la parte più elegante del Teorema sedici: perché F di T è addirittura infinitamente derivabile, cioè di classe C infinito? Scriviamo il limite per delta f che va a zero del rapporto incrementale tra F di T in f più delta f e F di T in f. Poiché T è un funzionale lineare e continuo su E, possiamo portare la frazione e il limite direttamente dentro le parentesi angolari! Il limite del rapporto incrementale dell’esponenziale è banalmente meno j due pi greco t per e alla meno j due pi greco f t, che è ancora una funzione liscia dello spazio E! Dunque la derivata prima esiste finita per ogni f, quindi la funzione è anche continua. Ripetendo il trucco n volte, meno j due pi greco t alla n per l’esponenziale resta sempre in E: dimostrato che F di T è derivabile infinite volte!',
          formula: {
            tex: '\\lim_{\\Delta f\\to 0}\\frac{\\inner{T}{e^{-j2\\pi(f+\\Delta f)t}} - \\inner{T}{e^{-j2\\pi ft}}}{\\Delta f} = \\inner{T}{-j2\\pi t\\,e^{-j2\\pi ft}} \\;\\Longrightarrow\\; \\F[T] \\in C^\\infty(\\R) \\;\\blacksquare',
            meaning: 'Dualità bellissima: supporto LIMITATO nel tempo $\\Longleftrightarrow$ spettro LISCIO ALL’INFINITO in frequenza!'
          }
        },
        {
          phase: 2,
          label: '3 · Le Trasformate Notevoli base: $1$, $\\delta$, pettine di Dirac, $\\cos$, $\\sin$ e periodici',
          text: 'Con i Teoremi 15, 16 e Poisson calcoliamo subito mezza Tabella 5.1! (1) Costante $1$: $\\inner{\\F[1]}{\\phi_f} = \\int \\Phi(t)\\dd t = \\phi(0) = \\inner{\\delta}{\\phi_f} \\implies \\F[1] = \\delta(f)$. (2) Pettine di Dirac: $\\F[\\sum_n \\delta(t-nT)] = \\sum_n e^{-j2\\pi nfT} = \\frac{1}{T}\\sum_n \\delta(f - n/T)$ (per Poisson!). (3) $\\F[e^{j2\\pi f_0 t}] = \\delta(f - f_0)$, da cui per Eulero $\\F[\\cos(2\\pi f_0 t)] = \\frac{1}{2}[\\delta(f-f_0) + \\delta(f+f_0)]$, $\\F[\\sin(2\\pi f_0 t)] = \\frac{1}{2j}[\\delta(f-f_0) - \\delta(f+f_0)]$, e per ogni segnale periodico $s(t) = \\sum_n S_n e^{j2\\pi n t/T_0}$ si ha $\\F[s(t)] = \\sum_n S_n \\delta(f - n/T_0)$!',
          speak: 'Guarda che cascata di risultati immediati otteniamo adesso! Primo: per la costante uno, usando il Teorema quindici troviamo l’integrale di Phi maiuscolo di t, che è esattamente l’antitrasformata calcolata in f uguale zero, cioè phi di zero! Quindi la trasformata di uno è delta di f! Secondo: la trasformata di delta di t meno t con zero è l’esponenziale e alla meno j due pi greco f t con zero; quindi applicandola al treno di delta e usando la Formula di Poisson scopriamo che la trasformata di un pettine di impulsi spaziati di T è un pettine di impulsi in frequenza spaziati di uno su T e alti uno su T! Terzo: per Eulero il coseno diventa due delta positive in più e meno f zero alte un mezzo, il seno due delta opposte divise per due j, e un qualunque segnale periodico del Capitolo tre diventa una fila di delta pesate dai suoi coefficienti S con n!',
          formula: {
            tex: '\\F[1] = \\delta(f), \\quad \\F\\!\\left[\\sum_{n=-\\infty}^{+\\infty}\\delta(t-nT)\\right] = \\frac{1}{T}\\sum_{n=-\\infty}^{+\\infty}\\delta\\!\\left(f-\\frac{n}{T}\\right), \\quad \\F[\\cos(2\\pi f_0 t)] = \\frac{\\delta(f-f_0)+\\delta(f+f_0)}{2}',
            meaning: 'E per un segnale periodico: $\\F\\!\\left[\\sum_{n=-\\infty}^{+\\infty} S_n e^{j2\\pi n t/T_0}\\right] = \\sum_{n=-\\infty}^{+\\infty} S_n\\,\\delta\\!\\left(f - \\frac{n}{T_0}\\right)$!'
          }
        }
      ],
      draw: drawStep9
    },
    {
      id: 'fourier-sgm-u-primitiva',
      topic: '4.6 · 🏆 Orale: F[sgm], F[u], Teorema 18 e Primitiva',
      title: '🏆 Dimostrazioni d’Orale: $\\F[\\sgm(t)]$, $\\F[u(t)]$, Convoluzione (Th. 18) e Primitiva',
      analogy: 'Il gradino $u(t)$ è metà costante ($\\frac{1}{2} \\to \\frac{1}{2}\\delta(f)$) e metà funzione segno ($\\frac{1}{2}\\sgm(t) \\to \\Pf(\\frac{1}{j2\\pi f})$): due pezzi, due termini nello spettro!',
      canvasTag: 'u(t) = 1/2 + (1/2)sgm(t) ↔ (1/2)δ(f) + Pf(1/(j2πf))',
      jumpHref: '#sec-fourier-distribuzioni',
      jumpLabel: 'Rileggi le 3 dimostrazioni complete ↓',
      tip: '<strong>Trappola mortale corretta (<code>Teoremi teoria</code> p. 59):</strong> nella trasformata della primitiva il coefficiente di $\\delta(f)$ è $\\dfrac{s(+\\infty) \\mathbf{+} s(-\\infty)}{2}$ col segno <strong>PIÙ</strong> (mai meno!), e non dimenticare $\\Pf(\\cdot)$!',
      beats: [
        {
          phase: 0,
          label: '1 · Dimostrazione d’orale di $\\F[\\sgm(t)] = \\frac{1}{j\\pi}\\Pf(f^{-1})$ e $\\F[u(t)]$',
          text: 'Applichiamo il Teorema 15 a $\\sgm(t)$: spezzando $(-\\infty, 0)$ e $(0, +\\infty)$ e ponendo $t \\to -t$ sul primo pezzo otteniamo $\\int_0^{+\\infty} \\big(\\int \\varphi(f)(e^{-j2\\pi ft} - e^{j2\\pi ft})\\dd f\\big)\\dd t = -2j\\lim_{T\\to\\infty}\\int_{-\\infty}^{+\\infty}\\varphi(f)\\big(\\int_0^T \\sin(2\\pi ft)\\dd t\\big)\\dd f = \\lim_{T\\to\\infty}\\int_0^{+\\infty} \\frac{\\varphi(f) - \\varphi(-f)}{j\\pi f}(1 - \\cos(2\\pi fT))\\dd f$. Per il <strong>Lemma di Riemann-Lebesgue</strong> il pezzo col $\\cos(2\\pi fT)$ tende a $0$, lasciando esattamente $\\frac{1}{j\\pi}\\inner{\\Pf(f^{-1})}{\\varphi_f}$! Poi da $u(t) = \\frac{1}{2} + \\frac{1}{2}\\sgm(t)$ segue subito $\\F[u(t)] = \\frac{1}{2}\\delta(f) + \\Pf\\!\\left(\\frac{1}{j2\\pi f}\\right)$!',
          speak: 'Adesso vediamo tre dimostrazioni che Garbo chiede spessissimo agli orali! Prima: la trasformata della funzione segno sgm di t. Applichiamo il Teorema quindici, spezziamo il tempo in negativo e positivo e ribaltiamo il tratto negativo: dentro spunta e alla meno j due pi greco f t meno e alla più j due pi greco f t, cioè meno due j seno di due pi greco f t! Scriviamo l’integrale fino a infinito come limite per T che va a infinito dell’integrale da zero a T, scambiamo gli integrali e integriamo il seno ottenendo uno meno coseno di due pi greco f T diviso j pi greco f! Per simmetria riduciamo a f positivo ottenendo phi di f meno phi di meno f diviso j pi greco f, moltiplicato per uno meno coseno. Per il Lemma di Riemann-Lebesgue, il termine che oscilla col coseno di due pi greco f T va a zero all’infinito, e resta esattamente uno su j pi greco per la Pseudofunzione di uno su f! E siccome il gradino è un mezzo più un mezzo segno, la trasformata di u di t è subito un mezzo delta di f più la pseudofunzione di uno su j due pi greco f!',
          formula: {
            tex: '\\F[\\sgm(t)] = \\frac{1}{j\\pi}\\Pf\\!\\left(\\frac{1}{f}\\right), \\qquad \\F[u(t)] = \\frac{1}{2}\\delta(f) + \\Pf\\!\\left(\\frac{1}{j2\\pi f}\\right)',
            meaning: 'Il pezzo $\\frac{1}{2}\\delta(f)$ rappresenta esattamente il valor medio (componente continua) $\\frac{1}{2}$ del gradino unitario!'
          }
        },
        {
          phase: 1,
          label: '2 · Teorema 18 (Orale): $\\F[U * V] = \\F[U]\\cdot\\F[V]$ e Derivazione $(j2\\pi f)^m\\F[T]$',
          text: 'Nel <strong>Teorema 18</strong> ($U \\in \\mathcal{S}\'$ temperata, $V \\in \\mathcal{E}\'$ a supporto limitato — o $V$ regolare da $v \\in \\mathcal{S}$): $\\inner{\\F[U*V]}{\\phi_f} = \\inner{U_\\tau}{\\inner{V_\\vartheta}{\\int \\phi(f)e^{-j2\\pi f(\\tau+\\vartheta)}\\dd f}} = \\inner{U_\\tau}{\\int \\phi(f)\\underbrace{\\inner{V_\\vartheta}{e^{-j2\\pi f\\vartheta}}}_{\\F[V] \\in C^\\infty}\\,e^{-j2\\pi f\\tau}\\dd f} = \\inner{U_\\tau}{\\F[\\F[V]\\phi_f]} = \\inner{\\F[U]\\cdot\\F[V]}{\\phi_f}$! E per la <strong>derivazione</strong>: $\\F[T^{(m)}] = (j2\\pi f)^m \\F[T]$ e $\\F^{-1}[T^{(m)}] = (-j2\\pi t)^m \\F^{-1}[T]$ (con la variabile $t$ corretta!).',
          speak: 'Seconda dimostrazione d’orale: il Teorema diciotto, la trasformata della convoluzione tra una distribuzione temperata U e una distribuzione a supporto limitato V! Scriviamo F di U convoluto V su phi come U in tau applicato a V in theta applicato alla trasformata di phi in tau più theta. Spezzando l’esponenziale in prodotto, V in theta agisce solo su e alla meno j due pi greco f theta, producendo proprio la funzione liscia F di V per il Teorema sedici! L’integrale rimasto dentro U in tau è allora la trasformata del prodotto F di V per phi di f: riapplicando il Teorema quindici otteniamo F di U per F di V! E ricordati anche la regola della derivata nel tempo: derivare m volte equivale a moltiplicare la trasformata per j due pi greco f elevato alla m!',
          formula: {
            tex: '\\F[U * V] = \\F[U]\\cdot\\F[V], \\qquad \\F[T^{(m)}] = (j2\\pi f)^m\\F[T], \\qquad \\F[T_{t - t_0}] = e^{-j2\\pi f t_0}\\F[T]',
            meaning: 'Anche in frequenza (corretto da Garbo Eq. 5.9.8 &amp; 5.9.16): $\\F^{-1}[T^{(m)}] = (-j2\\pi t)^m\\F^{-1}[T]$ e $\\F^{-1}[T_{f-f_0}] = e^{j2\\pi f_0 t}\\F^{-1}[T]$!'
          }
        },
        {
          phase: 2,
          label: '3 · Domanda d’Orale (12/11/2021): Trasformata della Primitiva a partire dalla Derivata!',
          text: 'Se $s(t)$ ha limiti finiti $s(\\pm\\infty)$ e $s\' \\in \\mathcal{E}\'$ (con trasformata $S_D(f) = \\F[s\'(t)]$), scriviamo la primitiva come convoluzione col gradino: $s(t) = \\int_{-\\infty}^t s\'(\\tau)\\dd\\tau + s(-\\infty) = (s\' * u)(t) + s(-\\infty)$. Trasformando col Teorema 18, congelando $S_D(f)\\delta(f) = S_D(0)\\delta(f)$ e usando $S_D(0) = \\int_{-\\infty}^{+\\infty} s\'(\\tau)\\dd\\tau = s(+\\infty) - s(-\\infty)$, troviamo $\\frac{1}{2}(s(+\\infty) - s(-\\infty)) + s(-\\infty) = \\mathbf{\\frac{s(+\\infty) + s(-\\infty)}{2}}$!',
          speak: 'Terza dimostrazione d’orale, chiesta specificamente il dodici novembre duemilaventuno: come trovare la trasformata di un segnale s di t conoscendo la trasformata S con D di f della sua derivata! Scriviamo s di t come integrale da meno infinito a t di s primo più il valore iniziale s di meno infinito, cioè s primo convoluto il gradino u di t, più la costante s di meno infinito! Trasformiamo col Teorema diciotto: esce S con D di f che moltiplica un mezzo delta di f più la pseudofunzione di uno su j due pi greco f, più s di meno infinito per delta di f. Davanti alla delta congeliamo S con D in zero, che è l’integrale di s primo, cioè s a più infinito meno s a meno infinito! Facendo la somma dei due pezzi davanti alla delta di f, meno un mezzo più uno fa più un mezzo: otteniamo la media dei due asintoti, s a più infinito PIÙ s a meno infinito, tutto diviso due, per delta di f! Ricorda sempre il segno PIÙ!',
          formula: {
            tex: 'S(f) = \\frac{s(+\\infty) + s(-\\infty)}{2}\\,\\delta(f) + S_D(f)\\cdot\\Pf\\!\\left(\\frac{1}{j2\\pi f}\\right) \\qquad \\big(S_D(f) = \\F[s\'(t)]\\big)',
            meaning: 'Test istantaneo sulla costante $s(t) = c$: $S_D = 0$, e $\\frac{c+c}{2}\\delta(f) = c\\,\\delta(f)$! (Nell’Es. 5.4 di Garbo il risultato corretto è $\\sinc(fT)\\Pf(\\frac{1}{j\\pi f})$, senza il 2 di troppo!)'
          }
        }
      ],
      draw: drawStep10
    },
    {
      id: 'mappa-finale-cap04',
      topic: '4.8 · Riepilogo & Strategia d’Esame',
      title: 'Mappa Completa del Capitolo 04 e Scaletta Perfetta per l’Orale',
      analogy: 'Hai costruito un arsenale completo: dalla singola funzione di prova $\\phi_a(t)$ fino alla Trasformata di Fourier di qualunque segnale di potenza!',
      canvasTag: 'Mappa dei 6 Pilastri del Capitolo 04',
      jumpHref: '#sec-checklist',
      jumpLabel: 'Spunta la Checklist Orale ↓',
      tip: '<strong>Top 3 domande all’orale di Garbo sul Cap. 04:</strong> (1) Trasformata di una distribuzione &amp; spazio $\\mathcal{S}$ (7 volte!); (2) Formula di Poisson (6 volte!); (3) $\\F[\\sgm(t)]$, $\\F[u(t)]$, primitiva e condizioni sui supporti della convoluzione!',
      beats: [
        {
          phase: 0,
          label: '1 · La catena dei 3 spazi di prove e dei 3 spazi di distribuzioni',
          text: 'Tieni sempre stampata in testa la doppia inclusione inversa: <strong>$\\mathcal{D} \\subset \\mathcal{S} \\subset \\mathcal{E} \\iff \\mathcal{E}\' \\subset \\mathcal{S}\' \\subset \\mathcal{D}\'$</strong>. Su $\\mathcal{D}$ vivono tutte le distribuzioni ($\\mathcal{D}\'$), dove possiamo sempre derivare ($\\inner{T^{(k)}}{\\phi} = (-1)^k\\inner{T}{\\phi^{(k)}}$); su $\\mathcal{S}$ (funzioni a decrescenza rapida, chiuso rispetto a $\\F$) vivono le distribuzioni temperate ($\\mathcal{S}\'$), dove esiste la Trasformata di Fourier; su $\\mathcal{E} = C^\\infty$ vivono le distribuzioni a supporto limitato ($\\mathcal{E}\'$), la cui trasformata è $C^\\infty$ e si calcola subito con $\\inner{T}{e^{-j2\\pi ft}}$!',
          speak: 'Eccoci all’ultimo step: mettiamo in ordine tutta la mappa del Capitolo quattro così la puoi rivedere in un colpo d’occhio prima dell’esame! Il cuore dell’architettura è la catena inversa degli spazi: D contenuto in S contenuto in E per le funzioni di prova, che si ribalta in E primo contenuto in S primo contenuto in D primo per le distribuzioni! D primo è l’ambiente generale dove ogni segnale è infinitamente derivabile; S primo è l’ambiente della Trasformata di Fourier; E primo è l’ambiente delle distribuzioni a supporto limitato, dove la trasformata diventa una funzione liscia C infinito!',
          formula: {
            tex: '\\mathcal{D} \\subset \\mathcal{S} \\subset \\mathcal{E} \\quad\\Longleftrightarrow\\quad \\mathcal{E}\' \\subset \\mathcal{S}\' \\subset \\mathcal{D}\'',
            meaning: 'Più allarghi le funzioni di prova, più stringi le distribuzioni che riescono a lavorarci sopra!'
          }
        },
        {
          phase: 1,
          label: '2 · I 4 errori classici nei PDF del corso da NON copiare mai!',
          text: 'Se studi dai PDF ufficiali e dagli appunti degli studenti, fai tesoro di queste 4 correzioni salvavita: (1) convergenza in $\\mathcal{D}$ è <strong>uniforme</strong> e il supporto usa insiemi <strong>aperti</strong>; (2) nel Valore Principale $\\VP$ tieni un <strong>unico limite</strong> $\\lim_{\\varepsilon\\to 0^+}$; (3) nella trasformata della primitiva metti il segno <strong>PIÙ</strong> in $\\frac{s(+\\infty) + s(-\\infty)}{2}\\delta(f)$ e NON dimenticare $\\Pf(\\cdot)$; (4) negli esercizi di derivazione/integrazione grafica controlla SEMPRE parità, area zero e salti da negativo a zero (che sono POSITIVI!).',
          speak: 'Ricorda anche i quattro campanelli d’allarme che ti mettono al riparo dai refusi presenti nei PDF! Uno: nella convergenza in D di sempre convergenza uniforme, e nel supporto di sempre insiemi aperti! Due: nel Valore Principale di Cauchy non spezzare mai il limite in due limiti separati! Tre: nella trasformata della primitiva ricorda il segno più dentro s a più infinito più s a meno infinito mezzi per delta di f, e ricorda la pseudofunzione! Quattro: in ogni esercizio grafico controlla sempre in cinque secondi la regola della parità e la regola dell’area totale!',
          formula: {
            tex: 's(t)\\text{ dispari} \\Rightarrow s\'(t)\\text{ pari}, \\qquad \\int_{-\\infty}^{+\\infty} s\'(t)\\dd t = s(+\\infty) - s(-\\infty)',
            meaning: 'Questi due controlli da 5 secondi scovano istantaneamente qualsiasi errore di segno sulle $\\delta$!'
          }
        },
        {
          phase: 2,
          label: '3 · Ora tocca a te: i 4 Laboratori e gli 8 Esercizi Ufficiali!',
          text: 'Sei pronto per mettere le mani in pasta! Scorri qui sotto per giocare con i <strong>4 Laboratori Canvas interattivi</strong> (Delta di Dirac $n\\Pi(nt)$, Valore Principale $\\VP$, Derivatore Grafico Live e Formula di Poisson animata!), poi affronta gli <strong>8 esercizi ufficiali svolti</strong> e spunta la Checklist finale. E al prossimo capitolo faremo esplodere tutta questa potenza dentro la <strong>Trasformata di Fourier e Convoluzione</strong>!',
          speak: 'Complimenti, hai completato tutta la videolezione del Capitolo quattro! Adesso ti consiglio di divertirti coi quattro laboratori interattivi qui sotto, soprattutto quello sul Valore Principale e quello sulla Formula di Poisson, e poi provare a rifare da solo gli otto esercizi ufficiali di Comitini e Garbo controllando i passaggi nelle soluzioni! Quando sei pronto, ci vediamo al Capitolo cinque!',
          formula: {
            tex: '\\frac{1}{T}\\sum_{n=-\\infty}^{+\\infty} e^{j2\\pi n \\frac{t}{T}} = \\sum_{k=-\\infty}^{+\\infty}\\delta(t - kT) \\quad\\longleftrightarrow\\quad \\text{Pronto per il Cap. 05!}',
            meaning: 'Capitolo 04 completato — ottimo lavoro!'
          }
        }
      ],
      draw: drawStep11
    }
  ];

  /* ------------------------------------------------------------------------
     2. ACCESSO ALLE UTILITY GRAFICHE CONDIVISE (videolezione-engine.js)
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

  function drawDelta(ctx, x, oy, dy, color, label) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.6;
    const yTip = oy - dy;
    ctx.beginPath();
    ctx.moveTo(x, oy);
    ctx.lineTo(x, yTip);
    ctx.stroke();
    const s = dy >= 0 ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(x, yTip);
    ctx.lineTo(x - 5.5, yTip + 9 * s);
    ctx.lineTo(x + 5.5, yTip + 9 * s);
    ctx.closePath();
    ctx.fill();
    if (label) {
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, dy >= 0 ? yTip - 7 : yTip + 14);
    }
    ctx.restore();
  }

  function bumpPhi(t, a) {
    if (Math.abs(t) >= a - 1e-4) return 0;
    return Math.exp((a * a) / (t * t - a * a));
  }

  /* ------------------------------------------------------------------------
     3. I 12 RENDERER ANIMATI SU CANVAS (Zero sovrapposizioni, HiDPI)
     ------------------------------------------------------------------------ */

  // Step 0: Gradino u(t), sensore di misura φ(t) e tubicino convergenza uniforme
  function drawStep0(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 34, padR = 24, padT = 50, padB = 34;
    const ox = W / 2, oy = H * 0.70;

    if (st.beat === 0) {
      drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 't', 'u(t)');
      const hStep = H * 0.34;
      ctx.strokeStyle = COL.cyan; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(padL + 10, oy);
      ctx.lineTo(ox, oy);
      ctx.moveTo(ox, oy - hStep);
      ctx.lineTo(W - padR - 12, oy - hStep);
      ctx.stroke();
      // Muro verticale lampeggiante
      const pulse = 0.45 + 0.55 * Math.abs(Math.sin(st.time * 3));
      ctx.strokeStyle = `rgba(248, 113, 113, ${pulse.toFixed(2)})`;
      ctx.setLineDash([5, 4]); ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox, oy - hStep - 22); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = COL.coral; ctx.font = '700 12px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('Salto in t = 0: pendenza = +∞ ?!', ox + 12, oy - hStep - 12);
      drawPill(ctx, W / 2, 12, 'Muro 1: u(t) non è derivabile in senso classico!', COL.coral, null, { align: 'center', maxWidth: W - 28 });
    } else if (st.beat === 1) {
      drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 't', 'media');
      const shift = Math.sin(st.time * 1.1) * (W * 0.16);
      const aPx = W * 0.17;
      // Campana di misura phi(t)
      ctx.fillStyle = COL.emeraldSoft;
      ctx.strokeStyle = COL.emerald; ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(ox + shift - aPx, oy);
      for (let i = 0; i <= 120; i++) {
        const u = -1 + (2 * i) / 120;
        const x = ox + shift + u * aPx;
        const y = oy - (bumpPhi(u, 1) / Math.exp(-1)) * (H * 0.36);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(ox + shift + aPx, oy); ctx.closePath(); ctx.fill();
      ctx.stroke();
      ctx.fillStyle = COL.emerald; ctx.font = '700 11.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('φ(t) finestra liscia', ox + shift, oy - H * 0.40);
      ctx.fillStyle = COL.amber;
      ctx.fillText('Misura = ⟨T, φ⟩ = ∫ f(t) φ(t) dt', W / 2, H - 14);
      drawPill(ctx, W / 2, 12, 'Idea di Schwartz: definisci T tramite la coppia duale ⟨T, φ⟩', COL.emerald, null, { align: 'center', maxWidth: W - 28 });
    } else {
      drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy - 22, 'x', 'f_m(x)');
      const oy2 = oy - 22;
      const epsPx = 28 * (0.35 + 0.65 * (0.5 + 0.5 * Math.cos(st.time * 1.3)));
      // Tubicino +/- eps attorno alla curva limite
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const x = padL + 10 + (i / 140) * (W - padL - padR - 20);
        const u = (x - ox) / (W * 0.3);
        const base = oy2 - 36 * Math.exp(-u * u) * Math.cos(u * 1.4);
        if (i === 0) ctx.moveTo(x, base - epsPx); else ctx.lineTo(x, base - epsPx);
      }
      for (let i = 140; i >= 0; i--) {
        const x = padL + 10 + (i / 140) * (W - padL - padR - 20);
        const u = (x - ox) / (W * 0.3);
        const base = oy2 - 36 * Math.exp(-u * u) * Math.cos(u * 1.4);
        ctx.lineTo(x, base + epsPx);
      }
      ctx.closePath(); ctx.fill();
      // Curva limite f(x)
      ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const x = padL + 10 + (i / 140) * (W - padL - padR - 20);
        const u = (x - ox) / (W * 0.3);
        const base = oy2 - 36 * Math.exp(-u * u) * Math.cos(u * 1.4);
        if (i === 0) ctx.moveTo(x, base); else ctx.lineTo(x, base);
      }
      ctx.stroke();
      // Curva approssimante f_m(x) dentro il tubo
      ctx.strokeStyle = COL.amber; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const x = padL + 10 + (i / 140) * (W - padL - padR - 20);
        const u = (x - ox) / (W * 0.3);
        const base = oy2 - 36 * Math.exp(-u * u) * Math.cos(u * 1.4) + 0.65 * epsPx * Math.sin(u * 5 + st.time * 2);
        if (i === 0) ctx.moveTo(x, base); else ctx.lineTo(x, base);
      }
      ctx.stroke();
      ctx.fillStyle = COL.amber; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('Tubicino ±ε si stringe ovunque contemporaneamente (sup |f_m - f| → 0)', W / 2, H - 12);
      drawPill(ctx, W / 2, 12, 'Convergenza Uniforme (f_m ⇉ f): richiesta per lo spazio D!', COL.cyan, null, { align: 'center', maxWidth: W - 28 });
    }
  }

  // Step 1: Campana φ_a(t) ∈ D con supporto [-a, +a] e aperto comune A
  function drawStep1(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 34, padR = 24, padT = 50, padB = 38;
    const ox = W / 2, oy = H * 0.72;
    drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 't', 'φₐ(t)');

    const span = (W - padL - padR) * 0.38;
    const aNorm = st.beat === 1 ? (0.65 + 0.18 * Math.sin(st.time * 1.2)) : 0.72;
    const aPx = span * aNorm;
    const hPeak = H * 0.38;

    if (st.beat >= 2) {
      // Aperto comune A = (-M, M)
      const mPx = span * 1.05;
      ctx.fillStyle = 'rgba(167, 139, 250, 0.12)';
      ctx.fillRect(ox - mPx, padT + 10, mPx * 2, oy - padT - 10);
      ctx.strokeStyle = COL.violet; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5;
      ctx.strokeRect(ox - mPx, padT + 10, mPx * 2, oy - padT - 10);
      ctx.setLineDash([]);
      ctx.fillStyle = COL.violet; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'right';
      ctx.fillText('Aperto limitato A', ox + mPx - 6, padT + 26);
    }

    // Campana φ_a(t)
    ctx.fillStyle = COL.cyanSoft;
    ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(padL + 8, oy);
    for (let x = padL + 8; x <= W - padR - 8; x += 2) {
      const u = (x - ox) / aPx;
      const v = bumpPhi(u, 1) / Math.exp(-1);
      ctx.lineTo(x, oy - v * hPeak);
    }
    ctx.lineTo(W - padR - 8, oy);
    ctx.closePath(); ctx.fill();

    ctx.beginPath();
    for (let x = padL + 8; x <= W - padR - 8; x += 2) {
      const u = (x - ox) / aPx;
      const v = bumpPhi(u, 1) / Math.exp(-1);
      if (x === padL + 8) ctx.moveTo(x, oy - v * hPeak); else ctx.lineTo(x, oy - v * hPeak);
    }
    ctx.stroke();

    // Punti -a, +a e massimo 1/e
    ctx.fillStyle = COL.amber;
    ctx.beginPath(); ctx.arc(ox - aPx, oy, 4, 0, Math.PI * 2); ctx.arc(ox + aPx, oy, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = COL.emerald;
    ctx.beginPath(); ctx.arc(ox, oy - hPeak, 4.5, 0, Math.PI * 2); ctx.fill();

    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.amber; ctx.textAlign = 'center';
    ctx.fillText('-a', ox - aPx, oy + 16);
    ctx.fillText('+a', ox + aPx, oy + 16);
    ctx.fillStyle = COL.emerald; ctx.textAlign = 'left';
    ctx.fillText('1/e ≈ 0.368', ox + 8, oy - hPeak + 4);
    ctx.fillStyle = COL.muted; ctx.textAlign = 'center';
    ctx.fillText('φₐ ≡ 0 fuori da [-a, +a] (tutte le derivate = 0 in ±a!)', W / 2, H - 10);

    const msg = st.beat === 0
      ? 'Spazio D = C_c^∞(R): lisce all’infinito + supporto limitato'
      : (st.beat === 1 ? 'Campana φₐ(t) = exp(a²/(t²-a²)): dimostra che D non è vuoto!' : 'Convergenza in D: supporti in A + φ_k^(n) ⇉ φ^(n) uniforme!');
    drawPill(ctx, W / 2, 12, msg, st.beat >= 2 ? COL.violet : COL.cyan, null, { align: 'center', maxWidth: W - 28 });
  }

  // Step 2: Rettangoli n*Pi(nt) -> Delta di Dirac + campionamento phi(t0)
  function drawStep2(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 34, padR = 24, padT = 50, padB = 34;
    const ox = W / 2, oy = H * 0.74;
    drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 't', 'f_n(t)');

    // Curva phi(t) di sfondo
    const span = (W - padL - padR) * 0.44;
    const phiVal = (u) => 0.55 + 0.35 * Math.cos(2.3 * u) * Math.exp(-0.22 * u * u);
    const ySc = H * 0.34;
    ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 180; i++) {
      const u = -2.2 + (4.4 * i) / 180;
      const x = ox + (u / 2.2) * span;
      const y = oy - phiVal(u) * ySc;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    if (st.beat === 0) {
      // Gradino u(t) che integra phi su [0, +infty)
      ctx.fillStyle = COL.emeraldSoft;
      ctx.beginPath(); ctx.moveTo(ox, oy);
      for (let i = 0; i <= 90; i++) {
        const u = (2.2 * i) / 90;
        ctx.lineTo(ox + (u / 2.2) * span, oy - phiVal(u) * ySc);
      }
      ctx.lineTo(ox + span, oy); ctx.closePath(); ctx.fill();
      ctx.fillStyle = COL.emerald; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('⟨u, φ⟩ = ∫₀⁺∞ φ(t) dt (Regolare)', ox + 10, oy - ySc * 0.45);
      drawPill(ctx, W / 2, 12, 'Distribuzioni regolari: T_f(φ) = ∫ f(t)φ(t) dt', COL.emerald, null, { align: 'center', maxWidth: W - 28 });
    } else if (st.beat === 1) {
      // Delta campionatrice in t0 animato
      const t0 = 0.9 * Math.sin(st.time * 0.9);
      const x0 = ox + (t0 / 2.2) * span;
      const y0 = oy - phiVal(t0) * ySc;
      drawDelta(ctx, x0, oy, H * 0.44, COL.amber, 'δ(t - t₀)');
      ctx.fillStyle = COL.coral;
      ctx.beginPath(); ctx.arc(x0, y0, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = COL.coral; ctx.font = '700 11.5px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText(`φ(t₀) = ${phiVal(t0).toFixed(2)}`, x0 + 10, y0 - 6);
      drawPill(ctx, W / 2, 12, 'Delta di Dirac (singolare): ∫ δ(t - t₀) φ(t) dt = φ(t₀)', COL.amber, null, { align: 'center', maxWidth: W - 28 });
    } else {
      // Rettangolo n*Pi(nt) animato che si stringe e si alza mantenendo area = 1
      const prog = 0.5 - 0.5 * Math.cos(st.time * 1.15);
      const n = 1 + 14 * easeOutCubic(prog);
      const halfW = Math.max(2.5, (span * 0.42) / n);
      const hRect = Math.min(oy - padT - 12, 34 + (H * 0.42) * easeOutCubic(prog));
      ctx.fillStyle = COL.emeraldSoft;
      ctx.strokeStyle = COL.emerald; ctx.lineWidth = 2.2;
      ctx.fillRect(ox - halfW, oy - hRect, halfW * 2, hRect);
      ctx.strokeRect(ox - halfW, oy - hRect, halfW * 2, hRect);
      ctx.fillStyle = COL.emerald; ctx.font = '700 11.5px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText(`n ≈ ${n.toFixed(1)} · base 1/n · AREA = 1`, ox + halfW + 10, oy - hRect + 16);
      drawPill(ctx, W / 2, 12, 'n·Π(nt) → δ(t) in D′ (ma NON è di Cauchy in L²!)', COL.emerald, null, { align: 'center', maxWidth: W - 28 });
    }
  }

  // Step 3: Valore Principale di Cauchy VP & Pseudofunzione Pf(1/t)
  function drawStep3(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 34, padR = 24, padT = 50, padB = 34;
    const ox = W / 2, oy = (padT + H - padB) / 2;
    drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 't', 'φ(t)/t');

    const span = (W - padL - padR) / 2;
    const eps = st.beat === 0 ? 0.10 : (0.07 + 0.22 * (0.5 + 0.5 * Math.cos(st.time * 1.2)));
    const epsPx = eps * span * 0.5;
    const yMax = H * 0.32;
    const fn = (u) => Math.exp(-Math.pow(u - 0.35, 2)) / u;

    // Zona esclusa (-eps, +eps)
    if (st.beat >= 1) {
      ctx.fillStyle = 'rgba(251, 191, 36, 0.16)';
      ctx.fillRect(ox - epsPx, padT + 4, epsPx * 2, H - padB - padT - 4);
      ctx.strokeStyle = COL.amber; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(ox - epsPx, padT + 4); ctx.lineTo(ox - epsPx, H - padB);
      ctx.moveTo(ox + epsPx, padT + 4); ctx.lineTo(ox + epsPx, H - padB);
      ctx.stroke(); ctx.setLineDash([]);
    }

    // Lato sinistro (rosso)
    ctx.fillStyle = COL.coralSoft; ctx.strokeStyle = COL.coral; ctx.lineWidth = 2.3;
    ctx.beginPath(); ctx.moveTo(padL + 8, oy);
    for (let i = 0; i <= 100; i++) {
      const u = -2.0 + (i / 100) * (2.0 - eps);
      const x = ox + (u / 2.0) * span;
      const y = oy - clamp(fn(u) * 18, -yMax, yMax);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(ox - epsPx, oy); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Lato destro (verde)
    ctx.fillStyle = COL.emeraldSoft; ctx.strokeStyle = COL.emerald; ctx.lineWidth = 2.3;
    ctx.beginPath(); ctx.moveTo(ox + epsPx, oy);
    for (let i = 0; i <= 100; i++) {
      const u = eps + (i / 100) * (2.0 - eps);
      const x = ox + (u / 2.0) * span;
      const y = oy - clamp(fn(u) * 18, -yMax, yMax);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W - padR - 8, oy); ctx.closePath(); ctx.fill(); ctx.stroke();

    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.coral; ctx.textAlign = 'left'; ctx.fillText('Area < 0 (→ -∞)', padL + 10, H - 14);
    ctx.fillStyle = COL.emerald; ctx.textAlign = 'right'; ctx.fillText('Area > 0 (→ +∞)', W - padR - 10, H - 14);
    ctx.fillStyle = COL.amber; ctx.textAlign = 'center'; ctx.fillText('(-ε, +ε)', ox, H - 14);

    const msg = st.beat === 0
      ? '1/t esplode in 0: NON è localmente sommabile!'
      : (st.beat === 1 ? 'Taglio simmetrico (-ε, +ε): le esplosioni si cancellano!' : '∫₀⁺∞ (φ(t) - φ(-t))/t dt: singolarità eliminata!');
    drawPill(ctx, W / 2, 12, msg, st.beat >= 2 ? COL.emerald : COL.amber, null, { align: 'center', maxWidth: W - 28 });
  }

  // Step 4: Teorema 13 — Derivata distribuzionale u'(t)=δ(t) e doppietta δ'(t)
  function drawStep4(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const midX = W / 2;
    ctx.strokeStyle = 'rgba(148,163,184,0.22)'; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(midX, 46); ctx.lineTo(midX, H - 18); ctx.stroke(); ctx.setLineDash([]);

    const oy = H * 0.68, hA = H * 0.30;
    // Pannello sinistro: segnale di partenza
    const lOx = midX * 0.5;
    drawAxes(ctx, 18, 52, midX - 14, H - 28, lOx, oy, 't', st.beat === 2 ? 'δ(t)' : 'u(t)');
    if (st.beat < 2) {
      ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(24, oy); ctx.lineTo(lOx, oy);
      ctx.moveTo(lOx, oy - hA); ctx.lineTo(midX - 20, oy - hA);
      ctx.stroke();
      ctx.fillStyle = COL.cyan; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText(st.beat === 0 ? 'Bordo [f·φ] = 0!' : 'Gradino u(t)', lOx, H - 10);
    } else {
      drawDelta(ctx, lOx, oy, hA, COL.cyan, 'δ(t)');
      ctx.fillStyle = COL.cyan; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('Impulso unitario', lOx, H - 10);
    }

    // Pannello destro: derivata distribuzionale
    const rOx = midX + midX * 0.5;
    drawAxes(ctx, midX + 14, 52, W - 18, H - 28, rOx, oy, 't', st.beat === 2 ? 'δ′(t)' : 'u′(t)');
    if (st.beat < 2) {
      const grow = easeOutCubic(0.5 + 0.5 * Math.sin(st.time * 1.4));
      drawDelta(ctx, rOx, oy, 26 + (hA - 10) * grow, COL.amber, 'δ(t)');
      ctx.fillStyle = COL.amber; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('u′(t) = δ(t)  |  sgm′(t) = 2δ(t)', rOx, H - 10);
    } else {
      // Doppietta: freccia su a sinistra + freccia giù a destra
      drawDelta(ctx, rOx - 7, oy, hA * 0.9, COL.emerald, '+');
      drawDelta(ctx, rOx + 7, oy, -hA * 0.72, COL.coral, '-');
      ctx.fillStyle = COL.violet; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('⟨δ′, φ⟩ = -φ′(0) (Doppietta)', rOx, H - 10);
    }

    const msg = st.beat === 0
      ? 'Teorema 13: ⟨T⁽ᵏ⁾, φ⟩ = (-1)ᵏ ⟨T, φ⁽ᵏ⁾⟩ (per parti!)'
      : (st.beat === 1 ? 'Derivata del gradino: ⟨u′, φ⟩ = φ(0) ⇒ u′(t) = δ(t)' : 'Ogni distribuzione è C^∞: doppietta δ′(t) e δ⁽ᵏ⁾(t)');
    drawPill(ctx, W / 2, 12, msg, st.beat === 2 ? COL.violet : COL.amber, null, { align: 'center', maxWidth: W - 28 });
  }

  // Step 5: Derivata con salti + Regola di Archimede (1/3 vs 2/3)
  function drawStep5(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    if (st.beat < 2) {
      const padL = 34, padR = 24, padT = 50;
      const ox = W / 2;
      const oy0 = H * 0.42, oy1 = H * 0.80;
      const wHalf = (W - padL - padR) * 0.24;
      const hRect = H * 0.20;
      drawAxes(ctx, padL, padT, W - padR, oy0 + 18, ox, oy0, 't', 'Π(t/T)');
      ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(padL + 10, oy0); ctx.lineTo(ox - wHalf, oy0);
      ctx.moveTo(ox - wHalf, oy0 - hRect); ctx.lineTo(ox + wHalf, oy0 - hRect);
      ctx.moveTo(ox + wHalf, oy0); ctx.lineTo(W - padR - 10, oy0);
      ctx.stroke();
      ctx.fillStyle = COL.emerald; ctx.font = '700 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'right';
      ctx.fillText('+1 salto', ox - wHalf - 6, oy0 - hRect / 2);
      ctx.fillStyle = COL.coral; ctx.textAlign = 'left';
      ctx.fillText('-1 salto', ox + wHalf + 6, oy0 - hRect / 2);

      drawAxes(ctx, padL, oy0 + 26, W - padR, H - 16, ox, oy1, 't', 'Π′(t/T)');
      drawDelta(ctx, ox - wHalf, oy1, hRect * 1.15, COL.emerald, '+δ(t+T/2)');
      drawDelta(ctx, ox + wHalf, oy1, -hRect * 0.85, COL.coral, '-δ(t-T/2)');
      drawPill(ctx, W / 2, 12, st.beat === 0 ? 'Salto σᵢ = g(tᵢ⁺) - g(tᵢ⁻) → Impulso σᵢ·δ(t - tᵢ)' : 'Prodotto liscio: α(t)·δ(t-t₀) = α(t₀)·δ(t-t₀)', COL.cyan, null, { align: 'center', maxWidth: W - 28 });
    } else {
      // Regola di Archimede: rettangolo a x b diviso dalla parabola in 1/3 e 2/3
      const rx = W * 0.22, ry = 64, rw = W * 0.56, rh = H - 110;
      // Zona concava (pancia: 2/3)
      ctx.fillStyle = 'rgba(251, 191, 36, 0.20)';
      ctx.fillRect(rx, ry, rw, rh);
      // Zona convessa (spicchio sotto parabola: 1/3)
      ctx.fillStyle = 'rgba(52, 211, 153, 0.30)';
      ctx.beginPath();
      ctx.moveTo(rx, ry + rh);
      for (let i = 0; i <= 100; i++) {
        const u = i / 100;
        ctx.lineTo(rx + u * rw, ry + rh - u * u * rh);
      }
      ctx.lineTo(rx + rw, ry + rh); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const u = i / 100;
        const x = rx + u * rw, y = ry + rh - u * u * rh;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.strokeStyle = COL.axis; ctx.lineWidth = 1.6;
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.font = '800 13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillStyle = COL.amber; ctx.fillText('Pancia = (2/3) a·b', rx + rw * 0.35, ry + rh * 0.36);
      ctx.fillStyle = COL.emerald; ctx.fillText('Spicchio = (1/3) a·b', rx + rw * 0.72, ry + rh * 0.80);
      ctx.fillStyle = COL.muted; ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText('Vertice in basso a sinistra · base = a, altezza = b', W / 2, H - 14);
      drawPill(ctx, W / 2, 12, 'Regola di Archimede (Comitini Lez. 02): Aree Paraboliche', COL.amber, null, { align: 'center', maxWidth: W - 28 });
    }
  }

  // Step 6: Piano (tau, theta) e i 3 casi sufficienti sui supporti di U * V (Fig. 5.6)
  function drawStep6(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 42, padR = 26, padT = 50, padB = 34;
    const ox = W * 0.48, oy = H * 0.56;
    drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 'τ', 'ϑ');

    const mode = Math.floor(st.time * 0.45) % 3;
    const bandA = -32, bandB = 32; // striscia a <= tau + theta <= b

    // Supporto Omega_U x Omega_V (3 casi ciclici o fissi)
    ctx.save();
    ctx.beginPath(); ctx.rect(padL, padT, W - padL - padR, H - padT - padB); ctx.clip();

    if (mode === 0) {
      // Caso (a): U a supporto limitato -> banda verticale
      ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.fillRect(ox - 46, padT, 92, H - padT - padB);
      ctx.strokeStyle = COL.cyan; ctx.lineWidth = 1.6;
      ctx.strokeRect(ox - 46, padT, 92, H - padT - padB);
    } else if (mode === 1) {
      // Caso (b): entrambi limitati inferiormente -> primo quadrante spostato
      ctx.fillStyle = 'rgba(52, 211, 153, 0.16)';
      ctx.fillRect(ox - 28, padT, W - padR - (ox - 28), (oy + 28) - padT);
      ctx.strokeStyle = COL.emerald; ctx.lineWidth = 1.6;
      ctx.strokeRect(ox - 28, padT, W - padR - (ox - 28), (oy + 28) - padT);
    } else {
      // Caso (c): entrambi limitati superiormente -> terzo quadrante
      ctx.fillStyle = 'rgba(167, 139, 250, 0.16)';
      ctx.fillRect(padL, oy - 28, (ox + 28) - padL, H - padB - (oy - 28));
      ctx.strokeStyle = COL.violet; ctx.lineWidth = 1.6;
      ctx.strokeRect(padL, oy - 28, (ox + 28) - padL, H - padB - (oy - 28));
    }

    // Striscia diagonale a <= tau + theta <= b (rette inclinate a -45°, cioè y - oy = (x - ox) - c)
    ctx.fillStyle = 'rgba(251, 191, 36, 0.22)';
    ctx.beginPath();
    ctx.moveTo(ox - 240, oy - 240 - bandB);
    ctx.lineTo(ox + 240, oy + 240 - bandB);
    ctx.lineTo(ox + 240, oy + 240 - bandA);
    ctx.lineTo(ox - 240, oy - 240 - bandA);
    ctx.closePath(); ctx.fill();

    ctx.strokeStyle = COL.amber; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(ox - 220, oy - 220 - bandB); ctx.lineTo(ox + 220, oy + 220 - bandB);
    ctx.moveTo(ox - 220, oy - 220 - bandA); ctx.lineTo(ox + 220, oy + 220 - bandA);
    ctx.stroke();
    ctx.restore();

    const labels = [
      'Caso (a): Almeno uno in E′ (banda finita ∩ striscia = LIMITATA!)',
      'Caso (b): Entrambi limitati inferiormente (triangolo LIMITATO!)',
      'Caso (c): Entrambi limitati superiormente (triangolo LIMITATO!)'
    ];
    ctx.fillStyle = COL.amber; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('Striscia gialla: a ≤ τ + ϑ ≤ b', W / 2, H - 10);
    drawPill(ctx, W / 2, 12, labels[mode], mode === 0 ? COL.cyan : (mode === 1 ? COL.emerald : COL.violet), null, { align: 'center', maxWidth: W - 28 });
  }

  // Step 7: Formula di Poisson animata f_N(t) -> pettine di Dirac
  function drawStep7(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 34, padR = 24, padT = 50, padB = 34;
    const ox = W / 2, oy = H * 0.76;
    drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 't', 'f_N(t)');

    const prog = 0.5 - 0.5 * Math.cos(st.time * 0.9);
    const N = st.beat === 0 ? 3 : Math.round(2 + 18 * prog);
    const Tpx = (W - padL - padR) / 4.4;
    const hMax = H * 0.44;
    const peak = 2 * N + 1;

    // Pettine limite (frecce dorate tratteggiate in kT)
    for (let k = -2; k <= 2; k++) {
      const xk = ox + k * Tpx;
      ctx.strokeStyle = 'rgba(251,191,36,0.30)'; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(xk, padT + 8); ctx.lineTo(xk, oy); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = COL.amber; ctx.font = '700 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText(k === 0 ? '0' : `${k}T`, xk, oy + 16);
    }

    // Curva nucleo di Dirichlet periodico
    ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.4;
    ctx.beginPath();
    const pts = 420;
    for (let i = 0; i <= pts; i++) {
      const x = padL + 8 + (i / pts) * (W - padL - padR - 16);
      const u = (Math.PI * (x - ox)) / Tpx;
      const s = Math.sin(u);
      const val = Math.abs(s) < 1e-6 ? peak : Math.sin((2 * N + 1) * u) / s;
      const y = oy - (val / peak) * hMax;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const msg = st.beat === 0
      ? 'Passo 1: f_N(t) = (1/T) Σ e^(j2πnt/T) con N = 3'
      : (st.beat === 1 ? `N = ${N}: φ̃_T(t) = Σ φ(t+kT) ∈ C^∞ → Serie di Fourier` : `N = ${N} → ∞: esplode nei punti kT in Σ δ(t - kT)!`);
    drawPill(ctx, W / 2, 12, msg, st.beat >= 2 ? COL.emerald : COL.cyan, null, { align: 'center', maxWidth: W - 28 });
  }

  // Step 8: Cerchi concentrici D ⊂ S ⊂ E vs E' ⊂ S' ⊂ D'
  function drawStep8(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const lCx = W * 0.27, rCx = W * 0.73, cy = H * 0.56;
    const r3 = Math.min(W * 0.20, H * 0.34);
    const r2 = r3 * 0.68, r1 = r3 * 0.36;

    // Sinistra: Funzioni di prova D ⊂ S ⊂ E
    const drawCircle = (cx, r, col, fill, label, yOff) => {
      ctx.fillStyle = fill; ctx.strokeStyle = col; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = col; ctx.font = '800 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText(label, cx, cy + yOff);
    };

    drawCircle(lCx, r3, COL.violet, 'rgba(167,139,250,0.10)', 'E = C^∞', -r3 + 18);
    drawCircle(lCx, r2, COL.emerald, 'rgba(52,211,153,0.14)', 'S (Schwartz)', -r2 + 18);
    drawCircle(lCx, r1, COL.cyan, 'rgba(56,189,248,0.22)', 'D', 4);

    // Destra: Distribuzioni E' ⊂ S' ⊂ D'
    drawCircle(rCx, r3, COL.cyan, 'rgba(56,189,248,0.10)', 'D′ (tutte)', -r3 + 18);
    drawCircle(rCx, r2, COL.emerald, 'rgba(52,211,153,0.14)', 'S′ (temperate)', -r2 + 18);
    drawCircle(rCx, r1, COL.violet, 'rgba(167,139,250,0.24)', 'E′', 4);

    // Freccia dualità al centro
    const pulse = 0.6 + 0.4 * Math.sin(st.time * 2.5);
    ctx.fillStyle = `rgba(251, 191, 36, ${pulse.toFixed(2)})`;
    ctx.font = '800 14px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('⇄ DUALI', W / 2, cy - 4);
    ctx.font = '700 10.5px Inter, sans-serif'; ctx.fillStyle = COL.amber;
    ctx.fillText('F: S ↔ S', W / 2, cy + 16);

    ctx.fillStyle = COL.muted; ctx.font = '600 11px Inter, sans-serif';
    ctx.fillText('Funzioni di prova (D ⊂ S ⊂ E)', lCx, H - 10);
    ctx.fillText('Distribuzioni (E′ ⊂ S′ ⊂ D′)', rCx, H - 10);

    drawPill(ctx, W / 2, 12, 'Teorema 15: S è chiuso per Fourier → Trasformata definita in S′!', COL.emerald, null, { align: 'center', maxWidth: W - 28 });
  }

  // Step 9: Teorema 16 (E' -> C^infty) + Spettro del coseno e pettine di delta
  function drawStep9(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const midX = W / 2;
    ctx.strokeStyle = 'rgba(148,163,184,0.22)'; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(midX, 46); ctx.lineTo(midX, H - 18); ctx.stroke(); ctx.setLineDash([]);

    const oy = H * 0.68, hA = H * 0.30;
    const lOx = midX * 0.5, rOx = midX + midX * 0.5;

    if (st.beat < 2) {
      // Tempo: delta(t) -> Frequenza: costante 1 (C^infty!)
      drawAxes(ctx, 18, 52, midX - 14, H - 28, lOx, oy, 't', 'δ(t)');
      drawDelta(ctx, lOx, oy, hA, COL.cyan, 'δ(t) ∈ E′');
      drawAxes(ctx, midX + 14, 52, W - 18, H - 28, rOx, oy, 'f', 'F[δ]');
      ctx.strokeStyle = COL.emerald; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(midX + 22, oy - hA * 0.72); ctx.lineTo(W - 24, oy - hA * 0.72); ctx.stroke();
      ctx.fillStyle = COL.emerald; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('F[δ] = 1  (∈ C^∞!)', rOx, oy - hA * 0.72 - 10);
      drawPill(ctx, W / 2, 12, 'Teorema 16: T ∈ E′ ⇒ F[T](f) = ⟨T, e^(-j2πft)⟩ ∈ C^∞(R)', COL.emerald, null, { align: 'center', maxWidth: W - 28 });
    } else {
      // Tempo: cos(2*pi*f0*t) -> Frequenza: 1/2 delta(f-f0) + 1/2 delta(f+f0)
      drawAxes(ctx, 18, 52, midX - 14, H - 28, lOx, oy - 16, 't', 'cos');
      ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const x = 22 + (i / 140) * (midX - 40);
        const u = ((x - lOx) / (midX * 0.38)) * Math.PI * 2.2;
        const y = (oy - 16) - Math.cos(u - st.time * 1.6) * (hA * 0.65);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      drawAxes(ctx, midX + 14, 52, W - 18, H - 28, rOx, oy, 'f', 'F[cos]');
      const df = midX * 0.24;
      drawDelta(ctx, rOx - df, oy, hA * 0.85, COL.amber, '½δ(f+f₀)');
      drawDelta(ctx, rOx + df, oy, hA * 0.85, COL.amber, '½δ(f-f₀)');
      drawPill(ctx, W / 2, 12, 'Spettro del coseno: due delta in ±f₀ · Pettine ↔ Pettine!', COL.amber, null, { align: 'center', maxWidth: W - 28 });
    }
  }

  // Step 10: F[u(t)] = (1/2)δ(f) + Pf(1/(j2πf)) + Formula della primitiva
  function drawStep10(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 34, padR = 24, padT = 50, padB = 34;
    const ox = W / 2, oy = H * 0.58;
    drawAxes(ctx, padL, padT, W - padR, H - padB, ox, oy, 'f', 'F[u(t)]');

    const span = (W - padL - padR) / 2;
    const yMax = H * 0.28;

    // Parte immaginaria: -1/(2*pi*f) (curva dispari viola)
    ctx.strokeStyle = COL.violet; ctx.lineWidth = 2.5;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const u = side * (0.12 + (i / 90) * 1.88);
        const x = ox + (u / 2.0) * span;
        const v = -0.35 / u; // 1/(j*2*pi*f) = -j/(2*pi*f)
        const y = oy - clamp(v * 34, -yMax, yMax);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Parte reale: (1/2) delta(f) in f = 0 (freccia dorata)
    drawDelta(ctx, ox, oy, H * 0.34, COL.amber, '½ δ(f) [DC]');

    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.violet; ctx.textAlign = 'left';
    ctx.fillText('Im: Pf(-1/(2πf)) [dispari]', padL + 10, H - 12);
    ctx.fillStyle = COL.amber; ctx.textAlign = 'right';
    ctx.fillText('Re: +½ δ(f) [valore medio!]', W - padR - 10, H - 12);

    const msg = st.beat === 0
      ? 'F[u(t)] = ½ δ(f) + Pf(1/(j2πf))  [da u = ½ + ½ sgm]'
      : (st.beat === 1 ? 'Teorema 18: F[U*V] = F[U]·F[V]  |  F[T⁽ᵐ⁾] = (j2πf)ᵐ F[T]' : 'Primitiva: S(f) = [(s(+∞) + s(-∞))/2] δ(f) + S_D·Pf(1/(j2πf))');
    drawPill(ctx, W / 2, 12, msg, st.beat === 2 ? COL.emerald : COL.amber, null, { align: 'center', maxWidth: W - 28 });
  }

  // Step 11: Mappa concettuale finale Capitolo 04
  function drawStep11(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    drawPill(ctx, W / 2, 12, 'Mappa Completa del Capitolo 04 · Teoria delle Distribuzioni', COL.cyan, null, { align: 'center', maxWidth: W - 24 });

    const nodes = [
      { x: W * 0.22, y: H * 0.34, label: '1. Spazi D, S, E', sub: 'E′ ⊂ S′ ⊂ D′', col: COL.cyan },
      { x: W * 0.50, y: H * 0.34, label: '2. δ(t) & Pf(1/t)', sub: 'nΠ(nt)→δ · VP Cauchy', col: COL.emerald },
      { x: W * 0.78, y: H * 0.34, label: '3. Derivata Th. 13', sub: '(-1)ᵏ⟨T,φ⁽ᵏ⁾⟩ · Salti', col: COL.violet },
      { x: W * 0.22, y: H * 0.70, label: '4. Convoluzione', sub: '3 casi supporti · U′*V', col: COL.coral },
      { x: W * 0.50, y: H * 0.70, label: '5. Poisson (×6!)', sub: '(1/T)Σe^(j2πnt/T)=Σδ', col: COL.amber },
      { x: W * 0.78, y: H * 0.70, label: '6. Fourier (×7!)', sub: 'Th. 15–18 · sgm, u, Prim.', col: COL.emerald }
    ];

    ctx.strokeStyle = 'rgba(56,189,248,0.28)'; ctx.lineWidth = 2;
    [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5]].forEach(([a, b]) => {
      ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke();
    });

    const hi = Math.floor(st.time * 0.9) % nodes.length;
    nodes.forEach((n, idx) => {
      const bw = Math.min(162, W * 0.26), bh = 56;
      ctx.save();
      ctx.fillStyle = idx === hi ? 'rgba(30,41,59,0.96)' : 'rgba(15,23,42,0.88)';
      ctx.strokeStyle = n.col;
      ctx.lineWidth = idx === hi ? 2.6 : 1.5;
      ctx.beginPath(); ctx.roundRect(n.x - bw / 2, n.y - bh / 2, bw, bh, 12); ctx.fill(); ctx.stroke();
      ctx.font = '800 12px Inter, sans-serif'; ctx.fillStyle = n.col; ctx.textAlign = 'center';
      ctx.fillText(n.label, n.x, n.y - 3, bw - 12);
      ctx.font = '600 10px "JetBrains Mono", monospace'; ctx.fillStyle = COL.text;
      ctx.fillText(n.sub, n.x, n.y + 14, bw - 12);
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
