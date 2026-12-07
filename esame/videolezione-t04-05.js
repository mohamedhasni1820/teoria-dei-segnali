/* ==========================================================================
   VIDEOLEZIONE MODALITÀ ESAME — MODULO 2 (Teoremi 4, 5 & Gram-Schmidt)
   Gram (5× Orale) + Proiezione (6× Orale) + Gram-Schmidt (4× Orale)
   Architettura v2: Audio MP3 HD (it-IT-DiegoNeural) + SVG Vettoriale GSAP
   sincronizzato 1-a-1 con audio.currentTime
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    {
      id: 'matrice-gram-cn',
      topic: 'Teorema 4 · Gram (C.N. · 🔥 5× Orale)',
      title: '🏆 Teorema di Gram (Parte 1): Matrice $G$ e Condizione Necessaria',
      analogy: 'La Matrice di Gram è la tabella delle parentele tra segnali: se uno è un doppione degli altri, il determinante cade a zero!',
      canvasTag: 'SVG Vettoriale · Matrice G_ij = ⟨sᵢ, sⱼ⟩ + C.N. (Cramer ⇒ det G = 0)',
      jumpHref: '#sec-gram',
      jumpLabel: 'Segui il Teorema 4 negli appunti ↓',
      tip: '<strong>Dettaglio da 30 all’orale:</strong> nel sistema $\\sum_{i=1}^n c_i\\inner{s_i}{s_j} = 0$, la matrice dei coefficienti è <strong>$G^T$</strong> (trasposta!), che però ha lo stesso identico determinante di $G$!',
      beats: [
        {
          phase: 0,
          label: '1 · Cos’è la Matrice di Gram $G$ e cosa afferma il Teorema 4',
          text: 'Dati $n$ segnali $\\{s_1(t), \\dots, s_n(t)\\} \\subset \\Ltwo$, la loro <strong>Matrice di Gram</strong> $G$ ($n \\times n$) ha come elemento $(i, j)$ il prodotto scalare $G_{ij} = \\inner{s_i}{s_j}$. Sulla diagonale trovi le energie $\\|s_i\\|^2$; inoltre $G_{ji} = G_{ij}^*$ (è hermitiana; per segnali reali è simmetrica!). Il <strong>Teorema di Gram</strong> (chiesto <strong>5 volte</strong> agli orali!) dice che i segnali sono <strong>linearmente dipendenti se e solo se $\\det G = 0$</strong>!',
          speak: 'Benvenuto nel Modulo due, uno dei blocchi più chiesti in assoluto all’esame orale: Teorema di Gram, Teorema della Proiezione e Gram-Schmidt compaiono insieme ben quindici volte negli appelli raccolti! Cominciamo dal Teorema quattro, il Teorema di Gram. Dati n segnali in L due, costruiamo la Matrice di Gram G mettendo al posto i virgola j il prodotto scalare tra s con i ed s con j: sulla diagonale trovi le energie, e fuori dalla diagonale le sovrapposizioni. Il Teorema di Gram afferma che gli n segnali sono linearmente dipendenti se e solo se il determinante di G è uguale a zero!',
          formula: {
            tex: 'G_{ij} = \\inner{s_i}{s_j}, \\qquad \\{s_1(t), \\dots, s_n(t)\\}\\text{ dipendenti} \\;\\Longleftrightarrow\\; \\det G = 0',
            meaning: 'Poiché è un "se e solo se", dobbiamo dimostrare DUE frecce: Condizione Necessaria ($\\Rightarrow$) e Condizione Sufficiente ($\\Leftarrow$)!'
          }
        },
        {
          phase: 1,
          label: '2 · Condizione Necessaria ($\\text{dipendenti} \\implies \\det G = 0$): sistema $G^T\\mathbf{c} = \\mathbf{0}$ + Cramer!',
          text: 'Supponiamo che $\\{s_1(t), \\dots, s_n(t)\\}$ siano linearmente dipendenti: esistono allora costanti $(c_1, \\dots, c_n)$ <strong>non tutte nulle</strong> tali che $\\sum_{i=1}^n c_i s_i(t) = 0$ q.o. Facciamo il prodotto scalare di entrambi i membri con ogni $s_j(t)$ ($j = 1, \\dots, n$) usando la linearità a sinistra: $\\sum_{i=1}^n c_i\\inner{s_i}{s_j} = 0$! Questo è un sistema lineare omogeneo $G^T\\mathbf{c} = \\mathbf{0}$ che ammette una soluzione <strong>non banale</strong>! Per il <strong>Teorema di Cramer</strong>, ciò è possibile solo se $\\det G^T = \\det G = 0$!',
          speak: 'Dimostriamo la prima freccia, la Condizione Necessaria: supponiamo che i segnali siano dipendenti e dimostriamo che det G fa zero. Per definizione esistono n costanti c uno fino a c con n, non tutte nulle, tali che la combinazione lineare somma di c con i per s con i faccia il segnale nullo. Adesso fai il prodotto scalare di questa equazione con ciascun segnale s con j, per j da uno ad n! Per linearità a sinistra, somma e costanti escono fuori: ottieni un sistema lineare omogeneo di n equazioni nelle n incognite c con i, la cui matrice dei coefficienti è la trasposta G trasposto. Siccome sappiamo che esiste una soluzione non tutta nulla, per il Teorema di Cramer il determinante di G trasposto, che è uguale al determinante di G, deve per forza essere zero!',
          formula: {
            tex: '\\sum_{i=1}^{n} c_i s_i(t) = 0 \\;\\xrightarrow{\\inner{\\cdot}{s_j}}\\; \\sum_{i=1}^{n} c_i\\inner{s_i}{s_j} = 0 \\;\\;\\text{ cioè } G^T\\mathbf{c} = \\mathbf{0} \\;\\xrightarrow{\\text{Cramer}}\\; \\det G^T = \\det G = 0',
            meaning: 'Prima freccia completata in 3 righe pulitissime!'
          }
        }
      ],
      buildSvg: buildStep0
    },
    {
      id: 'teorema-gram-cs',
      topic: 'Teorema 4 · Gram (C.S. · 🔥 5× Orale)',
      title: '🏆 Teorema di Gram (Parte 2): Condizione Sufficiente ($\\det G = 0 \\implies$ dipendenti)',
      analogy: 'Da det G = 0 ricavi una combinazione non nulla di pesi λᵢ, ci costruisci un segnale s(t) e dimostri che la sua energia ||s||² vale esattamente 0!',
      canvasTag: 'SVG Vettoriale · C.S.: det G = 0 → Rouché-Capelli → ||Σ λᵢ sᵢ||² = 0!',
      jumpHref: '#sec-gram',
      jumpLabel: 'Controlla i 4 passi della C.S. ↓',
      tip: '<strong>Il passaggio dove molti sbagliano all’orale:</strong> quando porti $\\lambda_j$ fuori dal <em>secondo</em> argomento di $\\inner{\\sum \\lambda_i s_i}{\\sum \\lambda_j s_j}$, esce <strong>coniugato $\\lambda_j^*$</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Passo 1: da $\\det G = 0$ otteniamo la $n$-upla non banale $(\\lambda_1, \\dots, \\lambda_n)$',
          text: 'Ora supponiamo $\\det G = 0$ (quindi $\\det G^T = 0$). Per il <strong>Teorema di Rouché-Capelli</strong>, il sistema lineare omogeneo $G^T\\boldsymbol{\\lambda} = \\mathbf{0}$, cioè $\\sum_{i=1}^n \\lambda_i\\inner{s_i}{s_j} = 0$ per ogni $j = 1, \\dots, n$, ammette certamente una soluzione <strong>non banale</strong> $(\\lambda_1, \\dots, \\lambda_n) \\neq (0, \\dots, 0)$! Con questi pesi costruiamo il segnale combinazione lineare $s(t) = \\sum_{i=1}^n \\lambda_i s_i(t)$.',
          speak: 'Adesso dimostriamo la seconda freccia, la Condizione Sufficiente: partiamo dall’ipotesi det G uguale a zero e dimostriamo che i segnali sono dipendenti. Poiché det G trasposto fa zero, per il Teorema di Rouché-Capelli il sistema lineare omogeneo G trasposto per lambda uguale a zero ammette sicuramente una soluzione non banale lambda uno fino a lambda con n, non tutta nulla! Cioè la somma su i di lambda con i per il prodotto scalare tra s con i ed s con j fa zero per ogni j. Ora usiamo questi numeri per costruire il segnale combinazione lineare s di t uguale somma di lambda con i per s con i!',
          formula: {
            tex: '\\det G = 0 \\;\\Longrightarrow\\; \\exists\\,(\\lambda_1,\\dots,\\lambda_n) \\neq \\mathbf{0} : \\sum_{i=1}^{n}\\lambda_i\\inner{s_i}{s_j} = 0 \\;\\;\\forall j; \\qquad s(t) \\triangleq \\sum_{i=1}^{n}\\lambda_i s_i(t)',
            meaning: 'Se dimostriamo che l’energia $\\|s\\|^2 = 0$, allora $s(t) = 0$ q.o. e i segnali sono dipendenti!'
          }
        },
        {
          phase: 1,
          label: '2 · Passi 2–3: calcoliamo $\\|s\\|^2 = \\inner{s}{s} = 0$ (senza dimenticare $\\lambda_j^*$!)',
          text: 'Calcoliamo $\\|s\\|^2 = \\inner{\\sum_{i=1}^n \\lambda_i s_i}{\\sum_{j=1}^n \\lambda_j s_j}$. Per linearità a sinistra esce $\\sum_i \\lambda_i$; per <strong>antilinearità a destra</strong> esce $\\sum_j \\lambda_j^*$ (coniugato!). Scambiando l’ordine delle due somme finite otteniamo $\\sum_{j=1}^n \\lambda_j^* \\underbrace{\\left(\\sum_{i=1}^n \\lambda_i\\inner{s_i}{s_j}\\right)}_{=\\,0} = 0$! Poiché $\\|s\\|^2 = 0$, segue $s(t) = \\sum_{i=1}^n \\lambda_i s_i(t) = 0$ q.o. con pesi non tutti nulli: <strong>linearmente dipendenti</strong>!',
          speak: 'Calcoliamo adesso l’energia norma al quadrato di s, cioè il prodotto scalare tra somma su i di lambda con i s con i e somma su j di lambda con j s con j. Dal primo posto tiriamo fuori somma su i e lambda con i normali; dal secondo posto tiriamo fuori somma su j e lambda con j coniugato! Adesso scambiamo l’ordine delle due somme finite: portiamo lambda con j coniugato davanti, e dentro la parentesi resta esattamente la somma su i di lambda con i per il prodotto scalare tra s con i ed s con j. Ma quella parentesi vale zero per ogni j grazie al sistema di partenza! Quindi l’energia di s vale zero, quindi s di t è il segnale nullo quasi ovunque con coefficienti non tutti nulli: i segnali sono linearmente dipendenti! Teorema di Gram dimostrato al cento per cento!',
          formula: {
            tex: '\\|s\\|^2 = \\sum_{j=1}^{n}\\lambda_j^*\\underbrace{\\left(\\sum_{i=1}^{n}\\lambda_i\\inner{s_i}{s_j}\\right)}_{=\\,0} = 0 \\;\\Longrightarrow\\; \\sum_{i=1}^{n}\\lambda_i s_i(t) = 0 \\text{ q.o.} \\;\\blacksquare',
            meaning: 'Teorema 4 completo! Ora passiamo al Teorema 5 (Proiezione — chiesto 6× agli orali!).'
          }
        }
      ],
      buildSvg: buildStep1
    },
    {
      id: 'proiezione-sviluppo',
      topic: 'Teorema 5 · Proiezione (Parte 1 · 🔥 6× Orale)',
      title: '🏆 Teorema della Proiezione (Parte 1): Impostazione e Sviluppo di $\\|s - s_n\\|^2$',
      analogy: 'Cerchi dentro il pavimento $S_n$ il punto più vicino alla punta di un’asta inclinata $s$: sviluppi la distanza al quadrato e prepari il completamento del quadrato!',
      canvasTag: 'SVG Vettoriale · Proiezione ortogonale s̃ₙ ed errore e ⊥ Sₙ',
      jumpHref: '#sec-proiezione',
      jumpLabel: 'Segui i Passi 1–2 del Teorema 5 ↓',
      tip: '<strong>Ricorda la base di partenza:</strong> per rendere la dimostrazione semplicissima, in $S_n$ scegliamo subito una <strong>base ortonormale $\\{u_1(t), \\dots, u_n(t)\\}$</strong> ($\\inner{u_i}{u_j} = \\delta_{ij}$)!',
      beats: [
        {
          phase: 0,
          label: '1 · Enunciato e Passo 1: il problema della migliore approssimazione in $S_n$',
          text: 'Sia $S_n \\subset \\Ltwo$ un sottospazio di dimensione $n$ con base ortonormale $\\{u_1(t), \\dots, u_n(t)\\}$ ($\\inner{u_i}{u_j} = \\delta_{ij}$), e sia $s(t) \\in \\Ltwo$ un segnale qualsiasi. Scriviamo una generica approssimazione $s_n(t) = \\sum_{i=1}^n \\alpha_i u_i(t) \\in S_n$. Vogliamo trovare i coefficienti $(\\alpha_1, \\dots, \\alpha_n)$ che <strong>minimizzano l’energia dell’errore</strong> $\\|e\\|^2 = \\|s - s_n\\|^2$, e dimostrare che l’errore ottimo è <strong>ortogonale a tutto $S_n$</strong>!',
          speak: 'Eccoci al Teorema cinque, il Teorema della Proiezione, chiesto ben sei volte negli appelli d’orale! Qual è il problema? Abbiamo un segnale qualsiasi s di t che sta fuori da un sottospazio S con n, e dentro S con n prendiamo una base ortonormale u uno fino a u con n. Scriviamo una generica approssimazione s con n come somma di alfa con i per u con i, e vogliamo trovare i numeri alfa con i che rendono minima l’energia dell’errore, cioè la norma al quadrato di s meno s con n, dimostrando alla fine che l’errore ottimo è perpendicolare a tutto S con n!',
          formula: {
            tex: 's_n(t) = \\sum_{i=1}^{n} \\alpha_i u_i(t), \\qquad \\inner{u_i}{u_j} = \\delta_{ij}, \\qquad \\min_{\\alpha_1,\\dots,\\alpha_n} \\|s - s_n\\|^2',
            meaning: 'Il Teorema 5 è la base matematica sia di Gram-Schmidt sia della Serie di Fourier!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 2: sviluppiamo $\\|e\\|^2 = \\inner{s - s_n}{s - s_n}$ usando $\\inner{u_i}{u_j} = \\delta_{ij}$',
          text: 'Espandiamo $\\|e\\|^2 = \\inner{s}{s} - \\inner{s}{s_n} - \\inner{s_n}{s} + \\inner{s_n}{s_n} = \\|s\\|^2 - \\inner{s}{s_n} - \\inner{s}{s_n}^* + \\|s_n\\|^2$. Sostituendo $s_n = \\sum_{i=1}^n \\alpha_i u_i$ troviamo: $\\inner{s}{s_n} = \\sum_{i=1}^n \\alpha_i^*\\inner{s}{u_i}$ (antilinearità a destra!), $\\inner{s}{s_n}^* = \\sum_{i=1}^n \\alpha_i\\inner{s}{u_i}^*$, e $\\|s_n\\|^2 = \\sum_i\\sum_j \\alpha_i\\alpha_j^*\\delta_{ij} = \\sum_{i=1}^n |\\alpha_i|^2$!',
          speak: 'Passo due: sviluppiamo la norma al quadrato di s meno s con n senza saltare un solo conto! Otteniamo norma di s al quadrato, meno prodotto scalare tra s ed s con n, meno il suo coniugato, più la norma al quadrato di s con n. Adesso sostituiamo s con n uguale somma di alfa con i per u con i: nel prodotto scalare tra s ed s con n, per antilinearità a destra esce alfa con i coniugato; nel suo coniugato esce alfa con i normale per il coniugato del prodotto scalare; e nella norma al quadrato di s con n, grazie all’ortonormalità della base, sopravvivono solo i termini con i uguale j lasciando la somma dei moduli al quadrato di alfa con i!',
          formula: {
            tex: '\\|e\\|^2 = \\|s\\|^2 - \\sum_{i=1}^{n}\\alpha_i^*\\inner{s}{u_i} - \\sum_{i=1}^{n}\\alpha_i\\inner{s}{u_i}^* + \\sum_{i=1}^{n}|\\alpha_i|^2',
            meaning: 'Ora siamo a 1 solo trucco algebrico dalla vittoria: il completamento del quadrato!'
          }
        }
      ],
      buildSvg: buildStep2
    },
    {
      id: 'proiezione-completamento',
      topic: 'Teorema 5 · Proiezione (Parte 2 · 🔥 6× Orale)',
      title: '🏆 Teorema della Proiezione (Parte 2): Completamento del Quadrato e $e \\perp S_n$',
      analogy: 'Aggiungi e togli la stessa quantità per formare una somma di quadrati perfetti: il minimo cade istantaneamente quando ogni quadrato vale zero!',
      canvasTag: 'SVG Vettoriale · Somma e sottrai Σ|⟨s,uᵢ⟩|² → αᵢ = ⟨s, uᵢ⟩ → e ⊥ Sₙ!',
      jumpHref: '#sec-proiezione',
      jumpLabel: 'Prova il Lab 2 sulla Proiezione Live ↓',
      tip: '<strong>Non dimenticare l’ultimo passo all’orale!</strong> Dopo aver trovato $\\alpha_i = \\inner{s}{u_i}$, verifica SEMPRE esplicitamente che $\\inner{s - \\tilde{s}_n}{u_j} = 0$!',
      beats: [
        {
          phase: 0,
          label: '1 · Passo 3 (LA MOSSA CHIAVE): sommiamo e sottraiamo $\\sum_{i=1}^n |\\inner{s}{u_i}|^2$',
          text: 'Sommando e sottraendo la stessa quantità $\\sum_{i=1}^n |\\inner{s}{u_i}|^2$ (stiamo aggiungendo zero!), i 4 termini dentro la sommatoria formano esattamente il quadrato complesso $\\abs{\\alpha_i - \\inner{s}{u_i}}^2 = |\\alpha_i|^2 - \\alpha_i^*\\inner{s}{u_i} - \\alpha_i\\inner{s}{u_i}^* + |\\inner{s}{u_i}|^2$! Otteniamo così $\\|e\\|^2 = \\Big(\\|s\\|^2 - \\sum_{i=1}^n |\\inner{s}{u_i}|^2\\Big) + \\sum_{i=1}^n \\abs{\\alpha_i - \\inner{s}{u_i}}^2$!',
          speak: 'Ecco la mossa chiave del Teorema della Proiezione, quella che il professore aspetta di vedere sulla lavagna! Sommiamo e sottraiamo alla nostra espressione esattamente la somma da uno ad n dei moduli al quadrato del prodotto scalare tra s e u con i. Il pezzo col segno meno lo teniamo a sinistra insieme a norma di s al quadrato: è un numero fisso che non dipende dagli alfa con i. Il pezzo col segno più lo portiamo dentro la sommatoria insieme agli altri tre termini: guarda che meraviglia, i quattro termini insieme sono esattamente il modulo al quadrato di alfa con i meno il prodotto scalare tra s e u con i!',
          formula: {
            tex: '\\|e\\|^2 = \\underbrace{\\|s\\|^2 - \\sum_{i=1}^{n}|\\inner{s}{u_i}|^2}_{\\text{fisso (non dipende da }\\alpha_i\\text{)}} + \\underbrace{\\sum_{i=1}^{n}\\abs{\\alpha_i - \\inner{s}{u_i}}^2}_{\\ge\\,0}',
            meaning: 'Questa formula dice TUTTO in una sola riga!'
          }
        },
        {
          phase: 1,
          label: '2 · Passi 4–5: minimo assoluto $\\alpha_i = \\inner{s}{u_i}$ e verifica di ortogonalità $e \\perp S_n$',
          text: 'Poiché $\\sum_{i=1}^n \\abs{\\alpha_i - \\inner{s}{u_i}}^2 \\ge 0$, il minimo assoluto si raggiunge <strong>se e solo se ogni addendo vale zero</strong>, cioè $\\alpha_i = \\inner{s}{u_i}$ per ogni $i = 1, \\dots, n$, con errore minimo $\\|e_{\\min}\\|^2 = \\|s\\|^2 - \\sum_{i=1}^n |\\inner{s}{u_i}|^2$. Infine verifichiamo che $e = s - \\tilde{s}_n$ è ortogonale a ogni $u_j$: $\\inner{s - \\tilde{s}_n}{u_j} = \\inner{s}{u_j} - \\sum_{i=1}^n \\inner{s}{u_i}\\underbrace{\\inner{u_i}{u_j}}_{\\delta_{ij}} = \\inner{s}{u_j} - \\inner{s}{u_j} = 0$! Quindi $e \\perp S_n$!',
          speak: 'Adesso chiudiamo in due secondi! Siccome la seconda sommatoria è fatta di numeri maggiori o uguali a zero, il minimo assoluto dell’errore si ottiene se e solo se ogni singolo quadrato si annulla, cioè scegliendo alfa con i uguale al prodotto scalare tra s e u con i! In corrispondenza di questa scelta l’errore minimo vale norma di s al quadrato meno la somma dei moduli al quadrato dei prodotti scalari. E infine verifichiamo l’ortogonalità: il prodotto scalare tra s meno s tilde con n e un generico versore u con j fa prodotto scalare tra s e u con j meno sé stesso, cioè esattamente zero! Essendo ortogonale a tutta la base, l’errore è ortogonale a tutto il sottospazio S con n! Teorema della Proiezione dimostrato!',
          formula: {
            tex: '\\tilde{s}_n(t) = \\sum_{i=1}^{n}\\inner{s}{u_i}u_i(t), \\qquad \\inner{s - \\tilde{s}_n}{u_j} = \\inner{s}{u_j} - \\inner{s}{u_j} = 0 \\;\\blacksquare',
            meaning: 'E se la base $\\{s_1,\\dots,s_n\\}$ NON è ortonormale? Basta risolvere $G^T\\boldsymbol{\\alpha} = [\\inner{s}{s_j}]$!'
          }
        }
      ],
      buildSvg: buildStep3
    },
    {
      id: 'gram-schmidt-procedura',
      topic: 'Procedura Orale · Gram-Schmidt (🔥 4× Orale)',
      title: '🏆 Procedimento di Ortonormalizzazione di Gram-Schmidt Passo-Passo',
      analogy: 'A ogni nuovo vettore storto togli la sua ombra sui versori già dritti: il pezzo che resta è per forza a 90°, lo dividi per la sua lunghezza e hai il nuovo versore!',
      canvasTag: 'SVG Vettoriale · Costruzione Gram-Schmidt a 90° passo-passo',
      jumpHref: '#sec-gs',
      jumpLabel: 'Rileggi la procedura di Gram-Schmidt ↓',
      tip: '<strong>Trucco salva-calcoli allo scritto:</strong> ordina sempre i segnali partendo da quelli con <strong>supporti disgiunti</strong> (già ortogonali tra loro!), così risparmi metà degli integrali!',
      beats: [
        {
          phase: 0,
          label: '1 · Passi 1 e 2: normalizzo $s_1(t)$, poi tolgo l’ombra a $s_2(t)$',
          text: 'Dati $n$ segnali $\\{s_1(t), \\dots, s_n(t)\\}$: al <strong>Passo 1</strong> prendiamo $s_1(t)$ (non nullo) e lo normalizziamo: $u_1(t) = \\frac{s_1(t)}{\\|s_1\\|}$ (così $\\|u_1\\| = 1$). Al <strong>Passo 2</strong> prendiamo $s_2(t)$ e gli sottraiamo la sua proiezione su $u_1(t)$: $e_2(t) = s_2(t) - \\inner{s_2}{u_1}u_1(t)$. Se $e_2(t) = 0$ q.o., allora $s_2(t)$ era dipendente da $s_1(t)$ e lo scartiamo! Altrimenti $e_2 \\perp u_1$ (verifica: $\\inner{e_2}{u_1} = \\inner{s_2}{u_1} - \\inner{s_2}{u_1}\\cdot 1 = 0$), e normalizzandolo otteniamo $u_2(t) = \\frac{e_2(t)}{\\|e_2\\|}$!',
          speak: 'Passiamo alla terza domanda d’orale regina del Modulo due: il procedimento di ortonormalizzazione di Gram-Schmidt, chiesto quattro volte negli appelli! È l’applicazione diretta del Teorema della Proiezione appena dimostrato. Partiamo da n segnali storti s uno fino ad s con n. Passo uno: prendi il primo segnale non nullo s uno e dividilo per la sua norma, ottenendo il primo versore u uno lungo esattamente uno. Passo due: prendi s due e togligli la sua ombra lungo u uno, cioè calcola e due uguale s due meno prodotto scalare tra s due e u uno, moltiplicato per u uno! Se e due viene zero quasi ovunque significa che s due era un doppione dipendente da s uno e lo butti via. Altrimenti, per il Teorema della Proiezione, e due è già a novanta gradi rispetto a u uno: ti basta dividerlo per la sua norma per ottenere il secondo versore u due!',
          formula: {
            tex: 'u_1(t) = \\frac{s_1(t)}{\\|s_1\\|}, \\qquad e_2(t) = s_2(t) - \\inner{s_2}{u_1}u_1(t), \\qquad u_2(t) = \\frac{e_2(t)}{\\|e_2\\|}',
            meaning: 'Verifica in 1 riga: $\\inner{e_2}{u_1} = \\inner{s_2}{u_1} - \\inner{s_2}{u_1}\\inner{u_1}{u_1} = 0$ ✓!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo generico $i$: sottrai le proiezioni su TUTTI i versori già pronti!',
          text: 'Al <strong>passo generico $i$</strong>, supposti già costruiti i versori ortonormali $\\{u_1(t), \\dots, u_k(t)\\}$, togliamo a $s_i(t)$ la sua proiezione sull’intero sottospazio già costruito: $e_i(t) = s_i(t) - \\sum_{j=1}^k \\inner{s_i}{u_j}u_j(t)$. Se $e_i(t) = 0$ q.o. lo scartiamo (era linearmente dipendente!); se $e_i(t) \\neq 0$, lo normalizziamo in $u_{k+1}(t) = \\frac{e_i(t)}{\\|e_i\\|}$. Alla fine otteniamo una base ortonormale di $m \\le n$ versori!',
          speak: 'E al passo generico i si fa esattamente la stessa cosa! Supposti già pronti i versori ortonormali da u uno fino a u con k, sottrai ad s con i la somma di tutte le sue proiezioni sui versori già costruiti. Se il residuo e con i si annulla, scarti s con i perché era combinazione lineare dei precedenti; altrimenti lo dividi per la sua norma e aggiungi il nuovo versore alla base. Alla fine ottieni automaticamente una base ortonormale della vera dimensione m minore o uguale ad n del sottospazio!',
          formula: {
            tex: 'e_i(t) = s_i(t) - \\sum_{j=1}^{k}\\inner{s_i}{u_j}u_j(t), \\qquad e_i \\neq 0 \\implies u_{k+1}(t) = \\frac{e_i(t)}{\\|e_i\\|}',
            meaning: 'Con i rettangoli degli esercizi d’esame, partire dai segnali disgiunti trasforma Gram-Schmidt in un gioco da ragazzi!'
          }
        }
      ],
      buildSvg: buildStep4
    },
    {
      id: 'base-reciproca-parseval',
      topic: 'Base Reciproca, Bessel & Parseval',
      title: 'Base Reciproca ($G^{-1}$), Disuguaglianza di Bessel e Uguaglianza di Parseval',
      analogy: 'La Disuguaglianza di Bessel dice che le ombre non possono avere più energia dell’oggetto vero; Parseval dice che se la base è completa non si perde nulla!',
      canvasTag: 'SVG Vettoriale · Base Reciproca G⁻¹ + Bessel → Parseval (100% energia)',
      jumpHref: '#sec-gs',
      jumpLabel: 'Rileggi Base Reciproca & Parseval ↓',
      tip: '<strong>Parseval è il Teorema di Pitagora a infinite dimensioni:</strong> energia nel tempo $\\int |s(t)|^2\\dd t$ = somma dei quadrati delle coordinate $\\sum |\\inner{s}{u_i}|^2$!',
      beats: [
        {
          phase: 0,
          label: '1 · Base Reciproca $\\{r_k(t)\\}$: la scorciatoia matriciale $C = (G^T)^{-1}$',
          text: 'Se lavori con una base generica (non ortogonale) $\\{s_1(t), \\dots, s_n(t)\\}$, la <strong>base reciproca</strong> $\\{r_1(t), \\dots, r_n(t)\\}$ è definita da $\\inner{r_k}{s_j} = \\delta_{kj}$, così le coordinate di ogni segnale $s(t)$ si trovano con un solo prodotto scalare $\\alpha_k = \\inner{s}{r_k}$. Per costruirla allo scritto (Esercizio 2 di Mangione!) basta calcolare $C = (G^T)^{-1}$ (per segnali reali $G^{-1}$): le colonne di $G^{-1}$ sono i coefficienti di $r_1(t), \\dots, r_n(t)$!',
          speak: 'Due ultimi tasselli comodissimi per gli esercizi scritti e per il ponte verso Fourier! Primo: la base reciproca, richiesta nell’Esercizio due punto tre di Mangione. Se la base di partenza non è ortonormale, la base reciproca r con k soddisfa prodotto scalare tra r con k ed s con j uguale al delta di Kronecker. Come la trovi subito allo scritto? Calcoli l’inversa di G trasposto, che per segnali reali è semplicemente G alla meno uno, e leggi le sue colonne: ciascuna colonna ti dà direttamente i coefficienti per scrivere r con k come combinazione lineare dei segnali di partenza!',
          formula: {
            tex: '\\inner{r_k}{s_j} = \\delta_{kj} \\;\\Longleftrightarrow\\; C = (G^T)^{-1} \\quad\\big(\\text{reali: } C = G^{-1}\\big)',
            meaning: 'Vedi l’Esercizio 2 qui sotto con tutti i 9 cofattori svolti uno per uno!'
          }
        },
        {
          phase: 1,
          label: '2 · Disuguaglianza di Bessel e Uguaglianza di Parseval (in 2 righe dal Th. 5!)',
          text: 'Dal Teorema 5 sappiamo che $\\|e_n\\|^2 = \\|s\\|^2 - \\sum_{i=1}^n |\\inner{s}{u_i}|^2 \\ge 0$ per ogni $n$: quindi passando al limite $n \\to \\infty$ vale sempre la <strong>Disuguaglianza di Bessel</strong> $\\sum_{i=1}^{+\\infty} |\\inner{s}{u_i}|^2 \\le \\|s\\|^2$. Se il sistema ortonormale è <strong>completo</strong> (cioè $\\lim_{n\\to\\infty}\\|e_n\\|^2 = 0$, convergenza in media quadratica), otteniamo l’<strong>Uguaglianza di Parseval</strong>: $\\|s\\|^2 = \\sum_{i=1}^{+\\infty} |\\inner{s}{u_i}|^2$!',
          speak: 'Secondo tassello, che prepara il Capitolo tre sulla Serie di Fourier: dal Teorema della Proiezione sappiamo che l’energia dell’errore è sempre maggiore o uguale a zero, quindi la somma delle energie delle proiezioni è sempre minore o uguale all’energia del segnale. Passando al limite per infiniti versori otteniamo la Disuguaglianza di Bessel! E quando il sistema ortonormale è completo, cioè l’errore in media quadratica tende a zero, il minore o uguale diventa un’uguaglianza esatta: è la celebre Uguaglianza di Parseval, il Teorema di Pitagora a infinite dimensioni!',
          formula: {
            tex: '\\sum_{i=1}^{+\\infty}|\\inner{s}{u_i}|^2 \\le \\|s\\|^2 \\;\\text{ (Bessel)} \\qquad\\xrightarrow{\\text{completa}}\\qquad \\|s\\|^2 = \\sum_{i=1}^{+\\infty}|\\inner{s}{u_i}|^2 \\;\\text{ (Parseval)}',
            meaning: 'Esempio d’esame (Es. 6): i soli seni $\\sqrt{2/T}\\sin(2\\pi kt/T)$ sono completi SOLO per i segnali dispari!'
          }
        }
      ],
      buildSvg: buildStep5
    },
    {
      id: 'esercizi-strategia-mod2',
      topic: 'Strategia Esercizi Scritti del Modulo 2',
      title: 'Come Risolvere in Fretta gli Esercizi Scritti di Gram, Proiezione e Gram-Schmidt',
      analogy: 'Con 3 controlli rapidi (diagonale = energie, fattore costante al cubo in det G, partenza dai segnali disgiunti) non sbagli mai un conto!',
      canvasTag: 'SVG Vettoriale · 3 Trucchi Salva-Tempo per gli Esercizi Cap. 2',
      jumpHref: '#sec-esercizi',
      jumpLabel: 'Allenati sui 6 Esercizi Ufficiali ↓',
      tip: '<strong>Errore più frequente allo scritto su $G$:</strong> se raccogli una costante $k$ da una matrice $3\\times 3$, nel determinante esce <strong>$k^3$</strong> (NON $k$!), e nell’inversa $(kM)^{-1} = \\frac{1}{k}M^{-1}$!',
      beats: [
        {
          phase: 0,
          label: '1 · Le 3 mosse rapide sui rettangoli e sulle rampe degli esercizi',
          text: 'Negli esercizi di Mangione (Es. 2) e Comitini (Es. 03): (1) calcola i prodotti scalari tra rettangoli semplicemente moltiplicando <strong>altezze $\\times$ larghezza della sovrapposizione</strong> (senza nemmeno scrivere integrali!); (2) per una rampa contro un rettangolo, l’integrale è l’<strong>area di un trapezio o triangolo</strong>; (3) se $\\det G = 0$ (come nell’Es. 4!), individua a vista quale segnale è combinazione degli altri e <strong>scartalo subito</strong> prima di proiettare!',
          speak: 'Prima di lasciarti ai sei esercizi ufficiali d’esame qui sotto, ti regalo tre trucchi pratici che ti fanno risparmiare dieci minuti allo scritto! Uno: quando calcoli la Matrice di Gram tra impulsi rettangolari, non perdere tempo con gli integrali formali: moltiplica semplicemente le altezze per la lunghezza dell’intervallo in cui i due rettangoli si sovrappongono. Due: se raccogli un fattore come T mezzi fuori da una matrice tre per tre, ricordati che nel determinante esce al cubo, cioè T cubo diviso otto. Tre: quando proietti una rampa su dei rettangoli, i prodotti scalari sono banali aree di triangoli e trapezi!',
          formula: {
            tex: '\\det(k\\,M_{n\\times n}) = k^n \\det(M), \\qquad (k\\,M)^{-1} = \\frac{1}{k} M^{-1}',
            meaning: 'Controlla sempre il risultato di una proiezione su rettangoli disgiunti: l’altezza ottima su ogni rettangolo è la MEDIA del segnale su quell’intervallo!'
          }
        },
        {
          phase: 1,
          label: '2 · Prova subito i 2 Laboratori Live e gli Esercizi 1–6!',
          text: 'Adesso gioca prima col <strong>Lab 1 (Gram)</strong> e col <strong>Lab 2 (Proiezione)</strong>, poi prova a fare da solo almeno gli Esercizi 1, 3 e 4 su carta confrontando ogni passaggio con le soluzioni nascoste!',
          speak: 'Adesso tocca a te: sperimenta i due laboratori interattivi qui sotto, poi prova a svolgere su carta gli esercizi uno, tre e quattro confrontandoli con le soluzioni guidate. Nell’ultimo step facciamo un ripasso lampo da trenta secondi di tutto il Modulo due!',
          formula: {
            tex: '\\text{Lab 1 (Gram)} \\;+\\; \\text{Lab 2 (Proiezione)} \\;+\\; \\text{6 Esercizi Ufficiali}',
            meaning: 'Con questi 6 esercizi copri il 100% delle tipologie di Capitolo 2 chieste all’esame!'
          }
        }
      ],
      buildSvg: buildStep6
    },
    {
      id: 'riepilogo-modulo-2',
      topic: 'Riepilogo Orale 30 Secondi · Modulo 2',
      title: 'Mappa Finale del Modulo 2: Gram (5×), Proiezione (6×) e Gram-Schmidt (4×)',
      analogy: 'Tre pilastri collegati in catena: Gram ti dice quali segnali tenere, Gram-Schmidt li raddrizza a 90°, e la Proiezione trova la migliore approssimazione!',
      canvasTag: 'SVG Vettoriale · Catena d’Oro Modulo 2 (15 Apparizioni Orale!)',
      jumpHref: '#sec-check',
      jumpLabel: 'Spunta i Teoremi 4 e 5 nel Progresso ↓',
      tip: '<strong>Appena spunti i Teoremi 4 e 5 qui sotto</strong>, nella Home vedrai salire subito il tuo avanzamento a <strong>5 / 30 teoremi pronti</strong> (e già i più gettonati della prima parte!)!',
      beats: [
        {
          phase: 0,
          label: '1 · La catena d’oro del Modulo 2 in 30 secondi',
          text: '<strong>1) Teorema di Gram (5×):</strong> dipendenti $\\iff \\det G = 0$ (C.N. con Cramer su $G^T\\mathbf{c}=\\mathbf{0}$; C.S. con Rouché-Capelli e $\\|\\sum\\lambda_i s_i\\|^2 = 0$).<br><strong>2) Teorema della Proiezione (6×):</strong> sviluppo $\\|s - \\sum\\alpha_i u_i\\|^2$ → sommo e sottraggo $\\sum|\\inner{s}{u_i}|^2$ → minimo $\\alpha_i = \\inner{s}{u_i}$ → verifico $\\inner{s - \\tilde{s}_n}{u_j} = 0$.<br><strong>3) Gram-Schmidt (4×):</strong> $u_1 = s_1/\\|s_1\\|$, $e_i = s_i - \\sum_{j=1}^k \\inner{s_i}{u_j}u_j$, normalizzo se $e_i \\neq 0$!',
          speak: 'Chiudiamo il Modulo due con la catena d’oro in trenta secondi! Uno, Teorema di Gram: lineare dipendenza se e solo se det G uguale a zero; la necessaria usa Cramer sul sistema omogeneo, la sufficiente usa Rouché-Capelli e dimostra che la norma al quadrato della combinazione fa zero. Due, Teorema della Proiezione: sviluppi la norma al quadrato dell’errore, sommi e sottrai la somma dei quadrati dei prodotti scalari per completare il quadrato, ricavi alfa con i uguale prodotto scalare tra s e u con i e verifichi l’ortogonalità. Tre, Gram-Schmidt: normalizzi il primo, e a ogni segnale successivo togli la proiezione sui versori già trovati prima di normalizzare! Complimenti, hai conquistato il blocco più richiesto della prima parte: spunta i Teoremi quattro e cinque qui sotto e ci vediamo al Modulo tre!',
          formula: {
            tex: '\\det G = 0 \\;\\longrightarrow\\; \\text{Gram-Schmidt } \\{u_i\\} \\;\\longrightarrow\\; \\tilde{s}_n = \\sum_{i=1}^{n}\\inner{s}{u_i}u_i \\;\\text{ con } e \\perp S_n',
            meaning: 'Modulo 2 completato — ora sei pronto per la Serie di Fourier (Modulo 3)!'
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

  function buildStep0(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 4 (Gram · C.N.): Dipendenti  ⇒  Gᵀc = 0  ⇒  det G = 0', C.cyan);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const c1 = S.addCard(root, 32, 60, 576, 76, {
      tag: 'MATRICE DI GRAM G  (n × n HERMITIANA)',
      line1: 'G_ij = ⟨sᵢ, sⱼ⟩   (diagonale = energie ||sᵢ||²,  G_ji = G_ij*)',
      line2: 'Teorema 4:  {s₁, ..., sₙ} dipendenti  ⇔  det(G) = 0',
      color: C.cyan,
      line2Color: C.emerald
    });
    const a1 = S.addFlowConnector(root, W / 2, 140, 164, 'amber');

    const c2 = S.addCard(root, 32, 168, 576, 76, {
      tag: 'C.N. · PRODOTTO SCALARE DI  Σ cᵢ sᵢ(t) = 0  CON OGNI sⱼ(t)',
      line1: 'Σ cᵢ ⟨sᵢ, sⱼ⟩ = 0  (∀ j = 1,...,n)   ⇔   Gᵀ · c = 0',
      line2: 'Sistema lineare omogeneo con soluzione NON banale c ≠ 0!',
      color: C.amber
    });
    const a2 = S.addFlowConnector(root, W / 2, 248, 272, 'emerald');

    const c3 = S.addCard(root, 32, 276, 576, 78, {
      tag: 'TEOREMA DI CRAMER ⇒ PRIMA FRECCIA DIMOSTRATA ✓',
      line1: 'Soluzione non banale c ≠ 0   ⇒   det(Gᵀ) = det(G) = 0',
      line2: 'Nota da 30 all’orale: la matrice del sistema è Gᵀ, ma det(Gᵀ) = det(G)!',
      color: C.emerald,
      size1: 13
    });

    S.animReveal(tl, c1.g, bt(timing, 0, 0.08), 0.65);
    S.animDraw(tl, a1, 0.4, bt(timing, 1, 0.02));
    S.animReveal(tl, c2.g, bt(timing, 1, 0.14), 0.65);
    S.animDraw(tl, a2, 0.4, bt(timing, 1, 0.56));
    S.animPop(tl, c3.g, bt(timing, 1, 0.68), 0.65);

    return tl;
  }

  function buildStep1(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 4 (Gram · C.S.): det G = 0 ⇒ Rouché-Capelli ⇒ ||Σ λᵢ sᵢ||² = 0 ■', C.emerald);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const c1 = S.addCard(root, 32, 60, 576, 76, {
      tag: 'PASSO 1 · IPOTESI det(Gᵀ) = 0 + ROUCHÉ-CAPELLI',
      line1: '∃ (λ₁,...,λₙ) ≠ 0   tale che   Σᵢ λᵢ ⟨sᵢ, sⱼ⟩ = 0   (∀ j)',
      line2: 'Costruiamo il segnale combinazione lineare:   s(t) = Σᵢ λᵢ sᵢ(t)',
      color: C.violet,
      mono2: true,
      line2Color: C.cyan
    });
    const a1 = S.addFlowConnector(root, W / 2, 140, 164, 'amber');

    const c2 = S.addCard(root, 32, 168, 576, 76, {
      tag: 'PASSO 2 · CALCOLO ||s||² = ⟨s, s⟩ (ATTENZIONE A λⱼ* CONIUGATO!)',
      line1: '||s||² = ⟨Σᵢ λᵢ sᵢ , Σⱼ λⱼ sⱼ⟩ = Σⱼ λⱼ* · ( Σᵢ λᵢ ⟨sᵢ, sⱼ⟩ )',
      line2: 'Dal 2° argomento λⱼ esce CONIUGATO λⱼ* (antilinearità a destra!)',
      color: C.amber,
      line2Color: C.coral
    });
    const a2 = S.addFlowConnector(root, W / 2, 248, 272, 'emerald');

    const c3 = S.addCard(root, 32, 276, 576, 78, {
      tag: 'PASSO 3 · ENERGIA NULLA ⇒ SEGNALI DIPENDENTI ■',
      line1: '||s||² = Σⱼ λⱼ* · 0 = 0   ⇒   s(t) = Σᵢ λᵢ sᵢ(t) = 0 q.o.',
      line2: 'Combinazione nulla con pesi non tutti nulli ⇒ linearmente dipendenti!',
      color: C.emerald,
      size1: 12.8
    });

    S.animReveal(tl, c1.g, bt(timing, 0, 0.08), 0.65);
    S.animDraw(tl, a1, 0.4, bt(timing, 1, 0.02));
    S.animReveal(tl, c2.g, bt(timing, 1, 0.14), 0.65);
    S.animDraw(tl, a2, 0.4, bt(timing, 1, 0.54));
    S.animPop(tl, c3.g, bt(timing, 1, 0.66), 0.7);

    return tl;
  }

  function buildStep2(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 5 (Proiezione · 🔥 6×): L’ombra a 90° minimizza ||e||²!', C.cyan);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    // Piano sottospazio S_n
    const plane = S.el('polygon', {
      points: '70,248 446,258 564,174 188,164',
      fill: 'rgba(56,189,248,0.11)',
      stroke: 'rgba(56,189,248,0.48)',
      'stroke-width': 1.6
    }, root);
    const planeLbl = S.addText(root, 128, 232, 'Sottospazio Sₙ = span{u₁,…,uₙ}', { fill: C.cyan, size: 10.5, mono: true, anchor: 'start' });

    const ox = 186, oy = 214, tipX = 368, tipY = 74, projX = 368, projY = 214;
    const vS = S.addArrow(root, ox, oy, tipX, tipY, 'cyan', { width: 3.2, label: 's (segnale)', ldx: -12, ldy: -10 });
    const vProj = S.addArrow(root, ox, oy, projX, projY, 'emerald', { width: 3.2, label: 's̃ₙ = Σ αᵢ uᵢ', ldx: -20, ldy: 18 });
    const vErr = S.addArrow(root, projX, projY, tipX, tipY + 6, 'coral', { width: 3, label: 'e = s - s̃ₙ ⊥ Sₙ', ldx: 12, ldy: 58 });
    const sq90 = S.el('rect', { x: projX - 14, y: projY - 14, width: 14, height: 14, fill: 'none', stroke: C.emerald, 'stroke-width': 1.8, opacity: 0 }, root);

    // Approssimazione non ottima tratteggiata
    const badG = S.el('g', {}, root);
    S.el('path', { d: `M${ox},${oy} L448,208 L${tipX},${tipY}`, fill: 'none', stroke: C.amber, 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, badG);
    S.addText(badG, 456, 206, 'sₙ non ottima', { fill: C.amber, size: 10.5, mono: true, anchor: 'start' });

    // Beat 1: Card sviluppo ||e||² in basso
    const expCard = S.addCard(root, 28, 276, 584, 84, {
      tag: 'PASSO 2 · SVILUPPO DI ||e||² = ⟨s - sₙ, s - sₙ⟩  (CON ⟨uᵢ, uⱼ⟩ = δᵢⱼ)',
      line1: '||e||² = ||s||²  -  Σ αᵢ*⟨s, uᵢ⟩  -  Σ αᵢ⟨s, uᵢ⟩*  +  Σ |αᵢ|²',
      line2: 'Nota: dal 2° posto di ⟨s, Σ αᵢuᵢ⟩ esce αᵢ* (antilinearità a destra!)',
      color: C.amber,
      size1: 12.2
    });

    S.animReveal(tl, [plane, planeLbl], bt(timing, 0, 0.05), 0.6);
    S.animDraw(tl, vS.line, 0.7, bt(timing, 0, 0.20)); S.animReveal(tl, vS.g, bt(timing, 0, 0.20), 0.4, 0);
    S.animDraw(tl, vProj.line, 0.7, bt(timing, 0, 0.40)); S.animReveal(tl, vProj.g, bt(timing, 0, 0.40), 0.4, 0);
    S.animDraw(tl, vErr.line, 0.7, bt(timing, 0, 0.58)); S.animReveal(tl, vErr.g, bt(timing, 0, 0.58), 0.4, 0);
    tl.to(sq90, { opacity: 1, duration: 0.4 }, bt(timing, 0, 0.72));
    S.animReveal(tl, badG, bt(timing, 0, 0.80), 0.5);
    S.animPop(tl, expCard.g, bt(timing, 1, 0.12), 0.7);

    return tl;
  }

  function buildStep3(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Teorema 5 (Passi 3–5): Completamento del Quadrato + Verifica e ⊥ Sₙ ■', C.emerald);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const c1 = S.addCard(root, 30, 60, 580, 80, {
      tag: 'PASSO 3 (MOSSA CHIAVE!) · SOMMA E SOTTRAI  Σ |⟨s, uᵢ⟩|²',
      line1: '||e||² = ( ||s||² - Σ |⟨s, uᵢ⟩|² )   +   Σ | αᵢ - ⟨s, uᵢ⟩ |²',
      line2: 'Sinistra = termine FISSO   |   Destra = somma di quadrati sempre ≥ 0!',
      color: C.amber,
      size1: 12.6
    });
    const a1 = S.addFlowConnector(root, W / 2, 144, 168, 'emerald');

    const c2 = S.addCard(root, 30, 172, 580, 76, {
      tag: 'PASSO 4 · MINIMO ASSOLUTO (OGNI QUADRATO = 0)',
      line1: 'αᵢ = ⟨s, uᵢ⟩  (∀ i = 1,...,n)   ⇒   s̃ₙ(t) = Σ ⟨s, uᵢ⟩ uᵢ(t)',
      line2: 'Errore minimo:   ||e_min||² = ||s||² - Σ |⟨s, uᵢ⟩|²',
      color: C.emerald,
      mono2: true,
      line2Color: C.cyan
    });
    const a2 = S.addFlowConnector(root, W / 2, 252, 276, 'cyan');

    const c3 = S.addCard(root, 30, 280, 580, 76, {
      tag: 'PASSO 5 · VERIFICA DI ORTOGONALITÀ (MAI DIMENTICARLA ALL’ORALE!)',
      line1: '⟨s - s̃ₙ, uⱼ⟩ = ⟨s, uⱼ⟩ - Σᵢ ⟨s, uᵢ⟩ ⟨uᵢ, uⱼ⟩ = ⟨s, uⱼ⟩ - ⟨s, uⱼ⟩ = 0  ■',
      color: C.cyan,
      size1: 11.8
    });

    S.animReveal(tl, c1.g, bt(timing, 0, 0.10), 0.7);
    S.animDraw(tl, a1, 0.4, bt(timing, 1, 0.02));
    S.animReveal(tl, c2.g, bt(timing, 1, 0.14), 0.65);
    S.animDraw(tl, a2, 0.4, bt(timing, 1, 0.52));
    S.animPop(tl, c3.g, bt(timing, 1, 0.64), 0.7);

    return tl;
  }

  function buildStep4(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Gram-Schmidt (🔥 4×): Togli l’ombra ⟨s₂, u₁⟩u₁ → resta e₂ a 90° → normalizza!', C.violet);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const ox = 152, oy = 232;
    const u1 = S.addArrow(root, ox, oy, ox + 178, oy, 'emerald', { width: 3.2, label: 'u₁ = s₁/||s₁||', ldx: 10, ldy: 4 });
    const s2 = S.addArrow(root, ox, oy, ox + 136, oy - 142, 'cyan', { width: 3, label: 's₂ (storto)', ldx: 10, ldy: -4 });

    // Ombra ambrata + linea verticale residuo e2
    const shadow = S.el('line', { x1: ox, y1: oy + 6, x2: ox + 136, y2: oy + 6, stroke: C.amber, 'stroke-width': 3.6, 'stroke-linecap': 'round' }, root);
    const shadowLbl = S.addText(root, ox + 68, oy + 22, 'ombra ⟨s₂, u₁⟩ u₁', { fill: C.amber, size: 10.5, mono: true });
    const drop = S.el('line', { x1: ox + 136, y1: oy, x2: ox + 136, y2: oy - 142, stroke: C.coral, 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, root);
    const dropLbl = S.addText(root, ox + 150, oy - 72, 'e₂ = s₂ - ⟨s₂,u₁⟩u₁', { fill: C.coral, size: 10.5, mono: true, anchor: 'start' });

    const u2 = S.addArrow(root, ox, oy, ox, oy - 142, 'violet', { width: 3.2, label: 'u₂ = e₂/||e₂|| (90°!)', ldx: 10, ldy: 4 });
    const sq = S.el('rect', { x: ox, y: oy - 14, width: 14, height: 14, fill: 'none', stroke: C.violet, 'stroke-width': 1.8, opacity: 0 }, root);

    // Beat 1: Formula passo generico i in basso
    const genCard = S.addCard(root, 32, 278, 576, 80, {
      tag: 'PASSO GENERICO i  (SU TUTTI I VERSORI GIÀ COSTRUITI {u₁,…,uₖ})',
      line1: 'eᵢ(t) = sᵢ(t) - Σ_{j=1}^{k} ⟨sᵢ, uⱼ⟩ uⱼ(t)',
      line2: 'Se eᵢ = 0 q.o. → SCARTA (dipendente!)  |  Se eᵢ ≠ 0 → u_{k+1} = eᵢ / ||eᵢ||',
      color: C.violet,
      size1: 12.6,
      line2Color: C.emerald
    });

    S.animDraw(tl, u1.line, 0.65, bt(timing, 0, 0.08)); S.animReveal(tl, u1.g, bt(timing, 0, 0.08), 0.4, 0);
    S.animDraw(tl, s2.line, 0.65, bt(timing, 0, 0.24)); S.animReveal(tl, s2.g, bt(timing, 0, 0.24), 0.4, 0);
    S.animDraw(tl, shadow, 0.6, bt(timing, 0, 0.42)); S.animReveal(tl, shadowLbl, bt(timing, 0, 0.46), 0.4);
    S.animDraw(tl, drop, 0.6, bt(timing, 0, 0.58)); S.animReveal(tl, dropLbl, bt(timing, 0, 0.62), 0.4);
    S.animDraw(tl, u2.line, 0.7, bt(timing, 0, 0.74)); S.animReveal(tl, u2.g, bt(timing, 0, 0.74), 0.4, 0);
    tl.to(sq, { opacity: 1, duration: 0.35 }, bt(timing, 0, 0.84));
    S.animPop(tl, genCard.g, bt(timing, 1, 0.12), 0.7);

    return tl;
  }

  function buildStep5(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Base Reciproca C = (Gᵀ)⁻¹   |   Bessel (≤ ||s||²) → Parseval (= ||s||²)', C.emerald);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const recCard = S.addCard(root, 34, 60, 572, 92, {
      tag: '1 · BASE RECIPROCA {r₁,…,rₙ} (SCORCIATOIA ESERCIZIO 2 MANGIONE)',
      line1: '⟨rₖ, sⱼ⟩ = δₖⱼ   ⇔   C = (Gᵀ)⁻¹   (per segnali reali: C = G⁻¹)',
      line2: 'Le colonne di G⁻¹ danno subito i coefficienti di r₁(t),…,rₙ(t)!',
      color: C.cyan
    });

    // Barra animata energia: Bessel -> Parseval (100%)
    const meterG = S.el('g', {}, root);
    S.addText(meterG, W / 2, 186, 'ENERGIA TOTALE DEL SEGNALE  ||s||² = 100%', { fill: C.amber, size: 11.5, mono: true });
    S.el('rect', { x: 48, y: 204, width: 544, height: 42, rx: 10, fill: 'rgba(30,41,59,0.9)', stroke: C.axis, 'stroke-width': 1.5 }, meterG);
    const fillBar = S.el('rect', { x: 48, y: 204, width: 544, height: 42, rx: 10, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 2.2 }, meterG);
    const barTxt = S.addText(meterG, W / 2, 225, 'Σ |⟨s, uᵢ⟩|²  ≤  ||s||²  (Bessel)   →   =  ||s||²  (Parseval!)', { fill: C.bright, size: 11.5, mono: true });

    const parsCard = S.addCard(root, 34, 272, 572, 82, {
      tag: '2 · DAL TEOREMA 5 IN DUE RIGHE: BESSEL → PARSEVAL',
      line1: 'Base ortonormale completa  ⇒  ||s||² = ∫|s(t)|² dt = Σ |⟨s, uᵢ⟩|²',
      line2: 'È il Teorema di Pitagora a infinite dimensioni (ponte per Fourier!)',
      color: C.emerald
    });

    S.animReveal(tl, recCard.g, bt(timing, 0, 0.08), 0.65);
    S.animReveal(tl, meterG, bt(timing, 1, 0.04), 0.5);
    tl.fromTo(fillBar,
      { scaleX: 0.12, transformOrigin: 'left center' },
      { scaleX: 0.68, duration: 1.4, ease: 'power2.out' },
      bt(timing, 1, 0.14)
    );
    tl.to(fillBar,
      { scaleX: 1.0, duration: 1.4, ease: 'power2.inOut' },
      bt(timing, 1, 0.56)
    );
    S.animReveal(tl, barTxt, bt(timing, 1, 0.2), 0.4, 0);
    S.animPop(tl, parsCard.g, bt(timing, 1, 0.62), 0.65);

    return tl;
  }

  function buildStep6(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, '3 Trucchi Salva-Tempo per gli Esercizi Scritti del Capitolo 2', C.amber);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const t1 = S.addCard(root, 34, 64, 572, 78, {
      tag: 'TRUCCO 1 · PRODOTTI SCALARI TRA RETTANGOLI (ZERO INTEGRALI!)',
      line1: '⟨sᵢ, sⱼ⟩  =  altezze  ×  larghezza della sovrapposizione',
      line2: 'E per una rampa contro un rettangolo: area di un trapezio/triangolo!',
      color: C.cyan
    });
    const t2 = S.addCard(root, 34, 162, 572, 78, {
      tag: 'TRUCCO 2 · COSTANTE FUORI DA UNA MATRICE n × n',
      line1: 'det(k · M_{n×n}) = kⁿ · det(M)     |     (k · M)⁻¹ = (1/k) · M⁻¹',
      line2: 'Su una 3×3 il fattore T/2 esce al CUBO: (T/2)³ = T³/8!',
      color: C.amber,
      line2Color: C.coral
    });
    const t3 = S.addCard(root, 34, 260, 572, 82, {
      tag: 'TRUCCO 3 · ORDINE FURBO IN GRAM-SCHMIDT & PROIEZIONE',
      line1: 'Parti sempre dai segnali DISGIUNTI (⟨sᵢ, sⱼ⟩ = 0)  →  metà conti!',
      line2: 'Se det G = 0, scarta subito il segnale dipendente prima di proiettare!',
      color: C.emerald
    });

    S.animPop(tl, t1.g, bt(timing, 0, 0.08), 0.6);
    S.animPop(tl, t2.g, bt(timing, 0, 0.38), 0.6);
    S.animPop(tl, t3.g, bt(timing, 0, 0.68), 0.6);
    tl.to([t1.rect, t2.rect, t3.rect], { strokeWidth: 2.6, duration: 0.45, stagger: 0.15 }, bt(timing, 1, 0.15));

    return tl;
  }

  function buildStep7(svg, gsap, timing, S) {
    const { root, W } = S.setupBoard(svg, 640, 380);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const pill = S.addPill(root, W / 2, 12, 'Mappa Finale Modulo 2 · 15 Apparizioni agli Orali di Garbo!', C.cyan);
    S.animReveal(tl, pill, bt(timing, 0, 0), 0.5, -6);

    const a12 = S.addArrow(root, 206, 178, 232, 178, 'amber', { width: 2.6 });
    const a23 = S.addArrow(root, 408, 178, 434, 178, 'amber', { width: 2.6 });

    const n1 = S.addCard(root, 24, 108, 180, 140, {
      tag: '1 · GRAM (🔥 5×)',
      line1: 'dip. ⇔ det G = 0',
      line2: 'Cramer + Rouché-Cap.',
      color: C.cyan
    });
    const n2 = S.addCard(root, 232, 108, 176, 140, {
      tag: '2 · GRAM-SCHMIDT (4×)',
      line1: 'eᵢ = sᵢ - Σ⟨sᵢ,uⱼ⟩uⱼ',
      line2: 'u = eᵢ / ||eᵢ||',
      color: C.violet
    });
    const n3 = S.addCard(root, 436, 108, 180, 140, {
      tag: '3 · PROIEZIONE (🔥 6×)',
      line1: 'αᵢ = ⟨s, uᵢ⟩',
      line2: 'quadrato + e ⊥ Sₙ',
      color: C.emerald
    });

    const foot = S.addCard(root, 54, 282, 532, 66, {
      tag: 'PROSSIMO TRAGUARDO',
      line1: 'Spunta Th. 4 e Th. 5 qui sotto → 5 / 30 teoremi pronti! Avanti al Modulo 3!',
      color: C.amber,
      size1: 11.4
    });

    S.animPop(tl, n1.g, bt(timing, 0, 0.05), 0.6);
    S.animDraw(tl, a12.line, 0.4, bt(timing, 0, 0.25));
    S.animPop(tl, n2.g, bt(timing, 0, 0.30), 0.6);
    S.animDraw(tl, a23.line, 0.4, bt(timing, 0, 0.52));
    S.animPop(tl, n3.g, bt(timing, 0, 0.58), 0.6);
    S.animReveal(tl, foot.g, bt(timing, 0, 0.80), 0.6);

    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
