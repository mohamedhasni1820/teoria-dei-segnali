/* ==========================================================================
   VIDEOLEZIONE CINEMA 16:9 — MODULO 6 (Th. 21 Passabasso 3× · BIBO 3× · §4.6)
   Percorso Fascia S/A (Hilbert Th. 19 saltato!) · 6 Capitoli · 18 Slide
   Voce calda e posata da professore (it-IT-DiegoNeural MP3) + SVG GSAP
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    /* ======================================================================
       CAPITOLO 1: DA ZERO — SISTEMI LTI, STRATEGIA & 6 REFUSI PDF (3 SLIDE)
       ====================================================================== */
    {
      id: 'da-zero-mod6',
      shortTitle: 'Da Zero · LTI',
      topic: 'Sistemi LTI & Mappa Modulo 6',
      title: 'Sistemi LTI, causalità, strategia Fascia S/A e i 6 refusi critici',
      beats: [
        {
          eyebrow: 'DA ZERO · STRATEGIA SOLO FASCIA S/A (SALTANDO HILBERT 0×!)',
          headline: 'Tre argomenti d’oro all’orale: Passabasso (3×), BIBO (3×) e Spettro §4.6 (1×)',
          theme: 'cyan',
          tex: '\\text{Th. 21 (3}\\times\\text{): } |s^{(n)}(t)| \\le (2\\pi f_m)^n\\!\\int|S| \\quad|\\quad \\text{BIBO (3}\\times\\text{): } h \\in \\Lone \\quad|\\quad \\text{§4.6 (1}\\times\\text{): } |S(f)| \\le \\frac{k_i}{|2\\pi f|^i}',
          takeaway: '💡 Seguendo la nostra strategia mirata, <strong>saltiamo la Trasformata di Hilbert (Th. 19, 0× su 5 appelli!)</strong> e puntiamo dritti sui 3 pilastri super-richiesti di questo capitolo!',
          subtitle: 'Modulo 6 mirato all’esame: Teorema 21 (3×), Stabilità BIBO (3×), Limitazione spettro §4.6 (1×) e box rapido su Th. 20.',
          speak: 'Benvenuto nel Modulo sei, costruito in pieno spirito Fascia S e Fascia A: saltiamo volutamente la Trasformata di Hilbert, che ha zero apparizioni in tutti e cinque gli appelli, per concentrare tutta la tua energia sui tre argomenti che il professor Garbo chiede davvero: il Teorema ventuno sul modulo di un segnale passabasso, chiesto tre volte; la Stabilità BIBO dei sistemi LTI, chiesta anch’essa tre volte; e la Limitazione dello spettro di ampiezza del paragrafo quattro punto sei, chiesta il venticinque giugno.'
        },
        {
          eyebrow: 'RICHIAMO LAMPO · SISTEMI LTI & CAUSALITÀ (GARBO CAP. 6)',
          headline: 'Un sistema LTI è descritto da $h(t) = S\\{\\delta(t)\\}$: causale $\\iff h(t) = 0$ per $t < 0$',
          theme: 'violet',
          tex: 'y(t) = (x * h)(t) = \\int_{-\\infty}^{+\\infty} x(\\tau)\\,h(t - \\tau)\\dd\\tau, \\qquad Y(f) = H(f)\\,X(f), \\qquad \\text{Causale} \\iff h(t) = 0\\;\\forall t < 0',
          takeaway: '💡 Nel dominio del tempo l’uscita è la convoluzione con la <em>risposta impulsiva</em> $h(t)$; in frequenza è il prodotto con la <em>risposta in frequenza</em> $H(f) = \\F[h(t)]$!',
          subtitle: 'Sistemi LTI: y(t) = (x * h)(t), Y(f) = H(f)X(f), e causalità equivalente a h(t) = 0 per ogni t < 0.',
          speak: 'Richiamiamo in venti secondi i sistemi lineari tempo-invarianti del Capitolo sei. Un sistema LTI è completamente caratterizzato dalla sua risposta all’impulso di Dirac, h di t: l’uscita y di t è la convoluzione tra l’ingresso x e h, mentre in frequenza lo spettro di uscita Y di f è semplicemente il prodotto H grande di f per X di f. Inoltre il sistema si dice causale, cioè fisicamente non anticipante, se e solo se h di t vale zero per tutti i tempi negativi.'
        },
        {
          eyebrow: 'ATTENZIONE AI 6 REFUSI E TRAPPOLE DEI PDF UFFICIALI',
          headline: 'BIBO e §4.6 mancano da Blocco Teoremi, e Garbo Es. 4.10 ha un 3 al posto di 2!',
          theme: 'coral',
          tex: '\\text{BIBO: } \\int |h(t-\\tau)|\\dd\\tau \\;(\\text{NON } \\dd t!), \\qquad \\text{Garbo Es. 4.10: } S(f) = \\mathbf{2}\\sinc(f)\\sinc(2f) \\;(\\text{NON } 3!)',
          takeaway: '💡 In <code>Blocco Teoremi</code> la Stabilità BIBO è completamente assente (in <code>Teoremi teoria</code> è nascosta a p. 53!); in Garbo Es. 4.10 il 3 viola i suoi stessi tetti; e Th. 21 ha $\\le$, non $<$!',
          subtitle: 'Attento ai PDF: BIBO manca in Blocco Teoremi, Garbo Eq. 6.3.5 stampa dt invece di dτ, ed Es. 4.10 stampa 3 invece di 2!',
          speak: 'Prima delle dimostrazioni, un avviso davvero importante sui PDF ufficiali. Chi studia soltanto Blocco Teoremi rischia di arrivare all’orale senza aver mai visto la Stabilità BIBO né il paragrafo quattro punto sei, che lì mancano del tutto. Inoltre nell’equazione sei tre cinque di Garbo e a pagina cinquantatré di Teoremi teoria c’è un refuso sul differenziale de t al posto di de tau; e nell’Esempio quattro dieci di Garbo a pagina sessantasette viene stampato tre sinc invece di due sinc, violando i suoi stessi inviluppi.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 2: TEOREMA 21 — MODULO DI UN SEGNALE PASSABASSO (🔥 3×!)
       ====================================================================== */
    {
      id: 'teorema21-passabasso',
      shortTitle: 'Th. 21 · Passabasso 🔥',
      topic: 'Teorema 21 · Passabasso (3×!)',
      title: 'Dimostrazione completa di |s⁽ⁿ⁾(t)| ≤ (2πf_m)ⁿ ∫|S(f)|df e significato fisico',
      beats: [
        {
          eyebrow: 'TEOREMA 21 · PASSI 1 E 2 (ORDINE n = 0 & BOUND SCHWARZ)',
          headline: 'Poiché $S(f) = 0$ per $|f| > f_m$, $s(t) \\in C^\\infty(\\R)$ e $|s(t)| \\le \\int_{-f_m}^{f_m} |S(f)|\\dd f$',
          theme: 'cyan',
          prevTex: 's(t) = \\int_{-f_m}^{f_m} S(f)\\,e^{j2\\pi f t}\\dd f \\qquad \\big(S \\in \\mathcal{E}\\prime \\implies s \\in C^\\infty(\\R)\\text{ per Th. 16!}\\big)',
          tex: '|s(t)| = \\left|\\int_{-f_m}^{f_m} S(f)\\,e^{j2\\pi f t}\\dd f\\right| \\le \\int_{-f_m}^{f_m} |S(f)|\\,\\underbrace{|e^{j2\\pi f t}|}_{=\\,1}\\dd f = \\int_{-f_m}^{f_m} |S(f)|\\dd f \\le \\sqrt{2 f_m E} < \\infty',
          takeaway: '💡 Aggiungi sempre il dettaglio da 30L: per ogni $s \\in \\Ltwo$, Cauchy-Schwarz (Th. 2) garantisce $\\int_{-f_m}^{f_m}|S(f)|\\dd f \\le \\sqrt{2f_m E} < \\infty$!',
          subtitle: 'Passi 1–2 del Teorema 21: restringiamo l’integrale a [−f_m, f_m], maggioriamo il modulo con |exp(j2πft)| = 1 e citiamo Schwarz.',
          speak: 'Veniamo al Teorema ventuno, chiesto tre volte in tre appelli diversi: il modulo di un segnale passabasso e di tutte le sue derivate è limitato. Ipotesi: s di t è un segnale rigorosamente passabasso di banda f con m, quindi il suo spettro S di f vale zero fuori dall’intervallo meno f con m, più f con m. Poiché S di f ha supporto limitato, per il Teorema sedici il segnale s di t è infinitamente derivabile. Scriviamo l’antitrasformata ristretta a meno f con m, più f con m e maggioriamo il modulo dell’integrale: siccome il modulo dell’esponenziale è uno, otteniamo che modulo di s di t non supera mai l’integrale di modulo di S di f, che per la disuguaglianza di Schwarz è certamente finito e minore o uguale a radice di due f con m per E.'
        },
        {
          eyebrow: 'TEOREMA 21 · PASSI 3 E 4 (DERIVATA PRIMA & INDUZIONE FINO A n)',
          headline: 'Derivando $n$ volte sotto integrale scende $(j2\\pi f)^n$, con $|2\\pi f|^n \\le (2\\pi f_m)^n$!',
          theme: 'emerald',
          prevTex: '\\frac{\\dd s(t)}{\\dd t} = \\int_{-f_m}^{f_m} (j2\\pi f)\\,S(f)\\,e^{j2\\pi f t}\\dd f \\;\\Longrightarrow\\; \\left|\\frac{\\dd s(t)}{\\dd t}\\right| \\le 2\\pi f_m \\int_{-f_m}^{f_m} |S(f)|\\dd f',
          tex: '\\left|\\frac{\\dd^n s(t)}{\\dd t^n}\\right| \\le \\int_{-f_m}^{f_m} |2\\pi f|^n\\,|S(f)|\\dd f \\le (2\\pi f_m)^n \\int_{-f_m}^{f_m} |S(f)|\\dd f < \\infty \\quad \\blacksquare',
          takeaway: '💡 Usa sempre la disuguaglianza larga <strong>$\\le$</strong> di Garbo Eq. (8.4.4)–(8.4.5), NON il $<$ stretto stampato per refuso in <code>Teoremi teoria</code> p. 34!',
          subtitle: 'Passi 3–4: derivando n volte sotto integrale e maggiorando |f|ⁿ ≤ f_mⁿ su [−f_m, f_m] si ottiene la tesi completa.',
          speak: 'Passiamo alle derivate. Poiché l’integrale è su un intervallo compatto, deriviamo sotto il segno di integrale rispetto a t: alla derivata prima scende j due pi greco f, il cui modulo su meno f con m, più f con m è minore o uguale a due pi greco f con m. Iterando esattamente n volte, scende j due pi greco f alla n, il cui modulo non supera due pi greco f con m alla n. Portando questa costante fuori dall’integrale otteniamo la tesi del Teorema ventuno, come vedi nel grafico sopra con la curva e la sua derivata sempre racchiuse dentro i rispettivi tetti.',
          buildSvg: svgLowpassBound
        },
        {
          eyebrow: 'SIGNIFICATO FISICO & CONDIZIONI DI UGUAGLIANZA',
          headline: 'Banda $f_m$ piccola $\\implies$ pendenza massima piccola $\\implies$ segnale LENTO nel tempo!',
          theme: 'amber',
          tex: '\\text{Piccola } f_m \\;\\Longrightarrow\\; |s\\prime(t)| \\text{ piccolo (lento)} \\qquad|\\qquad |s^{(n)}(t)| \\le (2\\pi f_m)^n\\sqrt{\\frac{2f_m E}{2n + 1}}',
          takeaway: '💡 Per $n = 0$ l’uguaglianza $|s(t_0)| = \\int|S|\\dd f$ vale quando $S(f)$ ha fase lineare (es. $\\sinc$ in $t = 0$); per avere transizioni ripide nel tempo serve invece banda $f_m$ larga!',
          subtitle: 'Più la banda f_m è stretta, più il segnale varia lentamente nel tempo; con Schwarz prima di estrarre |f|ⁿ il bound è ancora più stretto.',
          speak: 'Ricorda sempre l’interpretazione fisica, che il professore apprezza tantissimo: un segnale passabasso non può mai cambiare bruscamente nel tempo. Più la sua banda f con m è piccola, più sono piccoli i limiti superiori su tutte le sue derivate, quindi il segnale è necessariamente lento e morbido; al contrario, per ottenere fronti ripidi nel tempo occorre una banda larga.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 3: STABILITÀ BIBO — CONDIZIONE SUFFICIENTE (🔥 3×!)
       ====================================================================== */
    {
      id: 'bibo-sufficienza',
      shortTitle: 'BIBO · Sufficienza',
      topic: 'Stabilità BIBO · Sufficienza (3×!)',
      title: 'Definizione BIBO, dimostrazione della sufficienza e controesempio LTV',
      beats: [
        {
          eyebrow: 'STABILITÀ BIBO · DEFINIZIONE & TESI LTI (🔥 CHIESTA 3×!)',
          headline: 'Ingresso limitato $\\implies$ uscita limitata: per gli LTI equivale a $h(t) \\in \\Lone$',
          theme: 'cyan',
          tex: '\\Big(|x(t)| \\le M_x \\;\\Rightarrow\\; |y(t)| \\le M_y\\Big) \\quad \\Longleftrightarrow \\quad \\int_{-\\infty}^{+\\infty} |h(t)|\\dd t < \\infty \\qquad (\\text{LTI})',
          takeaway: '💡 BIBO significa <em>Bounded Input, Bounded Output</em>: un sistema LTI non esplode mai su ingressi limitati se e solo se la sua risposta impulsiva ha area assoluta finita!',
          subtitle: 'Definizione di stabilità BIBO e Condizione Necessaria e Sufficiente per i sistemi LTI: ∫ |h(t)| dt < ∞.',
          speak: 'Affrontiamo ora il secondo grande pilastro di questo modulo: la Stabilità BIBO, chiesta tre volte agli orali e assente da Blocco Teoremi. Un sistema si dice BIBO stabile, cioè Bounded Input Bounded Output, se a ogni ingresso limitato in modulo da una costante M con x corrisponde un’uscita limitata in modulo da una costante M con y. Il teorema fondamentale afferma che un sistema LTI è BIBO stabile se e solo se la sua risposta impulsiva h di t è assolutamente sommabile, cioè l’integrale del modulo di h di t è finito.'
        },
        {
          eyebrow: 'STABILITÀ BIBO · DIMOSTRAZIONE DELLA SUFFICIENZA',
          headline: 'Maggioriamo $|y(t)|$ e con $u = t - \\tau$ l’integrale diventa $\\int |h(u)|\\dd u$ indipendente da $t$!',
          theme: 'emerald',
          prevTex: '|y(t)| = \\left|\\int_{-\\infty}^{+\\infty} x(\\tau)\\,h(t - \\tau)\\dd\\tau\\right| \\le \\int_{-\\infty}^{+\\infty} |x(\\tau)|\\,|h(t - \\tau)|\\dd\\tau',
          tex: '|y(t)| \\le M_x \\int_{-\\infty}^{+\\infty} |h(t - \\tau)|\\dd\\tau \\;\\stackrel{u = t - \\tau}{=}\\; M_x \\int_{-\\infty}^{+\\infty} |h(u)|\\dd u = M_x K = M_y < \\infty \\quad \\checkmark',
          takeaway: '💡 Occhio al differenziale <strong>$\\dd\\tau$</strong> nel primo integrale (non $\\dd t$ come nel refuso di Garbo Eq. 6.3.5 e <code>Teoremi teoria</code> p. 53!): grazie al cambio $u = t - \\tau$, $K$ non dipende da $t$!',
          subtitle: 'Sufficienza BIBO: da |x(τ)| ≤ M_x e dal cambio u = t − τ segue |y(t)| ≤ M_x ∫|h(u)|du = M_y < ∞ per ogni t.',
          speak: 'Dimostriamo prima la condizione sufficiente. Supponiamo che l’integrale del modulo di h sia un numero finito K, e applichiamo un qualunque ingresso limitato in modulo da M con x. Maggiorando il modulo dell’integrale di convoluzione, portiamo fuori M con x e otteniamo l’integrale in de tau del modulo di h di t meno tau. Con il cambio di variabile u uguale t meno tau, questo integrale non dipende più dal tempo t e vale esattamente K. Dunque modulo di y di t non supera M con x per K, per ogni t: il sistema è BIBO stabile.'
        },
        {
          eyebrow: 'DETTAGLIO DA 30 E LODE · CASO TEMPO-VARIANTE (LTV)',
          headline: 'Per sistemi tempo-varianti NON basta $\\int |\\tilde{h}(t,\\tau)|\\dd\\tau < \\infty$: serve $\\sup_t < \\infty$!',
          theme: 'amber',
          tex: '\\text{LTV: serve } \\sup_{t \\in \\R} \\int_{-\\infty}^{+\\infty} |\\tilde{h}(t, \\tau)|\\dd\\tau < \\infty \\qquad \\Big(\\text{controesempio: } y(t) = t\\,x(t)\\text{!}\\Big)',
          takeaway: '💡 In $y(t) = t\\,x(t)$ si ha $\\int|\\tilde{h}(t,\\tau)|\\dd\\tau = |t| < \\infty$ per ogni singolo $t$, ma per $x(t) = 1$ l’uscita $y(t) = t \\to \\infty$ esplode! Negli LTI invece l’integrale è costante!',
          subtitle: 'Nel caso tempo-variante serve la limitatezza uniforme (sup su t); negli LTI la tempo-invarianza la garantisce automaticamente.',
          speak: 'Un dettaglio da trenta e lode che migliora persino il libro: per un generico sistema lineare tempo-variante, non basta che l’integrale di modulo di h tilde sia finito per ciascun t fissato, serve che sia limitato uniformemente tramite l’estremo superiore su tutto t. Pensa al sistema y di t uguale t per x di t: l’integrale vale modulo di t, finito per ogni singolo t, ma per l’ingresso costante uno l’uscita è t che diverge! Nel caso LTI questo problema sparisce perché l’integrale è identico per ogni t.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 4: STABILITÀ BIBO — CONDIZIONE NECESSARIA PER ASSURDO!
       ====================================================================== */
    {
      id: 'bibo-necessita',
      shortTitle: 'BIBO · Necessità 🔥',
      topic: 'Stabilità BIBO · Necessità (Assurdo)',
      title: 'Dimostrazione per assurdo con x(t) = [h(−t)]* / |h(−t)| ed esempi chiave',
      beats: [
        {
          eyebrow: 'STABILITÀ BIBO · CONDIZIONE NECESSARIA (PER ASSURDO!)',
          headline: 'Se per assurdo $\\int |h(t)|\\dd t = +\\infty$, costruiamo l’ingresso limitato $x(t) = \\frac{[h(-t)]^*}{|h(-t)|}$!',
          theme: 'coral',
          tex: 'x(t) \\triangleq \\begin{cases} \\dfrac{[h(-t)]^*}{|h(-t)|} & \\text{se } h(-t) \\neq 0 \\\\ 0 & \\text{se } h(-t) = 0 \\end{cases} \\;\\Longrightarrow\\; |x(t)| \\le 1 \\;\\;\\forall\\,t \\in \\R \\quad \\Big(h \\in \\R \\Rightarrow x(t) = \\sgn[h(-t)]\\Big)',
          takeaway: '💡 Questa costruzione di Garbo 2024 Eq. (6.3.6) funziona anche se $h(t)$ è <strong>complessa</strong> (mentre <code>Teoremi teoria</code> p. 53 copre solo il caso reale con $\\sgn[h(-t)]$) e previene $0/0$ ponendo $x = 0$ dove $h(-t) = 0$!',
          subtitle: 'Costruzione dell’ingresso di test (Garbo 2024 Eq. 6.3.6): ha modulo sempre ≤ 1, quindi è un ingresso limitato valido.',
          speak: 'Dimostriamo ora la condizione necessaria per assurdo, il passaggio più elegante del teorema. Supponiamo che il sistema LTI sia BIBO stabile ma che l’integrale del modulo di h sia infinito. Scegliamo l’ingresso di test di Garbo duemilaventiquattro: x di t uguale ad h di meno t coniugato diviso il modulo di h di meno t dove h di meno t è diverso da zero, e zero dove si annulla. Se h è reale, questa formula coincide esattamente con la funzione segno di h di meno t. In ogni caso il modulo di x di t vale uno oppure zero, quindi x di t è certamente un ingresso limitato.'
        },
        {
          eyebrow: 'STABILITÀ BIBO · ESPLOSIONE DELL’USCITA IN t = 0 (CONTRADDIZIONE!)',
          headline: 'In $t = 0$ l’ingresso si allinea perfettamente con $h(-\\tau)$: $y(0) = \\int |h(u)|\\dd u = +\\infty$!',
          theme: 'emerald',
          prevTex: 'y(0) = \\left.\\int_{-\\infty}^{+\\infty} x(\\tau)\\,h(t - \\tau)\\dd\\tau\\right|_{t=0} = \\int_{-\\infty}^{+\\infty} \\frac{[h(-\\tau)]^*}{|h(-\\tau)|}\\,h(-\\tau)\\dd\\tau',
          tex: 'y(0) = \\int_{-\\infty}^{+\\infty} \\frac{|h(-\\tau)|^2}{|h(-\\tau)|}\\dd\\tau = \\int_{-\\infty}^{+\\infty} |h(-\\tau)|\\dd\\tau \\;\\stackrel{u = -\\tau}{=}\\; \\int_{-\\infty}^{+\\infty} |h(u)|\\dd u = +\\infty \\quad \\text{(ASSURDO!) } \\blacksquare',
          takeaway: '💡 Guarda il grafico sopra: nel momento $t = 0$, $x(\\tau) = \\sgn[h(-\\tau)]$ ribalta tutti i lobi negativi di $h(-\\tau)$ rendendo il prodotto <strong>sempre positivo $= |h(-\\tau)|$</strong>, così l’area diverge!',
          subtitle: 'In t = 0 il prodotto x(τ)h(−τ) diventa |h(−τ)| ≥ 0 ovunque, quindi y(0) = ∫|h(u)|du = +∞ contro la stabilità BIBO!',
          speak: 'Adesso calcoliamo l’uscita del sistema nell’istante t uguale a zero. Poiché h di meno tau coniugato per h di meno tau vale modulo di h di meno tau al quadrato, semplificando con il denominatore rimane esattamente il modulo di h di meno tau, sempre non negativo! Come vedi nel grafico sopra, l’ingresso x di tau ribalta tutti i lobi negativi trasformandoli in contributi positivi che si sommano fino a divergere a più infinito. Abbiamo ottenuto un’uscita infinita da un ingresso limitato: assurdo! Dunque h in L uno è condizione sia necessaria sia sufficiente.',
          buildSvg: svgBiboCounterexample
        },
        {
          eyebrow: 'ESEMPI CANONICI D’ESAME · CAUSALITÀ vs BIBO',
          headline: 'RC è causale e BIBO; il Passabasso ideale NON è causale e NON è BIBO!',
          theme: 'violet',
          tex: '\\alpha e^{-\\alpha t}u(t)\\;(\\text{C ✓, B ✓}) \\quad|\\quad 2f_m\\sinc(2f_m t)\\;(\\text{C ✗, B ✗}) \\quad|\\quad \\delta(t) - \\alpha e^{-\\alpha t}u(t)\\;(\\text{C ✓, B ✓})',
          takeaway: '💡 Attento alla trappola di <code>comitini/esercizi 06</code> (Esercizio 1!): $h(t) = \\sinc(t)\\Pi(\\frac{t - T/2}{T})$ vive su $[0, T]$ compatto, quindi è <strong>SIA causale SIA BIBO</strong>!',
          subtitle: 'Ricorda: passabasso ideale sinc ∉ L¹ (non causale, non BIBO), integratore u(t) (causale, non BIBO), RC (causale e BIBO).',
          speak: 'Fissa subito questi esempi rapidi per gli esercizi d’orale: il filtro RC alfa e alla meno alfa t u di t è causale e BIBO stabile; il filtro passabasso ideale due f con m sinc di due f con m t non è né causale né BIBO perché sinc non sta in L uno; l’integratore u di t è causale ma non BIBO; e il passa-alto delta di t meno alfa e alla meno alfa t u di t è causale e BIBO con norma totale uguale a due.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 5: LIMITAZIONE SPETTRO §4.6 (ORALE 25/06) & BOX TEOREMA 20
       ====================================================================== */
    {
      id: 'spettro-ampiezza-46',
      shortTitle: '§4.6 & Th. 20',
      topic: 'Spettro §4.6 (25/06) & Th. 20',
      title: 'Decadimento |S(f)| ≤ k_i / |2πf|ⁱ e Teorema 20 (Ideale vs RC)',
      beats: [
        {
          eyebrow: 'DOMANDA ORALE (25/06/2021) · GARBO §4.6 (EX §4.7) — ORDINE 1',
          headline: 'Integrando per parti tratto per tratto emergono i salti + l’integrale di $s\\prime(t)$!',
          theme: 'cyan',
          tex: 'S(f) = \\frac{1}{j2\\pi f}\\sum_{i}\\left[\\big(s(t_i^+) - s(t_i^-)\\big)e^{-j2\\pi f t_i} + \\int_{t_{i-1}}^{t_i} s\\prime(t)\\,e^{-j2\\pi f t}\\dd t\\right] \\;\\Longrightarrow\\; |S(f)| \\le \\frac{k_1}{|2\\pi f|}',
          takeaway: '💡 Dentro la somma c’è proprio la derivata distribuzionale! $k_1 = \\sum_i (|s(t_i^+)-s(t_i^-)| + \\int_{t_{i-1}}^{t_i}|s\\prime|\\dd t)$; se $s(t)$ è continua, i salti spariscono e si può integrare per parti ancora!',
          subtitle: 'Garbo Eq. (4.6.1)–(4.6.4): l’integrazione per parti tratto per tratto raccoglie i salti ai nodi tᵢ e limita |S(f)| ≤ k₁/|2πf|.',
          speak: 'Vediamo adesso la Limitazione dello spettro di ampiezza del paragrafo quattro punto sei di Garbo, chiesta all’orale del venticinque giugno. Partendo da un segnale sommabile derivabile a tratti con s a più o meno infinito uguale a zero, integriamo per parti su ciascun intervallo e raggruppiamo i termini di bordo attorno a ogni nodo t con i. Esce fuori uno su j due pi greco f che moltiplica i salti s di t con i più meno s di t con i meno, più l’integrale della derivata ordinaria. Maggiorando col modulo otteniamo che modulo di S di f è minore o uguale a k uno diviso modulo di due pi greco f.'
        },
        {
          eyebrow: 'GARBO §4.6 · ORDINE n GENERALE (REGOLARITÀ vs DECADIMENTO!)',
          headline: 'Se $s^{(n-1)}$ è la prima derivata con salti, lo spettro decade almeno come $O(|f|^{-n})$!',
          theme: 'emerald',
          tex: '|S(f)| \\le \\frac{k_i}{|2\\pi f|^i} \\quad (i = 0, 1, \\dots, n) \\;\\Longrightarrow\\; \\Pi \\to O(|f|^{-1}), \\quad \\operatorname{tri} \\to O(|f|^{-2}), \\quad \\text{Hann } C^1 \\to O(|f|^{-3})',
          takeaway: '💡 Più un segnale è liscio nel tempo, più velocemente si spengono le sue alte frequenze! (E occhio al refuso di Garbo Es. 4.10: il trapezio ha $2\\sinc(f)\\sinc(2f)$, NON $3$!)',
          subtitle: 'Iterando l’integrazione per parti fino al primo ordine con salti si ottiene |S(f)| = O(|f|⁻ⁿ), visualizzato sopra.',
          speak: 'Se il segnale è continuo, i salti si azzerano e possiamo integrare per parti una seconda volta, ottenendo un decadimento come uno su f quadro. In generale, se le derivate fino all’ordine n meno due sono continue e i primi salti compaiono nella derivata di ordine n meno uno, lo spettro decade almeno come uno su modulo di f alla n. Guarda il grafico qui sopra: il rettangolo discontinuo decade lentamente come uno su f, il triangolo con spigoli come uno su f quadro, e la finestra liscia C uno di Hann crolla rapidamente come uno su f al cubo.',
          buildSvg: svgSpectralDecay
        },
        {
          eyebrow: 'BOX TEOREMA 20 & FILTRO IDEALE vs REALE',
          headline: 'Banda limitata $\\implies$ durata illimitata: ecco perché il passabasso ideale NON è realizzabile!',
          theme: 'violet',
          tex: 'S(f) = S(f)\\left[\\Pi\\!\\left(\\frac{f-f_0}{B}\\right) + \\Pi\\!\\left(\\frac{f+f_0}{B}\\right)\\right] \\;\\Longrightarrow\\; s(t) = s(t) * \\big[2B\\sinc(Bt)\\cos(2\\pi f_0 t)\\big]',
          takeaway: '💡 Sintesi da 30L: il filtro <strong>ideale</strong> è non causale (Th. 20) e non BIBO (§4.6 duale: salti $\\implies 1/|t|$); il <strong>coseno rialzato</strong> ($C^1 \\implies 1/|t|^3$) è BIBO ma non causale; l’<strong>RC</strong> è causale e BIBO ma a banda illimitata!',
          subtitle: 'Teorema 20: banda rigorosamente limitata implica durata illimitata (Paley-Wiener); nessun filtro ideale è realizzabile.',
          speak: 'Chiudiamo la teoria con il box rapido del Teorema venti: moltiplicando uno spettro a banda limitata per le due finestre rettangolari che lo racchiudono e antitrasformando, vediamo che s di t non identicamente nullo ha necessariamente durata illimitata, grazie all’analiticità di Paley-Wiener. Come vedi nello schema sopra, questo lega insieme tutto il modulo: il filtro passabasso ideale è doppiamente irrealizzabile, né causale né BIBO; il coseno rialzato smussa i bordi diventando BIBO; il filtro RC reale è causale e BIBO ma ha banda illimitata.',
          buildSvg: svgIdealVsRc
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 6: RIEPILOGO ORALE IN 30 SECONDI & ESERCIZI (3 SLIDE)
       ====================================================================== */
    {
      id: 'riepilogo-mod6',
      shortTitle: 'Riepilogo Orale',
      topic: 'Schema Orale in 30 Secondi',
      title: 'Scaletta completa per prendere 30 su Th. 21, BIBO e §4.6 all’orale',
      beats: [
        {
          eyebrow: 'SCHEMA ORALE IN 30 SECONDI · TEOREMA 21 (3×) & TEOREMA 20',
          headline: 'I 4 passi puliti del Modulo Passabasso e il collegamento col Teorema 16',
          theme: 'cyan',
          tex: 'S \\in \\mathcal{E}\\prime \\;\\Rightarrow\\; s \\in C^\\infty, \\quad s^{(n)}(t) = \\int_{-f_m}^{f_m}(j2\\pi f)^n S(f)e^{j2\\pi ft}\\dd f \\;\\Rightarrow\\; |s^{(n)}(t)| \\le (2\\pi f_m)^n\\!\\int_{-f_m}^{f_m}|S|\\dd f',
          takeaway: '💡 Aggiungi sempre: $\\int_{-f_m}^{f_m}|S|\\dd f \\le \\sqrt{2f_m E} < \\infty$ (Schwarz) + significato fisico (banda piccola $f_m \\implies$ segnale lento e liscio)!',
          subtitle: 'Th. 21: S ∈ E′ ⇒ s ∈ C∞ → deriva n volte sotto integrale → |2πf|ⁿ ≤ (2πf_m)ⁿ → maggiorazione finita (Schwarz).',
          speak: 'Ricapitoliamo nello schema orale in trenta secondi. Quando ti chiedono il Teorema ventuno, parti subito dall’ipotesi passabasso che pone lo spettro in E primo e garantisce che s di t è C infinito. Scrivi l’antitrasformata tra meno f con m e più f con m, dimostri l’ordine zero citando Schwarz per la finitezza, derivi n volte sotto integrale e maggiori modulo di due pi greco f alla n con due pi greco f con m alla n, chiudendo con il significato fisico sulla lentezza delle variazioni temporali.'
        },
        {
          eyebrow: 'SCHEMA ORALE IN 30 SECONDI · STABILITÀ BIBO (3×) & §4.6 (1×)',
          headline: 'Sufficienza con $u = t - \\tau$, Necessità per assurdo con $[h(-t)]^*/|h(-t)|$ e §4.6',
          theme: 'emerald',
          tex: '\\text{Suff: } |y| \\le M_x\\!\\int|h(u)|\\dd u \\quad|\\quad \\text{Nec: } x(t) = \\frac{[h(-t)]^*}{|h(-t)|} \\Rightarrow y(0) = \\infty \\quad|\\quad \\text{§4.6: } |S(f)| \\le \\frac{k_i}{|2\\pi f|^i}',
          takeaway: '💡 Ricorda i 2 colpi da 30L: (1) per LTV serve $\\sup_t$ (controesempio $y = t x$); (2) in BIBO usa $[h(-t)]^*/|h(-t)|$ che vale anche per $h$ complessa!',
          subtitle: 'BIBO: sufficienza via cambio u = t − τ; necessità per assurdo in t = 0 con [h(−t)]*/|h(−t)|; §4.6: per parti tratto per tratto.',
          speak: 'Per la Stabilità BIBO, dimostri prima la sufficienza maggiorando la convoluzione e cambiando variabile u uguale t meno tau; poi dimostri la necessità per assurdo scegliendo l’ingresso limitato h di meno t coniugato diviso il suo modulo, facendo esplodere y di zero all’infinito. Per il paragrafo quattro punto sei, integri per parti tratto per tratto raccogliendo i salti fino al primo ordine con discontinuità, ottenendo il decadimento uno su modulo di f alla n.'
        },
        {
          eyebrow: '20 / 30 TEOREMI PRONTI · LAB LIVE & 6 ESERCIZI UFFICIALI!',
          headline: 'Usa il Lab Passabasso & §4.6, risolvi i 6 esercizi e spunta Th. 20 e Th. 21!',
          theme: 'violet',
          tex: '\\text{20 / 30 Teoremi Coperti! } \\quad \\text{Prossimo Fascia S: Modulo 7 — Campionamento Istantaneo (Th. 24 } \\bigstar\\text{ 6}\\times\\text{!)}',
          takeaway: '💡 Scorri qui sotto: sperimenta la banda $f_m$ e smaschera dal vivo il refuso di Garbo Es. 4.10 nel Lab, poi allenati sui <strong>6 esercizi ufficiali</strong>!',
          subtitle: 'Ora prova il Lab Th. 21 & §4.6, svolgi i 6 esercizi ufficiali (BIBO, EDO, retroazione, coseno rialzato) e spunta Th. 20–21.',
          speak: 'Bravissimo: hai appena chiuso il Modulo sei con tutti gli argomenti davvero chiesti agli orali, senza perdere tempo su Hilbert. Adesso sperimenta il laboratorio interattivo qui sotto, dove puoi vedere dal vivo i tetti del Teorema ventuno e il refuso dell’Esempio quattro dieci di Garbo, risolvi i sei esercizi ufficiali e spunta la checklist. Nel prossimo modulo di Fascia S passeremo al Campionamento con il celeberrimo Campionamento Istantaneo, chiesto sei volte.'
        }
      ]
    }
  ];

  /* ========================================================================
     4 GRAFICI VETTORIALI SVG WIDE (760x185) SINCRONIZZATI CON GSAP
     ======================================================================== */

  function sinc(x) { return Math.abs(x) < 1e-4 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x); }

  function svgLowpassBound(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: |s(t)| sotto tetto n=0
    const lAx = S.addAxes(root, 24, 24, 344, 152, 184, 134, 't', '|s(t)|');
    const lTx = (t) => 184 + (t / 2.6) * 142;
    const lTy = (y) => 134 - y * 82;
    const sLine = S.el('path', { d: S.curvePath((t) => Math.abs(sinc(1.6 * t)), -2.6, 2.6, 200, lTx, lTy), fill: 'none', stroke: C.cyan, 'stroke-width': 2.6, filter: 'url(#vlGlow)' }, root);
    const roof0 = S.el('line', { x1: 36, y1: lTy(1.0), x2: 332, y2: lTy(1.0), stroke: C.emerald, 'stroke-width': 2.0, 'stroke-dasharray': '6 4' }, root);
    const lLbl = S.addText(root, 184, 170, 'n = 0:  |s(t)| ≤ ∫ |S(f)| df', { fill: C.emerald, size: 11.5, mono: true });

    // Destra: |s'(t)| sotto tetto n=1
    const rAx = S.addAxes(root, 416, 24, 736, 152, 576, 134, 't', '|s′(t)|');
    const rTx = (t) => 576 + (t / 2.6) * 142;
    const rTy = (y) => 134 - y * 82;
    const dsFn = (t) => {
      const dt = 1e-3;
      return Math.abs((sinc(1.6 * (t + dt)) - sinc(1.6 * (t - dt))) / (2 * dt)) / 3.4;
    };
    const dsLine = S.el('path', { d: S.curvePath(dsFn, -2.6, 2.6, 200, rTx, rTy), fill: 'none', stroke: C.amber, 'stroke-width': 2.6, filter: 'url(#vlGlow)' }, root);
    const roof1 = S.el('line', { x1: 428, y1: rTy(0.95), x2: 724, y2: rTy(0.95), stroke: C.violet, 'stroke-width': 2.0, 'stroke-dasharray': '6 4' }, root);
    const rLbl = S.addText(root, 576, 170, 'n = 1:  |s′(t)| ≤ 2πf_m ∫ |S(f)| df', { fill: C.violet, size: 11.5, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g], 0.05, 0.4);
    S.animDraw(tl, roof0, 0.7, dur * 0.14); S.animDraw(tl, sLine, 1.1, dur * 0.22); S.animReveal(tl, lLbl, dur * 0.34, 0.35);
    S.animDraw(tl, roof1, 0.7, dur * 0.48); S.animDraw(tl, dsLine, 1.1, dur * 0.56); S.animReveal(tl, rLbl, dur * 0.70, 0.4);
    return tl;
  }

  function svgBiboCounterexample(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: h(-tau) = sinc con lobi + e -  +  x(tau) = sgn[h(-tau)] (±1)
    const lAx = S.addAxes(root, 24, 22, 344, 152, 184, 96, 'τ', 'h(−τ), x(τ)');
    const lTx = (t) => 184 + (t / 3.6) * 144;
    const lTy = (y) => 96 - y * 56;
    const hLine = S.el('path', { d: S.curvePath((t) => sinc(t), -3.6, 3.6, 200, lTx, lTy), fill: 'none', stroke: C.cyan, 'stroke-width': 2.4 }, root);
    const xLine = S.el('path', { d: S.curvePath((t) => (sinc(t) >= 0 ? 0.82 : -0.82), -3.6, 3.6, 220, lTx, lTy), fill: 'none', stroke: C.amber, 'stroke-width': 1.8, 'stroke-dasharray': '5 3' }, root);
    const lLbl = S.addText(root, 184, 170, 'x(τ) = sgn[h(−τ)]  (|x| ≤ 1 limitato!)', { fill: C.amber, size: 11, mono: true });

    const arr = S.addArrow(root, 354, 92, 406, 92, 'coral', { width: 2.8, label: 't = 0', ldx: -28, ldy: -16 });

    // Destra: prodotto x(tau)h(-tau) = |h(-tau)| >= 0 (tutti i lobi ribaltati verso l'alto!)
    const rAx = S.addAxes(root, 416, 22, 736, 152, 576, 134, 'τ', '|h(−τ)|');
    const rTx = (t) => 576 + (t / 3.6) * 144;
    const rTy = (y) => 134 - y * 86;
    const absD = S.curvePath((t) => Math.abs(sinc(t)), -3.6, 3.6, 220, rTx, rTy);
    const absArea = S.el('path', { d: `M ${rTx(-3.6)} 134 ${absD.replace(/^M/, 'L')} L ${rTx(3.6)} 134 Z`, fill: C.coralSoft, stroke: 'none' }, root);
    const absLine = S.el('path', { d: absD, fill: 'none', stroke: C.coral, 'stroke-width': 2.6, filter: 'url(#vlGlow)' }, root);
    const rLbl = S.addText(root, 576, 170, 'y(0) = ∫ |h(−τ)| dτ = +∞  (ASSURDO!)', { fill: C.coral, size: 11, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g], 0.05, 0.4);
    S.animDraw(tl, hLine, 0.9, dur * 0.14); S.animDraw(tl, xLine, 0.9, dur * 0.28); S.animReveal(tl, lLbl, dur * 0.34, 0.35);
    S.animDraw(tl, arr.line, 0.45, dur * 0.46); S.animReveal(tl, arr.g, dur * 0.46, 0.25, 0);
    S.animDraw(tl, absLine, 1.1, dur * 0.56); S.animReveal(tl, [absArea, rLbl], dur * 0.68, 0.45);
    return tl;
  }

  function svgSpectralDecay(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const axes = S.addAxes(root, 48, 22, 712, 152, 48, 140, 'f', 'Inviluppo |S(f)|');
    const tx = (f) => 48 + ((f - 0.15) / 2.85) * 648;
    const ty = (y) => 140 - Math.min(1.0, y) * 102;

    const c1 = S.el('path', { d: S.curvePath((f) => Math.min(1, 0.32 / f), 0.15, 3.0, 140, tx, ty), fill: 'none', stroke: C.coral, 'stroke-width': 2.6 }, root);
    const c2 = S.el('path', { d: S.curvePath((f) => Math.min(1, 0.16 / (f * f)), 0.15, 3.0, 140, tx, ty), fill: 'none', stroke: C.amber, 'stroke-width': 2.6 }, root);
    const c3 = S.el('path', { d: S.curvePath((f) => Math.min(1, 0.08 / (f * f * f)), 0.15, 3.0, 140, tx, ty), fill: 'none', stroke: C.emerald, 'stroke-width': 3.0, filter: 'url(#vlGlow)' }, root);

    const t1 = S.addText(root, 610, 88, 'n = 1: O(1/|f|)  [Π]', { fill: C.coral, size: 11.5, mono: true });
    const t2 = S.addText(root, 580, 114, 'n = 2: O(1/f²)  [tri]', { fill: C.amber, size: 11.5, mono: true });
    const t3 = S.addText(root, 490, 132, 'n = 3: O(1/|f|³)  [Hann C¹]', { fill: C.emerald, size: 11.5, mono: true });
    const foot = S.addText(root, 380, 172, 'Più s(t) è liscia nel tempo ⇒ più rapidamente decade |S(f)| alle alte frequenze!', { fill: C.text, size: 11.5, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.4);
    S.animDraw(tl, c1, 0.9, dur * 0.14); S.animReveal(tl, t1, dur * 0.24, 0.35);
    S.animDraw(tl, c2, 0.9, dur * 0.36); S.animReveal(tl, t2, dur * 0.46, 0.35);
    S.animDraw(tl, c3, 1.0, dur * 0.56); S.animReveal(tl, [t3, foot], dur * 0.68, 0.45);
    return tl;
  }

  function svgIdealVsRc(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const cards = [
      { x: 24, col: C.coral, bg: 'rgba(248,113,113,0.10)', title: 'PASSABASSO IDEALE', l1: 'Banda limitata ✓', l2: 'Causale: NO ✗ (Th. 20)', l3: 'BIBO: NO ✗ (sinc ∉ L¹)' },
      { x: 266, col: C.amber, bg: 'rgba(251,191,36,0.10)', title: 'COSENO RIALZATO (C¹)', l1: 'Banda limitata ✓', l2: 'Causale: NO ✗ (Th. 20)', l3: 'BIBO: SÌ ✓ (O(1/|t|³))' },
      { x: 508, col: C.emerald, bg: 'rgba(52,211,153,0.10)', title: 'FILTRO RC REALE', l1: 'Banda ILLIMITATA ✗', l2: 'Causale: SÌ ✓', l3: 'BIBO: SÌ ✓ (e⁻ᵗ/τ ∈ L¹)' }
    ];

    cards.forEach((c, idx) => {
      const g = S.el('g', {}, root);
      S.el('rect', { x: c.x, y: 22, width: 228, height: 132, rx: 14, fill: c.bg, stroke: c.col, 'stroke-width': 2.1 }, g);
      S.addText(g, c.x + 114, 48, c.title, { fill: c.col, size: 12, weight: 800 });
      S.addText(g, c.x + 114, 80, c.l1, { fill: C.text, size: 11.5, mono: true });
      S.addText(g, c.x + 114, 106, c.l2, { fill: C.bright, size: 11.5, mono: true });
      S.addText(g, c.x + 114, 132, c.l3, { fill: c.col, size: 11.5, mono: true, weight: 700 });
      S.animPop(tl, g, dur * (0.12 + idx * 0.22), 0.5);
    });

    const foot = S.addText(root, 380, 172, 'Nessun filtro reale può avere simultaneamente banda limitata E causalità (Teorema 20)!', { fill: C.cyan, size: 11.5, mono: true });
    S.animReveal(tl, foot, dur * 0.74, 0.45);
    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
