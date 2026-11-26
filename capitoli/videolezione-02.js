/* ==========================================================================
   VIDEOLEZIONE INTERATTIVA — CAPITOLO 02 (Teoria dei Segnali, 9 CFU)
   Rappresentazione Vettoriale dei Segnali e Spazi di Hilbert
   12 step sequenziali pensati per chi parte da zero:
   - Spiegazione didattica in parole semplicissime + analogie quotidiane
   - Comparsa progressiva delle formule con KaTeX
   - 12 lavagne Canvas 2D animate sincronizzate (zero sovrapposizioni!)
   - Lettura ad alta voce in italiano via Web Speech API (con fallback timer)
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. I 12 STEP DELLA VIDEOLEZIONE DEL CAPITOLO 02
     ------------------------------------------------------------------------ */
  const STEPS = [
    {
      id: 'segnali-come-frecce',
      topic: '2.1 · L’idea geniale del Capitolo 2',
      title: 'Trattare i segnali come semplici frecce!',
      analogy: 'Una freccia 2D ha 2 numeri, una 3D ne ha 3: un segnale è una freccia con infiniti numeri!',
      canvasTag: 'Da freccia 2D a segnale in L²',
      jumpHref: '#sec-segnali-vettori',
      jumpLabel: 'Vai agli appunti §2.1 ↓',
      tip: '<strong>Perché questo capitolo è il cuore del corso?</strong> Perché una volta capito che i segnali sono frecce, tutta la <strong>Serie di Fourier</strong> (Capitolo 3) sarà solo "trovare le coordinate di una freccia"!',
      beats: [
        {
          label: 'Dimentica la paura delle funzioni',
          text: 'Nel Capitolo 1 abbiamo visto che i segnali di energia finita vivono in uno <strong>Spazio di Hilbert</strong> chiamato $\\Ltwo$. Oggi scopriamo a cosa serve davvero questa parolona: ci permette di trattare qualsiasi onda $s(t)$ <strong>esattamente come una freccia della geometria</strong>!',
          speak: 'Benvenuto nel Capitolo due! Nel primo capitolo abbiamo scoperto che i segnali di energia finita vivono nello spazio di Hilbert elle due. Oggi vediamo perché è un’idea geniale: possiamo trattare qualsiasi onda s di t esattamente come una semplice freccia della geometria!'
        },
        {
          label: 'Lunghezza e Distanza di un segnale',
          text: 'Una freccia ha una <strong>lunghezza</strong> (norma) e una <strong>distanza</strong> da un’altra freccia. Per un segnale è identico: la sua lunghezza è la radice dell’energia $\\|s\\| = \\sqrt{E_s}$, e la distanza tra due segnali $s_1$ e $s_2$ misura quanto sono "diversi" (l’energia della loro differenza!).',
          speak: 'Come ogni freccia, un segnale ha una sua lunghezza, che si chiama norma ed è la radice della sua energia. E ha una distanza da un altro segnale, che misura quanto i due segnali sono diversi tra loro.',
          formula: {
            tex: '\\|s\\| = \\sqrt{\\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t} = \\sqrt{E_s}, \\qquad d(s_1, s_2) = \\|s_1 - s_2\\|',
            meaning: 'Se $d(s_1, s_2) = 0$, i due segnali sono <strong>uguali quasi ovunque (q.o.)</strong>: in $\\Ltwo$ rappresentano la stessa freccia!'
          }
        },
        {
          label: 'Cosa possiamo farci?',
          text: 'Grazie a questo trucco geometrico, in questo capitolo impareremo 4 cose potentissime: capire se dei segnali sono "doppioni" (<strong>Gram</strong>), trovare l’approssimazione migliore di un segnale (<strong>Proiezione</strong>), raddrizzare segnali storti (<strong>Gram-Schmidt</strong>) e scomporli in pezzi infiniti (<strong>Parseval</strong>)!',
          speak: 'Trattando i segnali come frecce potremo fare quattro magie fondamentali per l’esame: capire se ci sono doppioni con il teorema di Gram, trovare la migliore approssimazione con il teorema della proiezione, raddrizzare i segnali con Gram-Schmidt e conservare l’energia con Parseval!'
        }
      ],
      draw: drawStep0
    },
    {
      id: 'prodotto-scalare',
      topic: '2.1 · Il rilevatore di somiglianza',
      title: 'Il Prodotto Scalare tra due segnali',
      analogy: 'È una bilancia che misura quanto due onde vanno d’accordo (o se sono a $90^\\circ$!).',
      canvasTag: 'Prodotto scalare e ortogonalità',
      jumpHref: '#sec-segnali-vettori',
      jumpLabel: 'Vedi le proprietà del prodotto scalare ↓',
      tip: '<strong>Trucco velocissimo allo scritto:</strong> se due segnali vivono su intervalli che <strong>non si toccano mai</strong> (supporti disgiunti), il loro prodotto scalare è <strong>SUBITO ZERO</strong> senza fare nessun integrale!',
      beats: [
        {
          label: 'Come si calcola tra due onde?',
          text: 'Per due frecce 2D fai $x_1 x_2 + y_1 y_2$. Per due segnali continui $s_1(t)$ e $s_2(t)$ fai la stessa cosa su tutti gli istanti: li moltiplichi punto per punto (mettendo il complesso coniugato $^*$ sul secondo!) e sommi tutto con un integrale.',
          speak: 'Per misurare l’angolo e la somiglianza tra due segnali usiamo il prodotto scalare. Come funziona? Moltiplichi il primo segnale per il complesso coniugato del secondo in ogni istante, e fai l’integrale su tutto il tempo.',
          formula: {
            tex: '\\inner{s_1}{s_2} = \\int_{-\\infty}^{+\\infty} s_1(t)\\,s_2^*(t)\\dd t',
            meaning: 'Se i segnali sono reali, l’asterisco $^*$ non fa nulla: è solo $\\int s_1(t) s_2(t)\\dd t$!'
          }
        },
        {
          label: 'Attento all’ordine e al coniugato!',
          text: 'Se scambi $s_1$ e $s_2$, il risultato si coniuga ($\\inner{s_2}{s_1} = \\inner{s_1}{s_2}^*$). E ricorda la regola del corso di Garbo: le costanti escono <strong>uguali a sinistra</strong> ($\\inner{\\alpha s_1}{s_2} = \\alpha\\inner{s_1}{s_2}$), ma escono <strong>coniugate a destra</strong> ($\\inner{s_1}{\\alpha s_2} = \\alpha^*\\inner{s_1}{s_2}$)!',
          speak: 'Ricorda una regola d’oro del professor Garbo: le costanti escono normali dal primo posto a sinistra, ma escono coniugate dal secondo posto a destra! E se i segnali sono reali, scambiare l’ordine non cambia niente.',
          formula: {
            tex: '\\inner{\\alpha s_1}{s_2} = \\alpha\\inner{s_1}{s_2}, \\qquad \\inner{s_1}{\\alpha s_2} = \\alpha^*\\inner{s_1}{s_2}',
            meaning: 'Si dice: <strong>lineare</strong> nel primo argomento, <strong>antilineare</strong> nel secondo.'
          }
        },
        {
          label: 'Quando sono ortogonali? ($\\inner{s_1}{s_2} = 0$)',
          text: 'Guarda l’animazione: finché i due impulsi si sovrappongono, l’area del prodotto (in giallo) è positiva. Ma appena si separano (supporti disgiunti!), oppure quando le parti positive e negative si cancellano a vicenda, l’integrale fa <strong>zero</strong>: i due segnali sono <strong>ortogonali</strong> ($s_1 \\perp s_2$)!',
          speak: 'Guarda sul grafico: finché i due segnali si sovrappongono l’area gialla del prodotto è diversa da zero. Appena si separano e non si toccano più, l’area diventa zero: vuol dire che sono ortogonali, cioè perpendicolari come due frecce a novanta gradi!',
          formula: {
            tex: 's_1 \\perp s_2 \\iff \\inner{s_1}{s_2} = 0 \\qquad (\\text{es. se } \\operatorname{supp} s_1 \\cap \\operatorname{supp} s_2 = \\emptyset)',
            meaning: 'Due segnali ortogonali non si "danno fastidio": vale Pitagora $\\|s_1+s_2\\|^2 = \\|s_1\\|^2 + \\|s_2\\|^2$!'
          }
        }
      ],
      draw: drawStep1
    },
    {
      id: 'dipendenza-lineare',
      topic: '2.2 · Riconoscere i doppioni',
      title: 'Indipendenza e Dipendenza Lineare (senza misteri)',
      analogy: 'Se hai una banconota da 5€ e una da 10€, avere anche un biglietto da 15€ non aggiunge nulla di nuovo: è la somma degli altri due!',
      canvasTag: 'Esempio visivo: s₂ = s₁ - s₃ (doppione!)',
      jumpHref: '#sec-gram',
      jumpLabel: 'Vai alla sezione su Indipendenza e Gram ↓',
      tip: '<strong>Cosa vuol dire in pratica?</strong> Se tra 3 segnali uno è un doppione degli altri due, lo spazio che generano non ha dimensione 3, ma solo <strong>dimensione 2</strong>: il doppione puoi buttarlo via!',
      beats: [
        {
          label: 'Cosa significa "linearmente dipendenti"?',
          text: 'Immagina di avere 3 segnali $s_1, s_2, s_3$. Si dicono <strong>linearmente dipendenti</strong> se almeno uno di loro è un <strong>doppione</strong> che puoi fabbricare sommando gli altri moltiplicati per dei numeri!',
          speak: 'Spesso agli studenti la frase linearmente dipendenti sembra astratta, ma vuol dire una cosa semplicissima: hai un doppione! Cioè uno dei tuoi segnali si può costruire esattamente combinando gli altri.'
        },
        {
          label: 'Guarda l’esempio vero d’esame (Comitini Es. 3)!',
          text: 'Guarda sul grafico: $s_1(t)$ è un blocco alto $+1$ su $[0, T]$, e $s_3(t)$ è un blocco basso $-1$ su $[-T/2, 0]$. Se fai $s_1(t) - s_3(t)$ (cioè ribalti $s_3$ verso l’alto e lo incolli a $s_1$), ottieni <strong>esattamente</strong> il blocco lungo $s_2(t)$ su $[-T/2, T]$!',
          speak: 'Guarda questo esempio reale degli esercizi del corso: s uno è un rettangolo da zero a T, ed s tre è un rettangolo negativo da meno T mezzi a zero. Se fai s uno meno s tre, i due mattoncini si incollano perfettamente e formano s due! Quindi s due è un doppione!',
          formula: {
            tex: 's_2(t) = s_1(t) - s_3(t) \\iff 1\\cdot s_1(t) - 1\\cdot s_2(t) - 1\\cdot s_3(t) = 0',
            meaning: 'Abbiamo trovato costanti $(c_1, c_2, c_3) = (1, -1, -1)$ NON tutte nulle che danno zero: sono <strong>dipendenti</strong>!'
          }
        },
        {
          label: 'E la definizione ufficiale?',
          text: 'Al contrario, i segnali sono <strong>linearmente indipendenti</strong> se l’<em>unico</em> modo per ottenere il segnale nullo combinandoli è mettere tutti i pesi uguali a zero ($c_1 = c_2 = \\dots = c_n = 0$). Ma come facciamo a verificarlo quando a occhio non si vede? Con la <strong>Matrice di Gram</strong>!',
          speak: 'Invece i segnali sono linearmente indipendenti quando nessuno è ottenibile dagli altri: l’unico modo per fare zero è mettere tutti i coefficienti a zero. E se a occhio non riesci a capirlo? Ci pensa la matrice di Gram nel prossimo step!',
          formula: {
            tex: '\\sum_{i=1}^{n} c_i s_i = 0 \\;\\Longrightarrow\\; c_1 = c_2 = \\dots = c_n = 0 \\quad (\\text{indipendenti})',
            meaning: 'Ogni segnale indipendente porta una "direzione nuova" che gli altri non riescono a coprire.'
          }
        }
      ],
      draw: drawStep2
    },
    {
      id: 'matrice-di-gram',
      topic: '2.2 · La tabella delle somiglianze',
      title: 'La Matrice di Gram $G$',
      analogy: 'È come la tabella delle distanze tra città su una cartina stradale: incroci riga $i$ e colonna $j$ e leggi $\\inner{s_i}{s_j}$.',
      canvasTag: 'Struttura della Matrice di Gram 3×3',
      jumpHref: '#sec-gram',
      jumpLabel: 'Guarda esempi completi di Matrice di Gram ↓',
      tip: '<strong>Risparmia metà dei calcoli!</strong> Per segnali <strong>reali</strong>, la Matrice di Gram è sempre <strong>simmetrica</strong> ($G_{21} = G_{12}$, $G_{31} = G_{13}$, ecc.): calcola solo la diagonale e il triangolo sopra, e ricopia sotto!',
      beats: [
        {
          label: 'Come si costruisce?',
          text: 'Hai $n$ segnali $s_1, s_2, \\dots, s_n$. Costruisci una tabella quadrata $n \\times n$ chiamata <strong>Matrice di Gram $G$</strong>: nella casella alla riga $i$ e colonna $j$ scrivi semplicemente il prodotto scalare $\\inner{s_i}{s_j}$!',
          speak: 'Costruire la matrice di Gram è meccanico e semplicissimo: fai una griglia quadrata con tante righe e colonne quanti sono i segnali. Nella casella alla riga i e colonna j metti semplicemente il prodotto scalare tra s con i ed s con j.',
          formula: {
            tex: 'G = \\begin{bmatrix} \\inner{s_1}{s_1} & \\inner{s_1}{s_2} & \\cdots & \\inner{s_1}{s_n} \\\\ \\inner{s_2}{s_1} & \\inner{s_2}{s_2} & \\cdots & \\inner{s_2}{s_n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ \\inner{s_n}{s_1} & \\inner{s_n}{s_2} & \\cdots & \\inner{s_n}{s_n} \\end{bmatrix}',
            meaning: 'Elemento generico: $G_{ij} = \\inner{s_i}{s_j}$.'
          }
        },
        {
          label: 'Cosa c’è sulla diagonale (in verde)?',
          text: 'Guarda le caselle verdi in diagonale ($i = j$): contengono $\\inner{s_i}{s_i} = \\|s_i\\|^2$, cioè l’<strong>energia di ogni singolo segnale</strong>! Sono quindi sempre numeri reali $\\ge 0$.',
          speak: 'Guarda le caselle verdi sulla diagonale principale: sono il prodotto scalare di ogni segnale con se stesso, cioè esattamente la sua energia! Quindi sulla diagonale avrai sempre numeri reali positivi.'
        },
        {
          label: 'Cosa c’è fuori dalla diagonale (in azzurro)?',
          text: 'Le caselle fuori dalla diagonale misurano la "sovrapposizione" tra coppie di segnali diversi. La matrice è <strong>hermitiana</strong> ($G_{ji} = G_{ij}^*$), e se i segnali sono reali è proprio <strong>simmetrica</strong>! Se poi i segnali sono tutti ortogonali tra loro, fuori dalla diagonale ci sono solo ZERI (matrice diagonale)!',
          speak: 'Fuori dalla diagonale ci sono i prodotti misti tra segnali diversi. Siccome la matrice è hermitiana, per segnali reali è simmetrica: puoi calcolare solo metà delle caselle! E se i segnali sono già ortogonali, fuori dalla diagonale vengono tutti zeri.',
          formula: {
            tex: 'G_{ii} = \\|s_i\\|^2 \\ge 0, \\qquad G_{ji} = G_{ij}^* \\quad (\\text{reali: } G_{ji} = G_{ij})',
            meaning: 'Se $\{u_i\}$ è addirittura una base <strong>ortonormale</strong>, allora $G = I$ (la matrice identità con tutti $1$ in diagonale!).'
          }
        }
      ],
      draw: drawStep3
    },
    {
      id: 'teorema-di-gram',
      topic: '2.2 · ORALE #4 (chiesto in ogni appello!)',
      title: 'Il Teorema di Gram: $\\det G = 0 \\iff$ Dipendenti',
      analogy: 'Il determinante di Gram è il "volume" formato dalle frecce: se una freccia è schiacciata sulle altre (doppione), il volume crolla a ZERO!',
      canvasTag: 'Test live: det(G) al variare della sovrapposizione',
      jumpHref: '#sec-teorema-gram',
      jumpLabel: 'Leggi la dimostrazione completa riga per riga ↓',
      tip: '<strong>All’orale fai attenzione a entrambi i versi!</strong> Il prof vuole vedere SIA la <em>Condizione Necessaria</em> (da $\\sum c_i s_i = 0$ a $\\det G = 0$ con Cramer) SIA la <em>Condizione Sufficiente</em> (da $\\det G = 0$ a $\\|s\\|^2 = 0$ con Rouché-Capelli)!',
      beats: [
        {
          label: 'L’enunciato (semplicissimo!)',
          text: '<strong>Teorema di Gram:</strong> $n$ segnali $\\{s_1, \\dots, s_n\\}$ sono <strong>linearmente dipendenti</strong> se e solo se il determinante della loro Matrice di Gram è uguale a <strong>zero</strong> ($\\det G = 0$). Guarda sul grafico: più i due rettangoli si sovrappongono, più $\\det G$ scende fino a diventare $0$ quando coincidono!',
          speak: 'Ecco il primo grande teorema d’esame del Capitolo due, chiesto in quasi ogni appello: il Teorema di Gram! Enunciato facilissimo: n segnali sono linearmente dipendenti se e solo se il determinante della matrice di Gram è uguale a zero. Guarda sul grafico: quando i due impulsi diventano identici, il determinante scende a zero!',
          formula: {
            tex: '\\{s_1, \\dots, s_n\\} \\text{ linearmente dipendenti} \\;\\Longleftrightarrow\\; \\det G = 0',
            meaning: 'Al contrario: $\\det G \\neq 0 \\iff$ i segnali sono <strong>linearmente indipendenti</strong>!'
          }
        },
        {
          label: 'Dimostrazione — Andata (Dipendenti $\\Rightarrow \\det G = 0$)',
          text: 'Se sono dipendenti, esistono costanti $c_i$ non tutte nulle tali che $\\sum_{i=1}^n c_i s_i = 0$. Fai il prodotto scalare di entrambi i lati con ogni $s_j$: ottieni un <strong>sistema lineare omogeneo</strong> di $n$ equazioni con matrice dei coefficienti $G^T$ (che ha lo stesso determinante di $G$!). Siccome ha una soluzione non banale, per Cramer deve avere $\\det G = 0$!',
          speak: 'Come si dimostra all’orale? Andata: se i segnali sono dipendenti esiste una loro combinazione con pesi non tutti nulli che fa zero. Facendo il prodotto scalare con ogni segnale s con j ottieni un sistema lineare omogeneo la cui matrice ha lo stesso determinante di G. Poiché ha una soluzione diversa da zero, per Cramer il determinante deve essere zero!',
          formula: {
            tex: '\\sum_{i=1}^n c_i s_i = 0 \\implies \\sum_{i=1}^n c_i \\inner{s_i}{s_j} = 0 \\;(\\forall j) \\implies \\det G = 0',
            meaning: 'Un sistema omogeneo $A\\mathbf{c}=\\mathbf{0}$ ha soluzioni non nulle solo se $\\det A = 0$!'
          }
        },
        {
          label: 'Dimostrazione — Ritorno ($\\det G = 0 \\Rightarrow$ Dipendenti)',
          text: 'Viceversa, se $\\det G = 0$, per Rouché-Capelli il sistema $\\sum_i c_i \\inner{s_i}{s_j} = 0$ ha una soluzione non tutta nulla $\\{\\lambda_i\\}$. Costruisci il segnale $s = \\sum_i \\lambda_i s_i$ e calcola la sua energia $\\|s\\|^2 = \\inner{s}{s}$: portando fuori le somme compare proprio $\\sum_i \\lambda_i\\inner{s_i}{s_j} = 0$! Quindi $\\|s\\|^2 = 0 \\implies s = 0$ q.o.!',
          speak: 'Ritorno: se il determinante è zero, per Rouché-Capelli esiste una soluzione non banale lambda con i. Costruiamo il segnale somma s e calcoliamo la sua norma al quadrato: dentro compare esattamente la somma che vale zero! Quindi la norma è zero, il segnale somma è nullo quasi ovunque, e i segnali sono dipendenti!',
          formula: {
            tex: '\\|s\\|^2 = \\inner{\\sum_i \\lambda_i s_i}{\\sum_j \\lambda_j s_j} = \\sum_{j=1}^n \\lambda_j^* \\underbrace{\\left(\\sum_{i=1}^n \\lambda_i \\inner{s_i}{s_j}\\right)}_{=\\,0} = 0 \\implies s = 0 \\text{ q.o.}',
            meaning: 'È una delle dimostrazioni più eleganti e corte del corso: bastano davvero 4 righe!'
          }
        }
      ],
      draw: drawStep4
    },
    {
      id: 'basi-storte-vs-ortonormali',
      topic: '2.3 · Coordinate di un segnale',
      title: 'Base Generica vs Base Ortonormale',
      analogy: 'Orientarsi a Manhattan (strade tutte a $90^\\circ$ e isolati uguali) vs orientarsi in un labirinto con strade storte!',
      canvasTag: 'Assi storti vs Assi ortonormali',
      jumpHref: '#sec-basi-reciproca',
      jumpLabel: 'Approfondisci Basi e Base Reciproca ↓',
      tip: '<strong>Il superpotere della base ortonormale:</strong> se gli assi sono ortogonali e lunghi $1$ ($\\inner{u_i}{u_j} = \\delta_{ij}$), per trovare la coordinata $\\alpha_i$ non risolvi nessun sistema: fai <strong>un solo prodotto scalare</strong> $\\alpha_i = \\inner{s}{u_i}$!',
      beats: [
        {
          label: 'Cos’è una base per un sottospazio $S_n$?',
          text: 'Se hai $n$ segnali linearmente indipendenti $\\{s_1, \\dots, s_n\\}$, ogni segnale $s$ del loro sottospazio $S_n$ si scrive in modo <strong>unico</strong> come ricetta $s = \\alpha_1 s_1 + \\alpha_2 s_2 + \\dots + \\alpha_n s_n$. I numeri $\\alpha_i$ sono le <strong>coordinate</strong> del segnale!',
          speak: 'Una volta eliminati eventuali doppioni, i segnali indipendenti formano una base del loro sottospazio. Vuol dire che ogni segnale di quello spazio si scrive in un modo unico come somma dei segnali di base moltiplicati per delle coordinate alfa con i.',
          formula: {
            tex: 's = \\sum_{i=1}^{n} \\alpha_i s_i \\qquad (\\text{coordinate } \\alpha_1, \\dots, \\alpha_n \\in \\C)',
            meaning: 'Trovare le coordinate significa capire "quanto di ciascun mattoncino" serve per costruire $s$.'
          }
        },
        {
          label: 'Base generica (assi storti): serve il sistema $G^T \\boldsymbol{\\alpha} = \\mathbf{b}$',
          text: 'Se i segnali della base sono "storti" (non ortogonali), trovare gli $\\alpha_i$ è faticoso: devi fare il prodotto scalare con ogni $s_j$ e risolvere un intero <strong>sistema lineare</strong> con la trasposta della Matrice di Gram!',
          speak: 'Se però la tua base è fatta da segnali storti, cioè non ortogonali tra loro, per trovare le coordinate devi risolvere un intero sistema lineare con la trasposta della matrice di Gram. Più segnali hai, più conti devi fare!',
          formula: {
            tex: 'G^T \\begin{bmatrix} \\alpha_1 \\\\ \\vdots \\\\ \\alpha_n \\end{bmatrix} = \\begin{bmatrix} \\inner{s}{s_1} \\\\ \\vdots \\\\ \\inner{s}{s_n} \\end{bmatrix}',
            meaning: 'Attento alla trasposta $G^T$: nella riga $j$ compare $\\sum_i \\alpha_i \\inner{s_i}{s_j} = \\sum_i G_{ij} \\alpha_i = (G^T\\boldsymbol{\\alpha})_j$!'
          }
        },
        {
          label: 'Base ortonormale (assi dritti lunghi 1): calcolo istantaneo!',
          text: 'Se invece scegliamo una <strong>base ortonormale</strong> $\\{u_1, \\dots, u_n\\}$ — cioè tutti a $90^\\circ$ e lunghi $1$ ($\\inner{u_i}{u_j} = \\delta_{ij}$, il delta di Kronecker) — la matrice di Gram diventa la matrice identità $I$! E ogni coordinata salta fuori <strong>all’istante</strong>: $\\alpha_i = \\inner{s}{u_i}$!',
          speak: 'Guarda invece la magia a destra: se la base è ortonormale, cioè tutti i segnali sono perpendicolari e lunghi uno, la matrice di Gram diventa la matrice identità! Non devi risolvere nessun sistema: ogni coordinata è istantaneamente il prodotto scalare tra s e u con i!',
          formula: {
            tex: '\\inner{u_i}{u_j} = \\delta_{ij} = \\begin{cases} 1 & i=j \\\\ 0 & i\\neq j \\end{cases} \\;\\Longrightarrow\\; \\alpha_i = \\inner{s}{u_i}',
            meaning: 'È per questo che in tutta l’ingegneria amiamo le basi ortonormali!'
          }
        }
      ],
      draw: drawStep5
    },
    {
      id: 'base-reciproca',
      topic: '2.3 · Il trucco della Base Reciproca',
      title: 'La Base Reciproca $\\{r_1, \\dots, r_n\\}$',
      analogy: 'Se hai degli assi storti, la base reciproca sono degli "occhiali speciali" fatti apposta per isolare una coordinata alla volta!',
      canvasTag: 'Base storta {s₁, s₂} e Reciproca {r₁, r₂}',
      jumpHref: '#sec-basi-reciproca',
      jumpLabel: 'Vedi l’esercizio svolto di Mangione sulla Base Reciproca ↓',
      tip: '<strong>Come si calcola all’esame (Esercitazione 2.3 di Mangione)?</strong> Inverti la matrice $G^T$: le <strong>colonne di $(G^T)^{-1}$</strong> ti danno direttamente i coefficienti per scrivere $r_1, r_2, r_3$ come combinazione di $s_1, s_2, s_3$!',
      beats: [
        {
          label: 'A cosa serve la base reciproca?',
          text: 'Supponi di dover usare per forza una base <strong>non ortogonale</strong> $\\{s_1, \\dots, s_n\\}$, ma vuoi comunque trovare la coordinata $\\alpha_j$ con un solo prodotto scalare! Allora costruisci una seconda base $\\{r_1, \\dots, r_n\\}$ (dello stesso spazio) tale che ogni $r_j$ veda <strong>solo</strong> il suo gemello $s_j$ e ignori tutti gli altri!',
          speak: 'A volte sei costretto a lavorare con una base non ortogonale, ma vuoi comunque estrarre ogni coordinata con un solo prodotto scalare. Come si fa? Si costruisce la base reciproca! Ogni vettore r con j è progettato per essere ortogonale a tutti gli s tranne che al suo gemello s con j.',
          formula: {
            tex: '\\inner{s_i}{r_j} = \\delta_{ij} \\quad (\\text{o } \\inner{r_j}{s_i} = \\delta_{ij}) \\;\\Longrightarrow\\; \\alpha_j = \\inner{s}{r_j}',
            meaning: 'Controlla: $\\inner{s}{r_j} = \\inner{\\sum_i \\alpha_i s_i}{r_j} = \\sum_i \\alpha_i \\delta_{ij} = \\alpha_j$! Isola esattamente $\\alpha_j$!'
          }
        },
        {
          label: 'Come la troviamo in pratica? Invertendo $G^T$!',
          text: 'Scrivendo ogni $r_k$ come combinazione dei segnali di base $s_1, \\dots, s_n$ e imponendo $\\inner{r_k}{s_j} = \\delta_{kj}$, ottieni tre sistemi che messi affianco formano un’unica equazione matriciale: $G^T \\cdot C = I$. Quindi le coordinate dei vettori reciproci sono semplicemente la <strong>matrice inversa $(G^T)^{-1}$</strong>!',
          speak: 'E come si trova in pratica negli esercizi? Facilissimo: basta calcolare la matrice inversa di G trasposta! La prima colonna dell’inversa ti dà la ricetta per costruire r uno, la seconda colonna ti dà r due, la terza ti dà r tre!',
          formula: {
            tex: 'G^T \\begin{bmatrix} \\alpha_1 & \\beta_1 & \\gamma_1 \\\\ \\alpha_2 & \\beta_2 & \\gamma_2 \\\\ \\alpha_3 & \\beta_3 & \\gamma_3 \\end{bmatrix} = I \\;\\Longrightarrow\\; C = (G^T)^{-1}',
            meaning: 'Se la base di partenza è già ortonormale ($G = I$), allora $I^{-1} = I$: la base reciproca coincide con la base stessa!'
          }
        }
      ],
      draw: drawStep6
    },
    {
      id: 'teorema-proiezione-idea',
      topic: '2.4 · ORALE #5 (il più chiesto in assoluto!)',
      title: 'Il Teorema della Proiezione: l’ombra a mezzogiorno',
      analogy: 'Un palo inclinato esce dal pavimento: il punto sul pavimento più vicino alla punta è la sua ombra a piombo ($90^\\circ$)!',
      canvasTag: 'Proiezione ortogonale: errore minimo a 90°',
      jumpHref: '#sec-proiezione',
      jumpLabel: 'Gioca col Laboratorio 2 (Proiezione live!) ↓',
      tip: '<strong>Questo è il teorema numero 1 di tutto il corso:</strong> è la base della compressione MP3/JPEG, dei filtri ottimi e della Serie di Fourier!',
      beats: [
        {
          label: 'Il problema della migliore approssimazione',
          text: 'Immagina di avere un segnale complicato $s$ che sta <strong>fuori</strong> dal nostro sottospazio $S_n$ (il "pavimento" azzurro sul grafico). Vogliamo costruire una copia semplificata $\\tilde{s}_n$ <em>dentro</em> $S_n$ che sia <strong>la più vicina possibile</strong> a $s$, cioè che renda minima l’energia dell’errore $\\|e\\|^2 = \\|s - \\tilde{s}_n\\|^2$!',
          speak: 'Eccoci al teorema forse più famoso e più chiesto all’orale di tutto il corso: il Teorema della Proiezione! Immagina che il segnale s sia un’asta che esce fuori dal pavimento S con n. Noi vogliamo trovare sul pavimento il punto più vicino possibile alla punta dell’asta, cioè quello che rende minimo l’errore.',
          formula: {
            tex: '\\text{Cerchiamo } \\tilde{s}_n \\in S_n \\quad\\text{che minimizzi}\\quad \\|e\\|^2 = \\|s - s_n\\|^2',
            meaning: 'L’errore $e = s - s_n$ è il segmento rosso che collega il segnale vero alla sua approssimazione.'
          }
        },
        {
          label: 'La risposta geometrica (a $90^\\circ$!)',
          text: 'Guarda l’animazione: se muovi il punto $s_n$ sul pavimento, il segmento errore rosso si allunga e si accorcia. Quando diventa <strong>il più corto in assoluto</strong>? Esattamente quando cade <strong>perpendicolare ($90^\\circ$)</strong> sul pavimento! Cioè l’errore $e = s - \\tilde{s}_n$ è <strong>ortogonale a tutto $S_n$</strong>!',
          speak: 'Guarda sul grafico il segmento rosso dell’errore mentre il punto si muove sul pavimento: diventa il più corto possibile in un solo punto, esattamente quando cade a piombo a novanta gradi! Quella è la proiezione ortogonale, e l’errore è perpendicolare a tutto il sottospazio!',
          formula: {
            tex: 'e = s - \\tilde{s}_n \\perp S_n \\;\\Longleftrightarrow\\; \\inner{s - \\tilde{s}_n}{u_j} = 0 \\quad \\forall j = 1, \\dots, n',
            meaning: 'Questa condizione di ortogonalità è proprio il <strong>Teorema della Proiezione</strong>!'
          }
        },
        {
          label: 'La formula pronta all’uso (base ortonormale vs generica)',
          text: 'Se hai una <strong>base ortonormale</strong> $\\{u_i\\}$, la migliore approssimazione è istantanea: $\\tilde{s}_n = \\sum_{i=1}^n \\inner{s}{u_i} u_i$. Se hai una <strong>base generica</strong> $\\{s_i\\}$, imponi $\\inner{s - \\sum \\alpha_i s_i}{s_j} = 0$ e ottieni subito il sistema $G^T \\boldsymbol{\\alpha} = [\\inner{s}{s_1}, \\dots, \\inner{s}{s_n}]^T$!',
          speak: 'In pratica hai due formule pronte all’uso: se hai una base ortonormale i coefficienti ottimi sono subito i prodotti scalari tra s e u con i. Se invece la base non è ortonormale, risolvi il sistema G trasposta per alfa uguale ai prodotti scalari tra s ed s con j!',
          formula: {
            tex: '\\tilde{s}_n = \\sum_{i=1}^{n} \\inner{s}{u_i}\\,u_i \\qquad\\Big|\\qquad \\text{energia errore minimo: } \\|e_{\\min}\\|^2 = \\|s\\|^2 - \\sum_{i=1}^n |\\inner{s}{u_i}|^2',
            meaning: 'Nota Pitagora: $\\|s\\|^2 = \\|\\tilde{s}_n\\|^2 + \\|e_{\\min}\\|^2$ perché $\\tilde{s}_n \\perp e_{\\min}$!'
          }
        }
      ],
      draw: drawStep7
    },
    {
      id: 'dimostrazione-proiezione',
      topic: '2.4 · Il trucco algebrico per l’Orale',
      title: 'Dimostrare il Teorema della Proiezione in 4 righe',
      analogy: 'Un gioco di prestigio algebrico: aggiungi e togli lo stesso numero per far apparire un quadrato perfetto!',
      canvasTag: 'Scomposizione dell’errore ||e||²',
      jumpHref: '#sec-proiezione',
      jumpLabel: 'Studia tutti i passaggi della dimostrazione ↓',
      tip: '<strong>La mossa segreta da ricordare all’orale:</strong> dopo aver espanso $\\|s - \\sum \\alpha_i u_i\\|^2$, <strong>somma e sottrai $\\sum_{i=1}^n |\\inner{s}{u_i}|^2$</strong>! Da lì il teorema si chiude da solo!',
      beats: [
        {
          label: 'Passo 1 · Espandi l’energia dell’errore $\\|e\\|^2$',
          text: 'Sia $\\{u_1, \\dots, u_n\\}$ una base ortonormale di $S_n$ e scriviamo una generica approssimazione $s_n = \\sum_{i=1}^n \\alpha_i u_i$. Sviluppiamo $\\|e\\|^2 = \\inner{s - s_n}{s - s_n}$ usando il fatto che $\\inner{u_i}{u_j} = \\delta_{ij}$:',
          speak: 'Vediamo come si dimostra il Teorema della Proiezione all’orale senza mai bloccarsi! Primo passo: prendi una base ortonormale u con i, scrivi un’approssimazione generica con coefficienti alfa con i, ed espandi la norma al quadrato di s meno s con n.',
          formula: {
            tex: '\\|e\\|^2 = \\|s\\|^2 - \\sum_{i=1}^n \\alpha_i^* \\inner{s}{u_i} - \\sum_{i=1}^n \\alpha_i \\inner{s}{u_i}^* + \\sum_{i=1}^n |\\alpha_i|^2',
            meaning: 'Tutto qui: è solo il quadrato di un binomio con i numeri complessi!'
          }
        },
        {
          label: 'Passo 2 · La mossa magica: somma e sottrai $\\sum |\\inner{s}{u_i}|^2$!',
          text: 'Aggiungiamo e togliamo la stessa quantità $\\sum_{i=1}^n |\\inner{s}{u_i}|^2$ (quindi sommiamo $0$!). I termini con $\\alpha_i$ si chiudono magicamente in un <strong>quadrato perfetto</strong> $|\\alpha_i - \\inner{s}{u_i}|^2 \\ge 0$!',
          speak: 'Secondo passo, la mossa chiave: somma e sottrai la somma dei moduli quadri dei prodotti scalari! Come per magia tutti i termini che dipendono da alfa si raccolgono in un quadrato perfetto: modulo di alfa con i meno prodotto scalare di s e u con i, tutto al quadrato!',
          formula: {
            tex: '\\|e\\|^2 = \\underbrace{\\|s\\|^2 - \\sum_{i=1}^n |\\inner{s}{u_i}|^2}_{\\text{fisso, non dipende da } \\alpha_i} + \\underbrace{\\sum_{i=1}^n |\\alpha_i - \\inner{s}{u_i}|^2}_{\\ge\\, 0\\text{ (blocco rosso!)}}',
            meaning: 'Guarda la barra sul grafico: il blocco azzurro è fisso, tu puoi solo rimpicciolire il blocco rosso!'
          }
        },
        {
          label: 'Passo 3 · Azzera il quadrato e verifica l’ortogonalità!',
          text: 'Il minimo assoluto si ha quando il blocco rosso vale <strong>ZERO</strong>, cioè esattamente per $\\alpha_i = \\inner{s}{u_i}$! Infine controlliamo in una riga che l’errore $e = s - \\tilde{s}_n$ è ortogonale a ogni $u_j$: $\\inner{s - \\tilde{s}_n}{u_j} = \\inner{s}{u_j} - \\inner{\\tilde{s}_n}{u_j} = \\inner{s}{u_j} - \\inner{s}{u_j} = 0$! Fatto!',
          speak: 'Terzo e ultimo passo: poiché il quadrato è sempre maggiore o uguale a zero, il minimo si ottiene azzerandolo, cioè scegliendo alfa con i uguale al prodotto scalare tra s e u con i. E in una sola riga si verifica che l’errore ha prodotto scalare zero con ogni vettore della base! Dimostrazione finita!',
          formula: {
            tex: '\\alpha_i = \\inner{s}{u_i} \\;\\Longrightarrow\\; \\inner{s - \\tilde{s}_n}{u_j} = \\inner{s}{u_j} - \\sum_{i=1}^n \\inner{s}{u_i}\\underbrace{\\inner{u_i}{u_j}}_{\\delta_{ij}} = 0 \\;\\blacksquare',
            meaning: 'Semplice, pulita e completa al 100% come sul libro di Garbo!'
          }
        }
      ],
      draw: drawStep8
    },
    {
      id: 'gram-schmidt',
      topic: '2.5 · ORALE (pag. 1 Teoremi teoria!)',
      title: 'Gram-Schmidt: la "macchina raddrizza-segnali"',
      analogy: 'Hai due bastoncini inclinati $s_1, s_2$: prima accorci $s_1$ a lunghezza 1, poi togli a $s_2$ la sua ombra su $u_1$ così rimane dritto a $90^\\circ$!',
      canvasTag: 'Animazione Gram-Schmidt in 3 mosse',
      jumpHref: '#sec-gram-schmidt',
      jumpLabel: 'Prova il Laboratorio 3 (Gram-Schmidt passo-passo) ↓',
      tip: '<strong>Trucco d’oro di Mangione agli esercizi:</strong> se hai 3 segnali e due di loro sono <em>già</em> disgiunti (quindi già ortogonali!), <strong>parti sempre da quei due</strong> come $s_1$ e $s_2$ — risparmierai metà dei calcoli!',
      beats: [
        {
          label: 'Mossa 1 · Prendi $s_1$ e fallo lungo 1 ($u_1$)',
          text: 'Vogliamo trasformare dei segnali qualunque $\\{s_1, s_2, \\dots, s_n\\}$ in una comoda <strong>base ortonormale</strong> $\\{u_1, u_2, \\dots\\}$. Il primo è gratis: prendi $s_1$ e dividilo per la sua norma $\\|s_1\\|$ per renderlo lungo esattamente $1$!',
          speak: 'Come si costruisce una base ortonormale partendo da segnali storti? Con il procedimento di Gram-Schmidt, basato proprio sul teorema della proiezione! Prima mossa facilissima: prendi il primo segnale s uno e dividilo per la sua lunghezza per ottenere il primo versore u uno.',
          formula: {
            tex: 'u_1 = \\frac{s_1}{\\|s_1\\|} \\qquad (\\text{così } \\|u_1\\| = 1)',
            meaning: 'Genera il primo piccolo sottospazio $S_1$ di dimensione 1.'
          }
        },
        {
          label: 'Mossa 2 · Togli a $s_2$ la sua ombra su $u_1$!',
          text: 'Adesso prendi $s_2$: probabilmente è inclinato rispetto a $u_1$! Ma noi sappiamo già trovare la sua ombra (proiezione) su $u_1$: è $\\inner{s_2}{u_1}u_1$. Gliela <strong>sottraiamo</strong>! Quello che rimane, $e_2 = s_2 - \\inner{s_2}{u_1}u_1$, per il Teorema della Proiezione è garantito a <strong>$90^\\circ$</strong> rispetto a $u_1$! Poi lo normalizziamo: $u_2 = e_2 / \\|e_2\\|$!',
          speak: 'Seconda mossa: prendi s due e togligli la sua ombra su u uno, cioè s due meno prodotto scalare di s due con u uno per u uno. Per il teorema della proiezione, il residuo e due è garantito perpendicolare a u uno! Infine lo dividi per la sua lunghezza e hai u due!',
          formula: {
            tex: 'e_2 = s_2 - \\inner{s_2}{u_1}\\,u_1 \\;\\perp\\; u_1, \\qquad u_2 = \\frac{e_2}{\\|e_2\\|}',
            meaning: 'E se viene $e_2 = 0$? Significa che $s_2$ era un doppione di $s_1$: lo scarti e passi al segnale successivo!'
          }
        },
        {
          label: 'Mossa 3 · Passo generico $i$ (togli tutte le ombre precedenti)',
          text: 'Per il terzo segnale $s_3$ (e per qualunque passo $i$), ripeti la stessa ricetta: togli a $s_i$ le sue proiezioni su <strong>tutti</strong> i versori già costruiti $u_1, \\dots, u_{i-1}$, e poi dividi $e_i$ per la sua norma $\\|e_i\\|$. Così costruisci sottospazi annidati $S_1 \\subset S_2 \\subset \\dots \\subset S_n$!',
          speak: 'Al passo generico i fai esattamente la stessa cosa: togli a s con i tutte le sue proiezioni sui versori precedenti u uno, u due fino a u con i meno uno, e poi normalizzi dividendo per la norma. Se un residuo viene zero, quel segnale era dipendente e si salta!',
          formula: {
            tex: 'e_i = s_i - \\sum_{j=1}^{i-1} \\inner{s_i}{u_j}\\,u_j, \\qquad u_i = \\frac{e_i}{\\|e_i\\|}',
            meaning: 'Formula esatta di pag. 36 del libro di Garbo (e pag. 1 di <em>Teoremi teoria</em>)!'
          }
        }
      ],
      draw: drawStep9
    },
    {
      id: 'bessel-completezza-parseval',
      topic: '2.6 · Verso le basi infinite (e Fourier!)',
      title: 'Disuguaglianza di Bessel, Completezza e Parseval',
      analogy: 'Più mattoncini aggiungi, più l’energia ricostruita si avvicina al 100%: con una base completa arrivi esattamente al 100%!',
      canvasTag: 'Ricostruzione con base sin(2πkt/T) + Parseval',
      jumpHref: '#sec-bessel-parseval',
      jumpLabel: 'Gioca col Laboratorio 4 (Bessel & Parseval) ↓',
      tip: '<strong>Ponte diretto al Capitolo 3:</strong> i sistemi ortonormali $\\{\\frac{1}{\\sqrt{T}}e^{j2\\pi n t/T}\\}$ e $\\{\\sqrt{\\frac{2}{T}}\\sin(2\\pi k t/T)\\}$ sono proprio i sistemi completi da cui nasce la <strong>Serie di Fourier</strong>!',
      beats: [
        {
          label: 'Disuguaglianza di Bessel (l’energia ricostruita non supera mai il totale!)',
          text: 'Dalla formula del Teorema della Proiezione sappiamo che l’energia dell’errore è sempre $\\ge 0$: $\\|e_n\\|^2 = \\|s\\|^2 - \\sum_{i=1}^n |\\inner{s}{u_i}|^2 \\ge 0$. Spostando la somma a destra e mandando $n \\to \\infty$, nasce subito la <strong>Disuguaglianza di Bessel</strong>!',
          speak: 'Cosa succede se usiamo una base ortonormale infinita, come infiniti seni o esponenziali? Poiché l’energia dell’errore non può mai essere negativa, la somma dei quadrati dei coefficienti non può mai superare l’energia totale del segnale. Questa è la disuguaglianza di Bessel!',
          formula: {
            tex: '\\sum_{i=1}^{\\infty} |\\inner{s}{u_i}|^2 \\le \\|s\\|^2 \\qquad (\\text{Disuguaglianza di Bessel})',
            meaning: 'Intuitivamente: i pezzi che metti insieme non possono contenere più energia del segnale originale!'
          }
        },
        {
          label: 'Quando il sistema si dice COMPLETO?',
          text: 'Un sistema ortonormale infinito $\\{u_i\\}$ si dice <strong>completo</strong> rispetto a una classe di segnali se, aggiungendo sempre più termini, l’energia dell’errore scende fino a <strong>ZERO</strong> ($\\lim_{n\\to\\infty}\\|s - \\tilde{s}_n\\|^2 = 0$, detta <em>convergenza in media quadratica</em>)!',
          speak: 'Il sistema ortonormale si dice completo se, prendendo sempre più termini, l’energia dell’errore scende a zero! Guarda sul grafico l’onda quadra dispari ricostruita con i seni: più armoniche aggiungi, più la curva si incolla all’onda quadra!',
          formula: {
            tex: '\\lim_{n\\to\\infty} \\left\\| s - \\sum_{i=1}^{n} \\inner{s}{u_i}\\,u_i \\right\\|^2 = 0 \\iff s = \\sum_{i=1}^{\\infty} \\inner{s}{u_i}\\,u_i \\text{ (in media quadr.)}',
            meaning: 'Esempio d’esame: $u_k(t) = \\sqrt{\\frac{2}{T}}\\sin(2\\pi k t/T)$ su $[-T/2, T/2]$ è completo per i segnali reali <strong>dispari</strong>!'
          }
        },
        {
          label: 'Uguaglianza di Parseval (Pitagora a infinite dimensioni!)',
          text: 'Quando il sistema è completo e l’errore va a zero, il "$\\le$" di Bessel diventa un <strong>"$=$" esatto</strong>: l’energia totale del segnale è uguale alla somma dei moduli quadri di tutte le sue coordinate! È la celebre <strong>Uguaglianza di Parseval</strong>!',
          speak: 'Quando l’errore va a zero, la disuguaglianza di Bessel diventa un’uguaglianza esatta: l’energia totale del segnale è uguale alla somma dei moduli al quadrato di tutti i suoi coefficienti! È il teorema di Pitagora a infinite dimensioni, chiamato Uguaglianza di Parseval!',
          formula: {
            tex: '\\|s\\|^2 = \\sum_{i=1}^{\\infty} |\\inner{s}{u_i}|^2, \\qquad \\inner{s_1}{s_2} = \\sum_{i=1}^{\\infty} \\alpha_i \\beta_i^* \\quad (\\text{Parseval})',
            meaning: 'Guarda la barra di energia sul grafico salire verso il 100%: nessuna energia va perduta!'
          }
        }
      ],
      draw: drawStep10
    },
    {
      id: 'riepilogo-cap02',
      topic: '2.8 · Hai padroneggiato il Capitolo 2!',
      title: 'Riepilogo Flash e ponte verso il Capitolo 3',
      analogy: 'Tutto il Capitolo 2 si riassume in 5 strumenti legati a catena: uno apre la porta al successivo!',
      canvasTag: 'Mappa completa del Capitolo 02',
      jumpHref: '#sec-esercizi',
      jumpLabel: 'Metti in pratica con i 6 Esercizi Svolti ↓',
      tip: '<strong>Piano d’attacco ora:</strong> gioca coi <strong>4 Laboratori</strong> qui sotto, poi prova i <strong>6 Esercizi Svolti</strong> (tutti presi da Mangione Es. 2 e Comitini Es. 3!) e spunta la <strong>Checklist Orale</strong>!',
      beats: [
        {
          label: 'I 3 pilastri pratici per lo scritto',
          text: '1) Calcola i prodotti scalari sfruttando i supporti disgiunti ($=0$) e la simmetria di $G$. 2) Controlla $\\det G$: se è $0$, c’è un doppione da scartare! 3) Per proiettare su base generica risolvi $G^T\\boldsymbol{\\alpha} = \\mathbf{b}$; per la base reciproca inverti $G^T$; per Gram-Schmidt parti dai segnali già disgiunti!',
          speak: 'Complimenti, hai finito la videolezione del Capitolo due! Ricapitoliamo le tre armi per lo scritto: prima, costruisci la matrice di Gram sfruttando la simmetria e i supporti disgiunti; seconda, controlla il determinante di Gram; terza, per proiettare risolvi G trasposta per alfa uguale b, e per Gram-Schmidt parti sempre dai segnali già ortogonali!',
          formula: {
            tex: 'G_{ij} = \\inner{s_i}{s_j}, \\qquad G^T \\boldsymbol{\\alpha} = \\mathbf{b}, \\qquad C_{\\text{recip}} = (G^T)^{-1}',
            meaning: 'Queste 3 formule risolvono il 100% degli esercizi di Mangione Es. 2 e Comitini Es. 3!'
          }
        },
        {
          label: 'I 3 pilastri teorici per l’orale (chiesti a ogni appello!)',
          text: '4) <strong>Teorema di Gram</strong> ($\\det G = 0 \\iff$ dipendenti, andata + ritorno). 5) <strong>Teorema della Proiezione</strong> (somma e sottrai $\\sum|\\inner{s}{u_i}|^2$, minimo per $\\alpha_i = \\inner{s}{u_i}$, verifica $e \\perp S_n$). 6) <strong>Gram-Schmidt</strong> + <strong>Bessel / Parseval</strong>, che aprono subito le porte alla <strong>Serie di Fourier</strong> nel Capitolo 3!',
          speak: 'E per l’orale porta sempre con te i tre cavalli di battaglia del professor Garbo: il Teorema di Gram andata e ritorno, il Teorema della Proiezione con il trucco di sommare e sottrarre i moduli quadri, e il procedimento di Gram-Schmidt insieme a Bessel e Parseval. Ora sei prontissimo per gli esercizi svolti qui sotto!',
          formula: {
            tex: '\\det G = 0 \\iff \\text{dip.} \\quad\\Big|\\quad \\tilde{s}_n = \\sum_{i=1}^n \\inner{s}{u_i} u_i \\quad\\Big|\\quad \\|s\\|^2 = \\sum_{i=1}^\\infty |\\inner{s}{u_i}|^2',
            meaning: 'Nel Capitolo 3 applicheremo proprio Parseval e le basi ortonormali per costruire la <strong>Serie di Fourier</strong>!'
          }
        }
      ],
      draw: drawStep11
    }
  ];

  /* ------------------------------------------------------------------------
     2. UTILITY DI DISEGNO CANVAS 2D (Auto-fit anti-sovrapposizione, HiDPI)
     ------------------------------------------------------------------------ */
  if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      const rad = Math.min(r || 0, w / 2, h / 2);
      this.moveTo(x + rad, y);
      this.arcTo(x + w, y, x + w, y + h, rad);
      this.arcTo(x + w, y + h, x, y + h, rad);
      this.arcTo(x, y + h, x, y, rad);
      this.arcTo(x, y, x + w, y, rad);
      this.closePath();
    };
  }

  const COL = {
    bg: '#060a14',
    grid: 'rgba(148, 163, 184, 0.11)',
    axis: 'rgba(148, 163, 184, 0.55)',
    text: '#cbd5e1',
    muted: '#94a3b8',
    bright: '#f8fafc',
    cyan: '#38bdf8',
    cyanSoft: 'rgba(56, 189, 248, 0.22)',
    emerald: '#34d399',
    emeraldSoft: 'rgba(52, 211, 153, 0.22)',
    violet: '#a78bfa',
    violetSoft: 'rgba(167, 139, 250, 0.22)',
    amber: '#fbbf24',
    amberSoft: 'rgba(251, 191, 36, 0.22)',
    coral: '#f87171',
    coralSoft: 'rgba(248, 113, 113, 0.22)'
  };

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function easeOutCubic(x) {
    const t = clamp(x, 0, 1);
    return 1 - Math.pow(1 - t, 3);
  }

  function clearBoard(ctx, W, H) {
    ctx.fillStyle = COL.bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = COL.grid;
    ctx.lineWidth = 1;
    const step = 34;
    ctx.beginPath();
    for (let x = step; x < W; x += step) {
      ctx.moveTo(x, 0); ctx.lineTo(x, H);
    }
    for (let y = step; y < H; y += step) {
      ctx.moveTo(0, y); ctx.lineTo(W, y);
    }
    ctx.stroke();
  }

  function drawAxes(ctx, x0, y0, x1, y1, ox, oy, xLabel = 't', yLabel = 's(t)') {
    ctx.save();
    ctx.strokeStyle = COL.axis;
    ctx.fillStyle = COL.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x0, oy); ctx.lineTo(x1, oy);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1, oy); ctx.lineTo(x1 - 7, oy - 4); ctx.lineTo(x1 - 7, oy + 4); ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(ox, y1); ctx.lineTo(ox, y0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ox, y0); ctx.lineTo(ox - 4, y0 + 7); ctx.lineTo(ox + 4, y0 + 7); ctx.closePath();
    ctx.fill();

    ctx.font = '600 11.5px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.text;
    ctx.textAlign = 'right';
    ctx.fillText(xLabel, x1 - 4, oy - 8);
    ctx.textAlign = 'left';
    ctx.fillText(yLabel, ox + 8, y0 + 13);
    ctx.restore();
  }

  function drawPill(ctx, x, y, text, color, bg, opts = {}) {
    ctx.save();
    let fontSize = opts.fontSize || 12;
    let padX = 10;
    ctx.font = `700 ${fontSize}px Inter, sans-serif`;
    let w = ctx.measureText(text).width + padX * 2;
    if (opts.maxWidth && w > opts.maxWidth) {
      fontSize = Math.max(9.5, fontSize * (opts.maxWidth / w));
      padX = 8;
      ctx.font = `700 ${fontSize.toFixed(1)}px Inter, sans-serif`;
      w = Math.min(opts.maxWidth, ctx.measureText(text).width + padX * 2);
    }
    const h = 24;
    const drawX = opts.align === 'center' ? x - w / 2 : (opts.align === 'right' ? x - w : x);
    ctx.fillStyle = bg || 'rgba(15, 23, 42, 0.9)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(drawX, y, w, h, 999);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, drawX + w / 2, y + h / 2 + 0.5, w - padX);
    ctx.restore();
  }

  function drawArrow(ctx, x0, y0, x1, y1, color, lw = 2.8, label = '', lOff = { dx: 8, dy: -6 }) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
    const ang = Math.atan2(y1 - y0, x1 - x0);
    const head = 9;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - head * Math.cos(ang - 0.36), y1 - head * Math.sin(ang - 0.36));
    ctx.lineTo(x1 - head * Math.cos(ang + 0.36), y1 - head * Math.sin(ang + 0.36));
    ctx.closePath();
    ctx.fill();
    if (label) {
      ctx.font = '700 12.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(label, x1 + lOff.dx, y1 + lOff.dy);
    }
    ctx.restore();
  }

  /* ------------------------------------------------------------------------
     3. I 12 RENDERER ANIMATI SU CANVAS
     ------------------------------------------------------------------------ */

  // Step 0: Da freccia 2D a segnale in L²
  function drawStep0(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const midX = W * 0.45;
    ctx.strokeStyle = 'rgba(148,163,184,0.22)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(midX, 42); ctx.lineTo(midX, H - 16); ctx.stroke();
    ctx.setLineDash([]);

    // SINISTRA: Freccia 2D
    drawPill(ctx, midX / 2, 10, 'Geometria 2D: freccia (x, y)', COL.cyan, null, { align: 'center', maxWidth: midX - 18 });
    const lOx = 42, lOy = H - 46;
    drawAxes(ctx, 22, 52, midX - 18, H - 24, lOx, lOy, 'x', 'y');
    const pulse = 0.5 + 0.5 * Math.sin(st.time * 1.1);
    const vx = (midX - 90) * (0.65 + 0.25 * pulse);
    const vy = (H * 0.42) * (0.7 + 0.25 * Math.cos(st.time * 0.8));
    drawArrow(ctx, lOx, lOy, lOx + vx, lOy - vy, COL.cyan, 3.2, 'v', { dx: 8, dy: -4 });

    if (st.beat >= 1) {
      // Seconda freccia e distanza rossa
      const vx2 = (midX - 90) * 0.32;
      const vy2 = H * 0.36;
      drawArrow(ctx, lOx, lOy, lOx + vx2, lOy - vy2, COL.violet, 2.5, 'w', { dx: -18, dy: -6 });
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = COL.coral;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lOx + vx2, lOy - vy2);
      ctx.lineTo(lOx + vx, lOy - vy);
      ctx.stroke();
      ctx.fillStyle = COL.coral;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('d(v,w)', lOx + (vx + vx2) / 2, lOy - (vy + vy2) / 2 - 8);
      ctx.restore();
    }

    // DESTRA: Segnale continuo in L²
    drawPill(ctx, midX + (W - midX) / 2, 10, 'Spazio L²: segnale s(t) = "freccia"!', COL.emerald, null, { align: 'center', maxWidth: W - midX - 18 });
    const rX0 = midX + 22, rX1 = W - 18, rOx = rX0 + 14, rOy = H * 0.62;
    const span = rX1 - rOx - 16, amp = H * 0.25;
    drawAxes(ctx, rX0, 52, rX1, H - 24, rOx, rOy, 't', 's(t)');

    const f1 = (u) => Math.exp(-Math.pow((u - 0.45) / 0.22, 2)) * Math.sin(u * Math.PI * 3.5);
    const f2 = (u) => 0.7 * Math.exp(-Math.pow((u - 0.56) / 0.24, 2)) * Math.cos(u * Math.PI * 2.5);

    if (st.beat >= 1) {
      // Differenza ombreggiata tra s1 e s2
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const u = i / 120;
        const x = rOx + u * span;
        const y = rOy - f1(u) * amp;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      for (let i = 120; i >= 0; i--) {
        const u = i / 120;
        const x = rOx + u * span;
        const y = rOy - f2(u) * amp;
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = COL.coralSoft;
      ctx.fill();

      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const u = i / 120;
        const x = rOx + u * span, y = rOy - f2(u) * amp;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = COL.violet;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const u = i / 120;
      const x = rOx + u * span, y = rOy - f1(u) * amp;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.emerald;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.font = '700 11.5px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.emerald;
    ctx.textAlign = 'center';
    ctx.fillText(st.beat >= 1 ? '||s₁ - s₂|| = energia della differenza' : '||s|| = √E (lunghezza del segnale)', (rX0 + rX1) / 2, H - 10);
  }

  // Step 1: Prodotto scalare live (due rettangoli che scorrono + area sovrapposizione)
  function drawStep1(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const padL = 42, padR = 24, padT = 50, padB = 46;
    const ox = padL + 16;
    const oy = H - padB - 14;
    const span = W - padR - ox - 18;
    const scaleX = span / 5.5;
    const hRect = H * 0.34;
    drawAxes(ctx, padL, padT, W - padR, H - 20, ox, oy, 't', 'amp.');

    // Rettangolo s1 fisso su [0.5, 2.0] (larghezza 1.5)
    const a1 = 0.5, b1 = 2.0;
    // Rettangolo s2 mobile: al beat 2 si separa completamente per mostrare ortogonalità!
    const shift = st.beat >= 2
      ? 2.15 + 0.55 * (0.5 + 0.5 * Math.sin(st.time * 1.1))
      : 0.75 + 1.55 * (0.5 + 0.5 * Math.sin(st.time * 0.9));
    const a2 = shift, b2 = shift + 1.5;

    const ovA = Math.max(a1, a2);
    const ovB = Math.min(b1, b2);
    const overlap = Math.max(0, ovB - ovA);

    const badge = overlap < 0.01
      ? 'Supporti disgiunti → <s₁, s₂> = 0 · ORTOGONALI!'
      : `Area sovrapposta = <s₁, s₂> = ${overlap.toFixed(2)}`;
    drawPill(ctx, W / 2, 12, badge, overlap < 0.01 ? COL.emerald : COL.amber, null, { align: 'center', maxWidth: W - 28 });

    // Disegna s1 (cyan)
    ctx.fillStyle = COL.cyanSoft;
    ctx.fillRect(ox + a1 * scaleX, oy - hRect, (b1 - a1) * scaleX, hRect);
    ctx.strokeStyle = COL.cyan;
    ctx.lineWidth = 2.8;
    ctx.strokeRect(ox + a1 * scaleX, oy - hRect, (b1 - a1) * scaleX, hRect);

    // Disegna s2 (violet)
    ctx.fillStyle = COL.violetSoft;
    ctx.fillRect(ox + a2 * scaleX, oy - hRect * 0.86, (b2 - a2) * scaleX, hRect * 0.86);
    ctx.strokeStyle = COL.violet;
    ctx.lineWidth = 2.8;
    ctx.strokeRect(ox + a2 * scaleX, oy - hRect * 0.86, (b2 - a2) * scaleX, hRect * 0.86);

    // Sovrapposizione prodotto in giallo acceso
    if (overlap > 0.01) {
      ctx.fillStyle = 'rgba(251, 191, 36, 0.42)';
      ctx.fillRect(ox + ovA * scaleX, oy - hRect * 0.86, overlap * scaleX, hRect * 0.86);
      ctx.strokeStyle = COL.amber;
      ctx.lineWidth = 2;
      ctx.strokeRect(ox + ovA * scaleX, oy - hRect * 0.86, overlap * scaleX, hRect * 0.86);
    }

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = COL.cyan;
    ctx.fillText('s₁(t)', ox + ((a1 + b1) / 2) * scaleX, oy - hRect - 10);
    ctx.fillStyle = COL.violet;
    ctx.fillText('s₂(t)', ox + ((a2 + b2) / 2) * scaleX, oy - hRect - 10);

    ctx.fillStyle = overlap < 0.01 ? COL.emerald : COL.text;
    ctx.fillText(overlap < 0.01 ? 'Nessuna sovrapposizione → prodotto = 0 ovunque!' : 'Il prodotto scalare integra solo la zona gialla!', W / 2, H - 10);
  }

  // Step 2: Dipendenza lineare (Comitini Tripla 2: s1 - s3 = s2!)
  function drawStep2(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    drawPill(ctx, W / 2, 12, 's₁(t) - s₃(t) = s₂(t) → s₂ è un doppione (Dipendenti!)', COL.coral, null, { align: 'center', maxWidth: W - 28 });

    const padL = 42, padR = 24, padT = 50, padB = 34;
    const scaleX = (W - padL - padR) / 3.4; // -1.2T .. +2.2T
    const ox = padL + 1.2 * scaleX;
    const oy = H * 0.58;
    const unitY = H * 0.24;

    drawAxes(ctx, padL, padT, W - padR, H - 16, ox, oy, 't', 'amp.');
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.muted;
    ctx.textAlign = 'center';
    ctx.fillText('-T/2', ox - 0.5 * scaleX, oy + 16);
    ctx.fillText('T', ox + 1.0 * scaleX, oy + 16);

    const flip = st.beat >= 1 ? easeOutCubic((st.time % 4.5) / 1.4) : 0;

    // s1 su [0, T] alto +1 (cyan)
    ctx.fillStyle = COL.cyanSoft;
    ctx.fillRect(ox, oy - unitY, scaleX, unitY);
    ctx.strokeStyle = COL.cyan;
    ctx.lineWidth = 2.6;
    ctx.strokeRect(ox, oy - unitY, scaleX, unitY);

    // s3 su [-T/2, 0]: parte a -1 e si ribalta a +1 come -s3!
    const h3 = (-1 + 2 * flip) * unitY;
    ctx.fillStyle = flip > 0.5 ? COL.emeraldSoft : COL.violetSoft;
    if (h3 >= 0) {
      ctx.fillRect(ox - 0.5 * scaleX, oy - h3, 0.5 * scaleX, h3);
      ctx.strokeStyle = COL.emerald;
      ctx.strokeRect(ox - 0.5 * scaleX, oy - h3, 0.5 * scaleX, h3);
    } else {
      ctx.fillRect(ox - 0.5 * scaleX, oy, 0.5 * scaleX, -h3);
      ctx.strokeStyle = COL.violet;
      ctx.strokeRect(ox - 0.5 * scaleX, oy, 0.5 * scaleX, -h3);
    }

    // Sagoma tratteggiata di s2 su [-T/2, T] alto +1 (amber)
    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = COL.amber;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(ox - 0.5 * scaleX, oy - unitY - 4, 1.5 * scaleX, unitY + 4);
    ctx.restore();

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = COL.cyan;
    ctx.fillText('s₁', ox + 0.5 * scaleX, oy - unitY / 2 + 4);
    ctx.fillStyle = flip > 0.5 ? COL.emerald : COL.violet;
    ctx.fillText(flip > 0.5 ? '-s₃' : 's₃', ox - 0.25 * scaleX, flip > 0.5 ? oy - unitY / 2 + 4 : oy + unitY / 2 + 4);
    ctx.fillStyle = COL.amber;
    ctx.fillText('sagoma di s₂ su [-T/2, T]', ox + 0.25 * scaleX, oy - unitY - 14);
  }

  // Step 3: Matrice di Gram 3x3 animata (diagonale energie vs fuori diagonale simmetrica)
  function drawStep3(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const label = st.beat === 1
      ? 'Diagonale verde = Energie ||sᵢ||² ≥ 0'
      : (st.beat >= 2 ? 'Fuori diagonale = Sovrapposizioni (Gⱼᵢ = Gᵢⱼ*)' : 'Matrice di Gram G: incrocia riga i e colonna j');
    drawPill(ctx, W / 2, 12, label, st.beat === 1 ? COL.emerald : COL.cyan, null, { align: 'center', maxWidth: W - 28 });

    const cells = [
      ['<s₁,s₁>', '<s₁,s₂>', '<s₁,s₃>'],
      ['<s₂,s₁>', '<s₂,s₂>', '<s₂,s₃>'],
      ['<s₃,s₁>', '<s₃,s₂>', '<s₃,s₃>']
    ];
    const vals = [
      ['T', 'T/2', 'T/2'],
      ['T/2', 'T', '0'],
      ['T/2', '0', 'T']
    ];

    const cellW = Math.min(118, (W - 110) / 3);
    const cellH = Math.min(64, (H - 115) / 3);
    const startX = (W - cellW * 3) / 2;
    const startY = 56;

    // Parentesi quadre della matrice
    ctx.strokeStyle = COL.text;
    ctx.lineWidth = 2.5;
    const bPad = 10;
    ctx.beginPath();
    ctx.moveTo(startX - bPad + 8, startY - 4);
    ctx.lineTo(startX - bPad, startY - 4);
    ctx.lineTo(startX - bPad, startY + cellH * 3 + 4);
    ctx.lineTo(startX - bPad + 8, startY + cellH * 3 + 4);
    ctx.moveTo(startX + cellW * 3 + bPad - 8, startY - 4);
    ctx.lineTo(startX + cellW * 3 + bPad, startY - 4);
    ctx.lineTo(startX + cellW * 3 + bPad, startY + cellH * 3 + 4);
    ctx.lineTo(startX + cellW * 3 + bPad - 8, startY + cellH * 3 + 4);
    ctx.stroke();

    const pairPhase = Math.floor(st.time * 0.9) % 3;
    const symPairs = [[[0, 1], [1, 0]], [[0, 2], [2, 0]], [[1, 2], [2, 1]]];

    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const x = startX + c * cellW + 4;
        const y = startY + r * cellH + 4;
        const w = cellW - 8, h = cellH - 8;
        const isDiag = r === c;
        const isPair = st.beat >= 2 && symPairs[pairPhase].some(([pr, pc]) => pr === r && pc === c);

        let bg = 'rgba(15, 23, 42, 0.78)';
        let border = 'rgba(148, 163, 184, 0.25)';
        let col = COL.text;
        if (isDiag && (st.beat === 1 || st.beat === 0)) {
          bg = COL.emeraldSoft; border = COL.emerald; col = COL.emerald;
        } else if (isPair) {
          bg = COL.amberSoft; border = COL.amber; col = COL.amber;
        } else if (!isDiag && st.beat >= 2) {
          bg = COL.cyanSoft; border = 'rgba(56, 189, 248, 0.45)'; col = COL.cyan;
        }

        ctx.fillStyle = bg;
        ctx.strokeStyle = border;
        ctx.lineWidth = isPair || (isDiag && st.beat === 1) ? 2.2 : 1.2;
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, 8);
        ctx.fill();
        ctx.stroke();

        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.fillStyle = col;
        ctx.textAlign = 'center';
        ctx.fillText(cells[r][c], x + w / 2, y + h * 0.4);
        ctx.font = '600 11px Inter, sans-serif';
        ctx.fillStyle = COL.bright;
        ctx.fillText(`es. ${vals[r][c]}`, x + w / 2, y + h * 0.75);
      }
    }

    ctx.font = '700 11.5px Inter, sans-serif';
    ctx.fillStyle = COL.muted;
    ctx.textAlign = 'center';
    ctx.fillText('Esempio reale: Esercitazione 2.1 di Mangione (3 rettangoli di durata T)', W / 2, H - 12);
  }

  // Step 4: Teorema di Gram — det(G) al variare dello scorrimento tra due impulsi
  function drawStep4(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    // Due rettangoli di energia 1 che si sovrappongono da 0% a 100%
    const d = 0.5 + 0.5 * Math.sin(st.time * 0.85); // 0 = identici (det=0), 1 = separati (det=1)
    const overlap = clamp(1 - d, 0, 1);
    const detG = Math.max(0, 1 - overlap * overlap);
    const isDep = detG < 0.04;

    const badge = isDep
      ? 'det(G) = 0 → SEGNALI DIPENDENTI (s₁ = s₂)!'
      : `det(G) = 1 - ${overlap.toFixed(2)}² = ${detG.toFixed(2)} > 0 → INDIPENDENTI`;
    drawPill(ctx, W / 2, 12, badge, isDep ? COL.coral : COL.emerald, null, { align: 'center', maxWidth: W - 28 });

    // Alto: i due impulsi
    const padL = 38, padR = 24, oy = H * 0.54, hR = H * 0.25;
    const scaleX = (W - padL - padR) / 3.4;
    const ox = padL + 0.6 * scaleX;
    drawAxes(ctx, padL, 48, W - padR, oy + 14, ox, oy, 't', 's₁, s₂');

    ctx.fillStyle = COL.cyanSoft;
    ctx.fillRect(ox, oy - hR, scaleX, hR);
    ctx.strokeStyle = COL.cyan;
    ctx.lineWidth = 2.6;
    ctx.strokeRect(ox, oy - hR, scaleX, hR);

    const x2 = ox + d * scaleX;
    ctx.fillStyle = isDep ? COL.coralSoft : COL.violetSoft;
    ctx.fillRect(x2, oy - hR * 0.9, scaleX, hR * 0.9);
    ctx.strokeStyle = isDep ? COL.coral : COL.violet;
    ctx.lineWidth = 2.6;
    ctx.strokeRect(x2, oy - hR * 0.9, scaleX, hR * 0.9);

    // Basso: matrice 2x2 e barra det(G)
    const barY = H * 0.72;
    const barX = 44, barW = W - 88, barH = 26;
    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.text;
    ctx.textAlign = 'left';
    ctx.fillText(`G = [[1, ${overlap.toFixed(2)}], [${overlap.toFixed(2)}, 1]]   →   det(G) = ${detG.toFixed(2)}`, barX, barY - 10);

    ctx.fillStyle = 'rgba(30, 41, 59, 0.75)';
    ctx.strokeStyle = 'rgba(148,163,184,0.3)';
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, barH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDep ? COL.coral : COL.emerald;
    ctx.beginPath();
    ctx.roundRect(barX, barY, Math.max(6, barW * detG), barH, 8);
    ctx.fill();
  }

  // Step 5: Assi storti (base generica) vs Assi dritti a 90° (base ortonormale)
  function drawStep5(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const midX = W / 2;
    ctx.strokeStyle = 'rgba(148,163,184,0.22)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(midX, 42); ctx.lineTo(midX, H - 14); ctx.stroke();
    ctx.setLineDash([]);

    // SINISTRA: Base generica (assi storti)
    ctx.save();
    ctx.globalAlpha = st.beat === 2 ? 0.42 : 1;
    drawPill(ctx, midX / 2, 10, 'Base generica (assi storti)', COL.amber, null, { align: 'center', maxWidth: midX - 18 });
    const lOx = 42, lOy = H - 48;
    const s1x = midX * 0.56, s1y = -10;
    const s2x = midX * 0.26, s2y = -H * 0.42;
    // Griglia obliqua
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.16)';
    ctx.lineWidth = 1;
    for (let k = 1; k <= 2; k++) {
      ctx.beginPath();
      ctx.moveTo(lOx + k * s2x * 0.5, lOy + k * s2y * 0.5);
      ctx.lineTo(lOx + k * s2x * 0.5 + s1x * 1.1, lOy + k * s2y * 0.5 + s1y * 1.1);
      ctx.moveTo(lOx + k * s1x * 0.5, lOy + k * s1y * 0.5);
      ctx.lineTo(lOx + k * s1x * 0.5 + s2x * 1.1, lOy + k * s1y * 0.5 + s2y * 1.1);
      ctx.stroke();
    }
    drawArrow(ctx, lOx, lOy, lOx + s1x * 0.72, lOy + s1y * 0.72, COL.amber, 2.5, 's₁', { dx: 6, dy: 4 });
    drawArrow(ctx, lOx, lOy, lOx + s2x * 0.75, lOy + s2y * 0.75, COL.amber, 2.5, 's₂', { dx: -22, dy: 0 });
    drawArrow(ctx, lOx, lOy, lOx + s1x * 0.65 + s2x * 0.7, lOy + s1y * 0.65 + s2y * 0.7, COL.cyan, 3, 's', { dx: 6, dy: -6 });
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.amber;
    ctx.textAlign = 'center';
    ctx.fillText('Serve risolvere Gᵀα = b', midX / 2, H - 14);
    ctx.restore();

    // DESTRA: Base ortonormale (90° e lunghezza 1)
    ctx.save();
    ctx.globalAlpha = st.beat === 1 ? 0.42 : 1;
    drawPill(ctx, midX + midX / 2, 10, 'Base ortonormale (90°, ||uᵢ||=1)', COL.emerald, null, { align: 'center', maxWidth: midX - 18 });
    const rOx = midX + 46, rOy = H - 48;
    const uLen = Math.min(midX * 0.42, H * 0.36);
    // Quadratino 90°
    ctx.strokeStyle = COL.emerald;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(rOx, rOy - 14, 14, 14);
    drawArrow(ctx, rOx, rOy, rOx + uLen, rOy, COL.emerald, 2.8, 'u₁', { dx: 6, dy: 4 });
    drawArrow(ctx, rOx, rOy, rOx, rOy - uLen, COL.emerald, 2.8, 'u₂', { dx: -24, dy: 6 });

    const px = rOx + uLen * 1.15, py = rOy - uLen * 0.92;
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
    ctx.beginPath();
    ctx.moveTo(px, rOy); ctx.lineTo(px, py); ctx.lineTo(rOx, py);
    ctx.stroke();
    ctx.setLineDash([]);
    drawArrow(ctx, rOx, rOy, px, py, COL.cyan, 3, 's', { dx: 6, dy: -4 });
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.emerald;
    ctx.textAlign = 'center';
    ctx.fillText('Subito! αᵢ = <s, uᵢ>', midX + midX / 2, H - 14);
    ctx.restore();
  }

  // Step 6: Base reciproca {r1, r2} con r1 ⊥ s2 e r2 ⊥ s1
  function drawStep6(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    drawPill(ctx, W / 2, 12, 'Base Reciproca: r₁ ⊥ s₂ e r₂ ⊥ s₁  ⇒  <s, rⱼ> = αⱼ!', COL.violet, null, { align: 'center', maxWidth: W - 28 });

    const ox = W * 0.44, oy = H * 0.68;
    const L = Math.min(W * 0.25, H * 0.38);

    // Base storta s1 (0°) e s2 (55°)
    const ang1 = 0;
    const ang2 = (55 * Math.PI) / 180;
    const s1x = L * Math.cos(ang1), s1y = -L * Math.sin(ang1);
    const s2x = L * Math.cos(ang2), s2y = -L * Math.sin(ang2);

    // Reciproca: r1 perpendicolare a s2 (angolo 55° - 90° = -35°), r2 perpendicolare a s1 (90°)
    const rLen = L / Math.sin(ang2);
    const r1x = rLen * Math.cos(ang2 - Math.PI / 2), r1y = -rLen * Math.sin(ang2 - Math.PI / 2);
    const r2x = 0, r2y = -rLen;

    // Angolo retto tra s1 e r2
    ctx.strokeStyle = COL.emerald;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(ox, oy - 14, 14, 14);

    drawArrow(ctx, ox, oy, ox + s1x, oy + s1y, COL.cyan, 3, 's₁', { dx: 8, dy: 4 });
    drawArrow(ctx, ox, oy, ox + s2x, oy + s2y, COL.cyan, 3, 's₂', { dx: 8, dy: -6 });

    const showR = easeOutCubic(st.stepElapsed / 1.2);
    drawArrow(ctx, ox, oy, ox + r1x * showR, oy + r1y * showR, COL.violet, 2.8, 'r₁ (⊥ s₂)', { dx: 8, dy: 4 });
    drawArrow(ctx, ox, oy, ox + r2x * showR, oy + r2y * showR, COL.emerald, 2.8, 'r₂ (⊥ s₁)', { dx: 8, dy: 4 });

    ctx.font = '700 11.5px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.amber;
    ctx.textAlign = 'center';
    ctx.fillText('Le colonne di (Gᵀ)⁻¹ danno subito i coefficienti di r₁, r₂, …', W / 2, H - 14);
  }

  // Step 7: Teorema della Proiezione — piano Sn + asta s + punto mobile sn che trova il minimo a 90°!
  function drawStep7(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    // Piano prospettico Sn (pavimento)
    const p1 = { x: W * 0.12, y: H * 0.78 };
    const p2 = { x: W * 0.76, y: H * 0.84 };
    const p3 = { x: W * 0.90, y: H * 0.56 };
    const p4 = { x: W * 0.28, y: H * 0.50 };

    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.lineTo(p4.x, p4.y);
    ctx.closePath();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.cyan;
    ctx.textAlign = 'left';
    ctx.fillText('Sottospazio Sₙ ("pavimento")', p1.x + 14, p1.y - 8);

    const O = { x: W * 0.36, y: H * 0.69 };
    const tip = { x: W * 0.56, y: H * 0.22 }; // punta del segnale s
    const proj = { x: W * 0.56, y: H * 0.66 }; // ombra a 90° s̃_n

    // Punto candidato sn che oscilla sul pavimento e si ferma sul punto ottimo al beat >= 1
    const slide = st.beat === 0
      ? Math.sin(st.time * 1.4) * 0.85
      : Math.sin(st.time * 1.2) * Math.exp(-st.beatElapsed * 0.65);
    const cand = { x: proj.x + slide * (W * 0.16), y: proj.y + slide * 12 };
    const isOpt = Math.abs(cand.x - proj.x) < 6;

    drawPill(ctx, W / 2, 12, isOpt ? 'ERRORE MINIMO! e = s - s̃ₙ ⊥ Sₙ (90°!)' : 'Cercando il punto più vicino sul pavimento Sₙ…', isOpt ? COL.emerald : COL.amber, null, { align: 'center', maxWidth: W - 28 });

    // Vettore proiezione sul pavimento
    drawArrow(ctx, O.x, O.y, cand.x, cand.y, isOpt ? COL.emerald : COL.amber, 3, isOpt ? 's̃ₙ (ottima!)' : 'sₙ', { dx: 8, dy: 12 });

    // Vettore errore e = s - sn
    ctx.save();
    ctx.strokeStyle = isOpt ? COL.emerald : COL.coral;
    ctx.lineWidth = 2.6;
    ctx.setLineDash(isOpt ? [] : [5, 4]);
    ctx.beginPath();
    ctx.moveTo(cand.x, cand.y);
    ctx.lineTo(tip.x, tip.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = isOpt ? COL.emerald : COL.coral;
    ctx.fillText('e = s - s̃ₙ', (cand.x + tip.x) / 2 + 10, (cand.y + tip.y) / 2);
    ctx.restore();

    // Quadratino 90° quando è ortogonale
    if (isOpt) {
      ctx.strokeStyle = COL.emerald;
      ctx.lineWidth = 1.8;
      ctx.strokeRect(proj.x - 14, proj.y - 14, 14, 14);
    }

    // Vettore segnale originale s
    drawArrow(ctx, O.x, O.y, tip.x, tip.y, COL.cyan, 3.4, 's (segnale vero)', { dx: 8, dy: -2 });
  }

  // Step 8: Dimostrazione Proiezione — scomposizione barre di ||e||² (parte fissa + quadrato perfetto azzerabile)
  function drawStep8(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const delta = st.beat >= 2 ? 0 : Math.abs(Math.sin(st.time * 1.1));
    const fixedErr = 0.28;
    const extraErr = 0.48 * delta * delta;
    const isMin = extraErr < 0.01;

    drawPill(ctx, W / 2, 12, isMin ? 'Quadrato azzerato (αᵢ = <s, uᵢ>) → Errore MINIMO!' : '||e||² = (parte fissa) + ∑|αᵢ - <s,uᵢ>|²', isMin ? COL.emerald : COL.amber, null, { align: 'center', maxWidth: W - 28 });

    const bx = 44, bw = W - 88, bh = 38;
    const yTop = H * 0.32;

    // Barra 1: Energia totale ||s||²
    ctx.font = '700 12.5px Inter, sans-serif';
    ctx.fillStyle = COL.cyan;
    ctx.textAlign = 'left';
    ctx.fillText('Energia del segnale originale ||s||² = 100%', bx, yTop - 10);
    ctx.fillStyle = COL.cyanSoft;
    ctx.strokeStyle = COL.cyan;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(bx, yTop, bw, bh, 8); ctx.fill(); ctx.stroke();

    // Barra 2: Errore ||e||² = Parte fissa (violet) + Quadrato perfetto (coral)
    const yBot = H * 0.64;
    ctx.fillStyle = isMin ? COL.emerald : COL.coral;
    ctx.fillText(isMin ? 'Energia errore ||e||² = solo parte fissa (minimo assoluto!)' : 'Energia errore ||e||² = parte fissa + quadrato ∑|αᵢ - <s,uᵢ>|²', bx, yBot - 10);

    // Sfondo barra
    ctx.fillStyle = 'rgba(30, 41, 59, 0.65)';
    ctx.strokeStyle = 'rgba(148,163,184,0.28)';
    ctx.beginPath(); ctx.roundRect(bx, yBot, bw, bh, 8); ctx.fill(); ctx.stroke();

    const wFixed = bw * fixedErr;
    const wExtra = bw * extraErr;

    // Blocco fisso
    ctx.fillStyle = COL.violet;
    ctx.beginPath(); ctx.roundRect(bx, yBot, wFixed, bh, 8); ctx.fill();
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillStyle = '#060a14';
    ctx.textAlign = 'center';
    ctx.fillText('Fisso', bx + wFixed / 2, yBot + bh / 2 + 4);

    // Blocco rosso azzerabile
    if (wExtra > 4) {
      ctx.fillStyle = COL.coral;
      ctx.beginPath(); ctx.roundRect(bx + wFixed + 2, yBot, wExtra, bh, 8); ctx.fill();
      if (wExtra > 52) {
        ctx.fillStyle = '#060a14';
        ctx.fillText('≥ 0 (azzerabile!)', bx + wFixed + 2 + wExtra / 2, yBot + bh / 2 + 4);
      }
    } else {
      ctx.fillStyle = COL.emerald;
      ctx.textAlign = 'left';
      ctx.fillText('← + 0! (αᵢ = <s, uᵢ>)', bx + wFixed + 12, yBot + bh / 2 + 4);
    }
  }

  // Step 9: Gram-Schmidt animato in 3 mosse (normalize s1 -> subtract shadow -> normalize e2)
  function drawStep9(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const ox = W * 0.24, oy = H * 0.74;
    const unit = Math.min(W * 0.24, H * 0.36);

    // Cerchio unitario tratteggiato
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(ox, oy, unit, -Math.PI * 0.65, 0.25);
    ctx.stroke();
    ctx.restore();

    const p = easeOutCubic(st.beatElapsed / 1.1);

    // s1 originale lungo 1.6*unit lungo asse X
    const s1Len = unit * 1.65;
    // s2 originale inclinato a 48° lungo 1.5*unit
    const s2x = unit * 1.1, s2y = -unit * 1.18;

    if (st.beat === 0) {
      drawPill(ctx, W / 2, 12, 'Mossa 1 · Normalizza s₁: u₁ = s₁ / ||s₁|| (lungo 1!)', COL.cyan, null, { align: 'center', maxWidth: W - 28 });
      drawArrow(ctx, ox, oy, ox + s1Len, oy, 'rgba(56,189,248,0.35)', 2.4, 's₁', { dx: 6, dy: 4 });
      const curL = s1Len - (s1Len - unit) * p;
      drawArrow(ctx, ox, oy, ox + curL, oy, COL.emerald, 3.4, 'u₁ (||u₁||=1)', { dx: 6, dy: -12 });
      drawArrow(ctx, ox, oy, ox + s2x, oy + s2y, 'rgba(167,139,250,0.45)', 2.2, 's₂', { dx: 6, dy: -4 });
    } else if (st.beat === 1) {
      drawPill(ctx, W / 2, 12, 'Mossa 2 · Togli l’ombra <s₂,u₁>u₁ da s₂ → ottieni e₂ ⊥ u₁!', COL.amber, null, { align: 'center', maxWidth: W - 28 });
      drawArrow(ctx, ox, oy, ox + unit, oy, COL.emerald, 3.2, 'u₁', { dx: 6, dy: 14 });
      drawArrow(ctx, ox, oy, ox + s2x, oy + s2y, 'rgba(167,139,250,0.4)', 2.2, 's₂', { dx: 6, dy: -4 });
      // Ombra su u1
      drawArrow(ctx, ox, oy, ox + s2x, oy, COL.amber, 2.4, 'ombra', { dx: 4, dy: 14 });
      // Vettore che si raddrizza verso e2 (verticale!)
      const ex = s2x * (1 - p);
      drawArrow(ctx, ox, oy, ox + ex, oy + s2y, COL.coral, 3.2, p > 0.7 ? 'e₂ (⊥ u₁!)' : 's₂ - ombra', { dx: 8, dy: 0 });
      if (p > 0.7) {
        ctx.strokeStyle = COL.emerald;
        ctx.strokeRect(ox, oy - 14, 14, 14);
      }
    } else {
      drawPill(ctx, W / 2, 12, 'Mossa 3 · Normalizza e₂ → Base Ortonormale {u₁, u₂} pronta!', COL.emerald, null, { align: 'center', maxWidth: W - 28 });
      ctx.strokeStyle = COL.emerald;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(ox, oy - 14, 14, 14);
      drawArrow(ctx, ox, oy, ox + unit, oy, COL.emerald, 3.4, 'u₁ (||u₁||=1)', { dx: 8, dy: 4 });
      drawArrow(ctx, ox, oy, ox, oy + s2y, 'rgba(248,113,113,0.35)', 2.2, 'e₂', { dx: 8, dy: 0 });
      const curY = s2y - (s2y + unit) * p;
      drawArrow(ctx, ox, oy, ox, oy + curY, COL.emerald, 3.4, 'u₂ (||u₂||=1)', { dx: 8, dy: -4 });
    }
  }

  // Step 10: Bessel, Completezza & Parseval — ricostruzione onda quadra dispari con base sin(2πkt/T)
  function drawStep10(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    const nSeq = [1, 2, 3, 5, 9, 15];
    const N = st.beat === 0 ? 2 : nSeq[Math.floor(st.time * 0.8) % nSeq.length];

    const padL = 40, padR = 22, oy = H * 0.44, amp = H * 0.22;
    const ox = (padL + W - padR) / 2;
    const span = W - padL - padR - 16;
    drawAxes(ctx, padL, 46, W - padR, H * 0.68, ox, oy, 't', 's(t)');

    // Onda quadra dispari target su [-T/2, T/2]: -1 su [-T/2, 0], +1 su [0, T/2]
    ctx.strokeStyle = 'rgba(148,163,184,0.45)';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(ox - span / 2, oy + amp);
    ctx.lineTo(ox, oy + amp);
    ctx.lineTo(ox, oy - amp);
    ctx.lineTo(ox + span / 2, oy - amp);
    ctx.stroke();
    ctx.setLineDash([]);

    // Somma di N armoniche dispari (4/pi) * sum sin(2*pi*(2m-1)t/T)/(2m-1)
    let energyPct = 0;
    for (let m = 0; m < N; m++) {
      const k = 2 * m + 1;
      energyPct += 8 / (Math.PI * Math.PI * k * k);
    }
    energyPct = Math.min(1, energyPct);

    drawPill(ctx, W / 2, 12, `Base sin(2πkt/T) · ${N} armoniche · Energia catturata = ${(energyPct * 100).toFixed(1)}%`, energyPct > 0.94 ? COL.emerald : COL.cyan, null, { align: 'center', maxWidth: W - 28 });

    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const u = -0.5 + i / 240; // t/T in [-0.5, 0.5]
      let yv = 0;
      for (let m = 0; m < N; m++) {
        const k = 2 * m + 1;
        yv += (4 / (Math.PI * k)) * Math.sin(2 * Math.PI * k * u);
      }
      const x = ox + u * span;
      const y = oy - yv * amp;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = COL.cyan;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Barra energia di Parseval in basso
    const barX = 44, barW = W - 88, barY = H * 0.80, barH = 22;
    ctx.font = '700 11.5px "JetBrains Mono", monospace';
    ctx.fillStyle = COL.emerald;
    ctx.textAlign = 'left';
    ctx.fillText(`Parseval: ∑|αₖ|² / ||s||² = ${(energyPct * 100).toFixed(1)}%  (Errore: ${((1 - energyPct) * 100).toFixed(1)}%)`, barX, barY - 8);

    ctx.fillStyle = 'rgba(30, 41, 59, 0.78)';
    ctx.strokeStyle = 'rgba(148,163,184,0.3)';
    ctx.beginPath(); ctx.roundRect(barX, barY, barW, barH, 6); ctx.fill(); ctx.stroke();

    ctx.fillStyle = COL.emerald;
    ctx.beginPath(); ctx.roundRect(barX, barY, barW * energyPct, barH, 6); ctx.fill();
  }

  // Step 11: Mappa mentale animata del Capitolo 02 -> Ponte verso Fourier
  function drawStep11(ctx, W, H, st) {
    clearBoard(ctx, W, H);
    drawPill(ctx, W / 2, 12, 'Mappa del Capitolo 02 → Pronti per la Serie di Fourier!', COL.emerald, null, { align: 'center', maxWidth: W - 28 });

    const baseR = Math.min(35, Math.max(25, W * 0.058));
    const nodes = [
      { x: W * 0.14, y: H * 0.58, r: baseR, label: 'Hilbert', sub: '<s₁, s₂>', col: COL.cyan },
      { x: W * 0.32, y: H * 0.35, r: baseR, label: 'Gram', sub: 'det G = 0', col: COL.amber },
      { x: W * 0.50, y: H * 0.68, r: baseR, label: 'Proiez.', sub: 'e ⊥ Sₙ', col: COL.emerald },
      { x: W * 0.68, y: H * 0.35, r: baseR, label: 'Gram-S.', sub: '{u₁, u₂…}', col: COL.violet },
      { x: W * 0.86, y: H * 0.58, r: baseR, label: 'Parseval', sub: '→ Fourier!', col: COL.emerald }
    ];

    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i], b = nodes[i + 1];
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();

      const p = (st.time * 0.55 + i * 0.23) % 1;
      ctx.fillStyle = COL.cyan;
      ctx.beginPath();
      ctx.arc(a.x + (b.x - a.x) * p, a.y + (b.y - a.y) * p, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    nodes.forEach((n, idx) => {
      const pulse = 1 + 0.05 * Math.sin(st.time * 2.5 + idx);
      ctx.save();
      ctx.fillStyle = '#0d1526';
      ctx.strokeStyle = n.col;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = '800 12px Inter, sans-serif';
      ctx.fillStyle = n.col;
      ctx.textAlign = 'center';
      ctx.fillText(n.label, n.x, n.y - 2);
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillStyle = COL.text;
      ctx.fillText(n.sub, n.x, n.y + 13);
      ctx.restore();
    });
  }

  /* ------------------------------------------------------------------------
     4. MOTORE PLAYER VIDEOLEZIONE (KaTeX progressivo + Web Speech API + 60fps)
     ------------------------------------------------------------------------ */
  function initVideoLesson() {
    const player = document.getElementById('vlPlayer');
    if (!player) return;

    const canvas = document.getElementById('vlCanvas');
    const ctx = canvas.getContext('2d');
    const stepDotsEl = document.getElementById('vlStepDots');
    const progressFill = document.getElementById('vlProgressFill');
    const stepCounterEl = document.getElementById('vlStepCounter');
    const topicChipEl = document.getElementById('vlTopicChip');
    const canvasTagEl = document.getElementById('vlCanvasTag');
    const captionTextEl = document.getElementById('vlCaptionText');
    const captionBeatEl = document.getElementById('vlCaptionBeat');
    const jumpLinkEl = document.getElementById('vlJumpLink');

    const stepTitleEl = document.getElementById('vlStepTitle');
    const stepAnalogyEl = document.getElementById('vlStepAnalogy');
    const beatsListEl = document.getElementById('vlBeatsList');
    const tipSlotEl = document.getElementById('vlTipSlot');

    const playBtn = document.getElementById('vlPlayBtn');
    const prevBtn = document.getElementById('vlPrevBtn');
    const nextBtn = document.getElementById('vlNextBtn');
    const backBeatBtn = document.getElementById('vlBackBeatBtn');
    const fwdBeatBtn = document.getElementById('vlFwdBeatBtn');
    const replayBtn = document.getElementById('vlReplayBtn');
    const revealAllBtn = document.getElementById('vlRevealAllBtn');
    const voiceToggleBtn = document.getElementById('vlVoiceToggle');
    const rateSelect = document.getElementById('vlRateSelect');
    const voiceSelect = document.getElementById('vlVoiceSelect');
    const autoNextCheck = document.getElementById('vlAutoNext');
    const cinemaBtn = document.getElementById('vlCinemaBtn');
    const speechPill = document.getElementById('vlSpeechPill');
    const speechLabel = document.getElementById('vlSpeechLabel');
    const heroStartBtn = document.getElementById('vlHeroStart');

    const scrubberWrap = document.getElementById('vlScrubberWrap');
    const scrubberInput = document.getElementById('vlScrubber');
    const scrubberFill = document.getElementById('vlScrubberFill');
    const scrubberChapters = document.getElementById('vlScrubberChapters');
    const scrubberTooltip = document.getElementById('vlScrubberTooltip');
    const timeCurEl = document.getElementById('vlTimeCur');
    const timeTotalEl = document.getElementById('vlTimeTotal');

    const hasSpeech = typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';

    const state = {
      stepIdx: 0,
      beatIdx: 0,
      maxRevealedBeat: 0,
      isPlaying: false,
      voiceEnabled: hasSpeech,
      rate: 1.0,
      autoNext: true,
      selectedVoiceURI: '',
      voices: [],
      visited: new Set([0]),
      playbackToken: 0,
      timerId: null,
      safetyTimerId: null,
      animTime: 0,
      stepElapsed: 0,
      beatElapsed: 0,
      beatSpeechSec: 0,
      isScrubbing: false,
      wasPlayingBeforeScrub: false,
      lastFrameTs: performance.now(),
      W: 640,
      H: 400
    };

    /* --- Timeline continua stile YouTube (tutti i beat mappati in secondi) --- */
    const timelineSegs = [];
    const stepStartTimes = [];
    let totalBaseSec = 0;

    function stripPlainText(htmlStr) {
      return String(htmlStr || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    }

    function formatTime(sec) {
      const s = Math.max(0, Math.round(sec));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }

    function buildScrubberTimeline() {
      timelineSegs.length = 0;
      stepStartTimes.length = 0;
      let cursor = 0;
      STEPS.forEach((step, sIdx) => {
        stepStartTimes.push(cursor);
        step.beats.forEach((b, bIdx) => {
          const spoken = b.speak || stripPlainText(b.text);
          const dur = Math.max(4.0, spoken.length / 14.2 + 0.6);
          timelineSegs.push({
            stepIdx: sIdx,
            beatIdx: bIdx,
            start: cursor,
            end: cursor + dur,
            dur,
            stepTitle: stripPlainText(step.title),
            beatLabel: b.label
          });
          cursor += dur;
        });
      });
      totalBaseSec = Math.max(1, cursor);

      if (scrubberChapters) {
        scrubberChapters.innerHTML = '';
        stepStartTimes.forEach((t, idx) => {
          if (idx === 0) return;
          const notch = document.createElement('span');
          notch.className = 'vl-scrubber-notch';
          notch.style.left = `${((t / totalBaseSec) * 100).toFixed(2)}%`;
          scrubberChapters.appendChild(notch);
        });
      }
      if (timeTotalEl) {
        timeTotalEl.textContent = formatTime(totalBaseSec / state.rate);
      }
    }

    function getFlatIndex(sIdx, bIdx) {
      return timelineSegs.findIndex((seg) => seg.stepIdx === sIdx && seg.beatIdx === bIdx);
    }

    function findSegmentAtFraction(frac) {
      const targetSec = clamp(frac, 0, 0.9999) * totalBaseSec;
      for (let i = 0; i < timelineSegs.length; i++) {
        if (targetSec <= timelineSegs[i].end || i === timelineSegs.length - 1) {
          return { seg: timelineSegs[i], targetSec };
        }
      }
      return { seg: timelineSegs[0], targetSec: 0 };
    }

    function syncScrubberUI() {
      if (!timelineSegs.length) return;
      const flatIdx = getFlatIndex(state.stepIdx, state.beatIdx);
      const seg = timelineSegs[flatIdx >= 0 ? flatIdx : 0];
      const inner = Math.min(seg.dur * 0.96, state.beatSpeechSec * state.rate);
      const curBaseSec = seg.start + inner;
      const frac = clamp(curBaseSec / totalBaseSec, 0, 1);

      if (scrubberFill) scrubberFill.style.width = `${(frac * 100).toFixed(2)}%`;
      if (progressFill) progressFill.style.width = `${(frac * 100).toFixed(2)}%`;
      if (scrubberInput && !state.isScrubbing) {
        scrubberInput.value = String(Math.round(frac * 1000));
      }
      if (timeCurEl) timeCurEl.textContent = formatTime(curBaseSec / state.rate);
      if (timeTotalEl) timeTotalEl.textContent = formatTime(totalBaseSec / state.rate);
    }

    function renderMathSafe(el, attempt = 0) {
      if (!el) return;
      if (typeof window.renderMathInElement === 'function' && typeof window.renderTDSMath === 'function') {
        window.renderTDSMath(el);
        return;
      }
      if (attempt < 15) {
        setTimeout(() => renderMathSafe(el, attempt + 1), 180);
      }
    }

    function renderFormulaTex(container, tex) {
      if (!container) return;
      if (typeof window.katex !== 'undefined' && typeof window.katex.render === 'function') {
        try {
          window.katex.render(tex, container, {
            displayMode: true,
            macros: (window.TDS_MATH_CONFIG && window.TDS_MATH_CONFIG.macros) || {},
            throwOnError: false,
            strict: 'ignore'
          });
          return;
        } catch (_) {}
      }
      container.textContent = `$$${tex}$$`;
      renderMathSafe(container);
    }

    function loadItalianVoices() {
      if (!hasSpeech) {
        if (voiceSelect) {
          voiceSelect.innerHTML = '<option value="">Sintesi vocale non disponibile</option>';
          voiceSelect.disabled = true;
        }
        return;
      }
      const all = window.speechSynthesis.getVoices() || [];
      const italian = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith('it'));
      state.voices = italian.length ? italian : all;

      if (voiceSelect) {
        voiceSelect.innerHTML = '';
        if (italian.length === 0) {
          const opt = document.createElement('option');
          opt.value = '';
          opt.textContent = 'Voce italiana di default (it-IT)';
          voiceSelect.appendChild(opt);
        } else {
          italian.sort((a, b) => {
            const score = (v) =>
              (/natural|google|elsa|diego|alice|federica/i.test(v.name) ? 2 : 0) +
              (v.lang.toLowerCase() === 'it-it' ? 1 : 0);
            return score(b) - score(a);
          });
          italian.forEach((v) => {
            const opt = document.createElement('option');
            opt.value = v.voiceURI;
            opt.textContent = `${v.name.replace(/Microsoft |Google /g, '')} (${v.lang})`;
            voiceSelect.appendChild(opt);
          });
          if (!state.selectedVoiceURI && italian[0]) {
            state.selectedVoiceURI = italian[0].voiceURI;
          }
          voiceSelect.value = state.selectedVoiceURI;
        }
      }
    }

    if (hasSpeech) {
      loadItalianVoices();
      window.speechSynthesis.onvoiceschanged = loadItalianVoices;
    }

    function setSpeechPill(mode, text) {
      if (!speechPill || !speechLabel) return;
      speechPill.classList.toggle('is-speaking', mode === 'speaking');
      speechLabel.textContent = text;
    }

    function clearTimersAndSpeech() {
      state.playbackToken += 1;
      if (state.timerId) { clearTimeout(state.timerId); state.timerId = null; }
      if (state.safetyTimerId) { clearTimeout(state.safetyTimerId); state.safetyTimerId = null; }
      if (hasSpeech) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
    }

    function buildTimeline() {
      stepDotsEl.innerHTML = '';
      STEPS.forEach((step, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vl-step-dot';
        btn.textContent = String(idx + 1).padStart(2, '0');
        btn.title = `Step ${idx + 1}: ${step.title}`;
        btn.addEventListener('click', () => goToStep(idx, state.isPlaying));
        stepDotsEl.appendChild(btn);
      });
    }

    function updateChrome() {
      const step = STEPS[state.stepIdx];
      stepCounterEl.textContent = `Step ${state.stepIdx + 1} / ${STEPS.length}`;
      topicChipEl.textContent = step.topic;
      canvasTagEl.textContent = step.canvasTag;
      if (jumpLinkEl) {
        jumpLinkEl.href = step.jumpHref;
        jumpLinkEl.textContent = step.jumpLabel;
      }

      const beatFrac = (state.beatIdx + 1) / step.beats.length;
      const pct = ((state.stepIdx + beatFrac) / STEPS.length) * 100;
      progressFill.style.width = `${pct.toFixed(1)}%`;

      const dots = stepDotsEl.querySelectorAll('.vl-step-dot');
      dots.forEach((d, idx) => {
        d.classList.toggle('is-active', idx === state.stepIdx);
        d.classList.toggle('is-visited', idx !== state.stepIdx && state.visited.has(idx));
      });

      prevBtn.disabled = state.stepIdx === 0;
      nextBtn.disabled = state.stepIdx === STEPS.length - 1;
      const flatNow = getFlatIndex(state.stepIdx, state.beatIdx);
      if (backBeatBtn) backBeatBtn.disabled = flatNow <= 0;
      if (fwdBeatBtn) fwdBeatBtn.disabled = flatNow >= timelineSegs.length - 1;
      playBtn.classList.toggle('is-playing', state.isPlaying);
      playBtn.textContent = state.isPlaying ? '⏸ Pausa' : '▶ Play';
      voiceToggleBtn.textContent = state.voiceEnabled ? '🔊 Voce ON' : '🔇 Voce OFF';
      syncScrubberUI();
    }

    function renderStepHeader() {
      const step = STEPS[state.stepIdx];
      stepTitleEl.innerHTML = step.title;
      stepAnalogyEl.innerHTML = `<strong>Analogia facile:</strong> ${step.analogy}`;
      renderMathSafe(stepTitleEl);
      renderMathSafe(stepAnalogyEl);
    }

    function renderBeats(animateNewest) {
      const step = STEPS[state.stepIdx];
      beatsListEl.innerHTML = '';

      for (let i = 0; i <= state.maxRevealedBeat && i < step.beats.length; i++) {
        const b = step.beats[i];
        const card = document.createElement('div');
        card.className = 'vl-beat-card';
        if (i === state.beatIdx) card.classList.add('is-current');
        else if (i < state.beatIdx) card.classList.add('is-done');
        if (!animateNewest || i < state.maxRevealedBeat) card.style.animation = 'none';

        const head = document.createElement('div');
        head.className = 'vl-beat-head';
        head.innerHTML = `<span class="vl-beat-num">${i + 1}</span><span class="vl-beat-label">${b.label}</span>`;
        card.appendChild(head);

        const p = document.createElement('p');
        p.className = 'vl-beat-text';
        p.innerHTML = b.text;
        card.appendChild(p);

        if (b.formula) {
          const fBox = document.createElement('div');
          fBox.className = 'vl-formula-box';
          if (!animateNewest || i < state.maxRevealedBeat) fBox.style.animation = 'none';
          const fMath = document.createElement('div');
          fMath.className = 'vl-formula-math';
          fBox.appendChild(fMath);
          renderFormulaTex(fMath, b.formula.tex);

          if (b.formula.meaning) {
            const fMean = document.createElement('div');
            fMean.className = 'vl-formula-meaning';
            fMean.innerHTML = `💡 ${b.formula.meaning}`;
            fBox.appendChild(fMean);
          }
          card.appendChild(fBox);
        }

        card.addEventListener('click', () => {
          state.beatIdx = i;
          state.beatElapsed = 0;
          state.beatSpeechSec = 0;
          updateBeatHighlightAndCaption();
          if (state.isPlaying) speakCurrentBeat();
        });

        beatsListEl.appendChild(card);
        renderMathSafe(card);
      }

      tipSlotEl.innerHTML = '';
      if (state.maxRevealedBeat >= step.beats.length - 1 && step.tip) {
        const tipEl = document.createElement('div');
        tipEl.className = 'vl-tip-card';
        tipEl.innerHTML = `🎯 ${step.tip}`;
        tipSlotEl.appendChild(tipEl);
        renderMathSafe(tipEl);
      }

      updateBeatHighlightAndCaption();
      const activeCard = beatsListEl.querySelector('.vl-beat-card.is-current');
      if (activeCard && typeof activeCard.scrollIntoView === 'function') {
        activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    function updateBeatHighlightAndCaption() {
      const step = STEPS[state.stepIdx];
      const beat = step.beats[state.beatIdx];
      const cards = beatsListEl.querySelectorAll('.vl-beat-card');
      cards.forEach((c, idx) => {
        c.classList.toggle('is-current', idx === state.beatIdx);
        c.classList.toggle('is-done', idx < state.beatIdx);
      });
      if (captionBeatEl) captionBeatEl.textContent = `Passaggio ${state.beatIdx + 1} di ${step.beats.length} · ${beat.label}`;
      if (captionTextEl) {
        captionTextEl.innerHTML = beat.text;
        renderMathSafe(captionTextEl);
      }
      updateChrome();
    }

    function onBeatFinished(token) {
      if (token !== state.playbackToken || !state.isPlaying) return;
      const step = STEPS[state.stepIdx];

      if (state.beatIdx < step.beats.length - 1) {
        state.timerId = setTimeout(() => {
          if (token !== state.playbackToken || !state.isPlaying) return;
          state.beatIdx += 1;
          state.beatElapsed = 0;
          state.beatSpeechSec = 0;
          const isNew = state.beatIdx > state.maxRevealedBeat;
          if (isNew) state.maxRevealedBeat = state.beatIdx;
          renderBeats(isNew);
          speakCurrentBeat();
        }, 480);
      } else if (state.autoNext && state.stepIdx < STEPS.length - 1) {
        setSpeechPill('idle', 'Passo allo step successivo…');
        state.timerId = setTimeout(() => {
          if (token !== state.playbackToken || !state.isPlaying) return;
          goToStep(state.stepIdx + 1, true);
        }, 1250);
      } else {
        state.isPlaying = false;
        setSpeechPill('idle', state.stepIdx === STEPS.length - 1 ? 'Videolezione completata!' : 'Step completato');
        updateChrome();
      }
    }

    function speakCurrentBeat() {
      clearTimersAndSpeech();
      if (!state.isPlaying) return;

      const token = state.playbackToken;
      const step = STEPS[state.stepIdx];
      const beat = step.beats[state.beatIdx];
      const spokenText = beat.speak || beat.text.replace(/<[^>]+>/g, '');

      if (!state.voiceEnabled || !hasSpeech) {
        setSpeechPill('idle', 'Modalità muta (auto-avanza)');
        const ms = Math.max(3600, Math.round((spokenText.length * 56) / state.rate));
        state.timerId = setTimeout(() => onBeatFinished(token), ms);
        return;
      }

      try {
        const utter = new SpeechSynthesisUtterance(spokenText);
        utter.lang = 'it-IT';
        utter.rate = state.rate;
        utter.pitch = 1.0;
        if (state.selectedVoiceURI && state.voices.length) {
          const found = state.voices.find((v) => v.voiceURI === state.selectedVoiceURI);
          if (found) utter.voice = found;
        }
        utter.onstart = () => { if (token === state.playbackToken) setSpeechPill('speaking', 'Voce IT attiva…'); };
        utter.onend = () => {
          if (token !== state.playbackToken) return;
          if (state.safetyTimerId) { clearTimeout(state.safetyTimerId); state.safetyTimerId = null; }
          onBeatFinished(token);
        };
        utter.onerror = (ev) => {
          if (token !== state.playbackToken) return;
          if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
          setSpeechPill('idle', 'Voce non disponibile · proseguo con timer');
          const ms = Math.max(3500, Math.round((spokenText.length * 55) / state.rate));
          state.timerId = setTimeout(() => onBeatFinished(token), ms);
        };
        setSpeechPill('speaking', 'Voce IT attiva…');
        window.speechSynthesis.speak(utter);

        const safetyMs = Math.max(15000, Math.round((spokenText.length * 145) / state.rate));
        state.safetyTimerId = setTimeout(() => {
          if (token !== state.playbackToken || !state.isPlaying) return;
          try { window.speechSynthesis.cancel(); } catch (_) {}
          onBeatFinished(token);
        }, safetyMs);
      } catch (_) {
        setSpeechPill('idle', 'Timer automatico attivo');
        const ms = Math.max(3600, Math.round((spokenText.length * 56) / state.rate));
        state.timerId = setTimeout(() => onBeatFinished(token), ms);
      }
    }

    function play() {
      if (state.isPlaying) return;
      state.isPlaying = true;
      updateChrome();
      speakCurrentBeat();
    }

    function pause() {
      state.isPlaying = false;
      clearTimersAndSpeech();
      setSpeechPill('idle', 'In pausa');
      updateChrome();
    }

    function togglePlay() {
      if (state.isPlaying) pause();
      else play();
    }

    function goToStep(idx, autoStart, targetBeat = 0, animate = true) {
      const target = clamp(idx, 0, STEPS.length - 1);
      const bTarget = clamp(targetBeat, 0, STEPS[target].beats.length - 1);
      const stepChanged = target !== state.stepIdx || state.stepElapsed === 0;
      clearTimersAndSpeech();
      state.stepIdx = target;
      state.beatIdx = bTarget;
      state.maxRevealedBeat = stepChanged ? bTarget : Math.max(state.maxRevealedBeat, bTarget);
      if (stepChanged) state.stepElapsed = 0;
      state.beatElapsed = 0;
      state.beatSpeechSec = 0;
      state.visited.add(target);
      state.isPlaying = Boolean(autoStart);

      renderStepHeader();
      renderBeats(animate);
      updateChrome();

      if (state.isPlaying) speakCurrentBeat();
      else setSpeechPill('idle', 'Premi Play per ascoltare');
    }

    function stepBeatDelta(delta) {
      const curFlat = getFlatIndex(state.stepIdx, state.beatIdx);
      const nextFlat = clamp(curFlat + delta, 0, timelineSegs.length - 1);
      if (nextFlat === curFlat) return;
      const seg = timelineSegs[nextFlat];
      goToStep(seg.stepIdx, state.isPlaying, seg.beatIdx, false);
    }

    function showScrubberTooltip(frac) {
      if (!scrubberTooltip || !scrubberWrap || !timelineSegs.length) return;
      const { seg, targetSec } = findSegmentAtFraction(frac);
      const w = scrubberWrap.clientWidth || 300;
      const px = clamp(frac * w, 86, Math.max(86, w - 86));
      scrubberTooltip.style.left = `${px.toFixed(1)}px`;
      scrubberTooltip.innerHTML = `<strong>${formatTime(targetSec / state.rate)}</strong>Step ${seg.stepIdx + 1} · ${seg.beatLabel}`;
      scrubberTooltip.classList.add('is-visible');
    }

    function hideScrubberTooltip() {
      if (scrubberTooltip) scrubberTooltip.classList.remove('is-visible');
    }

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.W = rect.width;
      state.H = rect.height;
    }

    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resizeCanvas).observe(canvas);
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function animationLoop(ts) {
      const dt = Math.min(0.08, (ts - state.lastFrameTs) / 1000);
      state.lastFrameTs = ts;
      const speedMul = state.isPlaying ? 1.0 : 0.35;
      state.animTime += dt * speedMul;
      state.stepElapsed += dt;
      state.beatElapsed += dt;
      if (state.isPlaying && !state.isScrubbing) {
        state.beatSpeechSec += dt;
        syncScrubberUI();
      }

      const step = STEPS[state.stepIdx];
      if (step && typeof step.draw === 'function' && state.W > 20 && state.H > 20) {
        step.draw(ctx, state.W, state.H, {
          beat: state.beatIdx,
          time: state.animTime,
          stepElapsed: state.stepElapsed,
          beatElapsed: state.beatElapsed,
          isPlaying: state.isPlaying
        });
      }
      requestAnimationFrame(animationLoop);
    }

    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', () => goToStep(state.stepIdx - 1, state.isPlaying));
    nextBtn.addEventListener('click', () => goToStep(state.stepIdx + 1, state.isPlaying));
    if (backBeatBtn) backBeatBtn.addEventListener('click', () => stepBeatDelta(-1));
    if (fwdBeatBtn) fwdBeatBtn.addEventListener('click', () => stepBeatDelta(1));
    replayBtn.addEventListener('click', () => goToStep(state.stepIdx, true));

    if (scrubberWrap && scrubberInput) {
      scrubberWrap.addEventListener('mousemove', (ev) => {
        const rect = scrubberWrap.getBoundingClientRect();
        if (rect.width <= 0) return;
        const frac = clamp((ev.clientX - rect.left) / rect.width, 0, 1);
        showScrubberTooltip(frac);
      });
      scrubberWrap.addEventListener('mouseleave', () => {
        if (!state.isScrubbing) hideScrubberTooltip();
      });

      scrubberInput.addEventListener('input', () => {
        if (!state.isScrubbing) {
          state.isScrubbing = true;
          state.wasPlayingBeforeScrub = state.isPlaying;
          scrubberWrap.classList.add('is-dragging');
          if (state.isPlaying) {
            state.isPlaying = false;
            clearTimersAndSpeech();
          }
        }
        const frac = clamp(parseFloat(scrubberInput.value) / 1000, 0, 1);
        const { seg, targetSec } = findSegmentAtFraction(frac);
        if (scrubberFill) scrubberFill.style.width = `${(frac * 100).toFixed(2)}%`;
        if (progressFill) progressFill.style.width = `${(frac * 100).toFixed(2)}%`;
        if (timeCurEl) timeCurEl.textContent = formatTime(targetSec / state.rate);
        showScrubberTooltip(frac);

        if (seg.stepIdx !== state.stepIdx || seg.beatIdx !== state.beatIdx) {
          goToStep(seg.stepIdx, false, seg.beatIdx, false);
        }
      });

      const commitScrub = () => {
        if (!state.isScrubbing) return;
        const frac = clamp(parseFloat(scrubberInput.value) / 1000, 0, 1);
        const { seg } = findSegmentAtFraction(frac);
        const resume = state.wasPlayingBeforeScrub;
        state.isScrubbing = false;
        state.wasPlayingBeforeScrub = false;
        scrubberWrap.classList.remove('is-dragging');
        hideScrubberTooltip();
        goToStep(seg.stepIdx, resume, seg.beatIdx, false);
      };

      scrubberInput.addEventListener('change', commitScrub);
      scrubberInput.addEventListener('pointerup', commitScrub);
    }
    if (revealAllBtn) {
      revealAllBtn.addEventListener('click', () => {
        state.maxRevealedBeat = STEPS[state.stepIdx].beats.length - 1;
        renderBeats(false);
      });
    }
    voiceToggleBtn.addEventListener('click', () => {
      state.voiceEnabled = !state.voiceEnabled;
      updateChrome();
      if (state.isPlaying) speakCurrentBeat();
      else setSpeechPill('idle', state.voiceEnabled ? 'Voce IT pronta' : 'Audio disattivato');
    });
    if (rateSelect) rateSelect.addEventListener('change', () => { state.rate = parseFloat(rateSelect.value) || 1.0; syncScrubberUI(); if (state.isPlaying) speakCurrentBeat(); });
    if (voiceSelect) voiceSelect.addEventListener('change', () => { state.selectedVoiceURI = voiceSelect.value; if (state.isPlaying) speakCurrentBeat(); });
    if (autoNextCheck) autoNextCheck.addEventListener('change', () => { state.autoNext = autoNextCheck.checked; });
    if (cinemaBtn) {
      cinemaBtn.addEventListener('click', () => {
        const active = player.classList.toggle('is-cinema');
        cinemaBtn.textContent = active ? '✕ Esci da Cinema' : '⛶ Modalità Cinema';
        document.body.style.overflow = active ? 'hidden' : '';
        setTimeout(resizeCanvas, 60);
      });
    }
    if (heroStartBtn) {
      heroStartBtn.addEventListener('click', (ev) => {
        ev.preventDefault();
        const sec = document.getElementById('sec-videolezione');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => { if (!state.isPlaying) play(); }, 350);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && player.classList.contains('is-cinema')) {
        player.classList.remove('is-cinema');
        if (cinemaBtn) cinemaBtn.textContent = '⛶ Modalità Cinema';
        document.body.style.overflow = '';
        setTimeout(resizeCanvas, 60);
        return;
      }
      const tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
      if (player.classList.contains('is-cinema')) {
        if (ev.code === 'Space') { ev.preventDefault(); togglePlay(); }
        else if (ev.key === 'ArrowLeft') { ev.preventDefault(); stepBeatDelta(-1); }
        else if (ev.key === 'ArrowRight') { ev.preventDefault(); stepBeatDelta(1); }
      }
    });

    window.addEventListener('beforeunload', () => {
      if (hasSpeech) { try { window.speechSynthesis.cancel(); } catch (_) {} }
    });

    buildTimeline();
    buildScrubberTimeline();
    goToStep(0, false);
    requestAnimationFrame(animationLoop);
  }

  document.addEventListener('DOMContentLoaded', initVideoLesson);
})();
