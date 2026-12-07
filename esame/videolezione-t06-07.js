/* ==========================================================================
   VIDEOLEZIONE CINEMA 16:9 — MODULO 3 (Teoremi 6 & 7: Serie di Fourier)
   Spiegato da zero assoluto · Formato 1 Formula per Volta · 8 Capitoli · 22 Slide
   Voce calda e posata da professore (it-IT-DiegoNeural MP3) + SVG GSAP
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    /* ======================================================================
       CAPITOLO 1: FOURIER DA ZERO & I 4 MATTONCINI (3 SLIDE)
       ====================================================================== */
    {
      id: 'fourier-da-zero',
      shortTitle: 'Fourier da Zero',
      topic: 'Introduzione da Zero',
      title: 'La ricetta musicale e i 4 mattoncini di Fourier',
      beats: [
        {
          eyebrow: 'DA ZERO ASSOLUTO · LA RICETTA MUSICALE',
          headline: 'Un segnale periodico si scompone in sinusoidi pure di frequenze $n f_0$',
          theme: 'cyan',
          tex: 's(t + T_0) = s(t) \\quad \\forall\\,t \\in \\R, \\qquad f_0 = \\frac{1}{T_0}, \\qquad f_n = n f_0 = \\frac{n}{T_0}',
          takeaway: '💡 Anche un’onda quadra piena di spigoli nasce sommando 1ª, 3ª, 5ª armonica… ciascuna col proprio peso!',
          subtitle: 'Un segnale periodico di periodo T₀ ha frequenza fondamentale f₀ = 1/T₀ e si ricostruisce con i suoi multipli n f₀.',
          speak: 'Benvenuto nel Modulo tre, dedicato alla Serie di Fourier e ai Teoremi sei e sette. Partiamo davvero da zero. Un segnale periodico s di t di periodo T con zero ripete identica la stessa forma all’infinito. Il numero di cicli al secondo è la frequenza fondamentale f con zero, pari a uno diviso T con zero. Osserva il grafico qui sopra: l’idea geniale di Fourier è che anche un’onda quadra piena di spigoli si può fabbricare sommando tante sinusoidi pure di frequenze multiple n volte f con zero, chiamate armoniche.',
          buildSvg: svgSquareRecipe
        },
        {
          eyebrow: 'MATTONCINI 1 E 2 · FINESTRA Π E FORMULE DI EULERO',
          headline: 'La forbice $\\Pi(t/T_0)$ e le formule di Eulero per coseno e seno',
          theme: 'violet',
          tex: 'e^{j\\theta} = \\cos\\theta + j\\sin\\theta, \\qquad \\cos\\theta = \\frac{e^{j\\theta}+e^{-j\\theta}}{2}, \\qquad \\sin\\theta = \\frac{e^{j\\theta}-e^{-j\\theta}}{2j}',
          takeaway: '💡 E ricorda la finestra rettangolare $\\Pi(t/T_0)$: vale $1$ dentro $(-T_0/2, T_0/2)$ e $0$ fuori!',
          subtitle: 'Con la finestra Π(t/T₀) ritagliamo un periodo; con Eulero trasformiamo facilmente esponenziali in coseni e seni.',
          speak: 'Prima dei due teoremi teniamo pronti due strumenti elementari. Il primo è la finestra rettangolare pi greco di t diviso T con zero, che vale uno dentro l’intervallo da meno T con zero mezzi a più T con zero mezzi e zero altrove: sarà la nostra forbice per ritagliare un solo periodo. Il secondo strumento sono le formule di Eulero qui al centro, che collegano l’esponenziale complesso al coseno e al seno.'
        },
        {
          eyebrow: 'MATTONCINO 3 · IL TRUCCO CHE CHIUDE IL TEOREMA 7',
          headline: 'Ricorda questa piccola identità sui numeri complessi: $-j = \\frac{1}{j}$',
          theme: 'amber',
          tex: '\\frac{1}{j} = \\frac{1\\cdot j}{j\\cdot j} = \\frac{j}{-1} = -j \\quad\\Longrightarrow\\quad -j\\,\\frac{e^{j\\theta} - e^{-j\\theta}}{2} = \\frac{e^{j\\theta} - e^{-j\\theta}}{2j} = \\sin\\theta',
          takeaway: '💡 Nel Teorema 7 questo passaggio di una riga fa spuntare subito $+\\sin\\theta$ senza imparare nulla a memoria!',
          subtitle: 'Moltiplicando sopra e sotto 1/j per j si ottiene −j: questa identità chiude in una riga il Teorema 7.',
          speak: 'Infine, teniamo bene a mente questa semplice identità algebrica: uno diviso j è uguale a meno j, perché moltiplicando numeratore e denominatore per j si ottiene j diviso j al quadrato, cioè j diviso meno uno. Nel Teorema sette vedremo che sostituire meno j con uno su j farà comparire immediatamente il seno di Eulero.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 2: IL VAGONE SINGOLO & LA BASE {uₙ(t)} (3 SLIDE)
       ====================================================================== */
    {
      id: 'base-ortonormale-un',
      shortTitle: 'Vagone & Base {uₙ}',
      topic: 'Ponte dal Modulo 2',
      title: 'Il segnale troncato s_T₀(t) e la base ortonormale {uₙ(t)}',
      beats: [
        {
          eyebrow: 'IL PONTE DAL MODULO 2 · TRUCCO DEL VAGONE SINGOLO',
          headline: 'Un segnale periodico ha energia infinita ($\\notin \\Ltwo$): ritagliamo UN solo periodo!',
          theme: 'emerald',
          tex: 's_{T_0}(t) \\triangleq s(t)\\,\\Pi\\!\\left(\\frac{t}{T_0}\\right) \\in S_{T_0} \\subset \\Ltwo',
          takeaway: '💡 🚨 <strong>Refuso #1 del PDF (Blocco Teoremi, p. 1):</strong> la base $\\{u_n(t)\\}$ è base del sottospazio <strong>$S_{T_0}$</strong>, NON di tutto $\\Ltwo$!',
          subtitle: 'Ritagliando un solo vagone s_T₀(t) con Π(t/T₀) otteniamo un segnale di energia finita nel sottospazio S_T₀.',
          speak: 'Ecco il ponte logico con il Modulo due. Un segnale periodico non nullo dura all’infinito, quindi ha energia infinita e non appartiene ad L due. Guardiamo il disegno qui sopra: usiamo la forbice rettangolare pi greco di t diviso T con zero per staccare un solo vagone centrato nell’origine, che chiamiamo s con pedice T con zero di t. Questo singolo periodo ha energia finita e vive nel sottospazio S grande T con zero. Attenzione al primo refuso del PDF Blocco Teoremi: lavoriamo nel sottospazio S grande T con zero, e non in tutto L due.',
          buildSvg: svgWagonCut
        },
        {
          eyebrow: 'I MATTONCINI ORTONORMALI IN S_T₀',
          headline: 'Definiamo la famiglia di esponenziali complessi troncati $\\{u_n(t)\\}_{n\\in\\Z}$',
          theme: 'cyan',
          tex: 'u_n(t) \\triangleq \\frac{1}{\\sqrt{T_0}}\\,e^{j\\frac{2\\pi n}{T_0}t}\\,\\Pi\\!\\left(\\frac{t}{T_0}\\right) \\qquad (n \\in \\Z)',
          takeaway: '💡 Il fattore <strong>$\\frac{1}{\\sqrt{T_0}}$</strong> davanti serve esattamente a normalizzare l’energia $\\|u_n\\|^2 = 1$!',
          subtitle: 'Ogni versore uₙ(t) è un esponenziale complesso di frequenza n/T₀, ristretto a (−T₀/2, T₀/2) e normalizzato con 1/√T₀.',
          speak: 'Dentro il sottospazio S grande T con zero introduciamo la famiglia di funzioni u con n di t, definita come uno su radice di T con zero, moltiplicato per l’esponenziale complesso e alla j due pi greco n su T con zero t, moltiplicato per la finestra rettangolare. Il fattore uno su radice di T con zero serve proprio affinché ogni funzione abbia energia esattamente uguale a uno.'
        },
        {
          eyebrow: 'VERIFICA DI ORTONORMALITÀ (DA FARE ALL’ORALE!)',
          headline: 'Dimostriamo che $\\inner{u_n}{u_k} = \\delta_{nk}$ (1 se $n=k$, 0 se $n\\neq k$)',
          theme: 'emerald',
          tex: '\\inner{u_n}{u_k} = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} e^{j\\frac{2\\pi(n-k)}{T_0}t}\\dd t = \\begin{cases} 1 & \\text{se } n = k \\\\[4pt] \\dfrac{\\sin(\\pi(n-k))}{\\pi(n-k)} = 0 & \\text{se } n \\neq k \\end{cases} = \\delta_{nk}',
          takeaway: '💡 $\\frac{1}{\\sqrt{T_0}}\\cdot\\frac{1}{\\sqrt{T_0}} = \\frac{1}{T_0}$, e per $n \\neq k$ il seno di un multiplo intero di $\\pi$ vale sempre $0$!',
          subtitle: 'Per n = k l’integranda vale 1 dando T₀/T₀ = 1; per n ≠ k l’integrale produce sin(π(n−k)) = 0.',
          speak: 'Verifichiamo l’ortonormalità in due righe. Facendo il prodotto scalare tra u con n ed u con k, le due radici si fondono in uno su T con zero, la finestra taglia gli estremi tra meno T con zero mezzi e più T con zero mezzi, e il coniugato cambia il segno all’esponente di k. Se n è uguale a k, l’esponente è zero, quindi l’integrale vale T con zero che diviso T con zero dà uno. Se n è diverso da k, integrando esce il seno di pi greco per l’intero n meno k, che vale sempre zero. Il sistema è dunque ortonormale e completo in S grande T con zero.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 3: TEOREMA 6 — PASSI 1, 2, 3 (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema6-parte1',
      shortTitle: 'Th. 6 (Passi 1–3)',
      topic: 'Teorema 6 · Forma Esponenziale',
      title: 'Sviluppo del singolo periodo s_T₀(t) e ripetizione periodica',
      beats: [
        {
          eyebrow: 'TEOREMA 6 · PASSO 1 (DAL MODULO 2!)',
          headline: 'Sviluppiamo il singolo periodo $s_{T_0}(t)$ nella base ortonormale $\\{u_n(t)\\}$',
          theme: 'cyan',
          tex: 's_{T_0}(t) = \\sum_{n=-\\infty}^{+\\infty} \\alpha_n\\,u_n(t) \\qquad \\text{in } S_{T_0} \\text{ (media quadratica)}',
          takeaway: '💡 Applicazione diretta del Teorema della Proiezione + completezza di $\\{u_n(t)\\}$ in $S_{T_0}$!',
          subtitle: 'Poiché {uₙ(t)} è base ortonormale completa di S_T₀, il singolo periodo s_T₀(t) si scrive come Σ αₙ uₙ(t).',
          speak: 'Iniziamo la dimostrazione del Teorema sei, la Serie di Fourier in forma esponenziale. Passo uno: poiché il nostro singolo vagone s T con zero di t vive in S grande T con zero e la famiglia u con n ne è una base ortonormale completa, possiamo scrivere s T con zero di t come somma per n da meno infinito a più infinito di alfa con n per u con n di t.'
        },
        {
          eyebrow: 'TEOREMA 6 · PASSO 2 (CALCOLO DI αₙ — SEGNO MENO!)',
          headline: 'Le coordinate $\\alpha_n = \\inner{s_{T_0}}{u_n}$ hanno il segno $-$ all’esponente',
          theme: 'amber',
          prevTex: '\\alpha_n = \\inner{s_{T_0}}{u_n} = \\int_{-\\infty}^{+\\infty} s_{T_0}(\\tau)\\,u_n^*(\\tau)\\dd\\tau',
          tex: '\\alpha_n = \\frac{1}{\\sqrt{T_0}}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\,e^{-j\\frac{2\\pi n}{T_0}\\tau}\\dd\\tau',
          takeaway: '💡 Il <strong>segno meno</strong> all’esponente nasce dal complesso coniugato $u_n^*(\\tau)$ nel prodotto scalare!',
          subtitle: 'Sostituendo uₙ*(τ) il coniugato mette il segno meno all’esponente e la finestra Π restringe l’integrale a (−T₀/2, T₀/2).',
          speak: 'Passo due: chi sono i coefficienti alfa con n? Dal Teorema della Proiezione, alfa con n è il prodotto scalare tra s T con zero e u con n. Scrivendolo esplicitamente nella variabile di integrazione tau, il coniugato u con n asterisco di tau fa comparire il segno meno all’esponente, mentre la finestra rettangolare restringe gli estremi tra meno T con zero mezzi e più T con zero mezzi, dove s T con zero coincide esattamente con s di tau.'
        },
        {
          eyebrow: 'TEOREMA 6 · PASSO 3 (RICOSTRUZIONE DEL TRENO INFINITO)',
          headline: 'Ricostruiamo tutto $s(t)$ sommando tutte le copie traslate $s_{T_0}(t - m T_0)$',
          theme: 'violet',
          prevTex: 's(t) = \\sum_{m=-\\infty}^{+\\infty} s_{T_0}(t - m T_0)',
          tex: 's(t) = \\sum_{m=-\\infty}^{+\\infty}\\sum_{n=-\\infty}^{+\\infty} \\frac{\\alpha_n}{\\sqrt{T_0}}\\,e^{j\\frac{2\\pi n}{T_0}(t - m T_0)}\\,\\Pi\\!\\left(\\frac{t - m T_0}{T_0}\\right)',
          takeaway: '💡 Abbiamo semplicemente sostituito $(t - m T_0)$ al posto di $t$ dentro $u_n(t)$!',
          subtitle: 'Affiancando tutte le repliche traslate di m T₀ (m ∈ ℤ) otteniamo una doppia somma su m e su n.',
          speak: 'Passo tre: per tornare dal singolo periodo all’intero segnale periodico s di t, sommiamo tutte le repliche traslate s T con zero calcolate in t meno m T con zero, al variare dell’intero m da meno infinito a più infinito. Sostituendo lo sviluppo del passo uno con t meno m T con zero al posto di t, otteniamo la doppia somma mostrata al centro dello schermo.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 4: TEOREMA 6 — PASSI 4, 5, 6 (CHIUSURA) (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema6-parte2',
      shortTitle: 'Th. 6 (Passi 4–6)',
      topic: 'Teorema 6 · Conclusione',
      title: 'Il momento magico e^(−j2πnm) = 1, i mattoni Π e i coefficienti Sₙ',
      beats: [
        {
          eyebrow: 'TEOREMA 6 · PASSO 4 (IL PASSAGGIO CHIAVE!)',
          headline: 'Spezziamo l’esponenziale: $e^{-j 2\\pi n m} = 1$ perché $n$ e $m$ sono interi!',
          theme: 'amber',
          tex: 'e^{j\\frac{2\\pi n}{T_0}(t - m T_0)} = e^{j\\frac{2\\pi n}{T_0}t} \\cdot e^{-j\\frac{2\\pi n}{\\cancel{T_0}}m\\cancel{T_0}} = e^{j\\frac{2\\pi n}{T_0}t} \\cdot \\underbrace{e^{-j 2\\pi n m}}_{=\\,1}',
          takeaway: '💡 Per Eulero: $e^{-j 2\\pi(nm)} = \\cos(2\\pi nm) - j\\sin(2\\pi nm) = 1 - 0 = 1$! Ora l’esponenziale non dipende più da $m$!',
          subtitle: 'Semplificando T₀ esce e^(−j2πnm) = 1 (giro intero sul cerchio): così e^(j2πnt/T₀) non dipende più da m.',
          speak: 'Ecco il passaggio centrale del Teorema sei. Al Passo quattro spezziamo l’esponenziale in t meno m T con zero come prodotto di due esponenziali. Nel secondo fattore T con zero sopra e sotto si semplifica, lasciando e elevato a meno j due pi greco per n per m. Poiché sia n sia m sono numeri interi, il loro prodotto è un intero, quindi questo fattore vale esattamente uno e sparisce. L’esponenziale rimasto non dipende più da m.'
        },
        {
          eyebrow: 'TEOREMA 6 · PASSO 5 (TAPPETO INFINITO DI MATTONI)',
          headline: 'Scambiamo le somme: $\\sum_{m=-\\infty}^{+\\infty} \\Pi\\!\\left(\\frac{t - m T_0}{T_0}\\right) = 1$ quasi ovunque!',
          theme: 'cyan',
          tex: 's(t) = \\sum_{n=-\\infty}^{+\\infty}\\frac{\\alpha_n}{\\sqrt{T_0}}\\,e^{j\\frac{2\\pi n}{T_0}t}\\underbrace{\\sum_{m=-\\infty}^{+\\infty}\\Pi\\!\\left(\\frac{t - m T_0}{T_0}\\right)}_{=\\,1 \\text{ q.o.}}',
          takeaway: '💡 Tutti i rettangoli larghi $T_0$ e alti $1$ messi uno accanto all’altro coprono tutto $\\R$ senza buchi (tranne i bordi isolati)!',
          subtitle: 'Portando fuori tutto ciò che dipende da n, resta la somma di infiniti rettangoli affiancati che vale 1 quasi ovunque.',
          speak: 'Nel Passo cinque scambiamo le due somme e portiamo fuori tutto ciò che dipende soltanto da n. Dentro la somma su m rimane soltanto la somma di tutte le finestre rettangolari traslate di m T con zero. Come vediamo nell’animazione qui sopra, sono tanti mattoni larghi T con zero e alti uno appoggiati l’uno accanto all’altro senza buchi: la loro somma vale esattamente uno quasi ovunque su tutta la retta reale.',
          buildSvg: svgBricksCarpet
        },
        {
          eyebrow: 'TEOREMA 6 · PASSO 6 (CHIUSURA ■)',
          headline: 'Poniamo $S_n \\triangleq \\frac{\\alpha_n}{\\sqrt{T_0}}$: le due radici si fondono in $\\frac{1}{T_0}$!',
          theme: 'emerald',
          tex: 's(t) = \\sum_{n=-\\infty}^{+\\infty} S_n\\,e^{j\\frac{2\\pi n}{T_0}t}, \\qquad S_n = \\frac{\\alpha_n}{\\sqrt{T_0}} = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\,e^{-j\\frac{2\\pi n}{T_0}\\tau}\\dd\\tau \\quad \\blacksquare',
          takeaway: '💡 Sintesi (esponente $+$) + Analisi (esponente $-$ e fattore $\\frac{1}{T_0}$): l’integrale vale su qualunque periodo $[t_0, t_0+T_0]$!',
          subtitle: 'Definendo Sₙ = αₙ / √T₀ le due radici diventano 1/T₀: ecco la coppia Sintesi e Analisi del Teorema 6.',
          speak: 'Concludiamo al Passo sei definendo il coefficiente di Fourier S grande con n come alfa con n diviso radice di T con zero. Poiché dentro la formula di alfa con n era già presente un fattore uno su radice di T con zero, i due fattori si moltiplicano diventando esattamente uno su T con zero. Abbiamo così dimostrato al cento per cento il Teorema sei: la formula di sintesi a sinistra e la formula di analisi a destra.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 5: TEOREMA 7 — PASSI 1, 2, 3 (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema7-parte1',
      shortTitle: 'Th. 7 (Passi 1–3)',
      topic: 'Teorema 7 · Forma Trigonometrica',
      title: 'Da Sₙ ad (a₀, Aₙ, Bₙ): cambio indice e Sₙ = (Aₙ − jBₙ)/2',
      beats: [
        {
          eyebrow: 'TEOREMA 7 · PASSO 1 (ISOLIAMO IL VALOR MEDIO a₀)',
          headline: 'Spezziamo la serie esponenziale in indici negativi, $n = 0$ e indici positivi',
          theme: 'cyan',
          tex: 's(t) = a_0 + \\sum_{n=-\\infty}^{-1} S_n\\,e^{j\\frac{2\\pi n}{T_0}t} + \\sum_{n=1}^{+\\infty} S_n\\,e^{j\\frac{2\\pi n}{T_0}t}, \\qquad a_0 \\triangleq S_0 = \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\dd\\tau',
          takeaway: '💡 Il termine $n = 0$ ha $e^0 = 1$, quindi $a_0 = S_0$ è proprio il <strong>valor medio</strong> del segnale su un periodo!',
          subtitle: 'Separando il termine n = 0 (valor medio a₀ = S₀) restano la somma sugli indici negativi e quella sugli indici positivi.',
          speak: 'Passiamo ora al Teorema sette, cioè come ricavare la Serie di Fourier in forma trigonometrica partendo dal Teorema sei. Passo uno: spezziamo la somma del Teorema sei in tre pezzi, gli indici negativi, il termine centrale n uguale zero, e gli indici positivi. Per n uguale zero l’esponenziale vale uno, quindi resta semplicemente S con zero, che chiamiamo a con zero: è il valor medio del segnale su un periodo.'
        },
        {
          eyebrow: 'TEOREMA 7 · PASSO 2 (CAMBIO INDICE n → −n)',
          headline: 'Ribaltiamo la somma negativa e accoppiamo $+n$ con il suo gemello $-n$',
          theme: 'violet',
          prevTex: '\\sum_{n=-\\infty}^{-1} S_n e^{j\\frac{2\\pi n}{T_0}t} \\;\\xrightarrow{n \\to -n}\\; \\sum_{n=1}^{+\\infty} S_{-n} e^{-j\\frac{2\\pi n}{T_0}t}',
          tex: 's(t) = a_0 + \\sum_{n=1}^{+\\infty}\\left[S_n\\,e^{j\\frac{2\\pi n}{T_0}t} + S_{-n}\\,e^{-j\\frac{2\\pi n}{T_0}t}\\right]',
          takeaway: '💡 Ora abbiamo una sola somma per $n \\ge 1$, con dentro ogni coppia $(+n, -n)$ pronta per Eulero!',
          subtitle: 'Cambiando n in −n sulla somma negativa possiamo riunire le due somme in un’unica serie per n da 1 a +∞.',
          speak: 'Nel Passo due eseguiamo un semplice cambio di indice sulla somma negativa, sostituendo n con meno n. Quando il vecchio indice andava da meno infinito a meno uno, il nuovo corre da uno a più infinito, con S con pedice meno n ed esponente negativo. Possiamo così riunire tutto in una sola somma per n da uno a infinito, accoppiando insieme il termine con più n e il termine con meno n.'
        },
        {
          eyebrow: 'TEOREMA 7 · PASSO 3 (🚨 REFUSO PDF #2: OCCHIO AL / 2!)',
          headline: 'Espandiamo $S_n$ con Eulero e definiamo $A_n, B_n$ (con $\\frac{2}{T_0}$) ⇒ $S_n = \\frac{A_n - j B_n}{2}$',
          theme: 'amber',
          tex: 'A_n \\triangleq \\frac{2}{T_0}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\cos\\!\\left(\\frac{2\\pi n}{T_0}\\tau\\right)\\dd\\tau, \\quad B_n \\triangleq \\frac{2}{T_0}\\int_{-T_0/2}^{T_0/2} s(\\tau)\\sin\\!\\left(\\frac{2\\pi n}{T_0}\\tau\\right)\\dd\\tau \\;\\Longrightarrow\\; S_n = \\frac{A_n - j B_n}{2}',
          takeaway: '💡 🚨 In <code>Blocco Teoremi</code> p. 1 manca il <strong>$/2$</strong>! Ma $\\frac{1}{T_0} = \\frac{1}{2}\\cdot\\frac{2}{T_0}$, quindi il $/2$ è obbligatorio!',
          subtitle: 'Sostituendo e^(−jθ) = cos θ − j sin θ in Sₙ e definendo Aₙ, Bₙ con fattore 2/T₀, si ottiene Sₙ = (Aₙ − jBₙ)/2.',
          speak: 'Passo tre: prendiamo la formula integrale di S con n e sostituiamo l’esponenziale con il meno usando Eulero, cioè coseno meno j seno. Ora definiamo i coefficienti trigonometrici A grande con n e B grande con n mettendo davanti il fattore due su T con zero. Poiché in S con n avevamo uno su T con zero invece di due su T con zero, ogni pezzo è esattamente la metà: otteniamo così S con n uguale A con n meno j B con n, tutto diviso due. Attenzione al secondo refuso del PDF Blocco Teoremi, dove quel diviso due è stato dimenticato.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 6: TEOREMA 7 — PASSI 4, 5, 6 (CHIUSURA) (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema7-parte2',
      shortTitle: 'Th. 7 (Passi 4–6)',
      topic: 'Teorema 7 · Conclusione',
      title: 'Parità di Aₙ e Bₙ, trucco −j = 1/j e Forma Trigonometrica',
      beats: [
        {
          eyebrow: 'TEOREMA 7 · PASSO 4 (PARITÀ DI COSENO E SENO)',
          headline: 'Sostituendo $-n$ al posto di $n$: $A_{-n} = A_n$ e $B_{-n} = -B_n$',
          theme: 'violet',
          prevTex: 'S_n = \\frac{A_n - j B_n}{2}',
          tex: 'A_{-n} = A_n, \\qquad B_{-n} = -B_n \\quad\\Longrightarrow\\quad S_{-n} = \\frac{A_{-n} - j B_{-n}}{2} = \\frac{A_n + j B_n}{2}',
          takeaway: '💡 Vale per <strong>qualsiasi segnale $s(t)$</strong>, anche complesso (non serve assumere $s(t)$ reale)!',
          subtitle: 'Poiché il coseno è pari e il seno è dispari, A₋ₙ = Aₙ e B₋ₙ = −Bₙ, da cui S₋ₙ = (Aₙ + jBₙ)/2.',
          speak: 'Passo quattro: ricaviamo subito S con pedice meno n controllando come si comportano A con n e B con n quando cambiamo segno all’indice. Poiché il coseno è pari, il meno sparisce e A con meno n è uguale ad A con n. Poiché il seno è dispari, il meno esce dall’integrale e B con meno n è uguale a meno B con n. Sostituendo nella formula precedente, meno j per meno B con n diventa più j B con n: otteniamo quindi S con meno n uguale A con n più j B con n, tutto diviso due.'
        },
        {
          eyebrow: 'TEOREMA 7 · PASSO 5 (RAGGRUPPAMENTO + TRUCCO −j = 1/j)',
          headline: 'Sostituiamo $S_n$ e $S_{-n}$ nella parentesi e raccogliamo $A_n$ e $B_n$',
          theme: 'amber',
          tex: 'A_n\\underbrace{\\frac{e^{j\\theta} + e^{-j\\theta}}{2}}_{=\\,\\cos\\theta} + B_n\\underbrace{(-j)\\frac{e^{j\\theta} - e^{-j\\theta}}{2}}_{=\\,\\frac{e^{j\\theta}-e^{-j\\theta}}{2j}\\,=\\,\\sin\\theta} = A_n\\cos\\theta + B_n\\sin\\theta',
          takeaway: '💡 Ecco il nostro trucco <strong>$-j = \\frac{1}{j}$</strong> che fa spuntare esattamente $\\sin\\theta$ con $\\theta = \\frac{2\\pi n}{T_0}t$!',
          subtitle: 'Raggruppando i termini con Aₙ e Bₙ e sostituendo −j = 1/j, emergono subito cos θ e sin θ per Eulero.',
          speak: 'Passo cinque: chiamando per comodità theta l’angolo due pi greco n su T con zero t, sostituiamo le espressioni di S con n ed S con meno n dentro la parentesi del Passo due, e raccogliamo da un lato i termini con A con n e dall’altro i termini con B con n. Davanti ad A con n appare immediatamente il coseno di Eulero. Davanti a B con n compare meno j per e alla j theta meno e alla meno j theta diviso due: usando il nostro trucco meno j uguale uno su j, diventa esattamente il seno di theta.'
        },
        {
          eyebrow: 'TEOREMA 7 · PASSO 6 (CHIUSURA ■)',
          headline: 'Serie di Fourier in Forma Trigonometrica completata!',
          theme: 'emerald',
          tex: 's(t) = a_0 + \\sum_{n=1}^{+\\infty}\\left[A_n\\cos\\!\\left(\\frac{2\\pi n}{T_0}t\\right) + B_n\\sin\\!\\left(\\frac{2\\pi n}{T_0}t\\right)\\right] \\quad \\blacksquare',
          takeaway: '💡 Formule inverse comodissime allo scritto: <strong>$A_n = S_n + S_{-n}$</strong> e <strong>$B_n = j(S_n - S_{-n})$</strong>!',
          subtitle: 'Il Teorema 7 è dimostrato: ogni segnale periodico si scrive come valor medio a₀ più coseni e seni armonici.',
          speak: 'Sostituendo nella somma otteniamo esattamente la Serie di Fourier in forma trigonometrica: il valor medio a con zero, più la somma per n da uno a infinito di A con n coseno più B con n seno. Il Teorema sette è così dimostrato in modo rigoroso e completo.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 7: SEGNALI REALI, GIBBS, PARSEVAL & GENERATORE (2 SLIDE)
       ====================================================================== */
    {
      id: 'reali-simmetrie-parseval',
      shortTitle: 'Reali, Gibbs & Parseval',
      topic: 'Proprietà d’Esame Cap. 3',
      title: 'Simmetria Hermitiana, Parseval Periodico, Gibbs e Generatore',
      beats: [
        {
          eyebrow: 'SEGNALI REALI · SIMMETRIA HERMITIANA & PARITÀ',
          headline: 'Se $s(t) \\in \\R$, allora $S_{-n} = S_n^*$ (modulo $|S_n|$ pari, fase $\\angle S_n$ dispari!)',
          theme: 'cyan',
          tex: 's(t) \\in \\R \\;\\Longrightarrow\\; S_{-n} = S_n^* \\;\\Longleftrightarrow\\; |S_{-n}| = |S_n| \\;\\text{ e }\\; \\angle S_{-n} = -\\angle S_n',
          takeaway: '💡 <strong>Reale Pari</strong> ⇒ solo coseni ($B_n = 0, S_n \\in \\R$ pari); <strong>Reale Dispari</strong> ⇒ solo seni ($a_0 = A_n = 0, S_n \\in j\\R$ dispari)!',
          subtitle: 'Per segnali reali lo spettro di ampiezza è pari e quello di fase è dispari; parità/disparità dimezzano i conti!',
          speak: 'Prima degli esercizi fissiamo le quattro proprietà fondamentali chieste allo scritto. Prima proprietà: se il segnale s di t è reale, A con n e B con n sono numeri reali, e quindi S con meno n è il complesso coniugato di S con n. Come mostrano i due spettri qui sopra, questa Simmetria Hermitiana implica che il modulo di S con n è sempre pari e la fase è sempre dispari. Inoltre un segnale reale pari ha solo coseni, mentre uno reale dispari ha solo seni.',
          buildSvg: svgHermitianSpectra
        },
        {
          eyebrow: 'PARSEVAL PERIODICO · GIBBS (≈ 9%) · SEGNALE GENERATORE',
          headline: 'Potenza $P = \\sum |S_n|^2$ (SENZA $\\frac{1}{T_0}$!) e Generatore $S_n = \\frac{1}{T_0}G\\!\\left(\\frac{n}{T_0}\\right)$',
          theme: 'amber',
          tex: 'P = \\sum_{n=-\\infty}^{+\\infty}|S_n|^2 = a_0^2 + \\frac{1}{2}\\sum_{n=1}^{+\\infty}(A_n^2 + B_n^2), \\qquad S_n = \\frac{1}{T_0}\\,G\\!\\left(\\frac{n}{T_0}\\right)',
          takeaway: '💡 🚨 <strong>Refuso #3 (Esercizi Garbo p. 103, Es. 61):</strong> lì dimentica $\\frac{1}{T_0}$ nel generatore! E se $s(t)$ ha salti ⇒ Gibbs $\\approx 9\\%$!',
          subtitle: 'In Parseval periodico NON c’è 1/T₀; nella formula del generatore SÌ (1/T₀ · G(n/T₀)); i salti producono Gibbs al 9%.',
          speak: 'Completiamo con Parseval, Gibbs e Generatore. Per l’Uguaglianza di Parseval periodica, la potenza media nel tempo è la somma dei moduli al quadrato di tutti gli S con n, senza alcun fattore uno su T con zero davanti. Se il segnale ha discontinuità a salto, i coefficienti decadono come uno su n e resta il cornetto di Gibbs di circa il nove per cento; se è continuo decadono come uno su n quadro e Gibbs sparisce. Infine, per un segnale generatore ripetuto ogni T con zero, S con n vale uno su T con zero per la trasformata G grande calcolata in n su T con zero: ricordati sempre quel fattore uno su T con zero, dimenticato per refuso nell’esercizio sessantuno di Garbo.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 8: SCHEMA ORALE 30 SECONDI & 6 ESERCIZI (2 SLIDE)
       ====================================================================== */
    {
      id: 'riepilogo-orale-esercizi',
      shortTitle: 'Ripasso & Esercizi',
      topic: 'Schema 30s & 6 Esercizi',
      title: 'Schema orale per Th. 6–7 e guida ai 6 esercizi d’esame',
      beats: [
        {
          eyebrow: 'SCHEMA ORALE IN 30 SECONDI · TEOREMI 6 & 7',
          headline: 'Le 2 sequenze mentali pulite per ripetere Th. 6 e Th. 7 a foglio bianco',
          theme: 'emerald',
          tex: '\\text{Th. 6: } s_{T_0} \\to \\{u_n\\} \\to e^{-j2\\pi nm}=1 \\to S_n = \\frac{\\alpha_n}{\\sqrt{T_0}} \\quad|\\quad \\text{Th. 7: } a_0 \\to n\\!\\to\\!-n \\to \\frac{A_n-jB_n}{2} \\to -j=\\frac{1}{j}',
          takeaway: '💡 Ricorda i 3 refusi PDF corretti: $S_{T_0}$ (non $\\Ltwo$), il $/2$ in $S_n = \\frac{A_n - jB_n}{2}$, e $\\frac{1}{T_0}$ nel generatore!',
          subtitle: 'Th. 6: vagone s_T₀ → base {uₙ} → e^(−j2πnm)=1 → Σ Π = 1 q.o.; Th. 7: isola a₀ → n→−n → (Aₙ−jBₙ)/2 → −j = 1/j.',
          speak: 'Chiudiamo con lo schema mentale in trenta secondi. Nel Teorema sei ritagli un solo vagone s T con zero, verifichi l’ortonormalità della base u con n, sviluppi il vagone, ricostruisci il treno infinito, sfrutti e alla meno j due pi greco n m uguale a uno e la somma dei mattoni uguale a uno quasi ovunque, e poni S con n uguale alfa con n su radice di T con zero. Nel Teorema sette isoli il valor medio a con zero, ribalti la somma negativa con n in meno n, usi Eulero ricavando S con n uguale A con n meno j B con n diviso due, applichi la parità di coseno e seno e chiudi con il trucco meno j uguale uno su j.'
        },
        {
          eyebrow: 'ALLENAMENTO · LAB GIBBS + 6 ESERCIZI VERI D’ESAME',
          headline: 'Gioca con il Sintetizzatore di Fourier e allenati sui 6 archetipi scritti!',
          theme: 'cyan',
          tex: '\\text{Es. 1 (Eulero)} \\;\\cdot\\; \\text{Es. 2 }(\\sinc) \\;\\cdot\\; \\text{Es. 3 (Semifase)} \\;\\cdot\\; \\text{Es. 4 }(|\\cos|) \\;\\cdot\\; \\text{Es. 5 }(-30\\text{ dB}) \\;\\cdot\\; \\text{Es. 6 (Casa)}',
          takeaway: '💡 Scorri qui sotto: prova il <strong>Lab Gibbs &amp; Parseval</strong>, svolgi i 6 esercizi e spunta Th. 6 e Th. 7 (7/30 pronti)!',
          subtitle: 'I 6 esercizi qui sotto coprono tutte le tipologie d’esame del Capitolo 3, svolte senza saltare un solo passaggio.',
          speak: 'Adesso sei pronto per la pratica. Qui sotto trovi il laboratorio interattivo per vedere dal vivo il Fenomeno di Gibbs e Parseval, seguito dai sei esercizi fondamentali d’esame svolti riga per riga: somme di sinusoidi con Eulero, treno di rettangoli, onda bipolare con semifase, coseno raddrizzato, soglia dei meno trenta decibel e segnale a casa con la formula del generatore. Buon studio e spunta i Teoremi sei e sette quando ti senti pronto!'
        }
      ]
    }
  ];

  /* --- 4 Grafici SVG wide (760x185) per il Modulo 3 --- */
  function svgSquareRecipe(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const axes = S.addAxes(root, 44, 18, 716, 168, 380, 94, 't', 's(t)');
    const tx = (u) => 54 + u * 650;
    const ty = (y) => 94 - y * 58;

    const sq = S.el('path', {
      d: S.curvePath((u) => (Math.sin(2 * Math.PI * 2 * u) >= 0 ? 1 : -1), 0, 1, 220, tx, ty, 1.0),
      fill: 'none', stroke: 'rgba(148,163,184,0.5)', 'stroke-width': 1.8, 'stroke-dasharray': '5 4', opacity: 0
    }, root);
    const h1 = S.el('path', {
      d: S.curvePath((u) => (4 / Math.PI) * Math.sin(2 * Math.PI * 2 * u), 0, 1, 200, tx, ty),
      fill: 'none', stroke: C.amber, 'stroke-width': 2.0, opacity: 0.72
    }, root);
    const sum7 = S.el('path', {
      d: S.curvePath((u) => {
        let y = 0;
        for (const n of [1, 3, 5, 7]) y += (4 / (n * Math.PI)) * Math.sin(2 * Math.PI * 2 * n * u);
        return y;
      }, 0, 1, 240, tx, ty),
      fill: 'none', stroke: C.cyan, 'stroke-width': 3.0, filter: 'url(#vlGlow)'
    }, root);

    S.animReveal(tl, axes.g, 0.05, 0.45);
    tl.to(sq, { opacity: 1, duration: 0.6 }, dur * 0.14);
    S.animDraw(tl, h1, 1.3, dur * 0.30);
    S.animDraw(tl, sum7, 1.6, dur * 0.54);
    return tl;
  }

  function svgWagonCut(svg, gsap, dur, S) {
    const { root, W } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const axes = S.addAxes(root, 40, 22, 720, 162, 380, 142, 't', 's(t)');
    const tx = (t) => 56 + ((t + 2.5) / 5) * 648;
    const ty = (y) => 142 - y * 86;
    const wFn = (u) => 0.24 + 0.76 * Math.cos(Math.PI * u) * Math.cos(Math.PI * u);

    const others = [];
    for (const m of [-2, -1, 1, 2]) {
      others.push(S.el('path', {
        d: S.curvePath((u) => wFn(u - m), m - 0.5, m + 0.5, 40, tx, ty),
        fill: 'none', stroke: 'rgba(148,163,184,0.36)', 'stroke-width': 2
      }, root));
    }
    const center = S.el('path', {
      d: S.curvePath(wFn, -0.5, 0.5, 56, tx, ty),
      fill: 'none', stroke: C.cyan, 'stroke-width': 3.4, filter: 'url(#vlGlow)'
    }, root);
    const xL = tx(-0.5), xR = tx(0.5);
    const winG = S.el('g', {}, root);
    S.el('rect', { x: xL, y: 40, width: xR - xL, height: 102, rx: 4, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 2.2 }, winG);
    S.addText(winG, W / 2, 26, 'Π(t/T₀) · Vagone singolo s_T₀(t) ∈ S_T₀', { fill: C.emerald, size: 12, mono: true });
    S.addText(winG, xL, 158, '-T₀/2', { fill: C.muted, size: 10.5, mono: true });
    S.addText(winG, xR, 158, '+T₀/2', { fill: C.muted, size: 10.5, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.45);
    others.forEach((p, i) => S.animDraw(tl, p, 0.65, dur * (0.12 + i * 0.05)));
    S.animDraw(tl, center, 1.0, dur * 0.34);
    S.animPop(tl, winG, dur * 0.52, 0.65);
    return tl;
  }

  function svgBricksCarpet(svg, gsap, dur, S) {
    const { root, W } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const baseY = 148, bh = 74, padL = 50, bw = (W - 100) / 5;
    S.el('line', { x1: 30, y1: baseY, x2: W - 30, y2: baseY, stroke: C.axis, 'stroke-width': 1.6 }, root);
    const lbl = S.addText(root, W / 2, 42, 'Σ_{m=-∞}^{+∞} Π((t - mT₀)/T₀)  =  1  quasi ovunque su tutto ℝ!', { fill: C.emerald, size: 13, mono: true });
    const bricks = [];
    for (let i = 0; i < 5; i++) {
      const m = i - 2;
      const g = S.el('g', {}, root);
      const bx = padL + i * bw;
      S.el('rect', {
        x: bx + 1.5, y: baseY - bh, width: bw - 3, height: bh, rx: 5,
        fill: m === 0 ? C.emeraldSoft : C.cyanSoft, stroke: m === 0 ? C.emerald : C.cyan, 'stroke-width': 2
      }, g);
      S.addText(g, bx + bw / 2, baseY - bh / 2, `m = ${m}`, { fill: C.bright, size: 12, mono: true });
      bricks.push(g);
    }
    S.animReveal(tl, lbl, dur * 0.12, 0.5);
    tl.fromTo(bricks, { opacity: 0, y: -24 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.15, ease: 'power2.out' }, dur * 0.22);
    return tl;
  }

  function svgHermitianSpectra(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: |S_n| pari
    const lG = S.el('g', {}, root);
    S.el('rect', { x: 24, y: 12, width: 344, height: 162, rx: 10, fill: 'rgba(15,23,42,0.88)', stroke: '#334155', 'stroke-width': 1.2 }, lG);
    S.addText(lG, 196, 32, 'Ampiezza |Sₙ| → PARI (|S₋ₙ| = |Sₙ|)', { fill: C.emerald, size: 11.5, weight: 800 });
    S.el('line', { x1: 46, y1: 146, x2: 346, y2: 146, stroke: C.axis, 'stroke-width': 1.3 }, lG);
    const amps = [0.24, 0.45, 0.80, 1.0, 0.80, 0.45, 0.24];
    const ampStems = [];
    for (let i = 0; i < 7; i++) {
      const n = i - 3;
      const cx = 64 + (i / 6) * 264;
      ampStems.push(S.addStem(lG, cx, 146, 146 - amps[i] * 84, n === 0 ? C.amber : C.emerald, n).g);
    }

    // Destra: ∠S_n dispari
    const rG = S.el('g', {}, root);
    S.el('rect', { x: 392, y: 12, width: 344, height: 162, rx: 10, fill: 'rgba(15,23,42,0.88)', stroke: '#334155', 'stroke-width': 1.2 }, rG);
    S.addText(rG, 564, 32, 'Fase ∠Sₙ → DISPARI (∠S₋ₙ = -∠Sₙ)', { fill: C.violet, size: 11.5, weight: 800 });
    S.el('line', { x1: 414, y1: 104, x2: 714, y2: 104, stroke: C.axis, 'stroke-width': 1.3 }, rG);
    const phs = [0.85, 0.55, 0.28, 0, -0.28, -0.55, -0.85];
    const phStems = [];
    for (let i = 0; i < 7; i++) {
      const n = i - 3;
      const cx = 432 + (i / 6) * 264;
      phStems.push(S.addStem(rG, cx, 104, 104 - phs[i] * 46, C.violet, '').g);
      S.addText(rG, cx, 160, String(n), { fill: C.muted, size: 10, mono: true });
    }

    S.animReveal(tl, [lG, rG], 0.05, 0.45);
    tl.fromTo(ampStems, { scaleY: 0, transformOrigin: 'center 146px' }, { scaleY: 1, duration: 0.5, stagger: 0.07, ease: 'back.out(1.2)' }, dur * 0.16);
    tl.fromTo(phStems, { scaleY: 0, transformOrigin: 'center 104px' }, { scaleY: 1, duration: 0.5, stagger: 0.07, ease: 'back.out(1.2)' }, dur * 0.46);
    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
