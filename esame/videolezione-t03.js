/* ==========================================================================
   VIDEOLEZIONE MODALITÀ ESAME — MODULO 1B (Teorema 3 · Capitolo 1)
   Disuguaglianza di Schwarz per Vettori (Forma Hermitiana & Spazi di Hilbert)
   4 step mirati, spiegati da zero senza abbreviazioni pigre
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    {
      id: 'assiomi-hermitiana',
      topic: '0 · Prodotto Scalare su C & Forma Hermitiana',
      title: 'I 2 strumenti base del Teorema 3: Antilinearità a destra e Matrice Hermitiana',
      analogy: 'Prima di guidare l’auto ti bastano due pedali: sapere che uno scalare a destra esce coniugato, e che una forma hermitiana sempre positiva ha determinante non negativo!',
      canvasTag: 'Assiomi ⟨x, y⟩ su C + Matrice Hermitiana A = A†',
      jumpHref: '#sec-prerequisiti',
      jumpLabel: 'Rileggi gli assiomi ↓',
      tip: '<strong>Regola salva-voto in tutto il Cap. 1 e Cap. 2:</strong> $\\inner{\\lambda\\mathbf{x}}{\\mathbf{y}} = \\lambda\\inner{\\mathbf{x}}{\\mathbf{y}}$ (a sinistra esce normale), MA $\\inner{\\mathbf{x}}{\\lambda\\mathbf{y}} = \\lambda^*\\inner{\\mathbf{x}}{\\mathbf{y}}$ (a destra esce <strong>coniugato</strong>)!',
      beats: [
        {
          phase: 0,
          label: '1 · I 4 assiomi del prodotto scalare complesso $\\inner{\\mathbf{x}}{\\mathbf{y}}$',
          text: 'In uno spazio vettoriale complesso $X$ (come $\\C^n$ o i segnali $\\Ltwo$), il prodotto scalare $\\inner{\\mathbf{x}}{\\mathbf{y}} \\in \\C$ obbedisce a 4 regole: (a) <strong>simmetria hermitiana</strong> $\\inner{\\mathbf{x}}{\\mathbf{y}} = \\inner{\\mathbf{y}}{\\mathbf{x}}^*$; (b) <strong>positività</strong> $\\inner{\\mathbf{x}}{\\mathbf{x}} \\ge 0$ (uguale a $0$ solo se $\\mathbf{x} = \\mathbf{o}$); (c) <strong>linearità a sinistra e antilinearità a destra</strong> ($\\lambda$ esce normale dal primo posto, coniugato $\\lambda^*$ dal secondo!); (d) <strong>additività</strong>.',
          speak: 'Benvenuto nel Modulo uno B: il Teorema tre, cioè la Disuguaglianza di Schwarz per vettori! È uno dei teoremi più eleganti e rapidi dell’intero orale, perché si dimostra in sei righe usando solo due strumenti. Primo strumento: i quattro assiomi del prodotto scalare su campo complesso! Ricordati soprattutto la positività, cioè il prodotto scalare di un vettore con sé stesso è sempre maggiore o uguale a zero, la simmetria hermitiana, cioè scambiando i due vettori compare il complesso coniugato, e l’antilinearità a destra: quando tiri fuori una costante lambda dal secondo posto, esce col segno di coniugato lambda asterisco!',
          formula: {
            tex: '\\inner{\\mathbf{x}}{\\mathbf{y}} = \\inner{\\mathbf{y}}{\\mathbf{x}}^*, \\qquad \\inner{\\mathbf{x}}{\\mathbf{x}} \\ge 0, \\qquad \\inner{\\mathbf{x}}{\\lambda\\mathbf{y}} = \\lambda^*\\inner{\\mathbf{x}}{\\mathbf{y}}',
            meaning: 'Nel nostro spazio dei segnali $\\Ltwo(\\R)$ è $\\inner{s_1}{s_2} = \\int_{-\\infty}^{+\\infty} s_1(t)s_2^*(t)\\dd t$: ecco perché il secondo argomento è coniugato!'
          }
        },
        {
          phase: 1,
          label: '2 · Matrice hermitiana e forma semidefinita positiva ($\\implies \\det A \\ge 0$)',
          text: 'Secondo strumento: una matrice $A$ si dice <strong>hermitiana</strong> se $a_{ij} = a_{ji}^*$ (es. per una $2\\times 2$: $a_{11}, a_{22} \\in \\R$ e $a_{21} = a_{12}^*$). La sua forma hermitiana $Q(k_1, k_2) = a_{11}k_1 k_1^* + a_{12}k_1 k_2^* + a_{21}k_2 k_1^* + a_{22}k_2 k_2^*$ assume sempre valori reali! Se $Q(k_1, k_2) \\ge 0$ per ogni $k_1, k_2 \\in \\C$ (si dice <strong>semidefinita positiva</strong>), allora tutti i suoi autovalori sono $\\ge 0$, e quindi il suo determinante $\\det(A) = a_{11}a_{22} - a_{12}a_{21}$ deve essere <strong>$\\ge 0$</strong>!',
          speak: 'Secondo strumento: la forma hermitiana! Una matrice quadrata A è hermitiana se coincide con la sua trasposta coniugata, cioè l’elemento in basso a sinistra è il complesso coniugato dell’elemento in alto a destra, mentre la diagonale è reale. Se la forma hermitiana costruita con A è sempre maggiore o uguale a zero per qualunque scelta dei numeri complessi k uno e k due, allora si dice semidefinita positiva: tutti i suoi autovalori sono maggiori o uguali a zero, e quindi il determinante di A è obbligatoriamente maggiore o uguale a zero! Con questi due soli ingredienti dimostriamo il Teorema tre in un lampo!',
          formula: {
            tex: 'Q(k_1, k_2) \\ge 0 \\;\\;\\forall\\,k_1, k_2 \\in \\C \\;\\Longrightarrow\\; \\det(A) = a_{11}a_{22} - a_{12}a_{21} \\ge 0',
            meaning: 'Ricorda: in una matrice hermitiana $a_{21} = a_{12}^*$, quindi $a_{12}a_{21} = a_{12}a_{12}^* = |a_{12}|^2$!'
          }
        }
      ],
      draw: drawStep0
    },
    {
      id: 'teorema-3-espansione',
      topic: 'Teorema 3 (Passi 1–3) · Sviluppo del Prodotto Scalare',
      title: '🏆 Teorema 3 — Da $0 \\le \\inner{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}$ ai 4 termini',
      analogy: 'Crei una combinazione arbitraria $k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2$, imponi che la sua lunghezza al quadrato sia $\\ge 0$ e svolgi i 4 prodotti con calma!',
      canvasTag: 'Espansione passo-passo di ⟨k₁x₁ + k₂x₂, k₁x₁ + k₂x₂⟩ ≥ 0',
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
          speak: 'Passi due e tre: svolgiamo il prodotto scalare senza saltare nulla! Prima spezziamo il primo argomento a sinistra: k uno e k due escono normali, senza coniugato. Poi spezziamo il secondo argomento a destra: qui per antilinearità k uno e k due escono col complesso coniugato k uno asterisco e k due asterisco! Infine, nel terzo addendo riscriviamo il prodotto scalare tra x due e x uno come il coniugato del prodotto scalare tra x uno e x due! Guarda i quattro termini sulla lavagna: è nata esattamente una forma hermitiana due per due nelle variabili k uno e k due!',
          formula: {
            tex: '0 \\;\\le\\; \\inner{\\mathbf{x}_1}{\\mathbf{x}_1}k_1 k_1^* + \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}k_1 k_2^* + \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^* k_2 k_1^* + \\inner{\\mathbf{x}_2}{\\mathbf{x}_2}k_2 k_2^*',
            meaning: 'Tutti e 4 i coefficienti formano una matrice $2\\times 2$ perfettamente hermitiana!'
          }
        }
      ],
      draw: drawStep1
    },
    {
      id: 'teorema-3-determinante',
      topic: 'Teorema 3 (Passi 4–6) · det(A) ≥ 0 e Conclusione',
      title: '🏆 Teorema 3 — La Matrice Hermitiana $2\\times 2$, $\\det(A) \\ge 0$ e Chiusura!',
      analogy: 'Una volta scritta la matrice $2\\times 2$, calcolare il determinante $a_{11}a_{22} - a_{12}a_{21} \\ge 0$ fa cadere in grembo la Disuguaglianza di Schwarz in 2 secondi!',
      canvasTag: 'det(A) = ||x₁||²||x₂||² - |⟨x₁,x₂⟩|² ≥ 0 ⇒ Schwarz!',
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
          speak: 'Passi cinque e sei, chiusura fulminea! Scriviamo determinante di A maggiore o uguale a zero: prodotto della diagonale principale meno prodotto dell’antidiagonale! Sull’antidiagonale troviamo il prodotto scalare moltiplicato per il suo coniugato, che fa esattamente il modulo al quadrato del prodotto scalare! Portiamo questo modulo al quadrato a destra ed estraiamo la radice quadrata da entrambi i lati: otteniamo modulo del prodotto scalare tra x uno e x due minore o uguale a norma di x uno per norma di x due! Dimostrazione completata!',
          formula: {
            tex: '\\inner{\\mathbf{x}_1}{\\mathbf{x}_1}\\inner{\\mathbf{x}_2}{\\mathbf{x}_2} - |\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}|^2 \\ge 0 \\;\\Longrightarrow\\; |\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\le \\|\\mathbf{x}_1\\|\\cdot\\|\\mathbf{x}_2\\| \\;\\blacksquare',
            meaning: 'Visto com’è pulita? E hai anche preparato il terreno per il Teorema di Gram del Modulo 2!'
          }
        }
      ],
      draw: drawStep2
    },
    {
      id: 'hilbert-schema',
      topic: 'Conseguenze & Schema Orale',
      title: 'Disuguaglianza Triangolare, Spazio di Hilbert e Schema Orale in 20 Secondi',
      analogy: 'Schwarz (Th. 3) dimostra subito la disuguaglianza triangolare, chiudendo il cerchio degli Spazi di Hilbert e aprendo le porte a Gram e Proiezione!',
      canvasTag: 'Th. 3 → Triangolare → Spazio di Hilbert → Modulo 2!',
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
          speak: 'Schema mentale del Teorema tre in venti secondi: prendi k uno e k due complessi, scrivi il prodotto scalare della combinazione lineare con sé stessa maggiore o uguale a zero, espandi ricordando il coniugato a destra, leggi la matrice hermitiana due per due semidefinita positiva, imponi determinante maggiore o uguale a zero ed estrai la radice! Fatto! Adesso divertiti col laboratorio, allenati sui quattro esercizi qui sotto, spunta il Teorema tre e sei pronto per il Modulo due su Gram, Proiezione e Gram-Schmidt!',
          formula: {
            tex: '0 \\le \\inner{k_1\\mathbf{x}_1+k_2\\mathbf{x}_2}{k_1\\mathbf{x}_1+k_2\\mathbf{x}_2} \\;\\longrightarrow\\; \\det(A) \\ge 0 \\;\\longrightarrow\\; |\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\le \\|\\mathbf{x}_1\\|\\|\\mathbf{x}_2\\|',
            meaning: 'Capitolo 1 completato (Teoremi 1, 2 e 3 pronti per l’orale!) — ora via al Modulo 2!'
          }
        }
      ],
      draw: drawStep3
    }
  ];

  /* ------------------------------------------------------------------------
     2. UTILITY GRAFICHE CONDIVISE & 4 LAVAGNE ANIMATE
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
  const clearBoard = gfx.clearBoard || ((ctx, W, H) => { ctx.fillStyle = COL.bg; ctx.fillRect(0, 0, W, H); });
  const drawPill = gfx.drawPill || (() => {});
  const drawArrow = gfx.drawArrow || (() => {});

  function drawStep0(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const bw = Math.min(260, W * 0.43), bh = 160;
    const lx = W * 0.26 - bw / 2, rx = W * 0.74 - bw / 2, y0 = 76;

    // Sinistra: Assiomi prodotto scalare
    ctx.save();
    ctx.fillStyle = st.beat === 0 ? 'rgba(30,41,59,0.95)' : 'rgba(15,23,42,0.75)';
    ctx.strokeStyle = COL.cyan; ctx.lineWidth = st.beat === 0 ? 2.5 : 1.4;
    ctx.beginPath(); ctx.roundRect(lx, y0, bw, bh, 12); ctx.fill(); ctx.stroke();
    ctx.font = '800 12px Inter, sans-serif'; ctx.fillStyle = COL.cyan; ctx.textAlign = 'center';
    ctx.fillText('4 ASSIOMI ⟨x, y⟩', lx + bw / 2, y0 + 26);
    ctx.font = '700 11.5px "JetBrains Mono", monospace'; ctx.fillStyle = COL.bright;
    ctx.fillText('⟨x, y⟩ = ⟨y, x⟩*', lx + bw / 2, y0 + 58);
    ctx.fillText('⟨x, x⟩ ≥ 0', lx + bw / 2, y0 + 84);
    ctx.fillStyle = COL.amber;
    ctx.fillText('⟨λx, y⟩ = λ⟨x, y⟩', lx + bw / 2, y0 + 112);
    ctx.fillText('⟨x, λy⟩ = λ*⟨x, y⟩ !', lx + bw / 2, y0 + 138);
    ctx.restore();

    // Destra: Forma hermitiana
    ctx.save();
    ctx.fillStyle = st.beat === 1 ? 'rgba(30,41,59,0.95)' : 'rgba(15,23,42,0.75)';
    ctx.strokeStyle = COL.violet; ctx.lineWidth = st.beat === 1 ? 2.5 : 1.4;
    ctx.beginPath(); ctx.roundRect(rx, y0, bw, bh, 12); ctx.fill(); ctx.stroke();
    ctx.font = '800 12px Inter, sans-serif'; ctx.fillStyle = COL.violet; ctx.textAlign = 'center';
    ctx.fillText('FORMA HERMITIANA', rx + bw / 2, y0 + 26);
    ctx.font = '700 11.5px "JetBrains Mono", monospace'; ctx.fillStyle = COL.bright;
    ctx.fillText('A = A†  (a₂₁ = a₁₂*)', rx + bw / 2, y0 + 58);
    ctx.fillText('Q(k) ≥ 0  semidef. pos.', rx + bw / 2, y0 + 88);
    ctx.fillStyle = COL.emerald;
    ctx.fillText('⇒ autovalori λᵢ ≥ 0', rx + bw / 2, y0 + 116);
    ctx.fillText('⇒ det(A) ≥ 0 !', rx + bw / 2, y0 + 142);
    ctx.restore();

    drawPill(ctx, W / 2, 12, 'I 2 ingredienti esatti del Teorema 3 (Schwarz per vettori)', st.beat === 1 ? COL.violet : COL.cyan, null, { align: 'center', maxWidth: W - 28 });
  }

  function drawStep1(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const rows = [
      { y: 66, tag: 'PASSO 1 · POSITIVITÀ', txt: '0 ≤ ⟨ k₁x₁ + k₂x₂ , k₁x₁ + k₂x₂ ⟩', col: COL.cyan },
      { y: 140, tag: 'PASSO 2 · SINISTRA', txt: '= k₁⟨x₁, k₁x₁+k₂x₂⟩ + k₂⟨x₂, k₁x₁+k₂x₂⟩', col: COL.amber },
      { y: 214, tag: 'PASSO 3 · DESTRA (CONIUGATI!)', txt: '= ⟨x₁,x₁⟩k₁k₁* + ⟨x₁,x₂⟩k₁k₂* + ⟨x₁,x₂⟩*k₂k₁* + ⟨x₂,x₂⟩k₂k₂*', col: COL.emerald }
    ];
    rows.forEach((r, i) => {
      const show = (st.beat === 0 && i === 0) || st.beat >= 1;
      const bw = Math.min(560, W - 36), bh = 54, bx = (W - bw) / 2;
      ctx.save();
      ctx.globalAlpha = show ? 1 : 0.22;
      ctx.fillStyle = 'rgba(15,23,42,0.9)'; ctx.strokeStyle = r.col; ctx.lineWidth = show ? 2.2 : 1.2;
      ctx.beginPath(); ctx.roundRect(bx, r.y, bw, bh, 12); ctx.fill(); ctx.stroke();
      ctx.font = '800 10.5px Inter, sans-serif'; ctx.fillStyle = r.col; ctx.textAlign = 'left';
      ctx.fillText(r.tag, bx + 14, r.y + 18);
      ctx.font = '700 11.5px "JetBrains Mono", monospace'; ctx.fillStyle = COL.bright; ctx.textAlign = 'center';
      ctx.fillText(r.txt, W / 2, r.y + 40, bw - 20);
      ctx.restore();
    });
    drawPill(ctx, W / 2, 12, 'Teorema 3 (Passi 1–3): Espansione con antilinearità a destra', COL.amber, null, { align: 'center', maxWidth: W - 28 });
  }

  function drawStep2(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const cx = W / 2;
    // Matrice A 2x2 al centro-alto
    const mw = Math.min(340, W - 60), mh = 86, mx = cx - mw / 2, my = 62;
    ctx.fillStyle = 'rgba(15,23,42,0.92)'; ctx.strokeStyle = COL.violet; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 12); ctx.fill(); ctx.stroke();
    ctx.font = '800 11px Inter, sans-serif'; ctx.fillStyle = COL.violet; ctx.textAlign = 'center';
    ctx.fillText('MATRICE HERMITIANA A (SEMIDEFINITA POSITIVA)', cx, my + 20);
    ctx.font = '700 13px "JetBrains Mono", monospace'; ctx.fillStyle = COL.bright;
    ctx.fillText('[  ⟨x₁, x₁⟩      ⟨x₁, x₂⟩   ]', cx, my + 48);
    ctx.fillText('[  ⟨x₁, x₂⟩*     ⟨x₂, x₂⟩   ]', cx, my + 72);

    // Determinante e tesi sotto
    const by = 178, bw = Math.min(480, W - 40), bh = 74, bx = cx - bw / 2;
    ctx.save();
    ctx.globalAlpha = st.beat >= 1 ? 1 : 0.25;
    ctx.fillStyle = 'rgba(16, 42, 34, 0.88)'; ctx.strokeStyle = COL.emerald; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 12); ctx.fill(); ctx.stroke();
    ctx.font = '700 12.5px "JetBrains Mono", monospace'; ctx.fillStyle = COL.amber; ctx.textAlign = 'center';
    ctx.fillText('det(A) = ⟨x₁,x₁⟩⟨x₂,x₂⟩ − |⟨x₁,x₂⟩|² ≥ 0', cx, by + 28, bw - 20);
    ctx.font = '800 14px "JetBrains Mono", monospace'; ctx.fillStyle = COL.emerald;
    ctx.fillText('⇒   |⟨x₁, x₂⟩|  ≤  ||x₁|| · ||x₂||   ■', cx, by + 56, bw - 20);
    ctx.restore();

    drawPill(ctx, W / 2, 12, 'Teorema 3 (Passi 4–6): det(A) ≥ 0 → Disuguaglianza di Schwarz!', COL.emerald, null, { align: 'center', maxWidth: W - 28 });
  }

  function drawStep3(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    // Triangolo vettoriale x1, x2, x1+x2 animato
    const ox = W * 0.24, oy = H * 0.72;
    const ang = 0.65 + 0.35 * Math.sin(st.time * 1.1);
    const x1x = ox + W * 0.26, x1y = oy;
    const x2x = x1x + W * 0.20 * Math.cos(ang), x2y = x1y - H * 0.38 * Math.sin(ang);

    drawArrow(ctx, ox, oy, x1x, x1y, COL.cyan, 3, 'x₁', 4, 16);
    drawArrow(ctx, x1x, x1y, x2x, x2y, COL.amber, 3, 'x₂', 8, 0);
    drawArrow(ctx, ox, oy, x2x, x2y, COL.emerald, 3, 'x₁ + x₂', -10, -10);

    ctx.font = '700 12px "JetBrains Mono", monospace'; ctx.fillStyle = COL.bright; ctx.textAlign = 'center';
    ctx.fillText('||x₁ + x₂|| ≤ ||x₁|| + ||x₂||  (da Schwarz!)', W / 2, H - 14);
    drawPill(ctx, W / 2, 12, 'Teorema 3 → Disuguaglianza Triangolare → Spazio di Hilbert!', COL.cyan, null, { align: 'center', maxWidth: W - 28 });
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
