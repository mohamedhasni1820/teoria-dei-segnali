/* ==========================================================================
   VIDEOLEZIONE MODALITÀ ESAME — MODULO 1B (Teorema 3 · Capitolo 1)
   Disuguaglianza di Schwarz per Vettori (Forma Hermitiana & Spazi di Hilbert)
   Architettura v2: Audio MP3 HD (it-IT-DiegoNeural) + SVG Vettoriale GSAP
   sincronizzato 1-a-1 con audio.currentTime
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    {
      id: 'assiomi-hermitiana',
      topic: '0 · Prodotto Scalare su C & Forma Hermitiana',
      title: 'I 2 strumenti base del Teorema 3: Antilinearità a destra e Matrice Hermitiana',
      analogy: 'Prima di guidare l’auto ti bastano due pedali: sapere che uno scalare a destra esce coniugato, e che una forma hermitiana sempre positiva ha determinante non negativo!',
      canvasTag: 'SVG Vettoriale · Assiomi ⟨x, y⟩ su C + Matrice Hermitiana A = A†',
      jumpHref: '#sec-prerequisiti',
      jumpLabel: 'Rileggi gli assiomi ↓',
      tip: '<strong>Regola salva-voto in tutto il Cap. 1 e Cap. 2:</strong> $\\inner{\\lambda\\mathbf{x}}{\\mathbf{y}} = \\lambda\\inner{\\mathbf{x}}{\\mathbf{y}}$ (a sinistra esce normale), MA $\\inner{\\mathbf{x}}{\\lambda\\mathbf{y}} = \\lambda^*\\inner{\\mathbf{x}}{\\mathbf{y}}$ (a destra esce <strong>coniugato</strong>)!',
      beats: [
        {
          phase: 0,
          label: '1 · I 4 assiomi del prodotto scalare complesso $\\inner{\\mathbf{x}}{\\mathbf{y}}$',
          text: 'In uno spazio vettoriale complesso $X$ (come $\\C^n$ o i segnali $\\Ltwo$), il prodotto scalare $\\inner{\\mathbf{x}}{\\mathbf{y}} \\in \\C$ obbedisce a 4 regole: (a) <strong>simmetria hermitiana</strong> $\\inner{\\mathbf{x}}{\\mathbf{y}} = \\inner{\\mathbf{y}}{\\mathbf{x}}^*$; (b) <strong>positività</strong> $\\inner{\\mathbf{x}}{\\mathbf{x}} \\ge 0$ (uguale a $0$ solo se $\\mathbf{x} = \\mathbf{o}$); (c) <strong>linearità a sinistra e antilinearità a destra</strong> ($\\lambda$ esce normale dal primo posto, coniugato $\\lambda^*$ dal secondo!); (d) <strong>additività</strong>.',
          speak: 'Benvenuto nel Modulo uno B: il Teorema tre, cioè la Disuguaglianza di Schwarz per vettori! È uno dei teoremi più eleganti e rapidi dell’intero orale, perché si dimostra in sei righe usando solo due strumenti. Primo strumento: i quattro assiomi del prodotto scalare su campo complesso. Ricordati soprattutto la positività, cioè il prodotto scalare di un vettore con sé stesso è sempre maggiore o uguale a zero; la simmetria hermitiana, cioè scambiando i due vettori compare il complesso coniugato; e l’antilinearità a destra: quando tiri fuori una costante lambda dal secondo posto, esce col segno di coniugato lambda asterisco!',
          formula: {
            tex: '\\inner{\\mathbf{x}}{\\mathbf{y}} = \\inner{\\mathbf{y}}{\\mathbf{x}}^*, \\qquad \\inner{\\mathbf{x}}{\\mathbf{x}} \\ge 0, \\qquad \\inner{\\mathbf{x}}{\\lambda\\mathbf{y}} = \\lambda^*\\inner{\\mathbf{x}}{\\mathbf{y}}',
            meaning: 'Nel nostro spazio dei segnali $\\Ltwo(\\R)$ è $\\inner{s_1}{s_2} = \\int_{-\\infty}^{+\\infty} s_1(t)s_2^*(t)\\dd t$: ecco perché il secondo argomento è coniugato!'
          }
        },
        {
          phase: 1,
          label: '2 · Matrice hermitiana e forma semidefinita positiva ($\\implies \\det A \\ge 0$)',
          text: 'Secondo strumento: una matrice $A$ si dice <strong>hermitiana</strong> se $a_{ij} = a_{ji}^*$ (es. per una $2\\times 2$: $a_{11}, a_{22} \\in \\R$ e $a_{21} = a_{12}^*$). La sua forma hermitiana $Q(k_1, k_2) = a_{11}k_1 k_1^* + a_{12}k_1 k_2^* + a_{21}k_2 k_1^* + a_{22}k_2 k_2^*$ assume sempre valori reali! Se $Q(k_1, k_2) \\ge 0$ per ogni $k_1, k_2 \\in \\C$ (si dice <strong>semidefinita positiva</strong>), allora tutti i suoi autovalori sono $\\ge 0$, e quindi il suo determinante $\\det(A) = a_{11}a_{22} - a_{12}a_{21}$ deve essere <strong>$\\ge 0$</strong>!',
          speak: 'Secondo strumento: la forma hermitiana! Una matrice quadrata A è hermitiana se coincide con la sua trasposta coniugata, cioè l’elemento in basso a sinistra è il complesso coniugato dell’elemento in alto a destra, mentre la diagonale è reale. Se la forma hermitiana costruita con A è sempre maggiore o uguale a zero per qualunque scelta dei numeri complessi k uno e k due, allora si dice semidefinita positiva: tutti i suoi autovalori sono maggiori o uguali a zero, e quindi il determinante di A è obbligatoriamente maggiore o uguale a zero. Con questi due soli ingredienti dimostriamo il Teorema tre in un lampo!',
          formula: {
            tex: 'Q(k_1, k_2) \\ge 0 \\;\\;\\forall\\,k_1, k_2 \\in \\C \\;\\Longrightarrow\\; \\det(A) = a_{11}a_{22} - a_{12}a_{21} \\ge 0',
            meaning: 'Ricorda: in una matrice hermitiana $a_{21} = a_{12}^*$, quindi $a_{12}a_{21} = a_{12}a_{12}^* = |a_{12}|^2$!'
          }
        }
      ],
      buildSvg: buildStep0
    },
    {
      id: 'teorema-3-espansione',
      topic: 'Teorema 3 (Passi 1–3) · Sviluppo del Prodotto Scalare',
      title: '🏆 Teorema 3 — Da $0 \\le \\inner{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}$ ai 4 termini',
      analogy: 'Crei una combinazione arbitraria $k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2$, imponi che la sua lunghezza al quadrato sia $\\ge 0$ e svolgi i 4 prodotti con calma!',
      canvasTag: 'SVG Vettoriale · Espansione di ⟨k₁x₁ + k₂x₂, k₁x₁ + k₂x₂⟩ ≥ 0',
      jumpHref: '#sec-th3',
      jumpLabel: 'Segui i Passi 1–3 del Teorema 3 ↓',
      tip: '<strong>Non avere fretta al Passo 3!</strong> Fai uscire prima $k_1, k_2$ da sinistra (senza asterisco), e poi $k_1^*, k_2^*$ da destra (CON l’asterisco!), così non sbagli mai un coniugato!',
      beats: [
        {
          phase: 0,
          label: '1 · Enunciato e Passo 1: partiamo da $0 \\le \\inner{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}$',
          text: 'Vogliamo dimostrare che per ogni coppia di vettori $\\mathbf{x}_1, \\mathbf{x}_2$ vale $|\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\le \\|\\mathbf{x}_1\\|\\cdot\\|\\mathbf{x}_2\\|$. Prendiamo due numeri complessi arbitrari $k_1, k_2 \\in \\C$ e formiamo il vettore combinazione lineare $\\mathbf{x} = k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2$. Per l’assioma di positività $(b)$ del prodotto scalare sappiamo con certezza che $0 \\le \\inner{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}$.',
          speak: 'Iniziamo la dimostrazione vera e propria del Teorema tre! Vogliamo provare che il modulo del prodotto scalare tra x uno e x due è minore o uguale al prodotto delle loro norme. Passo uno: scegliamo due costanti complesse arbitrarie k uno e k due, costruiamo la combinazione lineare k uno x uno più k due x due, e applichiamo l’assioma di positività del prodotto scalare: il prodotto scalare di questo vettore con sé stesso è sicuramente maggiore o uguale a zero per ogni scelta di k uno e k due!',
          formula: {
            tex: '0 \\;\\le\\; \\inner{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2} \\qquad \\forall\\,k_1, k_2 \\in \\C',
            meaning: 'Questa singola disuguaglianza contiene già tutta la Disuguaglianza di Schwarz!'
          }
        },
        {
          phase: 1,
          label: '2 · Passi 2–3: espandiamo prima a sinistra, poi a destra (con i coniugati!)',
          text: 'Per additività e linearità a sinistra otteniamo $k_1\\inner{\\mathbf{x}_1}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2} + k_2\\inner{\\mathbf{x}_2}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}$. Ora espandiamo il <strong>secondo argomento</strong>: per l’antilinearità a destra, $k_1$ e $k_2$ escono <strong>coniugati</strong> ($k_1^*$ e $k_2^*$)! Infine usiamo $\\inner{\\mathbf{x}_2}{\\mathbf{x}_1} = \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^*$ (simmetria hermitiana) nel terzo termine!',
          speak: 'Passi due e tre: svolgiamo il prodotto scalare senza saltare nulla! Prima spezziamo il primo argomento a sinistra: k uno e k due escono normali, senza coniugato. Poi spezziamo il secondo argomento a destra: qui per antilinearità k uno e k due escono col complesso coniugato k uno asterisco e k due asterisco! Infine, nel terzo addendo riscriviamo il prodotto scalare tra x due e x uno come il coniugato del prodotto scalare tra x uno e x due. Guarda i quattro termini sulla lavagna: è nata esattamente una forma hermitiana due per due nelle variabili k uno e k due!',
          formula: {
            tex: '0 \\;\\le\\; \\inner{\\mathbf{x}_1}{\\mathbf{x}_1}k_1 k_1^* + \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}k_1 k_2^* + \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^* k_2 k_1^* + \\inner{\\mathbf{x}_2}{\\mathbf{x}_2}k_2 k_2^*',
            meaning: 'Tutti e 4 i coefficienti formano una matrice $2\\times 2$ perfettamente hermitiana!'
          }
        }
      ],
      buildSvg: buildStep1
    },
    {
      id: 'teorema-3-determinante',
      topic: 'Teorema 3 (Passi 4–6) · det(A) ≥ 0 e Conclusione',
      title: '🏆 Teorema 3 — La Matrice Hermitiana $2\\times 2$, $\\det(A) \\ge 0$ e Chiusura!',
      analogy: 'Una volta scritta la matrice $2\\times 2$, calcolare il determinante $a_{11}a_{22} - a_{12}a_{21} \\ge 0$ fa cadere in grembo la Disuguaglianza di Schwarz in 2 secondi!',
      canvasTag: 'SVG Vettoriale · det(A) = ||x₁||²||x₂||² - |⟨x₁,x₂⟩|² ≥ 0 ⇒ Schwarz!',
      jumpHref: '#sec-th3',
      jumpLabel: 'Rileggi i Passi 4–6 del Teorema 3 ↓',
      tip: '<strong>Quando vale l’uguaglianza esatta?</strong> Quando $\\det(A) = 0$, cioè quando esiste $(k_1, k_2) \\neq (0, 0)$ tale che $k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2 = \\mathbf{o}$: ossia quando $\\mathbf{x}_1$ e $\\mathbf{x}_2$ sono <strong>linearmente dipendenti</strong> (proporzionali o uno nullo)!',
      beats: [
        {
          phase: 0,
          label: '1 · Passo 4: leggiamo la matrice hermitiana $A$ (semidefinita positiva)',
          text: 'I quattro coefficienti davanti a $k_1k_1^*, k_1k_2^*, k_2k_1^*, k_2k_2^*$ formano la matrice $A = \\begin{bmatrix} \\inner{\\mathbf{x}_1}{\\mathbf{x}_1} & \\inner{\\mathbf{x}_1}{\\mathbf{x}_2} \\\\ \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^* & \\inner{\\mathbf{x}_2}{\\mathbf{x}_2} \\end{bmatrix}$. È hermitiana (perché $a_{21} = a_{12}^*$ e la diagonale è reale!) e la sua forma è $\\ge 0$ per OGNI scelta di $k_1, k_2 \\in \\C$: dunque è <strong>semidefinita positiva</strong>!',
          speak: 'Passo quattro: mettiamo i quattro coefficienti dentro la matrice A due per due! Sulla diagonale principale abbiamo le norme al quadrato di x uno e di x due; in alto a destra c’è il prodotto scalare tra x uno e x due, e in basso a sinistra il suo complesso coniugato. La matrice è chiaramente hermitiana, e poiché la forma è maggiore o uguale a zero per ogni k uno e k due, è una forma hermitiana semidefinita positiva!',
          formula: {
            tex: 'A = \\begin{bmatrix} \\inner{\\mathbf{x}_1}{\\mathbf{x}_1} & \\inner{\\mathbf{x}_1}{\\mathbf{x}_2} \\\\ \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^* & \\inner{\\mathbf{x}_2}{\\mathbf{x}_2} \\end{bmatrix} \\quad\\text{semidefinita positiva} \\implies \\det(A) \\ge 0',
            meaning: 'Nota che questa matrice $A$ è già una piccola Matrice di Gram $2\\times 2$ (che incontreremo subito nel Modulo 2)!'
          }
        },
        {
          phase: 1,
          label: '2 · Passi 5–6: calcoliamo $\\det(A) \\ge 0$ ed estraiamo la radice quadrata!',
          text: 'Calcoliamo il determinante $2\\times 2$: $\\det(A) = \\inner{\\mathbf{x}_1}{\\mathbf{x}_1}\\inner{\\mathbf{x}_2}{\\mathbf{x}_2} - \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^* \\ge 0$. Ma il prodotto di un numero complesso per il suo coniugato è il suo modulo al quadrato: $\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^* = |\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}|^2$! Portandolo a destra ed estraendo la radice quadrata (tutto è $\\ge 0$) otteniamo esattamente $|\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\le \\|\\mathbf{x}_1\\|\\cdot\\|\\mathbf{x}_2\\|$!',
          speak: 'Passi cinque e sei, chiusura fulminea! Scriviamo determinante di A maggiore o uguale a zero: prodotto della diagonale principale meno prodotto dell’antidiagonale. Sull’antidiagonale troviamo il prodotto scalare moltiplicato per il suo coniugato, che fa esattamente il modulo al quadrato del prodotto scalare! Portiamo questo modulo al quadrato a destra ed estraiamo la radice quadrata da entrambi i lati: otteniamo modulo del prodotto scalare tra x uno e x due minore o uguale a norma di x uno per norma di x due! Dimostrazione completata!',
          formula: {
            tex: '\\inner{\\mathbf{x}_1}{\\mathbf{x}_1}\\inner{\\mathbf{x}_2}{\\mathbf{x}_2} - |\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}|^2 \\ge 0 \\;\\Longrightarrow\\; |\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\le \\|\\mathbf{x}_1\\|\\cdot\\|\\mathbf{x}_2\\| \\;\\blacksquare',
            meaning: 'Visto com’è pulita? E hai anche preparato il terreno per il Teorema di Gram del Modulo 2!'
          }
        }
      ],
      buildSvg: buildStep2
    },
    {
      id: 'hilbert-schema',
      topic: 'Conseguenze & Schema Orale',
      title: 'Disuguaglianza Triangolare, Spazio di Hilbert e Schema Orale in 20 Secondi',
      analogy: 'Schwarz (Th. 3) dimostra subito la disuguaglianza triangolare, chiudendo il cerchio degli Spazi di Hilbert e aprendo le porte a Gram e Proiezione!',
      canvasTag: 'SVG Vettoriale · Triangolo vettoriale → Spazio di Hilbert → Modulo 2',
      jumpHref: '#sec-hilbert',
      jumpLabel: 'Prova il Lab Live e i 4 Esercizi ↓',
      tip: '<strong>Dettaglio da 30 all’orale su $\\Ltwo$:</strong> $\\Ltwo(\\R)$ è uno Spazio di Hilbert solo considerando uguali le funzioni che differiscono su un insieme di misura nulla (uguaglianza quasi ovunque)!',
      beats: [
        {
          phase: 0,
          label: '1 · Dalla Disuguaglianza di Schwarz alla Disuguaglianza Triangolare',
          text: 'Definita la norma $\\|\\mathbf{x}\\| = \\sqrt{\\inner{\\mathbf{x}}{\\mathbf{x}}}$, sviluppiamo $\\|\\mathbf{x}_1 + \\mathbf{x}_2\\|^2 = \\|\\mathbf{x}_1\\|^2 + 2\\operatorname{Re}[\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}] + \\|\\mathbf{x}_2\\|^2$. Siccome $\\operatorname{Re}(z) \\le |z|$ e per il Teorema 3 vale $|\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\le \\|\\mathbf{x}_1\\|\\|\\mathbf{x}_2\\|$, otteniamo $\\|\\mathbf{x}_1 + \\mathbf{x}_2\\|^2 \\le (\\|\\mathbf{x}_1\\| + \\|\\mathbf{x}_2\\|)^2$, cioè $\\|\\mathbf{x}_1 + \\mathbf{x}_2\\| \\le \\|\\mathbf{x}_1\\| + \\|\\mathbf{x}_2\\|$!',
          speak: 'Guarda subito la prima conseguenza del Teorema tre, comodissima se il professore ti fa una domanda di collegamento: la disuguaglianza triangolare! Sviluppi la norma al quadrato di x uno più x due, ottieni le due norme al quadrato più due volte la parte reale del prodotto scalare. La parte reale è sempre minore o uguale del modulo, e per il Teorema tre il modulo è minore o uguale al prodotto delle due norme! Così a destra riconosci esattamente il quadrato del binomio norma di x uno più norma di x due, estrai la radice ed ecco dimostrata la disuguaglianza triangolare!',
          formula: {
            tex: '\\|\\mathbf{x}_1+\\mathbf{x}_2\\|^2 = \\|\\mathbf{x}_1\\|^2 + 2\\operatorname{Re}[\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}] + \\|\\mathbf{x}_2\\|^2 \\le (\\|\\mathbf{x}_1\\| + \\|\\mathbf{x}_2\\|)^2',
            meaning: 'E uno spazio vettoriale con prodotto scalare che sia completo rispetto alla distanza $\\|\\mathbf{x}_1 - \\mathbf{x}_2\\|$ si chiama <strong>Spazio di Hilbert</strong>!'
          }
        },
        {
          phase: 1,
          label: '2 · Schema in 20 secondi per l’orale + passaggio al Modulo 2!',
          text: 'Ripetiamolo al volo: scegli $k_1, k_2 \\in \\C$ → imponi $0 \\le \\inner{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}$ → espandi (lineare a sinistra, <em>antilineare</em> a destra!) → ottieni forma hermitiana $2\\times 2$ semidefinita positiva → $\\det(A) \\ge 0$ → radice quadrata! Ora gioca col laboratorio interattivo qui sotto, fai i 4 esercizi d’esame (soprattutto l’Esempio 1.3 di Garbo!), spunta il Teorema 3 e buttati nel <strong>Modulo 2 (Gram, Proiezione e Gram-Schmidt)</strong>!',
          speak: 'Schema mentale del Teorema tre in venti secondi: prendi k uno e k due complessi, scrivi il prodotto scalare della combinazione lineare con sé stessa maggiore o uguale a zero, espandi ricordando il coniugato a destra, leggi la matrice hermitiana due per due semidefinita positiva, imponi determinante maggiore o uguale a zero ed estrai la radice. Fatto! Adesso divertiti col laboratorio, allenati sui quattro esercizi qui sotto, spunta il Teorema tre e sei pronto per il Modulo due su Gram, Proiezione e Gram-Schmidt!',
          formula: {
            tex: '0 \\le \\inner{k_1\\mathbf{x}_1+k_2\\mathbf{x}_2}{k_1\\mathbf{x}_1+k_2\\mathbf{x}_2} \\;\\longrightarrow\\; \\det(A) \\ge 0 \\;\\longrightarrow\\; |\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\le \\|\\mathbf{x}_1\\|\\|\\mathbf{x}_2\\|',
            meaning: 'Capitolo 1 completato (Teoremi 1, 2 e 3 pronti per l’orale!) — ora via al Modulo 2!'
          }
        }
      ],
      buildSvg: buildStep3
    }
  ];

  /* ------------------------------------------------------------------------
     2. 4 SCENE VETTORIALI SVG + TIMELINE GSAP SINCRONIZZATE AI BEAT MP3
     ------------------------------------------------------------------------ */
  function bt(timing, idx, frac = 0) {
    const b = (timing && timing.beats && timing.beats[idx]) || { start: idx * 8, dur: 8 };
    return b.start + b.dur * frac;
  }

  function buildStep0(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'I 2 ingredienti esatti del Teorema 3 (Schwarz per vettori)', C.cyan);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const leftG = S.el('g', {}, root);
    S.el('rect', { x: 26, y: 66, width: 284, height: 274, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: C.cyan, 'stroke-width': 2 }, leftG);
    S.addText(leftG, 168, 94, '1. I 4 ASSIOMI ⟨x, y⟩ su ℂ', { fill: C.cyan, size: 12.5, weight: 800 });
    S.addText(leftG, 168, 136, '⟨x, y⟩ = ⟨y, x⟩*   (hermitiana)', { fill: C.bright, size: 11.5, mono: true });
    S.addText(leftG, 168, 174, '⟨x, x⟩ ≥ 0   (= 0 solo x = o)', { fill: C.bright, size: 11.5, mono: true });
    S.addText(leftG, 168, 214, '⟨λx, y⟩ = λ ⟨x, y⟩  (sinistra)', { fill: C.emerald, size: 11.5, mono: true });
    const warnBox = S.el('rect', { x: 42, y: 240, width: 252, height: 42, rx: 9, fill: C.amberSoft, stroke: C.amber, 'stroke-width': 1.6 }, leftG);
    S.addText(leftG, 168, 261, '⟨x, λy⟩ = λ* ⟨x, y⟩  (CONIUGATO!)', { fill: C.amber, size: 11.2, mono: true });
    S.addText(leftG, 168, 312, 'Additività in entrambi i posti', { fill: C.muted, size: 11 });

    const rightG = S.el('g', {}, root);
    S.el('rect', { x: 330, y: 66, width: 284, height: 274, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: C.violet, 'stroke-width': 2 }, rightG);
    S.addText(rightG, 472, 94, '2. FORMA HERMITIANA', { fill: C.violet, size: 12.5, weight: 800 });
    S.addText(rightG, 472, 136, 'Matrice A = A†  (a₂₁ = a₁₂*)', { fill: C.bright, size: 11.5, mono: true });
    S.addText(rightG, 472, 174, 'Q(k₁, k₂) ∈ ℝ  sempre reale', { fill: C.bright, size: 11.5, mono: true });
    S.addText(rightG, 472, 214, 'Se Q(k₁, k₂) ≥ 0  ∀ k₁, k₂ ∈ ℂ:', { fill: C.muted, size: 11 });
    const okBox = S.el('rect', { x: 346, y: 240, width: 252, height: 52, rx: 9, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 1.8 }, rightG);
    S.addText(rightG, 472, 258, 'semidefinita positiva', { fill: C.emerald, size: 11.2, weight: 800 });
    S.addText(rightG, 472, 278, '⇒ autovalori ≥ 0 ⇒ det(A) ≥ 0!', { fill: C.bright, size: 11, mono: true });

    S.animPop(tl, leftG, bt(timing, 0, 0.08), 0.65);
    tl.fromTo(warnBox, { opacity: 0.25 }, { opacity: 1, duration: 0.6 }, bt(timing, 0, 0.55));
    S.animPop(tl, rightG, bt(timing, 1, 0.08), 0.65);
    tl.fromTo(okBox, { opacity: 0.25 }, { opacity: 1, duration: 0.6 }, bt(timing, 1, 0.58));

    return tl;
  }

  function buildStep1(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 3 (Passi 1–3): Sviluppo con antilinearità a destra', C.amber);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const c1 = S.addCard(root, 32, 62, 576, 76, {
      tag: 'PASSO 1 · ASSIOMA DI POSITIVITÀ (∀ k₁, k₂ ∈ ℂ)',
      line1: '0  ≤  ⟨ k₁x₁ + k₂x₂ , k₁x₁ + k₂x₂ ⟩',
      line2: 'Lunghezza al quadrato di una combinazione lineare arbitraria',
      color: C.cyan,
      size1: 13
    });
    const a1 = S.addFlowConnector(root, W / 2, 142, 166, 'amber');

    const c2 = S.addCard(root, 32, 170, 576, 76, {
      tag: 'PASSO 2 · LINEARITÀ A SINISTRA (k₁, k₂ NORMALI)',
      line1: '= k₁ ⟨x₁, k₁x₁ + k₂x₂⟩  +  k₂ ⟨x₂, k₁x₁ + k₂x₂⟩',
      color: C.amber,
      size1: 12.2
    });
    const a2 = S.addFlowConnector(root, W / 2, 250, 274, 'emerald');

    const c3 = S.addCard(root, 32, 278, 576, 80, {
      tag: 'PASSO 3 · ANTILINEARITÀ A DESTRA (k₁*, k₂* CONIUGATI!)',
      line1: '⟨x₁,x₁⟩k₁k₁* + ⟨x₁,x₂⟩k₁k₂* + ⟨x₁,x₂⟩*k₂k₁* + ⟨x₂,x₂⟩k₂k₂* ≥ 0',
      line2: 'Abbiamo usato ⟨x₂, x₁⟩ = ⟨x₁, x₂⟩* → è una forma hermitiana 2×2!',
      color: C.emerald,
      size1: 11.4
    });

    S.animReveal(tl, c1.g, bt(timing, 0, 0.10), 0.65);
    S.animDraw(tl, a1, 0.45, bt(timing, 1, 0.02));
    S.animReveal(tl, c2.g, bt(timing, 1, 0.12), 0.65);
    S.animDraw(tl, a2, 0.45, bt(timing, 1, 0.44));
    S.animPop(tl, c3.g, bt(timing, 1, 0.56), 0.7);

    return tl;
  }

  function buildStep2(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 3 (Passi 4–6): Matrice Hermitiana A → det(A) ≥ 0 → Schwarz ■', C.emerald);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    // Matrice 2x2 vettoriale grande al centro-alto
    const matG = S.el('g', {}, root);
    S.el('rect', { x: 110, y: 60, width: 420, height: 124, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: C.violet, 'stroke-width': 2 }, matG);
    S.addText(matG, 152, 122, 'A =', { fill: C.violet, size: 17, mono: true });
    // Parentesi quadre vettoriali
    S.el('path', { d: 'M206,76 H194 V168 H206', fill: 'none', stroke: C.bright, 'stroke-width': 2.5 }, matG);
    S.el('path', { d: 'M486,76 H498 V168 H486', fill: 'none', stroke: C.bright, 'stroke-width': 2.5 }, matG);
    S.addText(matG, 268, 102, '⟨x₁, x₁⟩', { fill: C.emerald, size: 14, mono: true });
    S.addText(matG, 418, 102, '⟨x₁, x₂⟩', { fill: C.coral, size: 14, mono: true });
    S.addText(matG, 268, 146, '⟨x₁, x₂⟩*', { fill: C.coral, size: 14, mono: true });
    S.addText(matG, 418, 146, '⟨x₂, x₂⟩', { fill: C.emerald, size: 14, mono: true });

    // Diagonali incrociate per det(A)
    const diag1 = S.el('line', { x1: 294, y1: 112, x2: 392, y2: 136, stroke: C.emerald, 'stroke-width': 2.2, 'stroke-dasharray': '4 3', opacity: 0 }, root);
    const diag2 = S.el('line', { x1: 392, y1: 112, x2: 294, y2: 136, stroke: C.coral, 'stroke-width': 2.2, 'stroke-dasharray': '4 3', opacity: 0 }, root);

    const detCard = S.addCard(root, 44, 206, 552, 62, {
      tag: 'PASSO 5 · DETERMINANTE ≥ 0 (SEMIDEFINITA POSITIVA)',
      line1: 'det(A) = ||x₁||² ||x₂||²  -  ⟨x₁,x₂⟩⟨x₁,x₂⟩*  =  ||x₁||² ||x₂||² - |⟨x₁,x₂⟩|² ≥ 0',
      color: C.amber,
      size1: 11.4
    });

    const endCard = S.addCard(root, 44, 286, 552, 72, {
      tag: 'PASSO 6 · RADICE QUADRATA ⇒ DISUGUAGLIANZA DI SCHWARZ ■',
      line1: '|⟨x₁, x₂⟩|  ≤  ||x₁|| · ||x₂||',
      line2: 'Uguaglianza esatta ⇔ det(A) = 0 ⇔ x₁, x₂ linearmente dipendenti!',
      color: C.emerald,
      size1: 14
    });

    S.animPop(tl, matG, bt(timing, 0, 0.10), 0.7);
    tl.to(diag1, { opacity: 0.9, duration: 0.5 }, bt(timing, 1, 0.08));
    tl.to(diag2, { opacity: 0.9, duration: 0.5 }, bt(timing, 1, 0.22));
    S.animReveal(tl, detCard.g, bt(timing, 1, 0.28), 0.65);
    S.animPop(tl, endCard.g, bt(timing, 1, 0.62), 0.7);

    return tl;
  }

  function buildStep3(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Conseguenza: Disuguaglianza Triangolare & Spazio di Hilbert', C.violet);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    // Triangolo vettoriale (x1 + x2)
    const v1 = S.addArrow(root, 96, 212, 310, 198, 'cyan', { width: 3.2, label: 'x₁', ldx: -18, ldy: 18 });
    const v2 = S.addArrow(root, 310, 198, 496, 92, 'violet', { width: 3.2, label: 'x₂', ldx: 12, ldy: 16 });
    const vSum = S.addArrow(root, 96, 212, 496, 92, 'emerald', { width: 3.4, label: 'x₁ + x₂  (||x₁+x₂|| ≤ ||x₁|| + ||x₂||)', ldx: -240, ldy: -16 });

    S.animDraw(tl, v1.line, 0.75, bt(timing, 0, 0.08));
    S.animReveal(tl, v1.g, bt(timing, 0, 0.08), 0.5, 0);
    S.animDraw(tl, v2.line, 0.75, bt(timing, 0, 0.28));
    S.animReveal(tl, v2.g, bt(timing, 0, 0.28), 0.5, 0);
    S.animDraw(tl, vSum.line, 0.9, bt(timing, 0, 0.52));
    S.animReveal(tl, vSum.g, bt(timing, 0, 0.52), 0.5, 0);

    // Catena orale in 20 secondi in basso
    const nodes = [
      { x: 24, w: 138, tag: '1. PARTI DA', l1: '0 ≤ ⟨k₁x₁+k₂x₂,·⟩', col: C.cyan },
      { x: 176, w: 138, tag: '2. ESPANDI', l1: 'k₁*, k₂* a destra', col: C.amber },
      { x: 328, w: 138, tag: '3. MATRICE', l1: 'A = A† → det ≥ 0', col: C.violet },
      { x: 480, w: 138, tag: '4. RADICE', l1: 'Schwarz ■', col: C.emerald }
    ];
    nodes.forEach((n, i) => {
      const card = S.addCard(root, n.x, 260, n.w, 86, { tag: n.tag, line1: n.l1, color: n.col, size1: 11 });
      S.animPop(tl, card.g, bt(timing, 1, 0.06 + i * 0.20), 0.5);
    });

    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
