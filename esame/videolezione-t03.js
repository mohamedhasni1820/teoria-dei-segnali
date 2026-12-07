/* ==========================================================================
   VIDEOLEZIONE CINEMA 16:9 — MODULO 1B (Teorema 3 · Schwarz per Vettori)
   Formato 1 Formula per Volta · 4 Capitoli · 12 Slide sincronizzate
   Voce calda e posata da professore (it-IT-DiegoNeural MP3) + SVG GSAP
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    /* ======================================================================
       CAPITOLO 1: I 2 STRUMENTI PRELIMINARI (3 SLIDE)
       ====================================================================== */
    {
      id: 'assiomi-hermitiana',
      shortTitle: 'Assiomi & Hermitiana',
      topic: 'Prerequisiti Teorema 3',
      title: 'Prodotto scalare su C e Matrice Hermitiana',
      beats: [
        {
          eyebrow: 'STRUMENTO 1 · PRODOTTO SCALARE SU ℂ',
          headline: 'Simmetria hermitiana e positività del prodotto scalare',
          theme: 'cyan',
          tex: '\\inner{\\mathbf{x}}{\\mathbf{y}} = \\inner{\\mathbf{y}}{\\mathbf{x}}^*, \\qquad \\inner{\\mathbf{x}}{\\mathbf{x}} \\ge 0 \\quad (= 0 \\iff \\mathbf{x} = \\mathbf{o})',
          takeaway: '💡 In $\\Ltwo(\\R)$ il prodotto scalare è $\\inner{s_1}{s_2} = \\int_{-\\infty}^{+\\infty} s_1(t)s_2^*(t)\\dd t$.',
          subtitle: 'Scambiando i due vettori compare il complesso coniugato; il prodotto di un vettore con sé stesso è sempre ≥ 0.',
          speak: 'Benvenuto nel Modulo uno B, dedicato al Teorema tre, ovvero la Disuguaglianza di Schwarz per i vettori. È una delle dimostrazioni più eleganti dell’intero esame, perché si costruisce in pochi passaggi usando soltanto due strumenti preliminari. Primo strumento: le regole del prodotto scalare su campo complesso. Guardiamo le due proprietà qui al centro: scambiando l’ordine dei vettori compare il complesso coniugato, e il prodotto scalare di un vettore con sé stesso è sempre maggiore o uguale a zero.'
        },
        {
          eyebrow: 'REGOLA SALVA-VOTO · SINISTRA vs DESTRA',
          headline: 'Linearità a sinistra, ma <strong>antilinearità (coniugato!)</strong> a destra',
          theme: 'amber',
          tex: '\\inner{\\lambda\\mathbf{x}}{\\mathbf{y}} = \\lambda\\inner{\\mathbf{x}}{\\mathbf{y}}, \\qquad \\inner{\\mathbf{x}}{\\lambda\\mathbf{y}} = \\lambda^*\\inner{\\mathbf{x}}{\\mathbf{y}}',
          takeaway: '💡 Quando porti fuori una costante $\\lambda$ dal <strong>secondo posto</strong>, esce sempre <strong>coniugata $\\lambda^*$</strong>!',
          subtitle: 'Dal primo argomento lo scalare λ esce normale; dal secondo argomento esce sempre coniugato λ*.',
          speak: 'Fermiamoci un attimo su questa regola, perché la useremo sia nel Teorema tre sia in tutto il Capitolo due. Quando uno scalare complesso lambda moltiplica il primo vettore, a sinistra, esce fuori dal prodotto scalare così com’è. Quando invece moltiplica il secondo vettore, a destra, esce fuori con il complesso coniugato, lambda asterisco. Ricordare questo segno di coniugazione evita praticamente tutti gli errori all’orale.'
        },
        {
          eyebrow: 'STRUMENTO 2 · FORMA HERMITIANA SEMIDEFINITA POSITIVA',
          headline: 'Se una forma hermitiana è sempre $\\ge 0$, allora $\\det(A) \\ge 0$',
          theme: 'violet',
          tex: 'A = A^\\dagger \\;\\text{ e }\\; Q(k_1, k_2) \\ge 0 \\;\\;\\forall\\,k_1, k_2 \\in \\C \\;\\Longrightarrow\\; \\det(A) = a_{11}a_{22} - a_{12}a_{21} \\ge 0',
          takeaway: '💡 Essendo semidefinita positiva, tutti gli autovalori sono $\\ge 0$, quindi anche il loro prodotto $\\det(A)$ è $\\ge 0$!',
          subtitle: 'Una matrice hermitiana con forma sempre ≥ 0 ha autovalori non negativi, quindi determinante maggiore o uguale a zero.',
          speak: 'Ecco il secondo strumento: la matrice hermitiana, cioè una matrice in cui l’elemento in basso a sinistra è il coniugato dell’elemento in alto a destra e la diagonale è reale. Se la forma hermitiana costruita con questa matrice è maggiore o uguale a zero per qualunque scelta dei numeri complessi k uno e k due, si dice semidefinita positiva. Tutti i suoi autovalori sono allora maggiori o uguali a zero, e di conseguenza anche il suo determinante è necessariamente maggiore o uguale a zero.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 2: TEOREMA 3 — PASSI 1, 2, 3 (ESPANSIONE) (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema-3-espansione',
      shortTitle: 'Th. 3 · Espansione',
      topic: 'Teorema 3 (Passi 1–3)',
      title: 'Espansione passo-passo di ⟨k₁x₁ + k₂x₂, k₁x₁ + k₂x₂⟩ ≥ 0',
      beats: [
        {
          eyebrow: 'PASSO 1 · PARTIAMO DALLA POSITIVITÀ',
          headline: 'Prendiamo due costanti arbitrarie $k_1, k_2 \\in \\C$ e imponiamo norma $\\ge 0$',
          theme: 'cyan',
          tex: '0 \\;\\le\\; \\inner{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2} \\qquad \\forall\\,k_1, k_2 \\in \\C',
          takeaway: '💡 Vogliamo dimostrare $|\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\le \\|\\mathbf{x}_1\\|\\cdot\\|\\mathbf{x}_2\\|$: partiamo da questa sola riga!',
          subtitle: 'Costruiamo la combinazione lineare k₁x₁ + k₂x₂: per l’assioma di positività il suo prodotto scalare con sé stessa è ≥ 0.',
          speak: 'Entriamo nella dimostrazione vera e propria del Teorema tre. Vogliamo dimostrare che il modulo del prodotto scalare tra x uno ed x due è minore o uguale al prodotto delle loro norme. Passo uno: scegliamo due numeri complessi del tutto arbitrari, k uno e k due, formiamo la combinazione lineare k uno x uno più k due x due, e applichiamo l’assioma di positività. Il prodotto scalare di questo vettore con sé stesso è sicuramente maggiore o uguale a zero per ogni scelta di k uno e k due.'
        },
        {
          eyebrow: 'PASSO 2 · SVILUPPO DEL PRIMO ARGOMENTO (SINISTRA)',
          headline: 'Spezziamo a sinistra: $k_1$ e $k_2$ escono normali (senza coniugato)',
          theme: 'amber',
          prevTex: '0 \\le \\inner{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}',
          tex: '0 \\;\\le\\; k_1\\inner{\\mathbf{x}_1}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2} + k_2\\inner{\\mathbf{x}_2}{k_1\\mathbf{x}_1 + k_2\\mathbf{x}_2}',
          takeaway: '💡 Un passaggio alla volta: prima abbiamo usato additività e linearità soltanto sul primo posto!',
          subtitle: 'Applicando linearità sul primo argomento, k₁ e k₂ escono fuori normalmente senza segno di coniugato.',
          speak: 'Procediamo con grande ordine senza saltare nulla. Nel Passo due sviluppiamo soltanto il primo argomento, quello a sinistra della virgola. Per additività e linearità a sinistra, la somma si divide in due prodotti scalari, e le costanti k uno e k due escono fuori normali, senza alcun asterisco.'
        },
        {
          eyebrow: 'PASSO 3 · SVILUPPO DEL SECONDO ARGOMENTO (CONIUGATI!)',
          headline: 'Spezziamo a destra: $k_1^*, k_2^*$ escono coniugati e nasce la forma hermitiana',
          theme: 'emerald',
          prevTex: 'k_1\\inner{\\mathbf{x}_1}{k_1\\mathbf{x}_1+k_2\\mathbf{x}_2} + k_2\\inner{\\mathbf{x}_2}{k_1\\mathbf{x}_1+k_2\\mathbf{x}_2}',
          tex: '0 \\;\\le\\; \\inner{\\mathbf{x}_1}{\\mathbf{x}_1}k_1 k_1^* + \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}k_1 k_2^* + \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^* k_2 k_1^* + \\inner{\\mathbf{x}_2}{\\mathbf{x}_2}k_2 k_2^*',
          takeaway: '💡 Nel 3° termine abbiamo sostituito $\\inner{\\mathbf{x}_2}{\\mathbf{x}_1} = \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^*$ (simmetria hermitiana)!',
          subtitle: 'Sviluppando il secondo argomento compaiono k₁* e k₂*, e riscrivendo ⟨x₂,x₁⟩ = ⟨x₁,x₂⟩* nasce una forma hermitiana 2×2.',
          speak: 'Adesso, nel Passo tre, sviluppiamo il secondo argomento, quello a destra. Qui interviene l’antilinearità: le costanti k uno e k due escono fuori coniugate, diventando k uno asterisco e k due asterisco. Inoltre, nel terzo addendo usiamo la simmetria hermitiana per riscrivere il prodotto scalare tra x due e x uno come il coniugato del prodotto scalare tra x uno e x due. Osserviamo il risultato al centro: è nata esattamente una forma hermitiana due per due nelle variabili k uno e k due.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 3: TEOREMA 3 — PASSI 4, 5, 6 (DETERMINANTE & CHIUSURA) (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema-3-determinante',
      shortTitle: 'Th. 3 · det(A) ≥ 0',
      topic: 'Teorema 3 (Passi 4–6)',
      title: 'Matrice Hermitiana 2×2, determinante e chiusura di Schwarz',
      beats: [
        {
          eyebrow: 'PASSO 4 · LEGGIAMO LA MATRICE HERMITIANA A',
          headline: 'I 4 coefficienti formano una matrice $2\\times 2$ semidefinita positiva',
          theme: 'violet',
          tex: 'A = \\begin{bmatrix} \\inner{\\mathbf{x}_1}{\\mathbf{x}_1} & \\inner{\\mathbf{x}_1}{\\mathbf{x}_2} \\\\[4pt] \\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^* & \\inner{\\mathbf{x}_2}{\\mathbf{x}_2} \\end{bmatrix} \\quad\\Longrightarrow\\quad \\det(A) \\ge 0',
          takeaway: '💡 Sulla diagonale ci sono le norme al quadrato $\\|\\mathbf{x}_1\\|^2, \\|\\mathbf{x}_2\\|^2$; fuori diagonale $a_{21} = a_{12}^*$!',
          subtitle: 'La matrice A dei coefficienti è hermitiana e semidefinita positiva: dunque il suo determinante è ≥ 0.',
          speak: 'Nel Passo quattro raccogliamo ordinatamente i quattro coefficienti dentro la matrice A due per due. Sulla diagonale principale troviamo le norme al quadrato di x uno e di x due, che sono numeri reali; sugli altri due posti troviamo il prodotto scalare tra x uno e x due e il suo complesso coniugato. La matrice è dunque hermitiana e semidefinita positiva, perciò il suo determinante deve essere maggiore o uguale a zero.'
        },
        {
          eyebrow: 'PASSO 5 · CALCOLO DEL DETERMINANTE 2×2',
          headline: 'Diagonale principale meno antidiagonale: appare $|\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}|^2$',
          theme: 'amber',
          prevTex: '\\det(A) = a_{11}a_{22} - a_{12}a_{21} \\ge 0',
          tex: '\\inner{\\mathbf{x}_1}{\\mathbf{x}_1}\\inner{\\mathbf{x}_2}{\\mathbf{x}_2} - \\underbrace{\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}^*}_{=\\,|\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}|^2} \\ge 0',
          takeaway: '💡 Un numero complesso moltiplicato per il suo coniugato dà sempre il <strong>modulo al quadrato</strong>!',
          subtitle: 'Sull’antidiagonale il prodotto tra ⟨x₁,x₂⟩ e il suo coniugato ⟨x₁,x₂⟩* è esattamente |⟨x₁,x₂⟩|².',
          speak: 'Calcoliamo esplicitamente il determinante due per due al Passo cinque: prodotto degli elementi sulla diagonale principale, meno prodotto degli elementi sull’antidiagonale. Sull’antidiagonale abbiamo il prodotto scalare tra x uno e x due moltiplicato per il suo complesso coniugato, e sappiamo bene che un numero complesso per il proprio coniugato dà esattamente il suo modulo al quadrato.'
        },
        {
          eyebrow: 'PASSO 6 · RADICE QUADRATA E CHIUSURA ■',
          headline: 'Portiamo a destra il modulo al quadrato ed estraiamo la radice!',
          theme: 'emerald',
          prevTex: '|\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}|^2 \\le \\|\\mathbf{x}_1\\|^2\\cdot\\|\\mathbf{x}_2\\|^2',
          tex: '|\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\;\\le\\; \\|\\mathbf{x}_1\\|\\cdot\\|\\mathbf{x}_2\\| \\quad \\blacksquare',
          takeaway: '💡 Uguaglianza esatta $\\iff \\det(A) = 0 \\iff \\mathbf{x}_1$ e $\\mathbf{x}_2$ sono <strong>linearmente dipendenti</strong>!',
          subtitle: 'Estraendo la radice quadrata di quantità non negative si ottiene la Disuguaglianza di Schwarz per i vettori.',
          speak: 'Chiudiamo al Passo sei: spostiamo a destra il modulo al quadrato del prodotto scalare ed estraiamo la radice quadrata da entrambi i lati, poiché tutte le quantità sono non negative. Otteniamo così la Disuguaglianza di Schwarz: il modulo del prodotto scalare tra x uno e x due è minore o uguale al prodotto delle due norme. Vale l’uguaglianza esatta se e solo se il determinante è zero, ossia quando i due vettori sono linearmente dipendenti.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 4: TRIANGOLARE, HILBERT & SCHEMA 20 SECONDI (3 SLIDE)
       ====================================================================== */
    {
      id: 'hilbert-schema',
      shortTitle: 'Triangolare & Hilbert',
      topic: 'Conseguenze & Ripasso',
      title: 'Disuguaglianza Triangolare, Spazio di Hilbert e Schema Orale',
      beats: [
        {
          eyebrow: 'CONSEGUENZA DIRETTA · DISUGUAGLIANZA TRIANGOLARE',
          headline: 'Dal Teorema 3 nasce in 2 righe $\\|\\mathbf{x}_1 + \\mathbf{x}_2\\| \\le \\|\\mathbf{x}_1\\| + \\|\\mathbf{x}_2\\|$',
          theme: 'cyan',
          tex: '\\|\\mathbf{x}_1+\\mathbf{x}_2\\|^2 = \\|\\mathbf{x}_1\\|^2 + 2\\operatorname{Re}[\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}] + \\|\\mathbf{x}_2\\|^2 \\le (\\|\\mathbf{x}_1\\| + \\|\\mathbf{x}_2\\|)^2',
          takeaway: '💡 Si usa $\\operatorname{Re}(z) \\le |z|$ e poi Schwarz $|\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\le \\|\\mathbf{x}_1\\|\\|\\mathbf{x}_2\\|$!',
          subtitle: 'Sviluppando ||x₁+x₂||² e applicando Schwarz al termine misto otteniamo il quadrato del binomio (||x₁|| + ||x₂||)².',
          speak: 'Guardiamo subito la prima conseguenza del Teorema tre: la disuguaglianza triangolare, che vediamo illustrata nel triangolo vettoriale qui sopra. Sviluppando la norma al quadrato di x uno più x due otteniamo le due norme al quadrato più due volte la parte reale del prodotto scalare. Poiché la parte reale è sempre minore o uguale del modulo, e per Schwarz il modulo è minore o uguale al prodotto delle norme, a destra riconosciamo il quadrato della somma delle norme. Estraendo la radice, la disuguaglianza triangolare è dimostrata.',
          buildSvg: svgTriangleVec
        },
        {
          eyebrow: 'DEFINIZIONE ORALE · SPAZIO DI HILBERT',
          headline: 'Che cos’è uno Spazio di Hilbert (e perché $\\Ltwo(\\R)$ lo è)?',
          theme: 'violet',
          tex: '\\mathcal{H} = \\big(\\text{Spazio vettoriale} + \\inner{\\cdot}{\\cdot} + \\text{completo rispetto a } d(\\mathbf{x},\\mathbf{y}) = \\|\\mathbf{x}-\\mathbf{y}\\|\\big)',
          takeaway: '💡 Dettaglio da 30 all’orale: $\\Ltwo(\\R)$ è di Hilbert identificando funzioni uguali <strong>quasi ovunque (q.o.)</strong>!',
          subtitle: 'Uno Spazio di Hilbert è uno spazio vettoriale con prodotto scalare completo rispetto alla distanza indotta dalla norma.',
          speak: 'Aggiungiamo la definizione di Spazio di Hilbert, molto apprezzata come domanda di collegamento all’orale. Uno Spazio di Hilbert è uno spazio vettoriale dotato di prodotto scalare che sia completo rispetto alla distanza indotta dalla norma. Nel nostro caso, lo spazio L due dei segnali di energia finita è uno Spazio di Hilbert a condizione di considerare equivalenti due segnali che coincidono quasi ovunque.'
        },
        {
          eyebrow: 'SCHEMA ORALE IN 20 SECONDI',
          headline: 'La sequenza esatta del Teorema 3 da ripetere a foglio bianco',
          theme: 'emerald',
          tex: '0 \\le \\inner{k_1\\mathbf{x}_1+k_2\\mathbf{x}_2}{k_1\\mathbf{x}_1+k_2\\mathbf{x}_2} \\;\\xrightarrow{\\text{espandi}}\\; A = A^\\dagger \\;\\xrightarrow{\\det(A)\\ge 0}\\; |\\inner{\\mathbf{x}_1}{\\mathbf{x}_2}| \\le \\|\\mathbf{x}_1\\|\\|\\mathbf{x}_2\\|',
          takeaway: '💡 Ora prova il laboratorio interattivo e i <strong>4 esercizi d’esame</strong> qui sotto, poi spunta il Teorema 3!',
          subtitle: 'Imposta positività → espandi con coniugati a destra → matrice hermitiana A → det(A) ≥ 0 → radice quadrata.',
          speak: 'Ricapitoliamo il Teorema tre in venti secondi. Scegli due costanti complesse k uno e k due, imponi la positività del prodotto scalare della combinazione lineare con sé stessa, espandi ricordando il coniugato sul secondo posto, riconosci la matrice hermitiana due per due semidefinita positiva, scrivi determinante maggiore o uguale a zero ed estrai la radice. Ora puoi fare pratica con il laboratorio e i quattro esercizi qui sotto, e poi passare al Modulo due.'
        }
      ]
    }
  ];

  function svgTriangleVec(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const v1 = S.addArrow(root, 120, 148, 390, 134, 'cyan', { width: 3.4, label: 'x₁', ldx: -18, ldy: 20 });
    const v2 = S.addArrow(root, 390, 134, 620, 42, 'violet', { width: 3.4, label: 'x₂', ldx: 12, ldy: 16 });
    const vSum = S.addArrow(root, 120, 148, 620, 42, 'emerald', { width: 3.6, label: 'x₁ + x₂   (||x₁ + x₂|| ≤ ||x₁|| + ||x₂||)', ldx: -330, ldy: -16 });

    S.animDraw(tl, v1.line, 0.9, dur * 0.08); S.animReveal(tl, v1.g, dur * 0.08, 0.4, 0);
    S.animDraw(tl, v2.line, 0.9, dur * 0.30); S.animReveal(tl, v2.g, dur * 0.30, 0.4, 0);
    S.animDraw(tl, vSum.line, 1.1, dur * 0.54); S.animReveal(tl, vSum.g, dur * 0.54, 0.4, 0);
    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
