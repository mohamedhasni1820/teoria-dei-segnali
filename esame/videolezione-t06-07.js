/* ==========================================================================
   VIDEOLEZIONE MODALITÀ ESAME — MODULO 3 (Teoremi 6 & 7: Serie di Fourier)
   Spiegazione da zero + Dimostrazioni complete riga per riga di Th. 6 & Th. 7
   Architettura v2: Audio MP3 HD (it-IT-DiegoNeural) + SVG Vettoriale GSAP
   sincronizzato 1-a-1 con audio.currentTime
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    {
      id: 'fourier-da-zero',
      topic: 'Introduzione · Spiegato da Zero',
      title: '🎵 Cos’è la Serie di Fourier? La Ricetta Musicale + i 4 Mattoncini',
      analogy: 'Come uno chef scompone un piatto nei suoi ingredienti pesati, Fourier scompone QUALSIASI segnale periodico in una somma di sinusoidi pure (le armoniche)!',
      canvasTag: 'SVG Vettoriale · Ricetta Musicale: Onda Quadra = 1ª + 3ª + 5ª armonica',
      jumpHref: '#sec-intro-zero',
      jumpLabel: 'Rileggi la guida da zero negli appunti ↓',
      tip: '<strong>Due trucchi algebrici da tatuarsi per questo capitolo:</strong> (1) Formule di Eulero $\\cos\\theta = \\frac{e^{j\\theta}+e^{-j\\theta}}{2}$ e $\\sin\\theta = \\frac{e^{j\\theta}-e^{-j\\theta}}{2j}$; (2) <strong>$-j = \\frac{1}{j}$</strong> (perché $j \\cdot (-j) = -j^2 = +1$)!',
      beats: [
        {
          phase: 0,
          label: '1 · Che problema stiamo risolvendo? (Anche se parti da zero assoluto!)',
          text: 'Un segnale <strong>periodico</strong> $s(t)$ di periodo $T_0 &gt; 0$ ripete identica la stessa forma all’infinito: $s(t + T_0) = s(t)$ per ogni $t \\in \\R$ (pensa al battito cardiaco, alla tensione $230\\text{ V}$ a $50\\text{ Hz}$, o a un’onda quadra di un clock digitale). La <strong>frequenza fondamentale</strong> è $f_0 = \\frac{1}{T_0}$ (quanti cicli fa in $1$ secondo). L’idea rivoluzionaria di Fourier è questa: <em>anche un segnale pieno di spigoli e salti si può costruire sommando sinusoidi pure di frequenze multiple $n f_0 = \\frac{n}{T_0}$ (le armoniche), ciascuna col proprio peso!</em>',
          speak: 'Benvenuto nel Modulo tre, dedicato alla Serie di Fourier e ai Teoremi sei e sette! Se non hai idea di cosa stiamo facendo, tranquillo: partiamo davvero da zero assoluto. Un segnale periodico s di t di periodo T con zero è semplicemente una forma d’onda che si ripete identica all’infinito, come un’onda quadra o un battito cardiaco. Il numero di cicli che compie in un secondo si chiama frequenza fondamentale f con zero, uguale a uno diviso T con zero. L’idea geniale di Fourier è come una ricetta musicale: anche un segnale complicatissimo pieno di spigoli si può fabbricare sommando tante note pure, cioè seni, coseni o esponenziali complessi, con frequenze multiple intere n volte f con zero, dette armoniche! Trovare la Serie di Fourier significa semplicemente scoprire la dose esatta di ciascuna nota.',
          formula: {
            tex: 's(t + T_0) = s(t) \\quad \\forall\\,t \\in \\R, \\qquad f_0 = \\frac{1}{T_0}, \\qquad f_n = n f_0 = \\frac{n}{T_0}',
            meaning: 'Un segnale periodico ha un solo “ritmo base” $f_0 = 1/T_0$ e contiene solo i suoi multipli interi $n f_0$!'
          }
        },
        {
          phase: 1,
          label: '2 · I 4 mattoncini prima di iniziare: $\\Pi(t/T_0)$, Eulero e $-j = 1/j$',
          text: 'Per capire i Teoremi 6 e 7 senza mai bloccarti sui conti ti bastano <strong>4 strumenti elementari</strong>: (1) la <strong>finestra rettangolare</strong> $\\Pi(t/T_0)$ che vale $1$ dentro $(-T_0/2, T_0/2)$ e $0$ fuori (è la nostra forbice per ritagliare un solo periodo!); (2) l’<strong>esponenziale complesso di Eulero</strong> $e^{j\\theta} = \\cos\\theta + j\\sin\\theta$; (3) le sue inverse $\\cos\\theta = \\frac{e^{j\\theta}+e^{-j\\theta}}{2}$ e $\\sin\\theta = \\frac{e^{j\\theta}-e^{-j\\theta}}{2j}$; (4) l’identità <strong>$-j = \\frac{1}{j}$</strong> (moltiplica sopra e sotto $\\frac{1}{j}$ per $j$: ottieni $\\frac{j}{j^2} = \\frac{j}{-1} = -j$!).',
          speak: 'Prima di toccare i teoremi, mettiamo in tasca quattro mattoncini semplicissimi così nessun passaggio algebrico sembrerà mai uscito dal nulla. Primo: la finestra rettangolare pi greco di t diviso T con zero, che vale uno dentro l’intervallo da meno T con zero mezzi a più T con zero mezzi, e zero fuori; ci servirà come forbice per ritagliare un solo periodo del segnale. Secondo: la formula di Eulero, e alla j theta uguale coseno di theta più j seno di theta, che unifica seno e coseno in un solo esponenziale comodissimo da integrare. Terzo: le inverse di Eulero per scrivere coseno e seno usando gli esponenziali. Quarto: il trucco fondamentale meno j uguale uno su j, perché j per meno j fa meno j quadro cioè più uno! Vedrai che nel Teorema sette questo trucchetto chiude la dimostrazione in una riga!',
          formula: {
            tex: 'e^{j\\theta} = \\cos\\theta + j\\sin\\theta, \\qquad \\cos\\theta = \\frac{e^{j\\theta}+e^{-j\\theta}}{2}, \\qquad \\sin\\theta = \\frac{e^{j\\theta}-e^{-j\\theta}}{2j}, \\qquad -j = \\frac{1}{j}',
            meaning: 'Con questi 4 strumenti ogni singolo passaggio dei Teoremi 6 e 7 diventa trasparente!'
          }
        }
      ],
      buildSvg: buildStep0
    },
    {
      id: 'base-ortonormale-un',
      topic: 'Ponte dal Modulo 2 · Base {uₙ(t)}',
      title: '🚂 Il Trucco del Vagone Singolo $s_{T_0}(t)$ e la Base Ortonormale $\\{u_n(t)\\}$',
      analogy: 'Un treno infinito pesa infinito (non entra in L²!), quindi stacchi UN SOLO vagone s_T₀(t), lo analizzi col Modulo 2 e poi riattacchi le copie!',
      canvasTag: 'SVG Vettoriale · Treno infinito → Vagone s_T₀(t) ∈ S_T₀ → Base {uₙ(t)}',
      jumpHref: '#sec-th6',
      jumpLabel: 'Vedi la verifica di ortonormalità negli appunti ↓',
      tip: '<strong>🚨 Refuso #1 del PDF (Blocco Teoremi, p. 1):</strong> il riassunto dice che $\\{u_n(t)\\}$ è base di tutto $S$ ($\\Ltwo$). <strong>Falso!</strong> Tutti gli $u_n(t)$ sono nulli fuori da $(-T_0/2, T_0/2)$, quindi sono una base ortonormale completa del <strong>sottospazio $S_{T_0} \\subset \\Ltwo$</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Perché non possiamo applicare direttamente il Modulo 2 a $s(t)$?',
          text: 'Nel Modulo 2 abbiamo imparato a proiettare segnali su una base ortonormale $\\{u_n(t)\\}$ nello spazio $\\Ltwo$ dei segnali di <strong>energia finita</strong>. Ma un segnale periodico non nullo $s(t)$ si ripete all’infinito, quindi la sua energia totale $\\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t$ è <strong>INFINITA</strong> ($s(t) \\notin \\Ltwo$)! Soluzione geniale: usiamo la forbice $\\Pi(t/T_0)$ per ritagliare <strong>un solo periodo</strong> $s_{T_0}(t) \\triangleq s(t)\\,\\Pi(t/T_0)$! Questo “vagone singolo” ha energia finita e vive nel sottospazio $S_{T_0} \\subset \\Ltwo$ dei segnali nulli fuori da $(-T_0/2, T_0/2)$!',
          speak: 'Ecco il ponte geniale tra il Modulo due e il Modulo tre! Nel Modulo due sappiamo scomporre un segnale su una base ortonormale dentro L due, lo spazio dei segnali di energia finita. Ma un segnale periodico s di t va avanti da meno infinito a più infinito: la sua energia totale è infinita, quindi non sta in L due. Come risolviamo? Pensalo come un treno infinito fatto di vagoni tutti uguali: con la finestra rettangolare pi greco di t diviso T con zero stacchiamo un solo vagone centrato nell’origine, che chiamiamo s con pedice T con zero di t! Essendo limitato a un solo periodo, questo vagone ha energia finita e vive nel sottospazio S grande T con zero. Occhio al primo refuso del PDF Blocco Teoremi: la base u con n che stiamo per costruire è base del sottospazio S grande T con zero, non di tutto L due!',
          formula: {
            tex: 's_{T_0}(t) \\triangleq s(t)\\,\\Pi\\!\\left(\\frac{t}{T_0}\\right) \\in S_{T_0} \\subset \\Ltwo, \\qquad u_n(t) \\triangleq \\frac{1}{\\sqrt{T_0}}\\,e^{j\\frac{2\\pi n}{T_0}t}\\,\\Pi\\!\\left(\\frac{t}{T_0}\\right) \\quad (n \\in \\Z)',
            meaning: 'Il fattore $\\frac{1}{\\sqrt{T_0}}$ davanti a $u_n(t)$ serve proprio a far sì che l’energia $\\|u_n\\|^2$ faccia $1$!'
          }
        },
        {
          phase: 1,
          label: '2 · Dimostrazione completa che $\\{u_n(t)\\}_{n\\in\\Z}$ è ortonormale ($\\inner{u_n}{u_k} = \\delta_{nk}$)',
          text: 'Calcoliamo $\\inner{u_n}{u_k} = \\int_{-\\infty}^{+\\infty} u_n(t)\\,u_k^*(t)\\dd t$. Poiché entrambi hanno $\\Pi(t/T_0)$, l’integrale si restringe a $[-T_0/2, T_0/2]$; il coniugato di $e^{j\\frac{2\\pi k}{T_0}t}$ cambia il segno all’esponente ($e^{-j\\frac{2\\pi k}{T_0}t}$); inoltre $\\frac{1}{\\sqrt{T_0}}\\cdot\\frac{1}{\\sqrt{T_0}} = \\frac{1}{T_0}$! Otteniamo $\\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} e^{j\\frac{2\\pi(n-k)}{T_0}t}\\dd t$.<br>• <strong>Se $n = k$:</strong> l’esponente è $0$, $e^0 = 1 \\implies \\frac{1}{T_0}\\cdot T_0 = 1$ (norma unitaria!).<br>• <strong>Se $n \\neq k$:</strong> integrando esce $\\frac{e^{j\\pi(n-k)} - e^{-j\\pi(n-k)}}{j2\\pi(n-k)} = \\frac{\\sin(\\pi(n-k))}{\\pi(n-k)} = 0$ perché $\\sin(\\pi\\cdot\\text{intero}) = 0$!',
          speak: 'All’orale ti conviene sempre dimostrare subito in tre righe che i mattoncini u con n sono ortonormali! Facciamo il prodotto scalare tra u con n e u con k: la finestra rettangolare taglia gli estremi dell’integrale da meno T con zero mezzi a più T con zero mezzi; uno su radice di T con zero per uno su radice di T con zero fa uno su T con zero; e il coniugato sul secondo fattore cambia il segno all’esponente di k, lasciando l’integrale di e alla j due pi greco per n meno k su T con zero per t. Primo caso, n uguale k: l’esponente fa zero, e alla zero fa uno, l’integrale vale T con zero che diviso T con zero fa esattamente uno! Secondo caso, n diverso da k: calcolando la primitiva e sostituendo gli estremi esce seno di pi greco per l’intero n meno k, che fa sempre zero! Quindi il sistema è ortonormale, e si dimostra che è completo in S grande T con zero!',
          formula: {
            tex: '\\inner{u_n}{u_k} = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} e^{j\\frac{2\\pi(n-k)}{T_0}t}\\dd t = \\begin{cases} 1 & \\text{se } n = k \\\\ \\dfrac{\\sin(\\pi(n-k))}{\\pi(n-k)} = 0 & \\text{se } n \\neq k \\end{cases} = \\delta_{nk}',
            meaning: 'Perfetto! Ora possiamo dimostrare il Teorema 6 in 6 passi cristallini!'
          }
        }
      ],
      buildSvg: buildStep1
    },
    {
      id: 'teorema6-parte1',
      topic: 'Teorema 6 · Forma Esponenziale (Passi 1–3)',
      title: '🏆 Teorema 6 (Parte 1): Sviluppo di $s_{T_0}(t)$, Coordinate $\\alpha_n$ e Treno Infinito',
      analogy: 'Prima scomponi il singolo vagone s_T₀(t) nella base {uₙ(t)}, poi copi e incolli il vagone ogni T₀ secondi per ricostruire tutto il treno s(t)!',
      canvasTag: 'SVG Vettoriale · Teorema 6 (Passi 1–3): s_T₀ → αₙ → Σ_m s_T₀(t - mT₀)',
      jumpHref: '#sec-th6',
      jumpLabel: 'Segui i Passi 1–3 del Teorema 6 negli appunti ↓',
      tip: '<strong>Occhio ai segni negli esponenti!</strong> Nella <strong>Sintesi</strong> ($s(t) = \\sum S_n e^{+j\\dots}$) c’è il <strong>segno $+$</strong>; nell’<strong>Analisi</strong> ($S_n = \\frac{1}{T_0}\\int s(\\tau) e^{-j\\dots}\\dd\\tau$) c’è il <strong>segno $-$</strong> perché viene dal coniugato $u_n^*(\\tau)$!',
      beats: [
        {
          phase: 0,
          label: '1 · Passi 1–2: sviluppiamo il singolo periodo $s_{T_0}(t)$ e calcoliamo $\\alpha_n = \\inner{s_{T_0}}{u_n}$',
          text: 'Poiché $s_{T_0}(t) \\in S_{T_0}$ e $\\{u_n(t)\\}_{n\\in\\Z}$ è una base ortonormale completa di $S_{T_0}$, dal Teorema della Proiezione (Modulo 2) otteniamo l’uguaglianza (in media quadratica): $s_{T_0}(t) = \\sum_{n=-\\infty}^{+\\infty} \\alpha_n\\,u_n(t)$, dove le coordinate sono $\\alpha_n = \\inner{s_{T_0}}{u_n} = \\int_{-\\infty}^{+\\infty} s_{T_0}(\\tau)\\,u_n^*(\\tau)\\dd\\tau$. Sostituendo $u_n^*(\\tau) = \\frac{1}{\\sqrt{T_0}}e^{-j\\frac{2\\pi n}{T_0}\\tau}\\Pi(\\frac{\\tau}{T_0})$ (attenzione al segno <strong>meno</strong> dal coniugato!) e restringendo gli estremi a $[-T_0/2, T_0/2]$ dove $s_{T_0}(\\tau) = s(\\tau)$, troviamo: $\\alpha_n = \\frac{1}{\\sqrt{T_0}}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\,e^{-j\\frac{2\\pi n}{T_0}\\tau}\\dd\\tau$.',
          speak: 'Entriamo nel cuore del Teorema sei: la Serie di Fourier in forma esponenziale! Passo uno: poiché il nostro singolo vagone s T con zero di t appartiene a S grande T con zero e la famiglia u con n è una base ortonormale completa, possiamo scrivere s T con zero di t uguale alla somma per n da meno infinito a più infinito di alfa con n per u con n di t. Passo due: chi sono i pesi alfa con n? Dal Teorema della Proiezione, alfa con n è il prodotto scalare tra s T con zero e u con n! Scriviamolo bene con la variabile di integrazione tau: il coniugato u con n asterisco di tau fa comparire il segno meno all’esponente, e la finestra rettangolare restringe gli estremi da meno T con zero mezzi a più T con zero mezzi, dove s T con zero coincide con s di tau. Così alfa con n è uno su radice di T con zero per l’integrale su un periodo di s di tau per e alla meno j due pi greco n su T con zero tau in de tau!',
          formula: {
            tex: 's_{T_0}(t) = \\sum_{n=-\\infty}^{+\\infty} \\alpha_n\\,u_n(t), \\qquad \\alpha_n = \\inner{s_{T_0}}{u_n} = \\frac{1}{\\sqrt{T_0}}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\,e^{-j\\frac{2\\pi n}{T_0}\\tau}\\dd\\tau',
            meaning: 'Nota bene: per ora vale solo su UN periodo ($s_{T_0}(t)$). Nel prossimo passo ricostruiamo TUTTO $s(t)$!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 3: ricostruiamo tutto il segnale periodico $s(t)$ affiancando infinite repliche',
          text: 'Il segnale periodico completo $s(t)$ è semplicemente la somma di tutte le repliche traslate del singolo vagone $s_{T_0}(t)$ di multipli interi $m T_0$ ($m \\in \\Z$): $s(t) = \\sum_{m=-\\infty}^{+\\infty} s_{T_0}(t - m T_0)$. Adesso sostituiamo dentro questa somma lo sviluppo trovato al Passo 1, sostituendo semplicemente $(t - m T_0)$ al posto di $t$ dentro $u_n(t - m T_0)$: otteniamo una doppia somma su $m$ e su $n$!',
          speak: 'Passo tre: come torniamo dal singolo vagone s T con zero all’intero treno infinito s di t? Semplicemente sommando tutte le copie traslate di m volte T con zero, per m intero da meno infinito a più infinito! Cioè s di t è la somma su m di s T con zero calcolata in t meno m T con zero. Adesso sostituiamo la formula del passo uno mettendo t meno m T con zero al posto di t dappertutto: appare una doppia somma su m e su n, con dentro alfa con n, uno su radice di T con zero, l’esponenziale calcolato in t meno m T con zero e la finestra rettangolare traslata!',
          formula: {
            tex: 's(t) = \\sum_{m=-\\infty}^{+\\infty} s_{T_0}(t - m T_0) = \\sum_{m=-\\infty}^{+\\infty}\\sum_{n=-\\infty}^{+\\infty} \\frac{\\alpha_n}{\\sqrt{T_0}}\\,e^{j\\frac{2\\pi n}{T_0}(t - m T_0)}\\,\\Pi\\!\\left(\\frac{t - m T_0}{T_0}\\right)',
            meaning: 'Ora siamo a 1 solo passaggio magico dal traguardo: guarda cosa succede all’esponenziale con $(t - m T_0)$!'
          }
        }
      ],
      buildSvg: buildStep2
    },
    {
      id: 'teorema6-parte2',
      topic: 'Teorema 6 · Forma Esponenziale (Passi 4–6)',
      title: '✨ Teorema 6 (Parte 2): Il Momento Magico $e^{-j2\\pi n m} = 1$ e i Coefficienti $S_n$',
      analogy: 'Quando trasli l’esponenziale di m periodi fa esattamente m giri completi sul cerchio unitario e torna a 1; intanto i mattoni rettangolari si incastrano formando una riga continua uguale a 1!',
      canvasTag: 'SVG Vettoriale · Tappeto di mattoni Π = 1 q.o. + e^(-j2πnm) = 1 ⇒ Sₙ!',
      jumpHref: '#sec-th6',
      jumpLabel: 'Controlla i Passi 4–6 del Teorema 6 negli appunti ↓',
      tip: '<strong>Questo è IL passaggio che il professore guarda all’orale:</strong> spiega a voce alta perché $e^{-j2\\pi n m} = 1$ (perché $n$ e $m$ sono entrambi interi!) e perché $\\sum_m \\Pi(\\frac{t - m T_0}{T_0}) = 1$ q.o. (tutti i rettangoli adiacenti coprono tutto $\\R$ tranne i bordi isolati)!',
      beats: [
        {
          phase: 0,
          label: '1 · Passi 4–5: $e^{-j2\\pi n m} = 1$ e somma del tappeto infinito di rettangoli $\\Pi$',
          text: 'Spezziamo l’esponenziale: $e^{j\\frac{2\\pi n}{T_0}(t - m T_0)} = e^{j\\frac{2\\pi n}{T_0}t}\\cdot e^{-j\\frac{2\\pi n}{\\cancel{T_0}}m\\cancel{T_0}} = e^{j\\frac{2\\pi n}{T_0}t}\\cdot \\underbrace{e^{-j 2\\pi n m}}_{=\\,1}$! Perché fa $1$? Perché $n \\in \\Z$ e $m \\in \\Z$, quindi $nm$ è un intero e per Eulero $e^{-j 2\\pi(nm)} = \\cos(2\\pi nm) - j\\sin(2\\pi nm) = 1 - 0 = 1$! Ora l’esponenziale <strong>non dipende più da $m$</strong>: scambiamo le somme e portiamo fuori tutto ciò che non dipende da $m$! Resta dentro solo $\\sum_{m=-\\infty}^{+\\infty} \\Pi\\!\\left(\\frac{t - m T_0}{T_0}\\right)$, che è un pavimento infinito di mattoni larghi $T_0$ e alti $1$: vale <strong>$1$ quasi ovunque</strong> su tutto $\\R$!',
          speak: 'Ecco il momento magico del Teorema sei, quello che all’orale ti fa fare un figurone! Passo quattro: spezza l’esponenziale in t meno m T con zero nel prodotto tra e alla j due pi greco n su T con zero t, per e alla meno j due pi greco n per m. T con zero sopra e sotto si semplifica! Siccome n ed m sono entrambi numeri interi, il loro prodotto è un intero, quindi e alla meno j due pi greco per un intero è coseno di un multiplo di due pi greco, che fa uno, meno j volte seno, che fa zero! Quel fattore vale uno e sparisce! Passo cinque: adesso l’esponenziale non dipende più da m. Scambiamo le somme e tiriamo fuori tutto ciò che dipende solo da n. Dentro la somma su m rimane solo la somma di tutte le finestre rettangolari traslate di m T con zero: sono mattoni alti uno e larghi T con zero messi uno accanto all’altro senza buchi, quindi la loro somma fa esattamente uno quasi ovunque su tutta la retta reale!',
          formula: {
            tex: 'e^{j\\frac{2\\pi n}{T_0}(t - m T_0)} = e^{j\\frac{2\\pi n}{T_0}t}\\cdot\\underbrace{e^{-j 2\\pi n m}}_{=\\,1}; \\qquad \\sum_{m=-\\infty}^{+\\infty} \\Pi\\!\\left(\\frac{t - m T_0}{T_0}\\right) = 1 \\text{ q.o.}',
            meaning: 'La somma su $m$ scompare completamente! Resta solo la somma su $n$!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 6 (Conclusione Th. 6): definiamo $S_n \\triangleq \\frac{\\alpha_n}{\\sqrt{T_0}}$ e chiudiamo!',
          text: 'Ciò che rimane è $s(t) = \\sum_{n=-\\infty}^{+\\infty} \\left(\\frac{\\alpha_n}{\\sqrt{T_0}}\\right) e^{j\\frac{2\\pi n}{T_0}t}$. Chiamiamo <strong>$S_n \\triangleq \\frac{\\alpha_n}{\\sqrt{T_0}}$</strong> il coefficiente della Serie di Fourier esponenziale! Ricordando la formula di $\\alpha_n$ dal Passo 2, le due radici si fondono in $\\frac{1}{\\sqrt{T_0}}\\cdot\\frac{1}{\\sqrt{T_0}} = \\frac{1}{T_0}$: otteniamo la coppia <strong>Sintesi + Analisi</strong> del Teorema 6! Nota che l’integrale si può fare su <em>qualunque</em> periodo $[t_0, t_0 + T_0]$ (ad es. $[0, T_0]$ o $[-T_0/2, T_0/2]$)!',
          speak: 'Passo sei, chiusura pulitissima del Teorema sei! Chiamiamo S grande con n il rapporto tra alfa con n e radice di T con zero. Ma dentro alfa con n c’era già un uno su radice di T con zero: moltiplicati insieme fanno uno su T con zero! Ecco dimostrata al cento per cento la coppia Sintesi più Analisi del Teorema sei: s di t è la somma per n da meno infinito a più infinito di S con n per e alla j due pi greco n su T con zero t, dove S con n è uno su T con zero per l’integrale su un periodo di s di tau per e alla meno j due pi greco n su T con zero tau in de tau! E poiché l’integranda è periodica di periodo T con zero, puoi integrare su qualunque intervallo largo T con zero che ti faccia più comodo!',
          formula: {
            tex: 's(t) = \\sum_{n=-\\infty}^{+\\infty} S_n\\,e^{j\\frac{2\\pi n}{T_0}t}, \\qquad S_n = \\frac{\\alpha_n}{\\sqrt{T_0}} = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\,e^{-j\\frac{2\\pi n}{T_0}\\tau}\\dd\\tau \\quad \\blacksquare',
            meaning: 'Teorema 6 dimostrato senza saltare un singolo passaggio! Ora passiamo al Teorema 7!'
          }
        }
      ],
      buildSvg: buildStep3
    },
    {
      id: 'teorema7-parte1',
      topic: 'Teorema 7 · Forma Trigonometrica (Passi 1–3)',
      title: '📐 Teorema 7 (Parte 1): Isolare $a_0$, Ribaltare $n \\to -n$ e $S_n = \\frac{A_n - j B_n}{2}$',
      analogy: 'La forma esponenziale ha frequenze negative e positive: accoppiamo ogni +n con il suo gemello -n per trasformare gli esponenziali in coseni e seni reali!',
      canvasTag: 'SVG Vettoriale · Teorema 7 (Passi 1–3): S₀ = a₀ + n→-n + Sₙ = (Aₙ-jBₙ)/2',
      jumpHref: '#sec-th7',
      jumpLabel: 'Segui i Passi 1–3 del Teorema 7 negli appunti ↓',
      tip: '<strong>🚨 Refuso #2 del PDF (Blocco Teoremi, p. 1):</strong> negli appunti riassuntivi è scritto $S_n = A_n - j B_n$ <strong>dimenticando il $/2$</strong>! Con le definizioni di Garbo ($A_n$ e $B_n$ hanno $\\frac{2}{T_0}$), la formula esatta è <strong>$S_n = \\frac{A_n - j B_n}{2}$</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Passi 1–2: isoliamo $n = 0$ e accoppiamo $+n$ con $-n$ (cambio indice $n \\to -n$)',
          text: 'Partiamo dal Teorema 6: $s(t) = \\sum_{n=-\\infty}^{+\\infty} S_n e^{j\\frac{2\\pi n}{T_0}t}$. Spezziamo la somma in tre pezzi: $n &lt; 0$, $n = 0$ (che dà $S_0 e^0 = S_0 \\triangleq a_0$, il <strong>valor medio</strong> su un periodo!), e $n &gt; 0$. Sulla somma negativa $\\sum_{n=-\\infty}^{-1} S_n e^{j\\frac{2\\pi n}{T_0}t}$ facciamo il cambio di indice $n \\to -n$: quando il vecchio $n$ corre da $-\\infty$ a $-1$, il nuovo $n$ corre da $1$ a $+\\infty$, e otteniamo $\\sum_{n=1}^{+\\infty} S_{-n} e^{-j\\frac{2\\pi n}{T_0}t}$! Unificando le due somme su $n \\ge 1$ abbiamo: $s(t) = a_0 + \\sum_{n=1}^{+\\infty} \\big[S_n e^{j\\frac{2\\pi n}{T_0}t} + S_{-n} e^{-j\\frac{2\\pi n}{T_0}t}\\big]$.',
          speak: 'Adesso dimostriamo il Teorema sette, cioè come passare dalla forma esponenziale alla forma trigonometrica con seni e coseni! Passo uno: partiamo dalla serie del Teorema sei e spacchiamola in tre pezzi: gli indici negativi da meno infinito a meno uno, il termine centrale n uguale zero, che fa S con zero uguale a con zero cioè il valor medio del segnale, e gli indici positivi da uno a più infinito. Passo due: sulla somma con gli indici negativi cambiamo nome all’indice sostituendo n con meno n! Così la somma va anche lei da uno a più infinito, con S con pedice meno n per e alla meno j due pi greco n su T con zero t. Mettendo insieme le due somme positive otteniamo a con zero più la somma per n da uno a infinito delle coppie S con n per l’esponenziale col più, più S con meno n per l’esponenziale col meno!',
          formula: {
            tex: 's(t) = a_0 + \\sum_{n=1}^{+\\infty}\\left[S_n\\,e^{j\\frac{2\\pi n}{T_0}t} + S_{-n}\\,e^{-j\\frac{2\\pi n}{T_0}t}\\right], \\qquad a_0 \\triangleq S_0 = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\dd\\tau',
            meaning: 'Ora dobbiamo riscrivere $S_n$ e $S_{-n}$ in funzione di $A_n$ e $B_n$!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 3: espandiamo $S_n$ con Eulero e ricaviamo $S_n = \\frac{A_n - j B_n}{2}$ (attenzione al $/2$!)',
          text: 'Prendiamo la formula integrale di $S_n$ e sostituiamo $e^{-j\\frac{2\\pi n}{T_0}\\tau} = \\cos\\!\\left(\\frac{2\\pi n}{T_0}\\tau\\right) - j\\sin\\!\\left(\\frac{2\\pi n}{T_0}\\tau\\right)$! Per linearità dell’integrale, $S_n$ si spezza in due integrali con fattore $\\frac{1}{T_0}$. Ora definiamo $A_n \\triangleq \\frac{2}{T_0}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\cos\\!\\left(\\frac{2\\pi n}{T_0}\\tau\\right)\\dd\\tau$ e $B_n \\triangleq \\frac{2}{T_0}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\sin\\!\\left(\\frac{2\\pi n}{T_0}\\tau\\right)\\dd\\tau$ (con il fattore <strong>$\\frac{2}{T_0}$</strong>!). Confrontando $\\frac{1}{T_0}$ con $\\frac{2}{T_0}$ è immediato vedere che $\\frac{1}{T_0} = \\frac{1}{2}\\cdot\\frac{2}{T_0}$, quindi: <strong>$S_n = \\frac{A_n - j B_n}{2}$</strong>! (Ricorda il refuso del PDF che dimentica il $/2$!)',
          speak: 'Passo tre: prendiamo la formula integrale di S con n del Teorema sei e sostituiamo l’esponenziale con il meno usando Eulero: coseno meno j seno. Spezzando l’integrale in due, entrambi i pezzi hanno davanti uno su T con zero. Ora definiamo i coefficienti trigonometrici A grande con n e B grande con n mettendo davanti due su T con zero: A con n è due su T con zero per l’integrale di s per il coseno, e B con n è due su T con zero per l’integrale di s per il seno. Siccome in S con n c’era uno su T con zero anziché due su T con zero, ogni pezzo è esattamente la metà di A con n e di B con n! Quindi S con n è uguale ad A con n meno j B con n, tutto diviso due! Attento al secondo refuso del PDF Blocco Teoremi: lì dimentica il diviso due! All’orale scrivi sempre il diviso due!',
          formula: {
            tex: 'A_n \\triangleq \\frac{2}{T_0}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\cos\\!\\left(\\frac{2\\pi n}{T_0}\\tau\\right)\\dd\\tau, \\quad B_n \\triangleq \\frac{2}{T_0}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\sin\\!\\left(\\frac{2\\pi n}{T_0}\\tau\\right)\\dd\\tau \\;\\Longrightarrow\\; S_n = \\frac{A_n - j B_n}{2}',
            meaning: 'Ora ci serve solo $S_{-n}$: lo ricaviamo subito dalla parità di coseno e seno!'
          }
        }
      ],
      buildSvg: buildStep4
    },
    {
      id: 'teorema7-parte2',
      topic: 'Teorema 7 · Forma Trigonometrica (Passi 4–6)',
      title: '🎯 Teorema 7 (Parte 2): Parità di $A_n, B_n$, Trucco $-j = \\frac{1}{j}$ e Chiusura!',
      analogy: 'Cambiare n in -n lascia uguale il coseno (A₋ₙ = Aₙ) e ribalta il seno (B₋ₙ = -Bₙ): raccogliendo Aₙ e Bₙ escono subito coseno e seno per Eulero!',
      canvasTag: 'SVG Vettoriale · A₋ₙ = Aₙ, B₋ₙ = -Bₙ → -j = 1/j → Forma Trigonometrica ■',
      jumpHref: '#sec-th7',
      jumpLabel: 'Controlla i Passi 4–6 del Teorema 7 negli appunti ↓',
      tip: '<strong>Perché $-j\\frac{e^{j\\theta} - e^{-j\\theta}}{2} = +\\sin\\theta$?</strong> Perché <strong>$-j = +\\frac{1}{j}$</strong>! Quindi $-j\\frac{e^{j\\theta}-e^{-j\\theta}}{2} = \\frac{e^{j\\theta}-e^{-j\\theta}}{2j} = \\sin\\theta$! Niente conti a memoria, è un’identità di una riga!',
      beats: [
        {
          phase: 0,
          label: '1 · Passo 4: calcoliamo $S_{-n}$ tramite $A_{-n} = A_n$ e $B_{-n} = -B_n$',
          text: 'Sostituiamo $-n$ al posto di $n$ nelle definizioni di $A_n$ e $B_n$:<br>• Poiché il coseno è <strong>pari</strong> ($\\cos(-x) = \\cos x$), segue subito <strong>$A_{-n} = A_n$</strong>.<br>• Poiché il seno è <strong>dispari</strong> ($\\sin(-x) = -\\sin x$), il segno meno esce dall’integrale: <strong>$B_{-n} = -B_n$</strong>.<br>Dunque $S_{-n} = \\frac{A_{-n} - j B_{-n}}{2} = \\frac{A_n - j(-B_n)}{2} = \\mathbf{\\frac{A_n + j B_n}{2}}$! (Vale per QUALSIASI segnale $s(t)$, anche complesso!)',
          speak: 'Passo quattro: troviamo S con pedice meno n sostituendo meno n dentro le definizioni di A e B! Siccome il coseno è una funzione pari, il meno dentro al coseno sparisce, quindi A con meno n è uguale ad A con n. Siccome il seno è una funzione dispari, il meno esce fuori dal seno e fuori dall’integrale, quindi B con meno n è uguale a meno B con n. Adesso sostituisci dentro S con meno n: meno j per meno B con n fa più j B con n! Otteniamo S con meno n uguale ad A con n più j B con n, tutto diviso due. Nota quanto è elegante: questo vale per qualunque segnale s di t, anche complesso!',
          formula: {
            tex: 'A_{-n} = A_n, \\qquad B_{-n} = -B_n \\;\\Longrightarrow\\; S_{-n} = \\frac{A_{-n} - j B_{-n}}{2} = \\frac{A_n + j B_n}{2}',
            meaning: 'Ora abbiamo sia $S_n = \\frac{A_n - j B_n}{2}$ sia $S_{-n} = \\frac{A_n + j B_n}{2}$!'
          }
        },
        {
          phase: 1,
          label: '2 · Passi 5–6: raccogliamo $A_n$ e $B_n$, usiamo $-j = \\frac{1}{j}$ e chiudiamo il Teorema 7!',
          text: 'Poniamo per comodità $\\theta = \\frac{2\\pi n}{T_0}t$ e sostituiamo $S_n$ e $S_{-n}$ nella parentesi del Passo 2: $\\frac{A_n - j B_n}{2}e^{j\\theta} + \\frac{A_n + j B_n}{2}e^{-j\\theta}$. Raggruppiamo i termini con $A_n$ e quelli con $B_n$: otteniamo $A_n\\frac{e^{j\\theta} + e^{-j\\theta}}{2} + B_n(-j)\\frac{e^{j\\theta} - e^{-j\\theta}}{2}$. Il primo quoziente è esattamente $\\cos\\theta$! Nel secondo, sostituiamo <strong>$-j = \\frac{1}{j}$</strong>: diventa $\\frac{e^{j\\theta} - e^{-j\\theta}}{2j} = \\sin\\theta$! Così l’intera parentesi è $A_n\\cos\\!\\left(\\frac{2\\pi n}{T_0}t\\right) + B_n\\sin\\!\\left(\\frac{2\\pi n}{T_0}t\\right)$! <strong>Teorema 7 dimostrato!</strong>',
          speak: 'Passi cinque e sei, il gran finale del Teorema sette! Sostituiamo S con n ed S con meno n nella coppia dentro la somma, chiamando theta l’angolo due pi greco n su T con zero t. Raccogliamo insieme i due pezzi che contengono A con n e i due pezzi che contengono B con n! Davanti ad A con n esce esattamente e alla j theta più e alla meno j theta diviso due, che per Eulero è il coseno di theta. Davanti a B con n esce meno j per e alla j theta meno e alla meno j theta diviso due! Adesso usiamo il nostro trucco magico meno j uguale uno su j: quel meno j scende al denominatore diventando due j sotto, che per Eulero è esattamente il seno di theta! Otteniamo così la Serie di Fourier trigonometrica: a con zero più somma per n da uno a infinito di A con n coseno più B con n seno! Teorema sette dimostrato al cento per cento!',
          formula: {
            tex: 's(t) = a_0 + \\sum_{n=1}^{+\\infty}\\left[A_n\\cos\\!\\left(\\frac{2\\pi n}{T_0}t\\right) + B_n\\sin\\!\\left(\\frac{2\\pi n}{T_0}t\\right)\\right] \\quad \\blacksquare',
            meaning: 'E ricordati la conversione rapida: $A_n = S_n + S_{-n}$ e $B_n = j(S_n - S_{-n})$!'
          }
        }
      ],
      buildSvg: buildStep5
    },
    {
      id: 'reali-simmetrie-parseval',
      topic: 'Proprietà d’Esame · Reali, Gibbs & Parseval',
      title: '★ Segnali Reali, Simmetria Hermitiana, Gibbs ($\\approx 9\\%$), Parseval & Generatore',
      analogy: 'Se il segnale è reale, la metà negativa dello spettro è lo specchio coniugato della metà positiva; Parseval conserva la potenza, e se il segnale ha salti resta sempre un cornetto del 9%!',
      canvasTag: 'SVG Vettoriale · Spettro |Sₙ| pari, ∠Sₙ dispari + Parseval & Generatore',
      jumpHref: '#sec-reali',
      jumpLabel: 'Prova subito Gibbs e Parseval nel Lab interattivo ↓',
      tip: '<strong>🚨 Attenzione a 2 trappole d’esame:</strong> (1) In Parseval periodico $P = \\sum |S_n|^2$ <strong>NON c’è $\\frac{1}{T_0}$</strong> davanti alla somma! (2) Nella formula del generatore $S_n = \\frac{1}{T_0}G(n/T_0)$ <strong>C’È $\\frac{1}{T_0}$</strong> (Refuso #3 di Garbo Es. 61 p. 103 che lo dimentica!).',
      beats: [
        {
          phase: 0,
          label: '1 · Segnale reale $s(t) \\in \\R$: Simmetria Hermitiana $S_{-n} = S_n^*$ e scorciatoie Pari/Dispari',
          text: 'Se $s(t)$ è reale, $A_n$ e $B_n$ sono reali, quindi da $S_n = \\frac{A_n - j B_n}{2}$ e $S_{-n} = \\frac{A_n + j B_n}{2}$ segue subito la <strong>Simmetria Hermitiana: $S_{-n} = S_n^*$</strong>! Conseguenze immediate allo scritto: (a) il modulo $|S_n|$ è <strong>pari</strong> ($|S_{-n}| = |S_n|$); (b) la fase $\\angle S_n$ è <strong>dispari</strong> ($\\angle S_{-n} = -\\angle S_n$); (c) se $s(t)$ è reale e <strong>pari</strong> $\\implies B_n = 0$ (solo coseni, $S_n$ reale pari!); (d) se $s(t)$ è reale e <strong>dispari</strong> $\\implies a_0 = 0$ e $A_n = 0$ (solo seni, $S_n$ immaginario puro dispari!).',
          speak: 'Prima di passare agli esercizi, fissiamo quattro super-proprietà chieste continuamente sia allo scritto sia all’orale! Prima proprietà: se il segnale s di t è reale, allora A con n e B con n sono numeri reali, e confrontando S con n ed S con meno n vedi subito che S con meno n è il complesso coniugato di S con n! Questa si chiama Simmetria Hermitiana: il modulo di S con n è sempre pari e la fase è sempre dispari. Inoltre, se il segnale reale è pari, spariscono tutti i seni e restano solo i coseni con S con n reali e pari; se invece è reale e dispari, spariscono il valor medio e tutti i coseni, e restano solo i seni con S con n immaginari puri e dispari. Usare la parità all’esame ti fa dimezzare i conti e ti permette di controllare subito se hai sbagliato segno!',
          formula: {
            tex: 's(t) \\in \\R \\;\\Longrightarrow\\; S_{-n} = S_n^* \\;\\Longleftrightarrow\\; |S_{-n}| = |S_n| \\;\\text{ e }\\; \\angle S_{-n} = -\\angle S_n',
            meaning: 'Pari $\\Rightarrow B_n = 0$ ($S_n \\in \\R$ pari); Dispari $\\Rightarrow a_0 = A_n = 0$ ($S_n \\in j\\R$ dispari)!'
          }
        },
        {
          phase: 1,
          label: '2 · Parseval Periodico, Fenomeno di Gibbs ($\\approx 9\\%$) e Segnale Generatore $S_n = \\frac{1}{T_0}G(n/T_0)$',
          text: '• <strong>Parseval Periodico:</strong> la potenza media $P = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2}|s(t)|^2\\dd t$ è uguale a $\\sum_{n=-\\infty}^{+\\infty} |S_n|^2 = a_0^2 + \\frac{1}{2}\\sum_{n=1}^{+\\infty}(A_n^2 + B_n^2)$ (nota il fattore $\\frac{1}{2}$ davanti a $A_n^2 + B_n^2$, e NESSUN $\\frac{1}{T_0}$ davanti a $\\sum |S_n|^2$!).<br>• <strong>Gibbs &amp; Decadimento:</strong> se $s(t)$ ha discontinuità a salto, $|S_n| \\sim 1/n$ e la serie troncata mostra sempre un cornetto del <strong>$\\approx 9\\%$</strong> del salto; se $s(t)$ è continuo, $|S_n| \\sim 1/n^2$ (o più rapido) e <strong>non c’è Gibbs</strong>!<br>• <strong>Segnale generatore:</strong> se $s(t) = \\sum_{k=-\\infty}^{+\\infty} g(t - k T_0)$ con $G(f) = \\F[g(t)]$, allora $S_n = \\frac{1}{T_0}G\\!\\left(\\frac{n}{T_0}\\right)$ (occhio al Refuso #3 di Garbo Es. 61 che dimentica $\\frac{1}{T_0}$!).',
          speak: 'Seconda proprietà, l’Uguaglianza di Parseval periodica: la potenza media nel tempo è esattamente la somma di tutti i moduli al quadrato di S con n, senza nessun uno su T con zero davanti! In forma trigonometrica diventa a con zero al quadrato più un mezzo somma di A con n quadro più B con n quadro. Terza proprietà, il Fenomeno di Gibbs: se il segnale ha salti netti come l’onda quadra, i coefficienti decadono piano come uno su n, e per quante armoniche sommi resta sempre un picco di sovraelongazione di circa il nove per cento del salto. Se invece il segnale è continuo come il triangolo o il coseno raddrizzato, i coefficienti decadono come uno su n quadro e Gibbs sparisce! Quarta proprietà, il segnale generatore: se s di t è la ripetizione periodica di un impulso g di t, allora S con n è uno su T con zero per la Trasformata di Fourier G grande calcolata in n diviso T con zero. Ricorda sempre quel fattore uno su T con zero, che manca per errore nell’esercizio sessantuno del libro di Garbo!',
          formula: {
            tex: 'P = \\sum_{n=-\\infty}^{+\\infty}|S_n|^2 = a_0^2 + \\frac{1}{2}\\sum_{n=1}^{+\\infty}(A_n^2 + B_n^2), \\qquad S_n = \\frac{1}{T_0}\\,G\\!\\left(\\frac{n}{T_0}\\right)',
            meaning: 'Verifica subito Parseval e Gibbs nel Lab interattivo qui sotto!'
          }
        }
      ],
      buildSvg: buildStep6
    },
    {
      id: 'riepilogo-orale-esercizi',
      topic: 'Riepilogo Finale · Orale + 6 Esercizi',
      title: '🏁 Schema Orale in 30 Secondi (Th. 6–7) + Mappa dei 6 Esercizi d’Esame',
      analogy: 'Due dimostrazioni a prova di bomba per l’orale e 6 archetipi di esercizi che coprono tutto il Capitolo 3 allo scritto!',
      canvasTag: 'SVG Vettoriale · Mappa Finale Modulo 3 (Th. 6 + Th. 7 + 6 Esercizi)',
      jumpHref: '#sec-esercizi',
      jumpLabel: 'Vai ai 6 Esercizi Veri d’Esame + Spunta Progresso ↓',
      tip: '<strong>Appena finisci gli esercizi, spunta i Teoremi 6 e 7 in fondo alla pagina:</strong> la barra nella Home salirà a <strong>7 / 30 teoremi pronti</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · I due schemi mentali da 30 secondi + la checklist dei 6 esercizi d’esame',
          text: '<strong>1) Teorema 6 (Esponenziale):</strong> ritaglio $s_{T_0}(t) = s(t)\\Pi(t/T_0) \\in S_{T_0}$ → dimostro $\\inner{u_n}{u_k} = \\delta_{nk}$ → sviluppo $s_{T_0} = \\sum \\alpha_n u_n$ → ripeto $s(t) = \\sum_m s_{T_0}(t - mT_0)$ → uso <strong>$e^{-j2\\pi nm} = 1$</strong> e $\\sum_m \\Pi = 1$ q.o. → pongo $S_n = \\frac{\\alpha_n}{\\sqrt{T_0}}$.<br><strong>2) Teorema 7 (Trigonometrica):</strong> isolo $a_0 = S_0$ → ribalto $n \\to -n$ → Eulero su $S_n \\implies S_n = \\frac{A_n - jB_n}{2}$ → parità $A_{-n} = A_n, B_{-n} = -B_n \\implies S_{-n} = \\frac{A_n + jB_n}{2}$ → raggruppo e uso <strong>$-j = \\frac{1}{j}$</strong>!<br><strong>3) 6 Esercizi pronti qui sotto:</strong> Eulero zero-integrali (Es. 1), Treno rettangoli $\\sinc$ (Es. 2), Onda bipolare &amp; semifase (Es. 3), Coseno raddrizzato con $T_0 = 2T$ (Es. 4), Parseval $-30\\text{ dB}$ con $N \\approx 405$ (Es. 5), Segnale "casa" col Generatore (Es. 6)!',
          speak: 'Chiudiamo il Modulo tre con il ripasso lampo da trenta secondi! Teorema sei, forma esponenziale: ritagli un solo vagone s T con zero con la finestra rettangolare, verifichi che gli esponenziali u con n sono ortonormali, sviluppi il vagone con la proiezione, ricostruisci il treno sommando le repliche traslate, sfrutti e alla meno j due pi greco n m uguale a uno e la somma dei mattoni uguale a uno quasi ovunque, e definisci S con n uguale alfa con n diviso radice di T con zero. Teorema sette, forma trigonometrica: isoli il valor medio a con zero, ribalti la somma negativa con n in meno n, espandi S con n con Eulero ricavando S con n uguale A con n meno j B con n diviso due, usi la parità di coseno e seno per ottenere S con meno n uguale A con n più j B con n diviso due, raggruppi e usi meno j uguale uno su j per chiudere! Adesso gioca un minuto col laboratorio di Gibbs, svolgi i sei esercizi veri d’esame qui sotto, spunta i Teoremi sei e sette e sei pronto per la Trasformata di Fourier nel Modulo quattro!',
          formula: {
            tex: 's(t) = \\sum_{n=-\\infty}^{+\\infty} S_n e^{j\\frac{2\\pi n}{T_0}t} = a_0 + \\sum_{n=1}^{+\\infty}\\left[A_n\\cos\\!\\left(\\frac{2\\pi n}{T_0}t\\right) + B_n\\sin\\!\\left(\\frac{2\\pi n}{T_0}t\\right)\\right]',
            meaning: 'Modulo 3 completato! Ora prova il Lab interattivo e i 6 esercizi d’esame!'
          }
        }
      ],
      buildSvg: buildStep7
    }
  ];

  /* ------------------------------------------------------------------------
     2. 8 SCENE VETTORIALI SVG + TIMELINE GSAP SINCRONIZZATE AI BEAT MP3
     ------------------------------------------------------------------------ */
  function bt(timing, idx, frac = 0) {
    const b = (timing && timing.beats && timing.beats[idx]) || { start: idx * 8, dur: 8 };
    return b.start + b.dur * frac;
  }

  // Step 0: Ricetta Musicale — Onda Quadra costruita armonica per armonica + 4 mattoncini
  function buildStep0(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Ricetta Musicale: Onda Quadra = 1ª + 3ª + 5ª armonica + 4 Mattoncini', C.cyan);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const axes = S.addAxes(root, 34, 58, 606, 250, 320, 158, 't', 's(t)');
    const tx = (u) => 42 + u * 552;
    const ty = (y) => 158 - y * 68;

    const sqTarget = S.el('path', {
      d: S.curvePath((u) => (Math.sin(2 * Math.PI * 2 * u) >= 0 ? 1 : -1), 0, 1, 220, tx, ty, 1.0),
      fill: 'none', stroke: 'rgba(148,163,184,0.55)', 'stroke-width': 1.8, 'stroke-dasharray': '5 4', opacity: 0
    }, root);

    const h1 = S.el('path', {
      d: S.curvePath((u) => (4 / Math.PI) * Math.sin(2 * Math.PI * 2 * u), 0, 1, 200, tx, ty),
      fill: 'none', stroke: C.amber, 'stroke-width': 2.0, opacity: 0.72
    }, root);
    const h3 = S.el('path', {
      d: S.curvePath((u) => (4 / (3 * Math.PI)) * Math.sin(2 * Math.PI * 6 * u), 0, 1, 200, tx, ty),
      fill: 'none', stroke: C.violet, 'stroke-width': 1.7, opacity: 0.65
    }, root);
    const sum5 = S.el('path', {
      d: S.curvePath((u) => {
        let y = 0;
        for (const n of [1, 3, 5, 7]) y += (4 / (n * Math.PI)) * Math.sin(2 * Math.PI * 2 * n * u);
        return y;
      }, 0, 1, 240, tx, ty),
      fill: 'none', stroke: C.cyan, 'stroke-width': 3.0, filter: 'url(#vlGlow)'
    }, root);

    // 3 Card mattoncini in basso (Beat 1)
    const m1 = S.addCard(root, 24, 274, 188, 82, { tag: '1 · FORBICE', line1: 'Π(t / T₀)', line2: '1 su (-T₀/2, T₀/2)', color: C.emerald });
    const m2 = S.addCard(root, 226, 274, 188, 82, { tag: '2–3 · EULERO', line1: 'e^(jθ) = cos θ + j sin θ', line2: 'cos = ½(e^+ + e^-)', color: C.cyan, size1: 11.2 });
    const m3 = S.addCard(root, 428, 274, 188, 82, { tag: '4 · TRUCCO CHIAVE', line1: '-j  =  1 / j', line2: 'chiude il Teorema 7!', color: C.amber });

    S.animReveal(tl, axes.g, bt(timing, 0, 0.06), 0.55);
    tl.to(sqTarget, { opacity: 1, duration: 0.7 }, bt(timing, 0, 0.16));
    S.animDraw(tl, h1, 1.3, bt(timing, 0, 0.30));
    S.animDraw(tl, h3, 1.2, bt(timing, 0, 0.48));
    S.animDraw(tl, sum5, 1.6, bt(timing, 0, 0.66));

    S.animPop(tl, m1.g, bt(timing, 1, 0.08), 0.55);
    S.animPop(tl, m2.g, bt(timing, 1, 0.36), 0.55);
    S.animPop(tl, m3.g, bt(timing, 1, 0.68), 0.55);

    return tl;
  }

  // Step 1: Treno infinito vs Vagone singolo s_T0(t) + Base {u_n(t)}
  function buildStep1(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Treno infinito (E = ∞) → Ritagliamo 1 vagone s_T₀(t) ∈ S_T₀ + Base {uₙ(t)}', C.emerald);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const axes = S.addAxes(root, 34, 64, 606, 224, 320, 200, 't', 's(t)');
    const tx = (t) => 46 + ((t + 2.5) / 5) * 548;
    const ty = (y) => 200 - y * 92;
    const wagonFn = (u) => 0.24 + 0.76 * Math.cos(Math.PI * u) * Math.cos(Math.PI * u);

    const outerPaths = [];
    for (const m of [-2, -1, 1, 2]) {
      outerPaths.push(S.el('path', {
        d: S.curvePath((u) => wagonFn(u - m), m - 0.5, m + 0.5, 44, tx, ty),
        fill: 'none', stroke: 'rgba(148,163,184,0.38)', 'stroke-width': 2
      }, root));
    }
    const centerWagon = S.el('path', {
      d: S.curvePath(wagonFn, -0.5, 0.5, 60, tx, ty),
      fill: 'none', stroke: C.cyan, 'stroke-width': 3.4, filter: 'url(#vlGlow)'
    }, root);

    // Finestra forbice Π(t/T0)
    const xL = tx(-0.5), xR = tx(0.5);
    const winG = S.el('g', {}, root);
    S.el('rect', { x: xL, y: 88, width: xR - xL, height: 112, rx: 4, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 2.2 }, winG);
    S.addText(winG, W / 2, 74, 'Π(t/T₀) · Vagone s_T₀(t)', { fill: C.emerald, size: 11.5, mono: true });
    S.addText(winG, xL, 218, '-T₀/2', { fill: C.muted, size: 10.5, mono: true });
    S.addText(winG, xR, 218, '+T₀/2', { fill: C.muted, size: 10.5, mono: true });

    // Beat 1: Card verifica ortonormalità + Refuso #1
    const baseCard = S.addCard(root, 28, 250, 584, 108, {
      tag: 'BASE ORTONORMALE DI S_T₀ (🚨 REFUSO PDF #1: NON È TUTTO L²!)',
      line1: 'uₙ(t) = (1/√T₀) e^(j 2πnt/T₀) Π(t/T₀)   ⇒   ⟨uₙ, uₖ⟩ = δₙₖ',
      line2: 'n = k ⇒ (1/T₀)·T₀ = 1   |   n ≠ k ⇒ sin(π(n-k)) / (π(n-k)) = 0 ✓',
      color: C.emerald,
      size1: 12.2,
      mono2: true,
      line2Color: C.amber
    });

    S.animReveal(tl, axes.g, bt(timing, 0, 0.05), 0.5);
    outerPaths.forEach((p, idx) => S.animDraw(tl, p, 0.7, bt(timing, 0, 0.14 + idx * 0.05)));
    S.animDraw(tl, centerWagon, 1.0, bt(timing, 0, 0.35));
    S.animPop(tl, winG, bt(timing, 0, 0.56), 0.65);
    S.animPop(tl, baseCard.g, bt(timing, 1, 0.10), 0.7);

    return tl;
  }

  // Step 2: Teorema 6 (Passi 1-3)
  function buildStep2(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 6 (Passi 1–3): Sviluppo su 1 periodo + Treno infinito', C.cyan);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const c1 = S.addCard(root, 28, 60, 584, 76, {
      tag: 'PASSO 1 · PROIEZIONE DEL SINGOLO VAGONE s_T₀(t) IN S_T₀',
      line1: 's_T₀(t)  =  Σ_{n=-∞}^{+∞} αₙ uₙ(t)',
      line2: 'Uguaglianza in media quadratica perché {uₙ(t)} è base ortonormale completa!',
      color: C.cyan,
      size1: 13
    });
    const a1 = S.addFlowConnector(root, W / 2, 140, 164, 'amber');

    const c2 = S.addCard(root, 28, 168, 584, 76, {
      tag: 'PASSO 2 · COORDINATE αₙ (CONIUGATO uₙ* ⇒ SEGNO MENO!)',
      line1: 'αₙ = ⟨s_T₀, uₙ⟩ = (1/√T₀) ∫_{-T₀/2}^{T₀/2} s(τ) e^(-j 2πnτ/T₀) dτ',
      color: C.amber,
      size1: 12.2
    });
    const a2 = S.addFlowConnector(root, W / 2, 248, 272, 'emerald');

    const c3 = S.addCard(root, 28, 276, 584, 80, {
      tag: 'PASSO 3 · RICOSTRUZIONE TRENO INFINITO s(t) = Σ_m s_T₀(t - mT₀)',
      line1: 's(t) = Σ_m Σ_n (αₙ/√T₀) e^(j 2πn(t - mT₀)/T₀) Π((t - mT₀)/T₀)',
      line2: 'Sostituito semplicemente (t - mT₀) al posto di t dentro uₙ(t)!',
      color: C.emerald,
      size1: 11.6
    });

    S.animReveal(tl, c1.g, bt(timing, 0, 0.06), 0.6);
    S.animDraw(tl, a1, 0.4, bt(timing, 0, 0.40));
    S.animReveal(tl, c2.g, bt(timing, 0, 0.48), 0.65);
    S.animDraw(tl, a2, 0.4, bt(timing, 1, 0.04));
    S.animPop(tl, c3.g, bt(timing, 1, 0.16), 0.7);

    return tl;
  }

  // Step 3: Teorema 6 (Passi 4-6) — Mattoni Π = 1 q.o. + e^(-j2πnm) = 1
  function buildStep3(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 6 (Passi 4–6): e^(-j2πnm) = 1 + Σ Π = 1 q.o. ⇒ Sₙ = αₙ/√T₀ ■', C.emerald);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    // Tappeto di 5 mattoni Π((t - mT0)/T0)
    const baseY = 178, bh = 62, padL = 40, brickW = (W - 80) / 5;
    S.el('line', { x1: 28, y1: baseY, x2: W - 28, y2: baseY, stroke: C.axis, 'stroke-width': 1.5 }, root);
    const brickLabel = S.addText(root, W / 2, 96, 'Σ_{m=-∞}^{+∞} Π((t - mT₀)/T₀)  =  1  quasi ovunque su tutto ℝ!', { fill: C.emerald, size: 12, mono: true });

    const bricks = [];
    for (let i = 0; i < 5; i++) {
      const m = i - 2;
      const g = S.el('g', {}, root);
      const bx = padL + i * brickW;
      S.el('rect', {
        x: bx + 1.5, y: baseY - bh, width: brickW - 3, height: bh, rx: 4,
        fill: m === 0 ? C.emeraldSoft : C.cyanSoft,
        stroke: m === 0 ? C.emerald : C.cyan, 'stroke-width': 2
      }, g);
      S.addText(g, bx + brickW / 2, baseY - bh / 2, `m = ${m}`, { fill: C.bright, size: 11.5, mono: true });
      bricks.push(g);
    }

    const leftBox = S.addCard(root, 26, 212, 282, 140, {
      tag: 'PASSO 4 · ESPONENZIALE',
      line1: 'e^(-j 2π n m)  =  1',
      line2: 'n, m ∈ ℤ ⇒ giro intero sul cerchio!',
      color: C.amber,
      size1: 14
    });
    const rightBox = S.addCard(root, 322, 212, 292, 140, {
      tag: 'PASSO 6 · TEOREMA 6 COMPLETO ■',
      line1: 'Sₙ = αₙ/√T₀ = (1/T₀)∫ s(τ)e^(-j…)dτ',
      line2: 's(t) = Σ_{n=-∞}^{+∞} Sₙ e^(+j 2πnt/T₀)',
      color: C.emerald,
      size1: 11.3,
      mono2: true,
      line2Color: C.cyan
    });

    S.animPop(tl, leftBox.g, bt(timing, 0, 0.08), 0.65);
    S.animReveal(tl, brickLabel, bt(timing, 0, 0.50), 0.5);
    tl.fromTo(bricks, { opacity: 0, y: -22 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.14, ease: 'power2.out' }, bt(timing, 0, 0.54));
    S.animPop(tl, rightBox.g, bt(timing, 1, 0.12), 0.7);

    return tl;
  }

  // Step 4: Teorema 7 (Passi 1-3)
  function buildStep4(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 7 (Passi 1–3): Isola a₀ → n → -n → Sₙ = (Aₙ - jBₙ) / 2!', C.amber);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const c1 = S.addCard(root, 28, 60, 584, 74, {
      tag: 'PASSO 1 · ISOLA n = 0 (VALOR MEDIO a₀ = S₀)',
      line1: 's(t) = a₀ + Σ_{n=-∞}^{-1} Sₙ e^(jθ) + Σ_{n=1}^{+∞} Sₙ e^(jθ)',
      color: C.cyan,
      size1: 12.2
    });
    const a1 = S.addFlowConnector(root, W / 2, 138, 162, 'violet');

    const c2 = S.addCard(root, 28, 166, 584, 74, {
      tag: 'PASSO 2 · CAMBIO INDICE n → -n E ACCOPPIAMENTO (+n con -n)',
      line1: 's(t) = a₀ + Σ_{n=1}^{+∞} [ Sₙ e^(+j 2πnt/T₀) + S₋ₙ e^(-j 2πnt/T₀) ]',
      color: C.violet,
      size1: 12
    });
    const a2 = S.addFlowConnector(root, W / 2, 244, 268, 'amber');

    const c3 = S.addCard(root, 28, 272, 584, 86, {
      tag: 'PASSO 3 · EULERO SU Sₙ (🚨 REFUSO PDF #2: MAI SCORDARE IL / 2!)',
      line1: 'Aₙ, Bₙ hanno (2/T₀)   ⇒   Sₙ  =  (Aₙ - j Bₙ) / 2   ✓',
      line2: 'Blocco Teoremi p. 1 scriveva Sₙ = Aₙ - jBₙ dimenticando il / 2!',
      color: C.amber,
      size1: 13.2,
      line2Color: C.coral
    });

    S.animReveal(tl, c1.g, bt(timing, 0, 0.08), 0.6);
    S.animDraw(tl, a1, 0.4, bt(timing, 0, 0.44));
    S.animReveal(tl, c2.g, bt(timing, 0, 0.54), 0.65);
    S.animDraw(tl, a2, 0.4, bt(timing, 1, 0.04));
    S.animPop(tl, c3.g, bt(timing, 1, 0.16), 0.7);

    return tl;
  }

  // Step 5: Teorema 7 (Passi 4-6)
  function buildStep5(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 7 (Passi 4–6): Parità + Trucco (-j = 1/j) ⇒ Forma Trigonometrica ■', C.emerald);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const c1 = S.addCard(root, 28, 60, 584, 76, {
      tag: 'PASSO 4 · PARITÀ DI COSENO E SENO',
      line1: 'A₋ₙ = Aₙ   e   B₋ₙ = -Bₙ   ⇒   S₋ₙ = (Aₙ + j Bₙ) / 2',
      line2: 'Vale per qualunque segnale s(t), anche complesso!',
      color: C.violet,
      size1: 12.6
    });
    const a1 = S.addFlowConnector(root, W / 2, 140, 164, 'amber');

    const c2 = S.addCard(root, 28, 168, 584, 78, {
      tag: 'PASSI 5–6 · RAGGRUPPO Aₙ, Bₙ E USO IL TRUCCO MAGICO  -j = 1/j !',
      line1: 'Aₙ (e^jθ + e^-jθ)/2  +  Bₙ (-j)(e^jθ - e^-jθ)/2  =  Aₙ cos θ + Bₙ sin θ',
      line2: 'Perché (-j)/2 = 1/(2j) → nasce esattamente il seno di Eulero!',
      color: C.amber,
      size1: 11.4
    });
    const a2 = S.addFlowConnector(root, W / 2, 250, 274, 'emerald');

    const c3 = S.addCard(root, 28, 278, 584, 80, {
      tag: 'TEOREMA 7 · SERIE DI FOURIER TRIGONOMETRICA ■',
      line1: 's(t) = a₀ + Σ_{n=1}^{+∞} [ Aₙ cos(2πnt/T₀) + Bₙ sin(2πnt/T₀) ]',
      line2: 'Conversione lampo:  Aₙ = Sₙ + S₋ₙ   |   Bₙ = j(Sₙ - S₋ₙ)',
      color: C.emerald,
      size1: 12.4,
      mono2: true,
      line2Color: C.cyan
    });

    S.animReveal(tl, c1.g, bt(timing, 0, 0.08), 0.65);
    S.animDraw(tl, a1, 0.4, bt(timing, 1, 0.04));
    S.animReveal(tl, c2.g, bt(timing, 1, 0.14), 0.7);
    S.animDraw(tl, a2, 0.4, bt(timing, 1, 0.56));
    S.animPop(tl, c3.g, bt(timing, 1, 0.68), 0.7);

    return tl;
  }

  // Step 6: Simmetria Hermitiana (Spettro |S_n| pari & ∠S_n dispari) + Parseval & Generatore
  function buildStep6(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Segnale Reale ⇒ S₋ₙ = Sₙ*  |  Parseval P = Σ|Sₙ|²  |  Sₙ = (1/T₀)G(n/T₀)', C.cyan);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    // Pannello sinistro: |S_n| PARI
    const lPanel = S.el('g', {}, root);
    S.el('rect', { x: 24, y: 54, width: 288, height: 196, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#334155', 'stroke-width': 1.4 }, lPanel);
    S.addText(lPanel, 168, 76, 'Ampiezza |Sₙ| → PARI (|S₋ₙ| = |Sₙ|)', { fill: C.emerald, size: 11.5, weight: 800 });
    S.el('line', { x1: 42, y1: 214, x2: 294, y2: 214, stroke: C.axis, 'stroke-width': 1.4 }, lPanel);

    const amps = [0.24, 0.45, 0.80, 1.0, 0.80, 0.45, 0.24];
    const ampStems = [];
    for (let i = 0; i < 7; i++) {
      const n = i - 3;
      const cx = 56 + (i / 6) * 224;
      const st = S.addStem(lPanel, cx, 214, 214 - amps[i] * 102, n === 0 ? C.amber : C.emerald, n);
      ampStems.push(st.g);
    }

    // Pannello destro: Fase ∠S_n DISPARI
    const rPanel = S.el('g', {}, root);
    S.el('rect', { x: 328, y: 54, width: 288, height: 196, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#334155', 'stroke-width': 1.4 }, rPanel);
    S.addText(rPanel, 472, 76, 'Fase ∠Sₙ → DISPARI (∠S₋ₙ = -∠Sₙ)', { fill: C.violet, size: 11.5, weight: 800 });
    S.el('line', { x1: 346, y1: 158, x2: 598, y2: 158, stroke: C.axis, 'stroke-width': 1.4 }, rPanel);

    const phs = [0.85, 0.55, 0.28, 0, -0.28, -0.55, -0.85];
    const phStems = [];
    for (let i = 0; i < 7; i++) {
      const n = i - 3;
      const cx = 360 + (i / 6) * 224;
      const st = S.addStem(rPanel, cx, 158, 158 - phs[i] * 58, C.violet, '');
      S.addText(rPanel, cx, 232, String(n), { fill: C.muted, size: 10.5, mono: true });
      phStems.push(st.g);
    }

    // Beat 1: Card Parseval + Gibbs + Generatore
    const foot = S.addCard(root, 24, 268, 592, 90, {
      tag: 'PARSEVAL PERIODICO · GIBBS (≈ 9%) · SEGNALE GENERATORE',
      line1: 'P = Σ |Sₙ|² = a₀² + ½ Σ (Aₙ² + Bₙ²)     |     Sₙ = (1/T₀) G(n / T₀)',
      line2: '🚨 NESSUN 1/T₀ in Parseval!   |   SÌ 1/T₀ nel Generatore (Refuso #3 Garbo Es. 61!)',
      color: C.amber,
      size1: 12,
      line2Color: C.coral
    });

    S.animReveal(tl, [lPanel, rPanel], bt(timing, 0, 0.05), 0.5);
    tl.fromTo(ampStems, { scaleY: 0, transformOrigin: 'center 214px' }, { scaleY: 1, duration: 0.55, stagger: 0.08, ease: 'back.out(1.2)' }, bt(timing, 0, 0.16));
    tl.fromTo(phStems, { scaleY: 0, transformOrigin: 'center 158px' }, { scaleY: 1, duration: 0.55, stagger: 0.08, ease: 'back.out(1.2)' }, bt(timing, 0, 0.42));
    S.animPop(tl, foot.g, bt(timing, 1, 0.10), 0.7);

    return tl;
  }

  // Step 7: Mappa Finale Modulo 3
  function buildStep7(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Mappa Finale Modulo 3 · Teoremi 6 & 7 + 6 Esercizi Ufficiali', C.cyan);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const a12 = S.addArrow(root, 206, 178, 232, 178, 'amber', { width: 2.6 });
    const a23 = S.addArrow(root, 408, 178, 434, 178, 'amber', { width: 2.6 });

    const n1 = S.addCard(root, 24, 108, 180, 140, {
      tag: 'TEOREMA 6 · EXP.',
      line1: 's_T₀ → e^(-j2πnm)=1',
      line2: 'Sₙ = αₙ / √T₀',
      color: C.cyan
    });
    const n2 = S.addCard(root, 232, 108, 176, 140, {
      tag: 'TEOREMA 7 · TRIG.',
      line1: 'Sₙ = (Aₙ - jBₙ)/2',
      line2: '-j = 1/j ⇒ cos, sin',
      color: C.emerald
    });
    const n3 = S.addCard(root, 436, 108, 180, 140, {
      tag: '6 ESERCIZI ESAME',
      line1: 'sinc · Gibbs · dB',
      line2: 'Sₙ = (1/T₀)G(n/T₀)',
      color: C.amber
    });

    const foot = S.addCard(root, 54, 282, 532, 66, {
      tag: 'PROSSIMO TRAGUARDO',
      line1: 'Prova il Lab Gibbs, svolgi i 6 esercizi e spunta Th. 6–7 (7 / 30 pronti!)',
      color: C.violet,
      size1: 11.4
    });

    S.animPop(tl, n1.g, bt(timing, 0, 0.05), 0.6);
    S.animDraw(tl, a12.line, 0.4, bt(timing, 0, 0.25));
    S.animPop(tl, n2.g, bt(timing, 0, 0.30), 0.6);
    S.animDraw(tl, a23.line, 0.4, bt(timing, 0, 0.54));
    S.animPop(tl, n3.g, bt(timing, 0, 0.60), 0.6);
    S.animReveal(tl, foot.g, bt(timing, 0, 0.80), 0.6);

    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
