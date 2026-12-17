/* ==========================================================================
   VIDEOLEZIONE CINEMA 16:9 — MODULO 8A (Teorema 25: Chebyshev 🔥 4×!)
   Versione snella salva-tempo · 4 Capitoli · 12 Slide · 2 SVG GSAP
   Voce calda e posata da professore (it-IT-DiegoNeural MP3)
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    /* ======================================================================
       CAPITOLO 1: DA ZERO — BASI MINIME & REFUSI PDF (3 SLIDE)
       ====================================================================== */
    {
      id: 'da-zero-chebyshev',
      shortTitle: 'Da Zero · Basi',
      topic: 'Basi Minime & Chebyshev',
      title: 'Le 3 sole formule che servono per il Teorema 25 e i refusi dei PDF',
      beats: [
        {
          eyebrow: 'FASCIA S · CHIESTO 4× SUL 9 CFU (4 APPELLI SU 5!)',
          headline: 'Chebyshev limita la probabilità che $X$ si allontani dalla sua media $m$',
          theme: 'cyan',
          tex: '\\Pr\\{|X - m| \\ge \\varepsilon\\} \\le \\frac{\\sigma^2}{\\varepsilon^2} \\qquad (\\sigma^2 < \\infty, \\; \\varepsilon > 0)',
          takeaway: '💡 Vale per <strong>qualunque</strong> distribuzione di probabilità! Non serve conoscere $p_X(x)$: basta che la varianza $\\sigma^2$ sia finita! In Garbo 2024 è l’<em>Esempio 16.1</em> (p. 195).',
          subtitle: 'Disuguaglianza di Chebyshev (Th. 25, 4× su 5 appelli): una dimostrazione brevissima da 4 passi!',
          speak: 'Benvenuto nel Modulo otto A, super snello e mirato sul solo Teorema venticinque: la disuguaglianza di Chebyshev, chiesta quattro volte sul nove CFU in quattro appelli su cinque! La sua forza è che vale per qualunque distribuzione di probabilità, senza neppure conoscerla: basta che la varianza sigma quadro sia finita. Dice che la probabilità che X si discosti dalla media m di almeno epsilon non supera mai sigma quadro diviso epsilon quadro.'
        },
        {
          eyebrow: 'LE 3 SOLE FORMULE PREREQUISITE (GARBO CAP. 14 & 16)',
          headline: 'Densità $p_X(x) \\ge 0$, valor medio $m = \\bar{X}$ e varianza $\\sigma^2$',
          theme: 'violet',
          tex: '\\Pr\\{a < X \\le b\\} = \\int_a^b p_X(x)\\dd x, \\qquad m = \\int_{-\\infty}^{+\\infty} x\\,p_X(x)\\dd x, \\qquad \\sigma^2 = \\int_{-\\infty}^{+\\infty} (x - m)^2 p_X(x)\\dd x',
          takeaway: '💡 Ricorda: $p_X(x) \\ge 0$ sempre e $\\int p_X(x)\\dd x = 1$. Invece <strong>NON</strong> è vero che $p_X(x) \\le 1$ (una uniforme su $[0, 0.1]$ vale $10$)!',
          subtitle: 'Notazione di Garbo: m = m₁ = X̄ (media) e σ² = σ_X² (varianza). L’esistenza di σ² finita garantisce anche m finito.',
          speak: 'Per dimostrarla ti servono solo tre definizioni. Primo: per una variabile aleatoria continua, la probabilità di cadere tra a e b è l’integrale della densità p con X di x, che è sempre maggiore o uguale a zero con area totale uguale a uno. Secondo: il valor medio m, chiamato anche X barrato negli appunti, è l’integrale di x per p con X di x. Terzo: la varianza sigma quadro è l’integrale di x meno m al quadrato per p con X di x.'
        },
        {
          eyebrow: 'ALLERTA ROSSA · REFUSI IN BLOCCO TEOREMI & DISPENSA TDS',
          headline: 'MAI portare $(x - m)^2$ fuori dall’integrale! E $p_X$ può superare $1$!',
          theme: 'coral',
          tex: '\\text{GIUSTO: } \\frac{1}{\\varepsilon^2}\\int (x - m)^2 p_X(x)\\dd x \\qquad\\neq\\qquad \\text{ERRATO: } \\frac{(X - \\bar{X})^2}{\\varepsilon^2}\\int p_X(x)\\dd x',
          takeaway: '💡 <code>Blocco Teoremi</code> p. 4 porta $(X - \\bar{X})^2/\\varepsilon^2$ fuori dall’integrale (e poi perde $1/\\varepsilon^2$!); la <code>Dispensa TDS</code> scrive $p_X \\le 1$ e poi $\\sigma^2 = 0 \\Rightarrow P(|X - m| \\ge \\varepsilon) = 1$ (invertito!).',
          subtitle: 'Evita questi 3 errori gravi dei PDF: x minuscola resta dentro l’integrale, p_X ≥ 0 (non ≤ 1), e per σ² = 0 la probabilità di coda è 0!',
          speak: 'Un avviso fondamentale prima di partire: evita la scheda del Teorema venticinque su Blocco Teoremi a pagina quattro, perché contiene un errore gravissimo: porta X meno X barrato al quadrato fuori dall’integrale in de x, e poi perde il fattore uno su epsilon quadro! Solo la costante uno su epsilon quadro può uscire; x meno m al quadrato, con la x minuscola, deve restare dentro. E attenzione alla Dispensa TDS, che scrive che ogni densità è minore di uno — falso! — e inverte persino il corollario finale.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 2: DIMOSTRAZIONE — PASSI 1, 2 E 3 (3 SLIDE)
       ====================================================================== */
    {
      id: 'dimostrazione-parte1',
      shortTitle: 'Passi 1–3 · Code',
      topic: 'Dimostrazione · Passi 1–3',
      title: 'Scioglimento del valore assoluto, due code e maggiorazione dentro l’integrale',
      beats: [
        {
          eyebrow: 'PASSI 1 E 2 · SCIOGLIAMO IL VALORE ASSOLUTO (ε > 0)',
          headline: 'Due eventi <strong>disgiunti</strong> (le due code esterne) $\\implies$ somma di due integrali!',
          theme: 'cyan',
          prevTex: '\\{|X - m| \\ge \\varepsilon\\} = \\{X \\le m - \\varepsilon\\} \\cup \\{X \\ge m + \\varepsilon\\} \\quad (\\text{disgiunti perché } \\varepsilon > 0!)',
          tex: '\\Pr\\{|X - m| \\ge \\varepsilon\\} = \\int_{-\\infty}^{m - \\varepsilon} p_X(x)\\dd x + \\int_{m + \\varepsilon}^{+\\infty} p_X(x)\\dd x',
          takeaway: '💡 Controlla gli estremi: per $X \\ge m + \\varepsilon$, l’estremo <em>inferiore</em> è $m + \\varepsilon$ e il superiore è $+\\infty$; e dentro c’è $p_X(x)$, <strong>NON</strong> $x\\,p_X(x)$!',
          subtitle: 'Passi 1–2: per ε > 0 le due code sono disgiunte, quindi la probabilità è la somma dei due integrali di p_X(x).',
          speak: 'Ecco la dimostrazione in quattro passi cristallini. Passo uno: dire modulo di X meno m maggiore o uguale a epsilon equivale all’unione di X minore o uguale a m meno epsilon e X maggiore o uguale a m più epsilon. Siccome epsilon è positivo, i due eventi sono disgiunti, quindi la probabilità dell’unione è la somma delle probabilità. Passo due: per X continua, come vedi nel grafico, scriviamo le due code come somma dell’integrale da meno infinito a m meno epsilon e dell’integrale da m più epsilon a più infinito, entrambi di p con X di x.',
          buildSvg: svgChebyshevTails
        },
        {
          eyebrow: 'PASSO 3 · DISUGUAGLIANZA PUNTUALE SULLE DUE CODE',
          headline: 'Su entrambe le code ($|x - m| \\ge \\varepsilon$) vale $\\dfrac{(x - m)^2}{\\varepsilon^2} \\ge 1$!',
          theme: 'emerald',
          tex: '|x - m| \\ge \\varepsilon \\;\\xRightarrow{\\;\\varepsilon > 0\\;}\\; \\frac{|x - m|}{\\varepsilon} \\ge 1 \\;\\Longrightarrow\\; \\frac{(x - m)^2}{\\varepsilon^2} \\ge 1',
          takeaway: '💡 Usiamo la <strong>$x$ minuscola</strong> (variabile reale muta di integrazione!). Poiché $\\varepsilon &gt; 0$ ed entrambi i membri sono $\\ge 1 &gt; 0$, dividere ed elevare al quadrato conserva il verso!',
          subtitle: 'Passo 3a: su entrambi i domini di integrazione, il rapporto (x − m)² / ε² è sempre maggiore o uguale a 1.',
          speak: 'Passo tre: guarda i punti x che appartengono ai due intervalli di integrazione. Per ciascuno di essi vale modulo di x meno m maggiore o uguale a epsilon — nota la x minuscola! Siccome epsilon è positivo, possiamo dividere per epsilon ottenendo maggiore o uguale a uno, ed elevare al quadrato ottenendo x meno m al quadrato diviso epsilon quadro maggiore o uguale a uno.'
        },
        {
          eyebrow: 'PASSO 3 · MAGGIORAZIONE DENTRO L’INTEGRALE (p_X(x) ≥ 0!)',
          headline: 'Poiché $p_X(x) \\ge 0$, vale $p_X(x) \\le \\dfrac{(x - m)^2}{\\varepsilon^2}\\,p_X(x)$ su entrambe le code!',
          theme: 'amber',
          tex: '\\Pr\\{|X - m| \\ge \\varepsilon\\} \\le \\int_{-\\infty}^{m - \\varepsilon} \\frac{(x - m)^2}{\\varepsilon^2}\\,p_X(x)\\dd x + \\int_{m + \\varepsilon}^{+\\infty} \\frac{(x - m)^2}{\\varepsilon^2}\\,p_X(x)\\dd x',
          takeaway: '💡 $(x - m)^2$ dipende da $x$, quindi resta <strong>DENTRO</strong> l’integrale! E la disuguaglianza regge grazie alla non negatività $p_X(x) \\ge 0$ (non perché $p_X \\le 1$)!',
          subtitle: 'Passo 3b: maggioriamo l’integranda dentro ciascuna coda sfruttando p_X(x) ≥ 0 e la monotonia dell’integrale.',
          speak: 'Ora moltiplichiamo entrambi i membri per p con X di x: siccome la densità è sempre maggiore o uguale a zero, il verso della disuguaglianza si conserva! Quindi p con X di x è minore o uguale a x meno m al quadrato diviso epsilon quadro per p con X di x. Inserendo questa maggiorazione dentro entrambi gli integrali — tenendo ben dentro x meno m al quadrato! — otteniamo la maggiorazione che vedi al centro dello schermo.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 3: CHIUSURA DELLA DIMOSTRAZIONE & FORMA kσ (3 SLIDE)
       ====================================================================== */
    {
      id: 'dimostrazione-chiusura',
      shortTitle: 'Passo 4 · Chiusura',
      topic: 'Dimostrazione · Chiusura & kσ',
      title: 'Aggiunta dell’integrale centrale, tesi finale e forma in multipli di σ',
      beats: [
        {
          eyebrow: 'PASSO 4 · COMPLETAMENTO DEL DOMINIO SU TUTTO ℝ',
          headline: 'Aggiungiamo l’integrale centrale su $(m - \\varepsilon, m + \\varepsilon)$, che è $\\ge 0$!',
          theme: 'cyan',
          tex: '\\Pr\\{|X - m| \\ge \\varepsilon\\} \\le \\int_{-\\infty}^{m - \\varepsilon} \\frac{(x - m)^2}{\\varepsilon^2}p_X(x)\\dd x + \\underbrace{\\int_{m - \\varepsilon}^{m + \\varepsilon} \\frac{(x - m)^2}{\\varepsilon^2}p_X(x)\\dd x}_{\\ge\\,0} + \\int_{m + \\varepsilon}^{+\\infty} \\frac{(x - m)^2}{\\varepsilon^2}p_X(x)\\dd x',
          takeaway: '💡 Sulla fascia centrale $(m - \\varepsilon, m + \\varepsilon)$ il quadrato $(x - m)^2 \\ge 0$ e $p_X(x) \\ge 0$: aggiungendo un numero $\\ge 0$, il secondo membro resta $\\ge$ del primo!',
          subtitle: 'Passo 4a: aggiungiamo la fascia centrale non negativa per ricomporre l’integrale su tutta la retta reale.',
          speak: 'Siamo già al quarto e ultimo passo! Come vedi nel grafico, ci manca solo il pezzetto centrale tra m meno epsilon e m più epsilon. Sulla fascia centrale la funzione x meno m al quadrato diviso epsilon quadro per p con X di x è ovunque maggiore o uguale a zero, quindi il suo integrale è positivo o nullo. Aggiungendolo a destra, il secondo membro può solo crescere, e i tre integrali si uniscono in un unico integrale da meno infinito a più infinito!',
          buildSvg: svgChebyshevComplete
        },
        {
          eyebrow: 'PASSO 4 · RICONOSCIAMO LA VARIANZA σ²!',
          headline: 'Portiamo fuori <strong>solo</strong> la costante $\\dfrac{1}{\\varepsilon^2}$: dentro resta proprio $\\sigma^2$!',
          theme: 'emerald',
          tex: '\\Pr\\{|X - m| \\ge \\varepsilon\\} \\le \\frac{1}{\\varepsilon^2} \\underbrace{\\int_{-\\infty}^{+\\infty} (x - m)^2 p_X(x)\\dd x}_{=\\,\\sigma^2} = \\frac{\\sigma^2}{\\varepsilon^2} \\quad \\blacksquare',
          takeaway: '💡 Quattro passi, nessun trucco nascosto, dimostrazione finita! Vale a fortiori anche con il segno stretto: $\\Pr\\{|X - m| &gt; \\varepsilon\\} \\le \\sigma^2/\\varepsilon^2$!',
          subtitle: 'Passo 4b: estraendo 1/ε² compare la definizione esatta di varianza σ². Fine della dimostrazione!',
          speak: 'Adesso portiamo fuori dall’integrale soltanto la costante uno su epsilon quadro, perché non dipende da x. Ciò che resta dentro è l’integrale da meno infinito a più infinito di x meno m al quadrato per p con X di x, che è esattamente la definizione di varianza sigma quadro! Dunque otteniamo sigma quadro diviso epsilon quadro, e la dimostrazione è conclusa.'
        },
        {
          eyebrow: 'INTERPRETAZIONE PRATICA · MULTIPLI kσ',
          headline: 'Con $\\varepsilon = k\\sigma$: almeno il $75\\%$ entro $\\pm 2\\sigma$ e l’$88.9\\%$ entro $\\pm 3\\sigma$!',
          theme: 'amber',
          tex: '\\varepsilon = k\\sigma \\;\\Longrightarrow\\; \\Pr\\{|X - m| \\ge k\\sigma\\} \\le \\frac{1}{k^2} \\quad\\Longleftrightarrow\\quad \\Pr\\{|X - m| < k\\sigma\\} \\ge 1 - \\frac{1}{k^2}',
          takeaway: '💡 Per $k \\le 1$ ($\\varepsilon \\le \\sigma$) il tetto $\\ge 1$ è banale; per $k = 2$ le code sono $\\le 25\\%$; per $k = 3$ sono $\\le 11.1\\%$; per $k = 4$ sono $\\le 6.25\\%$ — per <strong>qualsiasi</strong> distribuzione!',
          subtitle: 'Forma in unità di deviazione standard kσ: per qualsiasi v.a., almeno 1 − 1/k² della probabilità sta in (m − kσ, m + kσ).',
          speak: 'In pratica si scrive spesso epsilon uguale k per sigma. Per k uguale uno il tetto è uno, quindi banale; per k uguale due le code pesano al massimo il venticinque per cento, quindi almeno il settantacinque per cento della probabilità sta dentro più o meno due sigma; per k uguale tre le code sono al massimo l’undici virgola uno per cento. Tutto questo senza sapere nulla sulla forma della curva!'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 4: COROLLARIO, DISCRETO/MARKOV & RECAP (3 SLIDE)
       ====================================================================== */
    {
      id: 'corollari-recap-m8a',
      shortTitle: 'Corollario & Recap',
      topic: 'Corollario & Estensioni',
      title: 'Varianza nulla (σ² = 0), caso discreto, Markov e box rapido Th. 26',
      beats: [
        {
          eyebrow: 'COROLLARIO DI GARBO (P. 195) · VARIANZA NULLA',
          headline: 'Se $\\sigma^2 = 0$, allora $X$ è uguale alla sua media $m$ con probabilità $1$!',
          theme: 'cyan',
          tex: '\\sigma^2 = 0 \\;\\Longrightarrow\\; \\Pr\\!\\left\\{|X - m| \\ge \\frac{1}{n}\\right\\} = 0\\;\\forall n \\ge 1 \\;\\Longrightarrow\\; \\Pr\\{X \\neq m\\} = 0 \\;\\Longrightarrow\\; \\Pr\\{X = m\\} = 1',
          takeaway: '💡 Occhio al refuso opposto della <code>Dispensa TDS</code> Eq. (12.3.11)! Si usa $\\{X \\neq m\\} = \\bigcup_{n=1}^{\\infty} \\{|X - m| \\ge 1/n\\}$ per passare da $\\forall n$ a $\\Pr\\{X = m\\} = 1$!',
          subtitle: 'Corollario: se σ² = 0, tutte le code |X − m| ≥ 1/n hanno probabilità nulla, quindi Pr{X = m} = 1.',
          speak: 'Ricorda anche il corollario immediato che Garbo cita a pagina centonovantacinque: se una variabile aleatoria ha varianza nulla, allora è uguale al suo valor medio con probabilità uno. Infatti, scegliendo epsilon uguale uno su n per ogni intero n, Chebyshev dà probabilità di coda uguale a zero; siccome X diverso da m è l’unione numerabile di questi eventi per ogni n, ha probabilità zero, dunque la probabilità che X sia uguale a m vale esattamente uno.'
        },
        {
          eyebrow: 'BONUS DA 30 E LODE · CASO DISCRETO & MARKOV',
          headline: 'Vale anche per v.a. discrete/miste (estremi $(m - \\varepsilon)^+, (m + \\varepsilon)^-$) e via Markov!',
          theme: 'violet',
          tex: '\\text{Markov: } \\Pr\\{Y \\ge a\\} \\le \\frac{\\E\\{Y\\}}{a} \\quad\\xrightarrow{\\;Y = (X - m)^2,\\; a = \\varepsilon^2\\;}\\quad \\Pr\\{|X - m| \\ge \\varepsilon\\} \\le \\frac{\\sigma^2}{\\varepsilon^2}',
          takeaway: '💡 Esempio che raggiunge esattamente l’uguale: $X \\in \\{-1, +1\\}$ equiprobabile ($m = 0, \\sigma^2 = 1$), con $\\varepsilon = 1$: $\\Pr\\{|X| \\ge 1\\} = 1 = 1/1^2$!',
          subtitle: 'La prova si estende a v.a. discrete/miste (Garbo §14.5) e a qualunque v.a. in 1 riga tramite la disuguaglianza di Markov.',
          speak: 'Se il professore ti chiede: vale anche per variabili discrete o miste? Rispondi subito sì! Nella convenzione distribuzionale di Garbo basta tenere gli estremi m meno epsilon più e m più epsilon meno per includere eventuali delta sui bordi, e nel caso discreto si fa la stessa maggiorazione su una sommatoria. Addirittura, con la disuguaglianza di Markov applicata a Y uguale X meno m al quadrato e a uguale epsilon quadro, esce in una riga per qualsiasi variabile aleatoria.'
        },
        {
          eyebrow: 'RECAP & PASSAGGIO AL MODULO 9',
          headline: 'Teorema 25 chiuso! (Th. 26: solo $p_Z(z) = (p_X * p_Y)(z)$) — Ora Th. 27 e 28!',
          theme: 'emerald',
          tex: '\\text{Th. 25 } \\checkmark: \\; \\Pr\\{|X - m| \\ge \\varepsilon\\} \\le \\frac{\\sigma^2}{\\varepsilon^2} \\qquad|\\qquad \\text{Th. 26 (0}\\times\\text{): } p_Z(z) = (p_X * p_Y)(z)',
          takeaway: '💡 Fai una prova veloce nel Lab qui sotto con $k = 2$ e $k = 3$, spunta il Teorema 25 e passa subito al <strong>Modulo 9 (Teoremi 27 e 28)</strong>!',
          subtitle: 'Teorema 25 completato! Spunta la checklist qui sotto e passa al Modulo 9 per chiudere la teoria.',
          speak: 'Teorema venticinque completato in pochissimi minuti! Rivedi al volo i quattro passi: code disgiunte, due integrali, maggiorazione dentro l’integrale con p con X maggiore o uguale a zero, aggiunta della fascia centrale e varianza sigma quadro. Per il Teorema ventisei, mai chiesto, ti basta la formula di una riga della convoluzione delle densità. Ora spunta il Teorema venticinque e passa subito al Modulo nove per chiudere gli ultimi due teoremi, il ventisette e il ventotto!'
        }
      ]
    }
  ];

  /* ========================================================================
     2 GRAFICI VETTORIALI SVG WIDE (760x185) SINCRONIZZATI CON GSAP
     ======================================================================== */

  function gauss(x) { return Math.exp(-0.5 * x * x * 1.15); }

  function svgChebyshevTails(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const axes = S.addAxes(root, 60, 22, 700, 150, 380, 136, 'x', 'p_X(x)');
    const tx = (x) => 380 + (x / 3.8) * 290;
    const ty = (y) => 136 - y * 92;

    const tailL = S.el('path', { d: S.areaPath(gauss, -3.6, -1.6, 50, tx, ty, 136), fill: 'rgba(248,113,113,0.52)', stroke: C.coral, 'stroke-width': 1.5 }, root);
    const tailR = S.el('path', { d: S.areaPath(gauss, 1.6, 3.6, 50, tx, ty, 136), fill: 'rgba(248,113,113,0.52)', stroke: C.coral, 'stroke-width': 1.5 }, root);
    const curve = S.el('path', { d: S.curvePath(gauss, -3.6, 3.6, 180, tx, ty), fill: 'none', stroke: C.cyan, 'stroke-width': 2.6, filter: 'url(#vlGlow)' }, root);
    const cutL = S.el('line', { x1: tx(-1.6), y1: 36, x2: tx(-1.6), y2: 136, stroke: C.coral, 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, root);
    const cutR = S.el('line', { x1: tx(1.6), y1: 36, x2: tx(1.6), y2: 136, stroke: C.coral, 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, root);
    const tL = S.addText(root, tx(-1.6), 150, 'm − ε', { fill: C.coral, size: 10.5, mono: true });
    const tR = S.addText(root, tx(1.6), 150, 'm + ε', { fill: C.coral, size: 10.5, mono: true });
    const tM = S.addText(root, tx(0), 150, 'm', { fill: C.text, size: 10.5, mono: true });
    const foot = S.addText(root, 380, 170, 'Due code disgiunte (ε > 0): {X ≤ m − ε} ∪ {X ≥ m + ε}', { fill: C.coral, size: 11.2, mono: true });

    S.animReveal(tl, [axes.g, tM], 0.05, 0.35);
    S.animDraw(tl, curve, 0.9, dur * 0.16);
    S.animReveal(tl, [cutL, cutR, tL, tR], dur * 0.38, 0.35);
    S.animPop(tl, [tailL, tailR], dur * 0.54, 0.45);
    S.animReveal(tl, foot, dur * 0.70, 0.35);
    return tl;
  }

  function svgChebyshevComplete(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const eps = 1.6;
    const wGauss = (x) => ((x * x) / (eps * eps)) * gauss(x);

    const axes = S.addAxes(root, 60, 22, 700, 150, 380, 136, 'x', 'y');
    const tx = (x) => 380 + (x / 3.8) * 290;
    const ty = (y) => 136 - y * 92;

    const midAdd = S.el('path', { d: S.areaPath(wGauss, -eps, eps, 80, tx, ty, 136), fill: 'rgba(52,211,153,0.28)', stroke: C.emerald, 'stroke-width': 1.4 }, root);
    const wTailL = S.el('path', { d: S.areaPath(wGauss, -3.6, -eps, 50, tx, ty, 136), fill: 'rgba(251,191,36,0.35)', stroke: C.amber, 'stroke-width': 1.4 }, root);
    const wTailR = S.el('path', { d: S.areaPath(wGauss, eps, 3.6, 50, tx, ty, 136), fill: 'rgba(251,191,36,0.35)', stroke: C.amber, 'stroke-width': 1.4 }, root);
    const wCurve = S.el('path', { d: S.curvePath(wGauss, -3.6, 3.6, 180, tx, ty), fill: 'none', stroke: C.amber, 'stroke-width': 2.5, 'stroke-dasharray': '6 3' }, root);
    const pCurve = S.el('path', { d: S.curvePath(gauss, -3.6, 3.6, 180, tx, ty), fill: 'none', stroke: C.cyan, 'stroke-width': 2.0 }, root);
    const lbl = S.addText(root, 380, 170, 'Aggiungiamo l’area verde centrale (≥ 0) → integrale su (−∞, +∞) = σ²/ε²!', { fill: C.emerald, size: 11.0, mono: true });

    S.animReveal(tl, [axes.g, pCurve], 0.05, 0.35);
    S.animDraw(tl, wCurve, 0.9, dur * 0.16);
    S.animReveal(tl, [wTailL, wTailR], dur * 0.36, 0.4);
    S.animPop(tl, midAdd, dur * 0.56, 0.45);
    S.animReveal(tl, lbl, dur * 0.72, 0.35);
    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
