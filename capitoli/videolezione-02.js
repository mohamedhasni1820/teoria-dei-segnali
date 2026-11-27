/* ==========================================================================
   VIDEOLEZIONE INTERATTIVA — CAPITOLO 02 (Teoria dei Segnali, 9 CFU)
   Rappresentazione Vettoriale dei Segnali e Spazi di Hilbert
   12 step approfonditi e spiegati da zero (zero abbreviazioni pigre,
   ogni passaggio algebrico e ogni dimostrazione d'orale spiegati con calma):
   - Voce unica italiana più fluida e naturale tramite videolezione-engine.js
   - Barra temporale slide stile YouTube con anteprima e micro-step
   - Comparsa progressiva delle formule KaTeX + 12 lavagne Canvas 2D animate
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. I 12 STEP APPROFONDITI DELLA VIDEOLEZIONE (CAPITOLO 02)
     ------------------------------------------------------------------------ */
  const STEPS = [
    {
      id: 'segnali-come-frecce',
      topic: '2.1 · L’idea geniale del Capitolo 2',
      title: 'Trattare i segnali come semplici frecce (e regola $s(t)$ vs $s$)',
      analogy: 'Una freccia 2D ha 2 numeri, una freccia 3D ne ha 3: un segnale $s(t)$ è una freccia con infiniti numeri, uno per ogni istante $t$!',
      canvasTag: 'Da freccia 2D a segnale in L²',
      jumpHref: '#sec-segnali-vettori',
      jumpLabel: 'Vai agli appunti §2.1 ↓',
      tip: '<strong>Perché questo capitolo vale mezzo esame?</strong> Perché oltre a essere chiesto a <em>ogni</em> appello orale, prepara direttamente la <strong>Serie di Fourier</strong> del Capitolo 3!',
      beats: [
        {
          phase: 0,
          label: '1 · Dimentica la paura delle funzioni: pensa a una freccia!',
          text: 'Nel Capitolo 1 abbiamo costruito faticosamente lo <strong>Spazio di Hilbert $\\Ltwo(\\R)$</strong> dei segnali ad energia finita. Oggi raccogliamo il frutto di tutto quel lavoro: in uno Spazio di Hilbert possiamo trattare qualsiasi onda $s(t)$ <strong>esattamente come una freccia della geometria</strong>! Ogni segnale ha una lunghezza, una distanza dagli altri segnali, un angolo, e possiamo perfino proiettarlo su un piano come l’ombra di un palo al sole!',
          speak: 'Benvenuto nella videolezione completa del Capitolo due di Teoria dei Segnali! Alla fine del primo capitolo siamo arrivati allo Spazio di Hilbert elle due. Oggi vediamo finalmente a cosa serve davvero questa struttura meravigliosa: ci permette di trattare qualsiasi segnale ad energia finita s di t esattamente come una semplice freccia della geometria! Non devi immaginare cose astratte: ogni concetto di questo capitolo ha un’immagine geometrica chiarissima.'
        },
        {
          phase: 0,
          label: '2 · Regola chiara sulla notazione: quando scriviamo $s(t)$ e quando $s$?',
          text: 'Prima di partire, una regola d’oro contro le abbreviazioni degli appunti! Ogni volta che sommiamo segnali o costruiamo una nuova funzione del tempo, scriveremo <strong>sempre esplicitamente $(t)$</strong>: $s(t)$, $s_1(t)$, $u_i(t)$, $e(t) = s(t) - \\tilde{s}_n(t)$. L’<em>unico</em> posto in cui $(t)$ sparisce apposta è dentro un simbolo che rappresenta un <strong>singolo numero globale</strong> — come la norma $\\|s\\|$, la distanza $d(s_1, s_2)$ o il prodotto scalare $\\inner{s_1}{s_2}$ — perché lì la $t$ è già stata integrata via da $-\\infty$ a $+\\infty$!',
          speak: 'Prima di scrivere la prima formula, fissiamo una regola chiarissima così non ti confonderai mai come succede sugli appunti presi in fretta. Ogni volta che parliamo del segnale come funzione del tempo, per esempio quando sommiamo due segnali o scriviamo un errore, terremo sempre esplicita la t: s di t, s uno di t, u con i di t. La t sparisce di proposito soltanto dentro i simboli che danno un singolo numero, come la norma di s o il prodotto scalare tra s uno ed s due, perché lì la variabile t viene mangiata dall’integrale da meno infinito a più infinito!'
        },
        {
          phase: 1,
          label: '3 · Lunghezza (Norma) e Distanza Euclidea tra due segnali',
          text: 'Per una freccia 2D $(x, y)$, la lunghezza è $\\sqrt{x^2 + y^2}$. Per un segnale $s(t) \\in \\Ltwo(\\R)$, la sua <strong>norma (lunghezza)</strong> è la radice dell’energia: $\\|s\\| = \\sqrt{\\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t} = \\sqrt{E_s}$. E la <strong>distanza</strong> tra due segnali $s_1(t)$ e $s_2(t)$ misura quanto sono diversi: è la norma della loro differenza $d(s_1, s_2) = \\|s_1 - s_2\\| = \\sqrt{\\int_{-\\infty}^{+\\infty} |s_1(t) - s_2(t)|^2\\dd t}$! Se questa distanza è $0$, significa che $s_1(t) = s_2(t)$ <strong>quasi ovunque</strong>: in $\\Ltwo$ sono la stessa freccia!',
          speak: 'Guarda la lavagna divisa in due: a sinistra le frecce della geometria, a destra i nostri segnali. La lunghezza di un segnale si chiama norma ed è la radice quadrata della sua energia, cioè la radice dell’integrale di modulo di s di t al quadrato. La distanza tra due segnali s uno di t ed s due di t è la norma della loro differenza, cioè la radice dell’energia dell’errore tra le due curve! Se questa distanza vale zero, significa che i due segnali sono uguali quasi ovunque e in elle due rappresentano lo stesso identico vettore.',
          formula: {
            tex: '\\|s\\| = \\sqrt{\\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t} = \\sqrt{E_s}, \\qquad d(s_1, s_2) = \\|s_1 - s_2\\| = \\sqrt{\\int_{-\\infty}^{+\\infty} |s_1(t) - s_2(t)|^2\\dd t}',
            meaning: 'Dire che $\\tilde{s}_n(t)$ è vicino a $s(t)$ significa che l’area del quadrato della differenza $|s(t) - \\tilde{s}_n(t)|^2$ è piccolissima!'
          }
        },
        {
          phase: 1,
          label: '4 · I 4 grandi strumenti che padroneggerai in questo capitolo',
          text: 'Grazie a questo ponte tra segnali e frecce, oggi costruiamo 4 strumenti legati a catena: <strong>1) Matrice e Teorema di Gram</strong> (per smascherare subito i segnali "doppioni"); <strong>2) Basi e Base Reciproca</strong> (per trovare le coordinate di un segnale); <strong>3) Teorema della Proiezione</strong> (per trovare l’approssimazione ottima a errore minimo); <strong>4) Gram-Schmidt, Bessel e Parseval</strong> (per raddrizzare i segnali a $90^\\circ$ e conservare tutta l’energia)!',
          speak: 'Con questa traduzione da segnali a frecce costruiremo passo dopo passo quattro strumenti fondamentali che tornano in ogni appello d’esame: la Matrice e il Teorema di Gram per scoprire i doppioni, la Base Reciproca per leggere le coordinate, il Teorema della Proiezione per trovare la migliore approssimazione possibile, e infine Gram-Schmidt con Bessel e Parseval per costruire basi ortonormali. Partiamo subito dal prodotto scalare!'
        }
      ],
      draw: drawStep0
    },
    {
      id: 'prodotto-scalare',
      topic: '2.1 · Il rilevatore di somiglianza e ortogonalità',
      title: 'Il Prodotto Scalare $\\inner{s_1}{s_2}$: regole, coniugato e scorciatoie',
      analogy: 'È un sensore che guarda due segnali istante per istante e ti dice quanto vanno d’accordo, oppure se sono a $90^\\circ$!',
      canvasTag: 'Prodotto scalare e ortogonalità',
      jumpHref: '#sec-segnali-vettori',
      jumpLabel: 'Vedi le proprietà del prodotto scalare ↓',
      tip: '<strong>Scorciatoia d’oro allo scritto:</strong> prima di impostare qualunque integrale, guarda dove vivono i due segnali! Se i loro supporti <strong>non si sovrappongono mai</strong>, il prodotto scalare è <strong>ZERO istantaneo</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Come nasce il prodotto scalare tra due segnali',
          text: 'Per due vettori complessi $\\mathbf{x}, \\mathbf{y} \\in \\C^n$, il prodotto scalare è $\\sum_{k=1}^{n} x_k y_k^*$. Nel mondo dei segnali a tempo continuo, gli istanti $t$ sono infiniti: quindi la somma diventa un integrale da $-\\infty$ a $+\\infty$, e moltiplichiamo il primo segnale $s_1(t)$ per il <strong>complesso coniugato</strong> del secondo $s_2^*(t)$! Se i segnali sono reali, l’asterisco $^*$ non cambia nulla: moltiplichi semplicemente $s_1(t)\\cdot s_2(t)$ e calcoli l’area del prodotto.',
          speak: 'In geometria, per misurare l’angolo tra due vettori usi il prodotto scalare, sommando i prodotti delle coordinate corrispondenti. Per due segnali continui s uno di t ed s due di t fai la stessa identica cosa su tutti gli istanti di tempo: moltiplichi il primo segnale per il complesso coniugato del secondo, e integri da meno infinito a più infinito! E se i due segnali sono reali, come nella stragrande maggioranza degli esercizi scritti, il coniugato non fa assolutamente nulla: fai solo l’integrale del prodotto s uno di t per s due di t.',
          formula: {
            tex: '\\inner{s_1}{s_2} = \\int_{-\\infty}^{+\\infty} s_1(t)\\,s_2^*(t)\\dd t \\qquad (\\text{reali: } \\int_{-\\infty}^{+\\infty} s_1(t)\\,s_2(t)\\dd t)',
            meaning: 'Grazie alla Disuguaglianza di Schwarz (Capitolo 1), se $s_1(t), s_2(t) \\in \\Ltwo(\\R)$, questo integrale esiste sempre finito!'
          }
        },
        {
          phase: 1,
          label: '2 · Regola d’oro di Garbo: lineare a sinistra, ANTILINEARE a destra!',
          text: 'Questa regola compare dentro TUTTE le dimostrazioni del Capitolo 2, quindi fissiamola bene! Primo: scambiando l’ordine, il risultato si coniuga ($\\inner{s_2}{s_1} = \\inner{s_1}{s_2}^*$). Secondo: se una costante $\\alpha \\in \\C$ moltiplica il <strong>primo argomento (a sinistra)</strong>, esce così com’è ($\\alpha$). Ma se moltiplica il <strong>secondo argomento (a destra)</strong>, siccome lì dentro c’è il coniugato $^*$, la costante esce <strong>coniugata ($\\alpha^*$)</strong>!',
          speak: 'Adesso fissiamo una regola che useremo letteralmente in ogni dimostrazione d’orale di questo capitolo, la convenzione del professor Garbo! Prima proprietà: se scambi l’ordine tra s uno ed s due, il risultato si coniuga; per segnali reali invece puoi scambiarli liberamente senza cambiare niente. Seconda proprietà, importantissima: se porti fuori una costante complessa alfa dal primo posto a sinistra, esce normale come alfa. Ma se la porti fuori dal secondo posto a destra, siccome il secondo segnale porta il coniugato, la costante esce coniugata, cioè alfa asterisco! Si dice: lineare a sinistra e antilineare a destra.',
          formula: {
            tex: '\\inner{\\alpha s_1 + \\beta s_2}{s_3} = \\alpha\\inner{s_1}{s_3} + \\beta\\inner{s_2}{s_3} \\qquad\\Big|\\qquad \\inner{s_1}{\\alpha s_2 + \\beta s_3} = \\alpha^*\\inner{s_1}{s_2} + \\beta^*\\inner{s_1}{s_3}',
            meaning: 'Non dimenticare mai il coniugato sul secondo posto: nelle dimostrazioni di Gram e della Proiezione il prof lo controlla subito!'
          }
        },
        {
          phase: 2,
          label: '3 · Ortogonalità ($s_1 \\perp s_2$) e il trucco dei supporti disgiunti',
          text: 'Due segnali si dicono <strong>ortogonali</strong> ($s_1 \\perp s_2$) quando il loro prodotto scalare è zero: $\\inner{s_1}{s_2} = 0$. Guarda la lavagna animata! Finché i due impulsi rettangolari si sovrappongono, l’area gialla del prodotto è diversa da zero. Appena si separano (supporti disgiunti: $\\operatorname{supp} s_1 \\cap \\operatorname{supp} s_2 = \\emptyset$), in ogni istante $t$ almeno uno dei due vale $0$, quindi $s_1(t)s_2^*(t) = 0$ ovunque e <strong>$\\inner{s_1}{s_2} = 0$ gratis</strong>! (Attenzione: due segnali possono essere ortogonali anche sovrapponendosi, se l’area positiva cancella quella negativa!)',
          speak: 'Quando diciamo che due segnali sono ortogonali? Esattamente quando il loro prodotto scalare vale zero! Guarda l’animazione sulla lavagna: finché i due rettangoli si toccano c’è un’area gialla di sovrapposizione e il prodotto scalare è positivo. Appena si separano, non sono mai accesi nello stesso istante, il loro prodotto è zero dappertutto, e quindi sono ortogonali a vista senza calcolare nessun integrale! Attento però: i supporti disgiunti garantiscono subito l’ortogonalità, ma due segnali possono essere ortogonali anche sullo stesso intervallo, per esempio se metà prodotto è positivo e metà è negativo e le due aree si annullano esattamente.',
          formula: {
            tex: 's_1 \\perp s_2 \\iff \\inner{s_1}{s_2} = 0 \\qquad\\Longrightarrow\\qquad \\|s_1 + s_2\\|^2 = \\|s_1\\|^2 + \\|s_2\\|^2 \\;(\\text{Pitagora!})',
            meaning: 'Due segnali ortogonali non interferiscono: l’energia della somma è esattamente la somma delle energie!'
          }
        }
      ],
      draw: drawStep1
    },
    {
      id: 'dipendenza-lineare',
      topic: '2.2 · Riconoscere i segnali "doppioni"',
      title: 'Indipendenza e Dipendenza Lineare (con un vero esercizio d’esame)',
      analogy: 'Se hai una banconota da 5€ e una da 10€, un buono da 15€ non aggiunge nulla di nuovo: lo puoi costruire come 5€ + 10€!',
      canvasTag: 'Esempio reale: s₂(t) = s₁(t) - s₃(t)',
      jumpHref: '#sec-gram',
      jumpLabel: 'Vai alla sezione su Indipendenza e Gram ↓',
      tip: '<strong>Cosa cambia all’esame se scopri un doppione?</strong> Se hai 3 segnali ma uno è combinazione degli altri due, lo spazio ha <strong>dimensione 2</strong> (non 3!): scarti il doppione e lavori solo con i 2 segnali indipendenti!',
      beats: [
        {
          phase: 0,
          label: '1 · Che cosa significa "linearmente dipendenti" in italiano semplice?',
          text: 'Immagina di avere $n$ segnali $s_1(t), s_2(t), \\dots, s_n(t)$. Si dicono <strong>linearmente dipendenti</strong> quando almeno uno di loro è ridondante — un <strong>doppione</strong> — nel senso che puoi ottenerlo sommando gli altri moltiplicati per dei numeri! Al contrario, sono <strong>linearmente indipendenti</strong> quando nessuno di loro si può fabbricare combinando gli altri: ognuno porta una "direzione nuova".',
          speak: 'La frase segnali linearmente dipendenti a volte suona intimidatoria, ma il suo significato è semplicissimo: vuol dire che dentro il tuo elenco c’è almeno un doppione! Cioè almeno uno dei segnali si può costruire combinando gli altri con somme e moltiplicazioni per costanti. Al contrario, sono linearmente indipendenti quando ciascun segnale porta qualcosa di veramente nuovo che gli altri non riescono a riprodurre.'
        },
        {
          phase: 1,
          label: '2 · Esempio vero d’esame (Comitini Es. 03): smascheriamo il doppione!',
          text: 'Guarda sulla lavagna questi 3 segnali presi pari pari dagli esercizi di Comitini: $s_1(t)$ vale $+1$ su $[0, T]$; $s_3(t)$ vale $-1$ su $[-T/2, 0]$; e $s_2(t)$ vale $+1$ su tutto $[-T/2, T]$. Guarda cosa succede se fai $s_1(t) - s_3(t)$: il segno meno davanti a $s_3(t)$ lo ribalta verso l’alto (da $-1$ a $+1$ su $[-T/2, 0]$) e lo incolla perfettamente al bordo sinistro di $s_1(t)$! Ottieni <strong>esattamente $s_2(t)$</strong>! Quindi $s_2(t)$ è un doppione!',
          speak: 'Guardiamo dal vivo questo esempio preso dagli esercizi ufficiali di Comitini: abbiamo s uno di t, un rettangolo alto più uno da zero a T; s tre di t, un rettangolo negativo alto meno uno da meno T mezzi a zero; ed s due di t, un rettangolo lungo alto più uno da meno T mezzi fino a T. Guarda l’animazione: se fai s uno di t meno s tre di t, il meno ribalta s tre verso l’alto e lo incolla perfettamente accanto a s uno, formando esattamente s due di t! Ecco un segnale linearmente dipendente!',
          formula: {
            tex: 's_2(t) = s_1(t) - s_3(t) \\;\\Longleftrightarrow\\; 1\\cdot s_1(t) - 1\\cdot s_2(t) - 1\\cdot s_3(t) = 0',
            meaning: 'Abbiamo trovato coefficienti $(c_1, c_2, c_3) = (1, -1, -1)$ non tutti nulli che annullano la combinazione: sono dipendenti!'
          }
        },
        {
          phase: 2,
          label: '3 · La definizione formale (da dire precisa all’orale)',
          text: 'In matematica si dice così: $n$ segnali $\\{s_1(t), \\dots, s_n(t)\\}$ sono <strong>linearmente dipendenti</strong> se esistono $n$ costanti $c_1, \\dots, c_n \\in \\C$ <strong>non tutte nulle</strong> tali che $\\sum_{i=1}^{n} c_i s_i(t) = 0$ quasi ovunque. Sono invece <strong>linearmente indipendenti</strong> se l’<em>unico</em> modo di ottenere il segnale nullo è scegliere $c_1 = c_2 = \\dots = c_n = 0$. E quando i segnali sono complicati e a occhio non si capisce se c’è un doppione? Ci pensa la <strong>Matrice di Gram</strong>!',
          speak: 'Ecco la definizione precisa da dire all’orale: n segnali sono linearmente dipendenti se esistono n costanti c uno fino a c con n, non tutte uguali a zero, tali che la somma di c con i per s con i di t faccia zero quasi ovunque. Sono invece linearmente indipendenti se l’unico modo per fare zero è mettere tutte le costanti uguali a zero. E se i grafici sono complicati e a occhio non vedi nessun doppione? Nel prossimo step costruiamo lo strumento meccanico infallibile: la Matrice di Gram!',
          formula: {
            tex: '\\sum_{i=1}^{n} c_i s_i(t) = 0 \\text{ q.o.} \\;\\Longrightarrow\\; c_1 = c_2 = \\dots = c_n = 0 \\quad (\\text{linearmente indipendenti})',
            meaning: 'Attento: in $\\Ltwo$, "uguale al segnale nullo" significa sempre "uguale a zero quasi ovunque" (cioè energia nulla)!'
          }
        }
      ],
      draw: drawStep2
    },
    {
      id: 'matrice-di-gram',
      topic: '2.2 · La tabella dei prodotti scalari',
      title: 'La Matrice di Gram $G$: costruzione e trucchi salva-tempo',
      analogy: 'È identica alla tabella delle distanze tra città su una cartina stradale: incroci riga $i$ e colonna $j$ e leggi $\\inner{s_i}{s_j}$.',
      canvasTag: 'Struttura della Matrice di Gram 3×3',
      jumpHref: '#sec-gram',
      jumpLabel: 'Guarda esempi completi di Matrice di Gram ↓',
      tip: '<strong>Trucco salva-calcoli:</strong> se i segnali sono <strong>reali</strong>, $G$ è sempre <strong>simmetrica</strong> ($G_{ji} = G_{ij}$)! Per una $3\\times 3$ non devi fare $9$ integrali, ma solo $6$ (e spesso diversi sono $0$ a vista per supporti disgiunti)!',
      beats: [
        {
          phase: 0,
          label: '1 · Come si costruisce la Matrice di Gram $G$',
          text: 'Dati $n$ segnali $\\{s_1(t), s_2(t), \\dots, s_n(t)\\} \\subset \\Ltwo(\\R)$, costruiamo una matrice quadrata $n \\times n$ chiamata <strong>Matrice di Gram $G$</strong>: nella casella alla riga $i$ e colonna $j$ scriviamo semplicemente il prodotto scalare $\\inner{s_i}{s_j} = \\int_{-\\infty}^{+\\infty} s_i(t)\\,s_j^*(t)\\dd t$. Prima riga: $\\inner{s_1}{s_1}, \\inner{s_1}{s_2}, \\dots, \\inner{s_1}{s_n}$. Seconda riga: $\\inner{s_2}{s_1}, \\inner{s_2}{s_2}, \\dots$, e così via!',
          speak: 'Costruire la Matrice di Gram è un’operazione completamente meccanica e ordinata. Se hai n segnali, prepari una tabella quadrata con n righe ed n colonne. Nella casella che incrocia la riga i e la colonna j inserisci semplicemente il prodotto scalare tra il segnale s con i e il segnale s con j. Quindi nella prima riga confronti s uno con tutti i segnali, nella seconda riga confronti s due con tutti, e così via fino all’ultima riga.',
          formula: {
            tex: 'G(s_1, \\dots, s_n) = \\begin{bmatrix} \\inner{s_1}{s_1} & \\inner{s_1}{s_2} & \\cdots & \\inner{s_1}{s_n} \\\\ \\inner{s_2}{s_1} & \\inner{s_2}{s_2} & \\cdots & \\inner{s_2}{s_n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ \\inner{s_n}{s_1} & \\inner{s_n}{s_2} & \\cdots & \\inner{s_n}{s_n} \\end{bmatrix}, \\qquad G_{ij} = \\inner{s_i}{s_j}',
            meaning: 'Ogni casella è un <strong>numero</strong> (il risultato di un integrale già calcolato!).'
          }
        },
        {
          phase: 1,
          label: '2 · Che cosa c’è sulla diagonale principale (caselle verdi)?',
          text: 'Guarda le caselle verdi sulla diagonale principale (dove $i = j$): contengono $G_{ii} = \\inner{s_i}{s_i} = \\int_{-\\infty}^{+\\infty} |s_i(t)|^2\\dd t = \\|s_i\\|^2$, cioè esattamente <strong>l’energia di ogni singolo segnale</strong>! Quindi gli elementi sulla diagonale sono <strong>sempre numeri reali $\\ge 0$</strong> (se in un esercizio ti esce un numero negativo sulla diagonale di $G$, hai trovato subito un errore di conto!).',
          speak: 'Guarda le caselle illuminate di verde lungo la diagonale principale: lì l’indice di riga è uguale a quello di colonna, quindi c’è il prodotto scalare di ogni segnale con se stesso, che è esattamente la sua energia! Ricordalo come controllo automatico durante l’esame: sulla diagonale della Matrice di Gram devono comparire sempre numeri reali maggiori o uguali a zero!'
        },
        {
          phase: 2,
          label: '3 · Proprietà fuori diagonale: Hermitiana, Simmetrica e casi speciali!',
          text: 'Fuori dalla diagonale trovi i prodotti incrociati tra segnali diversi. Per la simmetria hermitiana del prodotto scalare vale $G_{ji} = \\inner{s_j}{s_i} = \\inner{s_i}{s_j}^* = G_{ij}^*$ — quindi <strong>$G$ è sempre una matrice hermitiana</strong>! Se i segnali sono reali, l’asterisco scompare e $G$ è <strong>simmetrica</strong> ($G^T = G$): calcoli il triangolo sopra la diagonale e ricopi sotto! E se i segnali sono già tutti ortogonali tra loro? Fuori diagonale ci sono solo ZERI (matrice diagonale); se sono addirittura ortonormali, $G = I$ (matrice identità)!',
          speak: 'E cosa succede fuori dalla diagonale, nelle caselle evidenziate a coppie? Grazie alla simmetria hermitiana del prodotto scalare, l’elemento alla riga j colonna i è sempre il coniugato dell’elemento alla riga i colonna j. Quando i segnali sono reali, la matrice è proprio simmetrica, quindi calcoli solo la parte sopra la diagonale e la ricopi sotto risparmiando metà del lavoro! Nota due casi speciali bellissimi: se i segnali sono già ortogonali, fuori dalla diagonale ci sono solo zeri; se sono anche di energia unitaria, cioè ortonormali, la Matrice di Gram è proprio la matrice identità!',
          formula: {
            tex: 'G_{ii} = \\|s_i\\|^2 \\ge 0, \\qquad G_{ji} = G_{ij}^* \\;\\;(\\text{reali: } G^T = G), \\qquad \\text{ortonormali} \\iff G = I',
            meaning: 'Esempio rapido (Mangione Es. 2.1): 3 rettangoli di altezza $1$ e base $T$ hanno diagonale tutta uguale a $T$, e dove due rettangoli si sovrappongono per $T/2$ compare $T/2$!'
          }
        }
      ],
      draw: drawStep3
    },
    {
      id: 'teorema-di-gram',
      topic: '2.2 · ORALE #4 (chiesto in ogni appello!)',
      title: 'Il Teorema di Gram: dimostrazione completa Andata e Ritorno',
      analogy: 'Il determinante $\\det G$ misura il "volume" formato dalle frecce: se una freccia è schiacciata sulle altre (doppione), il volume crolla a ZERO!',
      canvasTag: 'Test live: det(G) al variare della sovrapposizione',
      jumpHref: '#sec-teorema-gram',
      jumpLabel: 'Leggi la dimostrazione completa riga per riga ↓',
      tip: '<strong>All’orale fai entrambi i versi!</strong> Andata: dipendenza $\\to$ sistema $G^T\\mathbf{c}=\\mathbf{0}$ $\\to$ <strong>Cramer</strong> $\\implies \\det G = 0$. Ritorno: $\\det G = 0$ $\\to$ <strong>Rouché-Capelli</strong> $\\to$ calcola $\\|s\\|^2 = 0 \\implies s(t)=0$ q.o.!',
      beats: [
        {
          phase: 0,
          label: '1 · Enunciato e intuizione visiva di $\\det G = 0$',
          text: '<strong>Teorema 4 (Teorema di Gram):</strong> $n$ segnali $\\{s_1(t), \\dots, s_n(t)\\} \\subset \\Ltwo(\\R)$ sono <strong>linearmente dipendenti</strong> se e solo se il determinante della loro Matrice di Gram è uguale a zero ($\\det G = 0$). Equivalentemente, sono <strong>linearmente indipendenti</strong> $\\iff \\det G \\neq 0$. Guarda la lavagna: quando i due rettangoli sono identici ($s_1 = s_2$), la sovrapposizione è totale e $\\det G = 1 - 1^2 = 0$; appena li sposti anche di poco, diventano indipendenti e $\\det G > 0$!',
          speak: 'Eccoci al primo grandissimo teorema d’esame del Capitolo due, chiesto praticamente a ogni appello: il Teorema di Gram! L’enunciato è chiarissimo: n segnali sono linearmente dipendenti se e solo se il determinante della loro Matrice di Gram è uguale a zero. E al contrario, sono linearmente indipendenti se e solo se il determinante è diverso da zero. Guarda la lavagna animata: più i due impulsi si sovrappongono, più il determinante si rimpicciolisce, fino a toccare zero esatto quando diventano identici!',
          formula: {
            tex: '\\{s_1(t), \\dots, s_n(t)\\} \\text{ linearmente dipendenti} \\;\\Longleftrightarrow\\; \\det G(s_1, \\dots, s_n) = 0',
            meaning: 'È un "se e solo se" ($\\iff$): all’orale bisogna dimostrare SIA l’andata sia il ritorno!'
          }
        },
        {
          phase: 0,
          label: '2 · ANDATA (Passo 1): dalla dipendenza al sistema omogeneo $G^T \\mathbf{c} = \\mathbf{0}$',
          text: 'Dimostriamo prima la <strong>Condizione Necessaria</strong> (dipendenti $\\implies \\det G = 0$). Per definizione di dipendenza, esistono costanti $(c_1, \\dots, c_n)$ <strong>non tutte nulle</strong> tali che $\\sum_{i=1}^{n} c_i s_i(t) = 0$. Facciamo il prodotto scalare di entrambi i lati con ciascun segnale $s_j(t)$ (per $j = 1, 2, \\dots, n$) e portiamo fuori somma e costanti $c_i$ per linearità a sinistra: otteniamo $\\sum_{i=1}^{n} c_i \\inner{s_i}{s_j} = 0$ per ogni $j = 1, \\dots, n$!',
          speak: 'Dimostriamo l’andata con calma, senza saltare neanche un dettaglio! Supponiamo che i segnali siano linearmente dipendenti: per definizione esistono n costanti c uno fino a c con n, non tutte nulle, tali che la somma di c con i per s con i di t faccia zero. Ora fai il prodotto scalare di entrambi i lati con il generico segnale s con j di t, per j che va da uno a n. A destra il prodotto scalare di zero con qualsiasi cosa fa zero. A sinistra, per la linearità sul primo argomento, tiri fuori la somma e le costanti c con i, ottenendo la somma per i da uno a n di c con i per il prodotto scalare tra s con i ed s con j, uguale a zero!',
          formula: {
            tex: '\\sum_{i=1}^{n} c_i s_i(t) = 0 \\;\\Longrightarrow\\; \\inner{\\sum_{i=1}^{n} c_i s_i}{s_j} = 0 \\;\\Longrightarrow\\; \\sum_{i=1}^{n} c_i \\inner{s_i}{s_j} = 0 \\quad (j = 1, \\dots, n)',
            meaning: 'Attenzione: nella riga $j=1$ i coefficienti sono $\\inner{s_1}{s_1}, \\inner{s_2}{s_1}, \\dots, \\inner{s_n}{s_1}$, cioè la <strong>prima colonna di $G$</strong>!'
          }
        },
        {
          phase: 0,
          label: '3 · ANDATA (Passo 2): perché compare $G^T$ e conclusione con Cramer',
          text: 'Guarda bene i coefficienti della prima equazione ($j=1$): sono la prima <em>colonna</em> di $G$! Quindi il nostro sistema lineare omogeneo nelle incognite $(c_1, \\dots, c_n)$ ha matrice dei coefficienti uguale alla <strong>trasposta $G^T$</strong>. Ma questo sistema omogeneo $G^T\\mathbf{c} = \\mathbf{0}$ ammette una soluzione <strong>non banale</strong> (le nostre costanti $c_i$ non tutte nulle)! Per il <strong>Teorema di Cramer</strong>, ciò è possibile solo se $\\det G^T = 0$. E siccome la trasposta ha sempre lo stesso determinante della matrice originale, concludiamo <strong>$\\det G = \\det G^T = 0$</strong>!',
          speak: 'Qui c’è un dettaglio che molti studenti saltano ma che ti farà fare un figurone all’orale: guarda gli indici nella prima equazione, con j uguale a uno. I coefficienti sono prodotto scalare di s uno con s uno, poi s due con s uno, fino a s con n con s uno: sono esattamente gli elementi della prima colonna di G! Quindi la matrice del sistema lineare omogeneo è G trasposta. Ma questo sistema omogeneo ha una soluzione diversa da tutta zero, perché le c con i non sono tutte nulle! Per il Teorema di Cramer questo succede solo se il determinante di G trasposta è zero. E poiché il determinante di una matrice è uguale al determinante della sua trasposta, otteniamo determinante di G uguale a zero! Prima metà dimostrata!',
          formula: {
            tex: 'G^T \\mathbf{c} = \\mathbf{0} \\text{ con } \\mathbf{c} \\neq \\mathbf{0} \\;\\xrightarrow{\\text{Cramer}}\\; \\det G^T = 0 \\;\\Longrightarrow\\; \\det G = 0',
            meaning: 'Nota che $\\det(G^T) = \\det(G)$ è una proprietà base di Algebra Lineare!'
          }
        },
        {
          phase: 1,
          label: '4 · RITORNO (Passo 1): da $\\det G = 0$ alla soluzione non banale con Rouché-Capelli',
          text: 'Adesso facciamo il <strong>Ritorno</strong> (Condizione Sufficiente: $\\det G = 0 \\implies$ dipendenti). Se $\\det G = 0$, allora anche $\\det G^T = 0$. Consideriamo lo stesso sistema lineare omogeneo $G^T \\mathbf{c} = \\mathbf{0}$, cioè $\\sum_{i=1}^{n} c_i \\inner{s_i}{s_j} = 0$ ($j = 1, \\dots, n$). Poiché il determinante è nullo, il rango è minore di $n$, quindi per il <strong>Teorema di Rouché-Capelli</strong> esiste sicuramente una soluzione <strong>non banale</strong> (non tutta nulla), che chiamiamo $(\\lambda_1, \\lambda_2, \\dots, \\lambda_n)$! Con questi numeri costruiamo il segnale combinazione lineare $s(t) = \\sum_{i=1}^{n} \\lambda_i s_i(t)$.',
          speak: 'Adesso dimostriamo il ritorno: supponiamo che il determinante di G sia zero, e vogliamo dimostrare che i segnali sono linearmente dipendenti. Se il determinante di G è zero, è zero anche il determinante di G trasposta. Allora, per il Teorema di Rouché-Capelli, il sistema lineare omogeneo G trasposta per c uguale zero ammette di sicuro una soluzione non tutta nulla, che chiamiamo lambda uno, lambda due fino a lambda con n. Adesso costruiamo il segnale somma s di t uguale alla somma di lambda con i per s con i di t. Se riusciamo a dimostrare che questo segnale s di t vale zero quasi ovunque, abbiamo finito!',
          formula: {
            tex: '\\det G = 0 \\xrightarrow{\\text{Rouché-Capelli}} \\exists\\,(\\lambda_1,\\dots,\\lambda_n) \\neq \\mathbf{0} : \\sum_{i=1}^{n} \\lambda_i \\inner{s_i}{s_j} = 0 \\;(\\forall j), \\qquad s(t) := \\sum_{i=1}^{n} \\lambda_i s_i(t)',
            meaning: 'Obiettivo finale: dimostrare che $\\|s\\|^2 = 0$, così per positività della norma segue $s(t) = 0$ quasi ovunque!'
          }
        },
        {
          phase: 1,
          label: '5 · RITORNO (Passo 2): calcolo di $\\|s\\|^2 = 0$ riga per riga!',
          text: 'Calcoliamo l’energia di $s(t)$ senza saltare un singolo passaggio: $\\|s\\|^2 = \\inner{s}{s} = \\inner{\\sum_{i=1}^{n} \\lambda_i s_i}{\\sum_{j=1}^{n} \\lambda_j s_j}$. Prima tiriamo fuori $\\sum_{i=1}^{n} \\lambda_i$ dal lato sinistro (linearità); poi tiriamo fuori $\\sum_{j=1}^{n} \\lambda_j^*$ dal lato destro (<strong>antilinearità: col coniugato $*$!</strong>). Infine scambiamo le due somme e raccogliamo $\\lambda_j^*$ (che non dipende da $i$!) davanti alla somma su $i$: dentro parentesi rimane $\\sum_{i=1}^{n} \\lambda_i \\inner{s_i}{s_j}$, che è <strong>esattamente zero</strong> per ogni $j$! Dunque $\\|s\\|^2 = 0 \\implies s(t) = \\sum_{i=1}^{n} \\lambda_i s_i(t) = 0$ q.o. $\\implies$ dipendenti!',
          speak: 'Guardiamo l’ultimo conto riga per riga, così non ti puoi mai incartare! Calcoliamo la norma al quadrato di s, cioè il prodotto scalare di s con se stesso, usando due indici diversi i a sinistra e j a destra per non fare confusione. Dal primo posto a sinistra tiri fuori la somma su i con i coefficienti lambda con i normali; dal secondo posto a destra, per l’antilinearità, tiri fuori la somma su j con i coefficienti lambda con j coniugati! Ora raccogli lambda con j coniugato davanti alla somma su i: dentro la parentesi resta esattamente la somma per i da uno a n di lambda con i per il prodotto scalare tra s con i ed s con j, che vale zero per il sistema del passo precedente! Quindi tutta la norma al quadrato fa zero, il segnale somma è nullo quasi ovunque con coefficienti non tutti nulli, e i segnali sono linearmente dipendenti! Dimostrazione completa al cento per cento!',
          formula: {
            tex: '\\|s\\|^2 = \\sum_{i=1}^{n} \\lambda_i \\sum_{j=1}^{n} \\lambda_j^* \\inner{s_i}{s_j} = \\sum_{j=1}^{n} \\lambda_j^* \\underbrace{\\left(\\sum_{i=1}^{n} \\lambda_i \\inner{s_i}{s_j}\\right)}_{=\\,0} = 0 \\implies s(t) = 0 \\text{ q.o.} \\;\\blacksquare',
            meaning: 'Guarda quanto è pulita: appena hai capito linearità a sinistra + antilinearità a destra, questa dimostrazione si scrive a occhi chiusi!'
          }
        }
      ],
      draw: drawStep4
    },
    {
      id: 'basi-storte-vs-ortonormali',
      topic: '2.3 · Coordinate di un segnale in un sottospazio',
      title: 'Base Generica (storta) vs Base Ortonormale (dritta e lunga 1)',
      analogy: 'Orientarsi a Manhattan (strade tutte a $90^\\circ$ e isolati uguali) rispetto a una città medievale con vicoli storti!',
      canvasTag: 'Assi storti vs Assi ortonormali',
      jumpHref: '#sec-basi-reciproca',
      jumpLabel: 'Approfondisci Basi e Base Reciproca ↓',
      tip: '<strong>Il superpotere della base ortonormale:</strong> quando $\\inner{u_i}{u_j} = \\delta_{ij}$, non devi risolvere nessun sistema di equazioni: ogni coordinata è <strong>un solo prodotto scalare</strong> $\\alpha_i = \\inner{s}{u_i}$!',
      beats: [
        {
          phase: 0,
          label: '1 · Che cos’è una base del sottospazio $S_n$?',
          text: 'Una volta eliminati eventuali doppioni grazie a Gram, ti restano $n$ segnali linearmente indipendenti $\\{s_1(t), \\dots, s_n(t)\\}$. Tutte le loro possibili combinazioni lineari formano un sottospazio $S_n$ di dimensione $n$, e quei segnali costituiscono una <strong>base</strong> di $S_n$: vuol dire che ogni segnale $s(t) \\in S_n$ si scrive in <strong>un solo modo unico</strong> come $s(t) = \\sum_{i=1}^{n} \\alpha_i s_i(t)$. I numeri $\\alpha_1, \\dots, \\alpha_n \\in \\C$ sono le sue <strong>coordinate</strong>!',
          speak: 'Una volta controllato con Gram che gli n segnali sono linearmente indipendenti, essi formano una base del sottospazio S con n che generano. Questo significa che qualsiasi segnale s di t dentro quel sottospazio si può costruire in un solo modo unico come combinazione lineare dei segnali della base, con delle coordinate alfa uno, alfa due fino ad alfa con n. La domanda pratica ora è: se ti do il segnale s di t, come trovi le sue coordinate?',
          formula: {
            tex: 's(t) = \\sum_{i=1}^{n} \\alpha_i s_i(t) \\qquad (\\text{coordinate uniche } \\alpha_1, \\dots, \\alpha_n \\in \\C)',
            meaning: 'Le coordinate $\\alpha_i$ sono semplicemente le "dosi" di ciascun mattoncino $s_i(t)$ necessarie a costruire $s(t)$.'
          }
        },
        {
          phase: 1,
          label: '2 · Caso A: Base Generica (assi storti) $\\implies$ sistema $G^T \\boldsymbol{\\alpha} = \\mathbf{b}$',
          text: 'Se i segnali della base sono "storti" (non ortogonali tra loro, metà sinistra della lavagna), per trovare gli $\\alpha_i$ facciamo il prodotto scalare di $s(t) = \\sum_{i=1}^{n} \\alpha_i s_i(t)$ con ciascun segnale di base $s_j(t)$ ($j = 1, \\dots, n$). Per linearità a sinistra otteniamo $\\sum_{i=1}^{n} \\alpha_i \\inner{s_i}{s_j} = \\inner{s}{s_j}$, che è esattamente il sistema lineare <strong>$G^T \\boldsymbol{\\alpha} = \\mathbf{b}$</strong>! Poiché la base è indipendente, $\\det G^T = \\det G \\neq 0$, quindi il sistema ha sempre un’unica soluzione — ma devi risolverlo tutto!',
          speak: 'Guarda la metà sinistra della lavagna: qui gli assi sono storti, cioè i segnali della base non sono ortogonali. Per trovare le coordinate alfa devi fare il prodotto scalare di s con ogni singolo segnale della base s con j. Proprio come nel Teorema di Gram, ne esce un sistema lineare dove la matrice dei coefficienti è G trasposta e il vettore dei termini noti sono i prodotti scalari tra s e ciascun segnale della base. Siccome i segnali sono indipendenti il determinante è diverso da zero e la soluzione esiste unica, ma devi pur sempre risolvere un intero sistema lineare!',
          formula: {
            tex: '\\sum_{i=1}^{n} \\alpha_i \\inner{s_i}{s_j} = \\inner{s}{s_j} \\;\\Longleftrightarrow\\; G^T \\begin{bmatrix} \\alpha_1 \\\\ \\vdots \\\\ \\alpha_n \\end{bmatrix} = \\begin{bmatrix} \\inner{s}{s_1} \\\\ \\vdots \\\\ \\inner{s}{s_n} \\end{bmatrix}',
            meaning: 'Se cambi il segnale $s(t)$, cambia la colonna a destra e devi risolvere di nuovo il sistema (a meno di usare la Base Reciproca!).'
          }
        },
        {
          phase: 2,
          label: '3 · Caso B: Base Ortonormale (assi dritti lunghi 1) $\\implies$ calcolo istantaneo!',
          text: 'Adesso guarda la metà destra della lavagna: se la base $\\{u_1(t), \\dots, u_n(t)\\}$ è <strong>ortonormale</strong> — cioè tutti i segnali sono perpendicolari tra loro e hanno energia $1$, condizione riassunta dal <strong>delta di Kronecker</strong> $\\inner{u_i}{u_j} = \\delta_{ij}$ — allora nella somma $\\sum_{i=1}^{n} \\alpha_i \\inner{u_i}{u_j}$ spariscono tutti i termini tranne $i = j$! La Matrice di Gram è la matrice identità $I$, e ogni coordinata salta fuori <strong>all’istante</strong> con un solo prodotto scalare: $\\alpha_j = \\inner{s}{u_j}$!',
          speak: 'Adesso guarda che meraviglia sulla metà destra: quando invece la base u uno, u due fino a u con n è ortonormale, cioè ogni vettore è lungo uno ed è perpendicolare a tutti gli altri, il prodotto scalare tra u con i e u con j è uguale al delta di Kronecker: uno se gli indici sono uguali, zero se sono diversi. Allora la Matrice di Gram diventa la matrice identità, il sistema scompare completamente, e la coordinata alfa con i è istantaneamente uguale al prodotto scalare tra s e u con i! Ecco perché in tutta l’ingegneria amiamo alla follia le basi ortonormali!',
          formula: {
            tex: '\\inner{u_i}{u_j} = \\delta_{ij} = \\begin{cases} 1 & i = j \\\\ 0 & i \\neq j \\end{cases} \\;\\Longrightarrow\\; \\alpha_i = \\inner{s}{u_i} = \\int_{-\\infty}^{+\\infty} s(t)\\,u_i^*(t)\\dd t',
            meaning: 'Nota la comodità: se vuoi solo la terza coordinata $\\alpha_3$, calcoli solo $\\inner{s}{u_3}$ senza toccare le altre!'
          }
        }
      ],
      draw: drawStep5
    },
    {
      id: 'base-reciproca',
      topic: '2.3 · Il trucco della Base Reciproca',
      title: 'La Base Reciproca $\\{r_1(t), \\dots, r_n(t)\\}$ e la formula $C = (G^T)^{-1}$',
      analogy: 'Se sei costretto a usare assi storti, la base reciproca è un paio di "occhiali speciali" che ti fanno leggere una coordinata alla volta senza risolvere sistemi!',
      canvasTag: 'Base storta {s₁, s₂} e Reciproca {r₁, r₂}',
      jumpHref: '#sec-basi-reciproca',
      jumpLabel: 'Vedi l’esercizio svolto di Mangione sulla Base Reciproca ↓',
      tip: '<strong>Regola d’oro allo scritto (Mangione Es. 2.3):</strong> per segnali reali $G^T = G$. Calcola $G^{-1}$ con i cofattori: la <strong>colonna $k$</strong> di $G^{-1}$ sono esattamente i pesi di $r_k(t)$!',
      beats: [
        {
          phase: 0,
          label: '1 · A cosa serve la Base Reciproca (condizione di bi-ortogonalità)',
          text: 'Supponi di dover usare per forza una base <strong>non ortogonale</strong> $\\{s_1(t), \\dots, s_n(t)\\}$, ma di voler calcolare velocemente le coordinate $\\alpha_j$ di tanti segnali $s(t)$ facendo un solo prodotto scalare! Costruiamo allora una seconda base $\\{r_1(t), \\dots, r_n(t)\\}$ dentro lo stesso spazio $S_n$ tale che ogni $r_j(t)$ sia ortogonale a tutti i segnali $s_i(t)$ <em>tranne</em> al suo gemello $s_j(t)$ (con cui fa $1$): cioè $\\inner{s_i}{r_j} = \\delta_{ij}$!',
          speak: 'A volte negli esercizi o nei sistemi di telecomunicazioni ti trovi una base non ortogonale, ma vuoi comunque estrarre ogni coordinata con un solo prodotto scalare, senza dover risolvere ogni volta un sistema lineare. Come si fa? Si costruisce la base reciproca, un secondo insieme di segnali r uno di t fino a r con n di t che vivono nello stesso sottospazio, progettati in modo che il prodotto scalare tra s con i ed r con j sia uguale al delta di Kronecker: uno solo quando i è uguale a j, e zero per tutti gli altri!',
          formula: {
            tex: '\\inner{s_i}{r_j} = \\delta_{ij} \\;\\Longrightarrow\\; \\inner{s}{r_j} = \\inner{\\sum_{i=1}^{n} \\alpha_i s_i}{r_j} = \\sum_{i=1}^{n} \\alpha_i \\underbrace{\\inner{s_i}{r_j}}_{=\\,\\delta_{ij}} = \\alpha_j',
            meaning: 'Guarda la verifica in una riga: fare $\\inner{s}{r_j}$ cancella tutti gli altri $\\alpha_i$ e isola esattamente $\\alpha_j$!'
          }
        },
        {
          phase: 1,
          label: '2 · Dimostrazione completa del perché si trova invertendo $G^T$!',
          text: 'Come troviamo in pratica le formule di $r_1(t), \\dots, r_n(t)$? Poiché ogni $r_k(t)$ sta dentro $S_n$, si scrive come combinazione lineare dei segnali di partenza: $r_k(t) = \\sum_{m=1}^{n} c_{mk}\\,s_m(t)$, dove i numeri incogniti $c_{1k}, \\dots, c_{nk}$ formano la <strong>colonna $k$</strong> di una matrice $C$. Imponiamo $\\inner{r_k}{s_j} = \\delta_{kj}$: sostituendo $r_k(t)$ otteniamo $\\sum_{m=1}^{n} \\inner{s_m}{s_j}\\,c_{mk} = \\delta_{kj}$. Poiché $\\inner{s_m}{s_j} = G_{mj} = (G^T)_{jm}$, quello è esattamente il prodotto matriciale riga-per-colonna <strong>$G^T \\cdot C = I$</strong>, da cui <strong>$C = (G^T)^{-1}$</strong>!',
          speak: 'Adesso vediamo da dove esce la formula magica della matrice inversa, senza saltare neanche un passaggio! Siccome ogni segnale reciproco r con k di t appartiene al sottospazio S con n, lo scriviamo come somma per m da uno a n di c con mk per s con m di t, mettendo i suoi coefficienti nella colonna k di una matrice C. Imponiamo che il prodotto scalare tra r con k ed s con j faccia il delta di Kronecker. Portando fuori la somma e i coefficienti c con mk, compare il prodotto scalare tra s con m ed s con j, che è l’elemento di riga j e colonna m di G trasposta! Quindi l’intera somma è esattamente il prodotto tra la riga j di G trasposta e la colonna k di C, posto uguale alla matrice identità! In una parola: G trasposta per C uguale identità, quindi C è esattamente l’inversa di G trasposta!',
          formula: {
            tex: 'r_k(t) = \\sum_{m=1}^{n} c_{mk}\\,s_m(t) \\;\\xrightarrow{\\inner{r_k}{s_j}=\\delta_{kj}}\\; G^T \\cdot C = I \\;\\Longrightarrow\\; C = (G^T)^{-1}',
            meaning: 'Se la base di partenza è già ortonormale ($G = I$), allora $I^{-1} = I$: la base reciproca coincide con la base stessa!'
          }
        },
        {
          phase: 1,
          label: '3 · Come fare i conti senza errori nell’Esercizio 2 di Mangione',
          text: 'Un trucco pratico utilissimo! Se la Matrice di Gram ha un fattore comune come $G = \\frac{T}{2} M$, ricorda che nell’inversa la costante si <strong>ribalta</strong>: $(k\\,M)^{-1} = \\frac{1}{k}\\,M^{-1}$, quindi $\\frac{T}{2}$ diventa $\\frac{2}{T}$! Calcoli i cofattori della piccola matrice numerica $M$, dividi per $\\det(M)$ (es. $4$), trasponi, e infine leggi le <strong>colonne</strong> per scrivere $r_1(t), r_2(t), r_3(t)$. E fai sempre la verifica lampo $\\inner{r_1}{s_1} = 1$ e $\\inner{r_1}{s_2} = 0$!',
          speak: 'Ti lascio un trucco pratico per l’esercizio sulla base reciproca di Mangione, che trovi svolto con ogni singolo cofattore qui sotto. Se nella Matrice di Gram raccogli una costante come T mezzi davanti a una matrice numerica M, ricorda che quando fai l’inversa la costante si ribalta e diventa due su T! Poi calcoli i cofattori della matrice di numeri piccoli, dividi per il determinante, e leggi le colonne per scrivere r uno di t, r due di t ed r tre di t. Infine fai sempre un controllo lampo: prodotto scalare di r uno con s uno deve fare uno, e di r uno con s due deve fare zero!'
        }
      ],
      draw: drawStep6
    },
    {
      id: 'teorema-proiezione-idea',
      topic: '2.4 · ORALE #5 (il teorema numero 1 del corso!)',
      title: 'Il Teorema della Proiezione: l’ombra a mezzogiorno',
      analogy: 'Un palo inclinato esce dal pavimento: il punto sul pavimento più vicino alla punta del palo è la sua ombra a piombo, a $90^\\circ$!',
      canvasTag: 'Proiezione ortogonale: errore minimo a 90°',
      jumpHref: '#sec-proiezione',
      jumpLabel: 'Gioca col Laboratorio 2 (Proiezione live!) ↓',
      tip: '<strong>Questo è il teorema pilastro di tutta l’ingegneria dei segnali:</strong> è l’idea matematica dietro la compressione MP3/JPEG, i filtri ottimi e la Serie di Fourier!',
      beats: [
        {
          phase: 0,
          label: '1 · Il problema reale: approssimare un segnale fuori da $S_n$',
          text: 'Finora abbiamo immaginato che il segnale $s(t)$ stesse <em>già dentro</em> il sottospazio $S_n$. Ma nella realtà un segnale complesso (come la tua voce o una rampa inclinata) sta <strong>fuori</strong> dal piccolo sottospazio $S_n$ (il "pavimento" azzurro sul grafico, magari fatto da soli $2$ o $3$ impulsi rettangolari). Allora ci chiediamo: qual è il segnale $\\tilde{s}_n(t) \\in S_n$ che si avvicina <strong>il più possibile</strong> a $s(t)$, cioè che rende minima l’energia dell’errore $\\|e\\|^2 = \\|s - s_n\\|^2$?',
          speak: 'Eccoci al teorema probabilmente più importante e più chiesto all’orale di tutto il corso: il Teorema della Proiezione! Immagina la situazione reale: hai un segnale complicato s di t che sta fuori dal tuo piccolo sottospazio S con n, disegnato come il pavimento azzurro sulla lavagna. Non puoi riprodurre s di t alla perfezione usando solo i mattoncini del pavimento, quindi vuoi costruire la migliore approssimazione possibile, indicata con s tilde con n di t, cioè quella che rende minima l’energia dell’errore, la lunghezza al quadrato del segmento rosso!',
          formula: {
            tex: '\\text{Cerchiamo } \\tilde{s}_n(t) \\in S_n \\quad\\text{che minimizzi}\\quad \\|e\\|^2 = \\|s - s_n\\|^2 = \\int_{-\\infty}^{+\\infty} |s(t) - s_n(t)|^2\\dd t',
            meaning: 'L’errore $e(t) = s(t) - s_n(t)$ è la freccia rossa che collega l’approssimazione sul pavimento alla punta di $s(t)$.'
          }
        },
        {
          phase: 1,
          label: '2 · La risposta geometrica: l’errore ottimo cade a $90^\\circ$!',
          text: 'Guarda l’animazione sulla lavagna! Mentre il punto $s_n$ scorre sul pavimento azzurro, il segmento rosso dell’errore si allunga e si accorcia. Quando raggiunge la sua <strong>lunghezza minima assoluta</strong>? Esattamente in un solo punto: quando il segmento rosso cade <strong>perpendicolare ($90^\\circ$)</strong> sul pavimento! In linguaggio matematico: l’errore $e(t) = s(t) - \\tilde{s}_n(t)$ è <strong>ortogonale a tutto il sottospazio $S_n$</strong>, cioè $\\inner{s - \\tilde{s}_n}{u_j} = 0$ per ogni elemento della base!',
          speak: 'Guarda l’animazione sulla lavagna: il punto sul pavimento si sposta a destra e a sinistra, e il segmento rosso dell’errore cambia lunghezza. Quand’è che diventa il più corto in assoluto? Esattamente quando cade a piombo a novanta gradi, come l’ombra del palo a mezzogiorno! Questo è l’enunciato geometrico del Teorema della Proiezione: l’approssimazione è ottima se e solo se il segnale errore, cioè s di t meno s tilde con n di t, è ortogonale a tutto il sottospazio S con n!',
          formula: {
            tex: 'e(t) = s(t) - \\tilde{s}_n(t) \\perp S_n \\;\\Longleftrightarrow\\; \\inner{s - \\tilde{s}_n}{u_j} = 0 \\quad \\text{per ogni } j = 1, \\dots, n',
            meaning: 'Essendo perpendicolari ($\\tilde{s}_n \\perp e_{\\min}$), vale Pitagora: $\\|s\\|^2 = \\|\\tilde{s}_n\\|^2 + \\|e_{\\min}\\|^2$!'
          }
        },
        {
          phase: 2,
          label: '3 · Le due formule operative per gli esercizi (base ortonormale vs generica)',
          text: 'Allo scritto hai due strade prontissime! <strong>Strada 1 (Base ortonormale $\\{u_1(t), \\dots, u_n(t)\\}$):</strong> la migliore approssimazione è istantanea, $\\tilde{s}_n(t) = \\sum_{i=1}^{n} \\inner{s}{u_i}\\,u_i(t)$, e l’energia dell’errore minimo è $\\|e_{\\min}\\|^2 = \\|s\\|^2 - \\sum_{i=1}^{n} |\\inner{s}{u_i}|^2$. <strong>Strada 2 (Base generica non ortogonale $\\{s_1(t), \\dots, s_n(t)\\}$):</strong> non serve per forza fare Gram-Schmidt prima! Scrivi $\\tilde{s}_n(t) = \\sum_{i=1}^{n} \\alpha_i s_i(t)$ e imponi $\\inner{s - \\tilde{s}_n}{s_j} = 0$: ottieni subito il sistema lineare <strong>$G^T \\boldsymbol{\\alpha} = [\\inner{s}{s_1}, \\dots, \\inner{s}{s_n}]^T$</strong>!',
          speak: 'Come usi questo teorema negli esercizi scritti? Hai due formule comodissime a seconda della base che hai in mano. Se possiedi già una base ortonormale u uno fino a u con n, i coefficienti ottimi sono subito i prodotti scalari tra s e ciascun u con i, e l’energia dell’errore minimo è semplicemente l’energia di s meno la somma dei moduli quadri di quei coefficienti. Se invece hai una base storta s uno fino ad s con n, non sei costretto a ortonormalizzarla prima: imponi subito che l’errore sia ortogonale a ogni s con j, e ottieni il solito sistema lineare G trasposta per alfa uguale al vettore dei prodotti scalari tra s e i segnali di base!',
          formula: {
            tex: '\\tilde{s}_n(t) = \\sum_{i=1}^{n} \\inner{s}{u_i}\\,u_i(t) \\qquad\\Big|\\qquad \\text{base generica: } G^T \\boldsymbol{\\alpha} = \\begin{bmatrix}\\inner{s}{s_1}\\\\\\vdots\\\\\\inner{s}{s_n}\\end{bmatrix}',
            meaning: 'Nel prossimo step dimostriamo algebricamente questo teorema riga per riga per l’orale!'
          }
        }
      ],
      draw: drawStep7
    },
    {
      id: 'dimostrazione-proiezione',
      topic: '2.4 · Dimostrazione Orale #5 riga per riga',
      title: 'Dimostrare il Teorema della Proiezione senza saltare un solo conto',
      analogy: 'Un trucco algebrico geniale: aggiungi e togli la stessa quantità per raccogliere tutte le incognite $\\alpha_i$ dentro un quadrato perfetto!',
      canvasTag: 'Scomposizione dell’errore ||e||²',
      jumpHref: '#sec-proiezione',
      jumpLabel: 'Studia tutti i passaggi della dimostrazione ↓',
      tip: '<strong>La mossa da stamparti in mente per l’orale:</strong> dopo aver espanso $\\|s - s_n\\|^2$, <strong>somma e sottrai $\\sum_{i=1}^{n} |\\inner{s}{u_i}|^2$</strong>! Tutto il resto si chiude da solo!',
      beats: [
        {
          phase: 0,
          label: '1 · Impostazione e sviluppo di $\\|e\\|^2 = \\inner{s - s_n}{s - s_n}$',
          text: 'Sia $\\{u_1(t), \\dots, u_n(t)\\}$ una base ortonormale di $S_n$ ($\\inner{u_i}{u_j} = \\delta_{ij}$), e scriviamo una generica approssimazione $s_n(t) = \\sum_{i=1}^{n} \\alpha_i u_i(t)$. Calcoliamo l’energia dell’errore: $\\|e\\|^2 = \\inner{s - s_n}{s - s_n} = \\inner{s}{s} - \\inner{s}{s_n} - \\inner{s_n}{s} + \\inner{s_n}{s_n}$. Per la simmetria hermitiana $\\inner{s_n}{s} = \\inner{s}{s_n}^*$, quindi abbiamo $\\|s\\|^2 - \\inner{s}{s_n} - \\inner{s}{s_n}^* + \\|s_n\\|^2$.',
          speak: 'Adesso impariamo la dimostrazione del Teorema della Proiezione in modo così chiaro che all’orale potrai scriverla senza alcun dubbio! Scegliamo una base ortonormale u uno fino a u con n del sottospazio, e scriviamo una generica approssimazione s con n di t uguale alla somma di alfa con i per u con i di t. Vogliamo trovare gli alfa con i che rendono minima l’energia dell’errore, cioè il prodotto scalare di s meno s con n con se stesso. Sviluppando i quattro prodotti otteniamo norma di s al quadrato, meno prodotto scalare di s con s con n, meno il suo coniugato grazie alla simmetria hermitiana, più la norma di s con n al quadrato.',
          formula: {
            tex: '\\|e\\|^2 = \\inner{s - s_n}{s - s_n} = \\|s\\|^2 - \\inner{s}{s_n} - \\inner{s}{s_n}^* + \\|s_n\\|^2',
            meaning: 'Ora sostituiamo $s_n(t) = \\sum_{i=1}^{n} \\alpha_i u_i(t)$ nei tre termini dove compare $s_n$!'
          }
        },
        {
          phase: 0,
          label: '2 · Sostituzione di $s_n(t)$ (con antilinearità e $\\delta_{ij}$ espliciti!)',
          text: 'Calcoliamo i due pezzi separatamente senza saltare nulla! Primo: $\\inner{s}{s_n} = \\inner{s}{\\sum_{i=1}^{n} \\alpha_i u_i} = \\sum_{i=1}^{n} \\alpha_i^* \\inner{s}{u_i}$ (ricorda l’<strong>antilinearità a destra</strong>: esce $\\alpha_i^*$!), e il suo coniugato è $\\sum_{i=1}^{n} \\alpha_i \\inner{s}{u_i}^*$. Secondo: $\\|s_n\\|^2 = \\inner{\\sum_{i=1}^{n} \\alpha_i u_i}{\\sum_{j=1}^{n} \\alpha_j u_j} = \\sum_{i=1}^{n}\\sum_{j=1}^{n} \\alpha_i \\alpha_j^* \\delta_{ij} = \\sum_{i=1}^{n} \\alpha_i \\alpha_i^* = \\sum_{i=1}^{n} |\\alpha_i|^2$! Sostituendo dentro $\\|e\\|^2$ otteniamo la forma espansa completa:',
          speak: 'Adesso sostituiamo la somma di alfa con i per u con i dentro quei termini, senza saltare neanche un passaggio! Nel prodotto scalare tra s ed s con n, la somma sta nel secondo argomento a destra: quindi per l’antilinearità i coefficienti escono coniugati, alfa con i asterisco per il prodotto scalare tra s e u con i. E nel suo coniugato succede l’opposto: alfa con i normale per il prodotto scalare coniugato. Infine, nella norma al quadrato di s con n, la doppia somma di prodotti scalari tra u con i e u con j si riduce solo ai termini con j uguale a i grazie al delta di Kronecker, lasciando la somma dei moduli quadri di alfa con i!',
          formula: {
            tex: '\\|e\\|^2 = \\|s\\|^2 - \\sum_{i=1}^{n} \\alpha_i^* \\inner{s}{u_i} - \\sum_{i=1}^{n} \\alpha_i \\inner{s}{u_i}^* + \\sum_{i=1}^{n} |\\alpha_i|^2',
            meaning: 'Guarda bene questi ultimi 3 termini: assomigliano tantissimo al quadrato di un binomio, manca solo il quarto termine $|\\inner{s}{u_i}|^2$!'
          }
        },
        {
          phase: 1,
          label: '3 · LA MOSSA MAGICA: somma e sottrai $\\sum_{i=1}^{n} |\\inner{s}{u_i}|^2$!',
          text: 'Aggiungiamo e sottraiamo esattamente $\\sum_{i=1}^{n} |\\inner{s}{u_i}|^2$ (cioè sommiamo $0$, non cambiamo l’uguaglianza!). Il pezzo col segno $+$ si unisce ai tre termini con $\\alpha_i$ formando il <strong>quadrato complesso perfetto</strong>: $|\\alpha_i|^2 - \\alpha_i^* \\inner{s}{u_i} - \\alpha_i \\inner{s}{u_i}^* + |\\inner{s}{u_i}|^2 = \\big(\\alpha_i - \\inner{s}{u_i}\\big)\\big(\\alpha_i^* - \\inner{s}{u_i}^*\\big) = |\\alpha_i - \\inner{s}{u_i}|^2$! Guarda la barra sulla lavagna: l’energia dell’errore si è spezzata in un blocco azzurro fisso più un blocco rosso $\\ge 0$!',
          speak: 'Ecco la mossa geniale da ricordare per tutta la vita: aggiungiamo e togliamo la stessa identica quantità, la somma per i da uno a n dei moduli quadri dei prodotti scalari tra s e u con i! Il pezzo col segno meno resta davanti insieme alla norma al quadrato di s, formando un numero fisso che non dipende dalle tue scelte di alfa. Il pezzo col segno più si fonde coi tre termini precedenti e chiude magicamente un quadrato perfetto: modulo di alfa con i meno prodotto scalare tra s e u con i, tutto al quadrato! Verifica pure moltiplicando la parentesi per la sua coniugata: torna al millimetro!',
          formula: {
            tex: '\\|e\\|^2 = \\underbrace{\\|s\\|^2 - \\sum_{i=1}^{n} |\\inner{s}{u_i}|^2}_{\\text{fisso (blocco azzurro)}} + \\underbrace{\\sum_{i=1}^{n} \\big|\\alpha_i - \\inner{s}{u_i}\\big|^2}_{\\ge\\, 0\\text{ (blocco rosso)}}',
            meaning: 'Poiché ogni termine del blocco rosso è un modulo al quadrato ($\\ge 0$), il minimo assoluto si ha quando il blocco rosso è ZERO!'
          }
        },
        {
          phase: 2,
          label: '4 · Conclusione del minimo e verifica dell’ortogonalità $e(t) \\perp S_n$!',
          text: 'Per azzerare la somma di termini $\\ge 0$, ogni singolo addendo deve valere zero: dunque la scelta ottima unica è <strong>$\\alpha_i = \\inner{s}{u_i}$</strong> per ogni $i = 1, \\dots, n$, cioè $\\tilde{s}_n(t) = \\sum_{i=1}^{n} \\inner{s}{u_i}\\,u_i(t)$! Ultimo passo fondamentale per l’orale: verifichiamo in una riga che l’errore $e(t) = s(t) - \\tilde{s}_n(t)$ è ortogonale a ogni $u_j(t)$ della base: $\\inner{s - \\tilde{s}_n}{u_j} = \\inner{s}{u_j} - \\sum_{i=1}^{n} \\inner{s}{u_i}\\delta_{ij} = \\inner{s}{u_j} - \\inner{s}{u_j} = 0$! Poiché è ortogonale a tutta la base, è ortogonale a ogni segnale in $S_n$!',
          speak: 'Adesso chiudiamo il teorema in due mosse pulitissime! Primo: poiché il blocco rosso è una somma di moduli al quadrato tutti maggiori o uguali a zero, il valore minimo dell’errore si ottiene quando azzeriamo ogni singolo addendo, scegliendo esattamente alfa con i uguale al prodotto scalare tra s e u con i! Secondo, verifica finale richiesta all’orale: controlliamo che l’errore ottimo sia ortogonale a ogni elemento u con j della base! Sviluppando il prodotto scalare di s meno s tilde con u con j, grazie al delta di Kronecker sopravvive solo il termine i uguale a j, dando prodotto scalare tra s e u con j meno se stesso, cioè esattamente zero! Dimostrazione finita!',
          formula: {
            tex: '\\alpha_i = \\inner{s}{u_i} \\implies \\inner{s - \\tilde{s}_n}{u_j} = \\inner{s}{u_j} - \\sum_{i=1}^{n} \\inner{s}{u_i}\\underbrace{\\inner{u_i}{u_j}}_{=\\,\\delta_{ij}} = \\inner{s}{u_j} - \\inner{s}{u_j} = 0 \\;\\blacksquare',
            meaning: 'Hai appena padroneggiato la dimostrazione più importante del Capitolo 2!'
          }
        }
      ],
      draw: drawStep8
    },
    {
      id: 'gram-schmidt',
      topic: '2.5 · ORALE (pag. 1 di Teoremi teoria!)',
      title: 'Procedimento di Gram-Schmidt: la "macchina raddrizza-segnali"',
      analogy: 'Hai dei bastoncini inclinati $s_1(t), s_2(t), \\dots$: prima rendi lungo 1 il primo, poi togli a ciascun bastoncino la sua ombra sui precedenti così rimane dritto a $90^\\circ$!',
      canvasTag: 'Animazione Gram-Schmidt in 3 mosse',
      jumpHref: '#sec-gram-schmidt',
      jumpLabel: 'Prova il Laboratorio 3 (Gram-Schmidt passo-passo) ↓',
      tip: '<strong>Trucco d’oro negli esercizi scritti:</strong> l’ordine di partenza in Gram-Schmidt è libero! Prima di iniziare guarda i grafici: <strong>parti sempre dai segnali che hanno supporti disgiunti</strong> (già ortogonali!), risparmierai metà dei conti!',
      beats: [
        {
          phase: 0,
          label: '1 · Passo 1: prendi $s_1(t)$ e fallo diventare lungo $1$ ($u_1(t)$)',
          text: 'Finora abbiamo visto quanto è meravigliosa una base ortonormale — ma negli esercizi ti danno segnali qualunque $\\{s_1(t), s_2(t), \\dots, s_n(t)\\}$ inclinati tra loro (e magari c’è perfino un doppione!). Come costruiamo una base ortonormale per lo stesso sottospazio? Con il <strong>procedimento ricorsivo di Gram-Schmidt</strong>! Passo 1 (facilissimo): prendi il primo segnale non nullo $s_1(t)$ e dividilo per la sua norma $\\|s_1\\|$. Ottieni il primo versore $u_1(t)$, che ha norma $\\|u_1\\| = 1$ e genera il sottospazio $S_1$ di dimensione $1$.',
          speak: 'Adesso vediamo come si trasforma qualsiasi insieme di segnali storti in una comodissima base ortonormale, usando il procedimento di Gram-Schmidt, che si basa proprio sul Teorema della Proiezione appena dimostrato! Partiamo dalla mossa numero uno, la più facile: prendi il primo segnale non nullo s uno di t e dividilo per la sua lunghezza, cioè la sua norma. Ottieni così il primo versore u uno di t, lungo esattamente uno, che genera il piccolo sottospazio S uno.',
          formula: {
            tex: 'u_1(t) = \\frac{s_1(t)}{\\|s_1\\|} \\qquad \\left(\\text{verifica: } \\|u_1\\| = \\frac{\\|s_1\\|}{\\|s_1\\|} = 1\\right)',
            meaning: 'Esempio pratico: se $s_1(t)$ è un rettangolo alto $1$ e largo $T$, ha energia $T$, norma $\\sqrt{T}$, quindi $u_1(t) = \\frac{1}{\\sqrt{T}}s_1(t)$!'
          }
        },
        {
          phase: 1,
          label: '2 · Passo 2: togli a $s_2(t)$ la sua ombra su $u_1(t)$ e controlla i $90^\\circ$!',
          text: 'Adesso prendiamo $s_2(t)$. La sua proiezione (ombra gialla sul grafico) lungo $u_1(t)$ è $\\inner{s_2}{u_1}u_1(t)$. Sottraiamola da $s_2(t)$ ottenendo il residuo $e_2(t) = s_2(t) - \\inner{s_2}{u_1}u_1(t)$! Controlliamo subito che $e_2(t)$ è a $90^\\circ$ rispetto a $u_1(t)$: $\\inner{e_2}{u_1} = \\inner{s_2}{u_1} - \\inner{s_2}{u_1}\\underbrace{\\inner{u_1}{u_1}}_{=1} = 0$! Se $e_2(t) \\neq 0$, lo dividiamo per la sua norma $\\|e_2\\|$ e abbiamo il secondo versore $u_2(t)$!',
          speak: 'Seconda mossa: prendiamo il secondo segnale s due di t, che di solito è inclinato rispetto a u uno. Ma grazie al Teorema della Proiezione conosciamo già la sua ombra su u uno: è il prodotto scalare tra s due e u uno, moltiplicato per u uno di t! Gliela sottraiamo e chiamiamo il resto e due di t. Guarda la verifica immediata: il prodotto scalare di e due con u uno fa prodotto scalare di s due con u uno meno se stesso per uno, cioè esattamente zero! È garantito a novanta gradi! Infine dividiamo e due di t per la sua norma, ed ecco pronto il secondo versore u due di t!',
          formula: {
            tex: 'e_2(t) = s_2(t) - \\inner{s_2}{u_1}\\,u_1(t) \\;\\perp\\; u_1(t), \\qquad u_2(t) = \\frac{e_2(t)}{\\|e_2\\|}',
            meaning: 'Ora $\\{u_1(t), u_2(t)\\}$ è una base ortonormale per $S_2 = \\operatorname{span}\\{s_1(t), s_2(t)\\}$!'
          }
        },
        {
          phase: 1,
          label: '3 · Cosa succede se un residuo viene ZERO ($e_i(t) = 0$)?',
          text: 'Domanda classica all’orale: <em>"E se al passo 2 (o a un passo qualunque) trovi $e_i(t) = 0$ quasi ovunque?"</em> Non puoi dividere per $\\|e_i\\| = 0$! Ma guarda cosa significa: $e_i(t) = 0$ vuol dire che $s_i(t)$ coincideva già con la sua proiezione sui versori precedenti — cioè <strong>$s_i(t)$ era un doppione linearmente dipendente</strong>! Quindi lo <strong>scarti semplicemente</strong> e passi al segnale successivo $s_{i+1}(t)$!',
          speak: 'Fermiamoci su una domanda che il professore fa spesso all’orale: cosa succede durante Gram-Schmidt se a un certo punto il residuo e con i di t viene uguale a zero? Ovviamente non puoi dividerlo per zero! Ma ha un significato bellissimo: significa che quel segnale s con i era già contenuto nello spazio dei segnali precedenti, cioè era un doppione linearmente dipendente! Gram-Schmidt ti avvisa da solo: scarti quel segnale e passi tranquillamente a quello successivo!'
        },
        {
          phase: 2,
          label: '4 · Passo generico $i$: togli tutte le ombre sui versori già pronti!',
          text: 'In generale, quando hai già costruito $k$ versori ortonormali $\\{u_1(t), \\dots, u_k(t)\\}$ e prendi il prossimo segnale $s_i(t)$, gli sottrai la sua proiezione su <strong>tutti</strong> i versori precedenti: $e_i(t) = s_i(t) - \\sum_{j=1}^{k} \\inner{s_i}{u_j}\\,u_j(t)$. Se $e_i(t) \\neq 0$, lo normalizzi ponendo $u_{k+1}(t) = \\frac{e_i(t)}{\\|e_i\\|}$. Così costruisci sottospazi annidati $S_1 \\subset S_2 \\subset \\dots \\subset S_m$, dove $m \\le n$ è la vera dimensione dello spazio!',
          speak: 'Ecco la formula generale da scrivere alla lavagna all’orale: quando hai già costruito k versori ortonormali u uno fino a u con k, prendi il segnale successivo s con i di t e gli sottrai la somma di tutte le sue proiezioni sui versori già pronti. Se il residuo e con i di t non è nullo, lo normalizzi dividendo per la sua norma ottenendo il nuovo versore! Alla fine della catena ottieni una base ortonormale perfetta con esattamente m versori, dove m è la vera dimensione del sottospazio!',
          formula: {
            tex: 'e_i(t) = s_i(t) - \\sum_{j=1}^{k} \\inner{s_i}{u_j}\\,u_j(t), \\qquad \\text{se } e_i(t) \\neq 0 \\implies u_{k+1}(t) = \\frac{e_i(t)}{\\|e_i\\|}',
            meaning: 'Formula esatta di pag. 36 del libro di Garbo (e pag. 1 di <em>Teoremi teoria</em>)!'
          }
        }
      ],
      draw: drawStep9
    },
    {
      id: 'bessel-completezza-parseval',
      topic: '2.6 · Basi infinite e ponte diretto a Fourier!',
      title: 'Disuguaglianza di Bessel, Completezza e Uguaglianza di Parseval',
      analogy: 'Ogni mattoncino ortonormale cattura un pezzo dell’energia del segnale: con una base completa catturi esattamente il 100%, senza perdere un solo joule!',
      canvasTag: 'Ricostruzione con base sin(2πkt/T) + Parseval',
      jumpHref: '#sec-bessel-parseval',
      jumpLabel: 'Gioca col Laboratorio 4 (Bessel & Parseval) ↓',
      tip: '<strong>Ponte al Capitolo 3:</strong> il sistema $\\{\\sqrt{\\frac{2}{T}}\\sin\\!\\left(\\frac{2\\pi k t}{T}\\right)\\}_{k=1}^{\\infty}$ su $[-T/2, T/2]$ è ortonormale e completo per i segnali reali <strong>dispari</strong> — è il primo passo verso la <strong>Serie di Fourier</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Disuguaglianza di Bessel (dimostrazione in 1 sola riga!)',
          text: 'Che succede quando lo spazio ha <strong>dimensione infinita</strong> (come $\\Ltwo$) e usiamo una sequenza infinita di segnali ortonormali $\\{u_i(t)\\}_{i=1}^{\\infty}$? Dal Teorema della Proiezione sappiamo che per qualunque $n$ l’energia dell’errore non può mai essere negativa: $\\|e_n\\|^2 = \\|s\\|^2 - \\sum_{i=1}^{n} |\\inner{s}{u_i}|^2 \\ge 0$. Spostando la somma a destra otteniamo $\\sum_{i=1}^{n} |\\inner{s}{u_i}|^2 \\le \\|s\\|^2$ per ogni $n$! Mandando $n \\to \\infty$, la serie resta bloccata sotto $\\|s\\|^2$ e quindi converge: ecco la <strong>Disuguaglianza di Bessel</strong>!',
          speak: 'Adesso facciamo l’ultimo grande salto concettuale del Capitolo due: passare da un numero finito di segnali di base a una sequenza infinita numerabile di segnali ortonormali u uno di t, u due di t, e così via all’infinito! Dal Teorema della Proiezione sappiamo che per qualsiasi n, l’energia dell’errore è uguale a norma di s al quadrato meno la somma dei primi n moduli quadri dei coefficienti, ed è sempre maggiore o uguale a zero. Sposta la somma a destra: la somma dei quadrati dei coefficienti non può mai superare l’energia totale del segnale! Passando al limite per n che tende a infinito, questa serie converge ed è sempre minore o uguale alla norma di s al quadrato. Questa è la celebre Disuguaglianza di Bessel!',
          formula: {
            tex: '\\|e_n\\|^2 = \\|s\\|^2 - \\sum_{i=1}^{n} |\\inner{s}{u_i}|^2 \\ge 0 \\;\\xrightarrow{n\\to\\infty}\\; \\sum_{i=1}^{\\infty} |\\inner{s}{u_i}|^2 \\le \\|s\\|^2 \\quad (\\text{Bessel})',
            meaning: 'Intuitivamente: i pezzi ricostruiti non possono mai contenere più energia del segnale originale!'
          }
        },
        {
          phase: 1,
          label: '2 · Quando un sistema ortonormale infinito si dice COMPLETO?',
          text: 'Attenzione: avere infiniti versori ortonormali NON basta sempre per azzerare l’errore! Esempio chiarissimo: i soli seni $u_k(t) = \\sqrt{\\frac{2}{T}}\\sin\\!\\left(\\frac{2\\pi k t}{T}\\right)$ sono infiniti e ortonormali, ma sono tutti <em>dispari</em>: se provi a ricostruire un coseno (che è <em>pari</em>), tutti i prodotti scalari vengono ZERO! Un sistema ortonormale $\\{u_i(t)\\}_{i=1}^{\\infty}$ si dice quindi <strong>completo</strong> rispetto a una classe di segnali $\\mathcal{S}$ se per ogni $s(t) \\in \\mathcal{S}$ l’energia dell’errore tende a zero per $n \\to \\infty$ (<strong>convergenza in media quadratica</strong>)!',
          speak: 'Ora fai molta attenzione a un concetto chiave: avere infiniti versori ortonormali non garantisce automaticamente di poter ricostruire ogni segnale! Pensa ai soli seni: sono infiniti e tutti perpendicolari tra loro, ma sono tutte funzioni dispari. Se provi ad approssimare un coseno, che è pari, ottieni sempre zero! Per questo diciamo che un sistema ortonormale è completo rispetto a una classe di segnali quando, per ogni segnale di quella classe, aggiungendo sempre più termini l’energia dell’errore scende esattamente a zero. Questa si chiama convergenza in media quadratica, e i soli seni sono completi rispetto alla classe dei segnali reali dispari!',
          formula: {
            tex: '\\lim_{n\\to\\infty} \\left\\| s - \\sum_{i=1}^{n} \\inner{s}{u_i}\\,u_i \\right\\|^2 = 0 \\;\\Longleftrightarrow\\; s(t) = \\sum_{i=1}^{\\infty} \\inner{s}{u_i}\\,u_i(t) \\;(\\text{in media quadratica})',
            meaning: 'Guarda sulla lavagna l’onda quadra dispari ricostruita con $N$ seni: più armoniche aggiungi, più l’errore energetico svanisce!'
          }
        },
        {
          phase: 2,
          label: '3 · Uguaglianza di Parseval (Pitagora a infinite dimensioni!)',
          text: 'Quando il sistema $\\{u_i(t)\\}_{i=1}^{\\infty}$ è completo, abbiamo $\\lim_{n\\to\\infty} \\|e_n\\|^2 = 0$, cioè $\\|s\\|^2 - \\sum_{i=1}^{\\infty} |\\inner{s}{u_i}|^2 = 0$! Il "$\\le$" di Bessel diventa un <strong>"$=$" esatto</strong>: l’energia totale del segnale nel tempo è <strong>identica</strong> alla somma dei moduli quadri delle sue infinite coordinate! E se $s_1(t)$ ha coordinate $\\alpha_i = \\inner{s_1}{u_i}$ e $s_2(t)$ ha coordinate $\\beta_i = \\inner{s_2}{u_i}$, vale anche la forma generale $\\inner{s_1}{s_2} = \\sum_{i=1}^{\\infty} \\alpha_i \\beta_i^*$!',
          speak: 'E quando il sistema è completo e l’energia dell’errore va finalmente a zero, succede la magia finale: il minore o uguale della Disuguaglianza di Bessel diventa un uguale esatto! L’integrale del modulo quadro di s di t, cioè la sua energia totale nel tempo, è perfettamente uguale alla somma infinita dei moduli al quadrato di tutte le sue coordinate! È il Teorema di Pitagora a infinite dimensioni, famoso col nome di Uguaglianza di Parseval. E allo stesso modo il prodotto scalare tra due segnali s uno ed s due è uguale alla somma dei prodotti tra le coordinate alfa con i del primo e beta con i coniugate del secondo!',
          formula: {
            tex: '\\|s\\|^2 = \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t = \\sum_{i=1}^{\\infty} |\\inner{s}{u_i}|^2 \\qquad\\Big|\\qquad \\inner{s_1}{s_2} = \\sum_{i=1}^{\\infty} \\alpha_i \\beta_i^* \\quad (\\text{Parseval})',
            meaning: 'Guarda la barra verde sul grafico salire fino al 100%: grazie a Parseval, cambiare rappresentazione conserva sempre tutta l’energia!'
          }
        }
      ],
      draw: drawStep10
    },
    {
      id: 'riepilogo-cap02',
      topic: '2.8 · Mappa finale del Capitolo 2',
      title: 'Riepilogo completo per scritto e orale (e ponte al Capitolo 3!)',
      analogy: 'Tutto il Capitolo 2 è una catena logica di 5 anelli: ogni strumento prepara esattamente il successivo!',
      canvasTag: 'Mappa completa del Capitolo 02',
      jumpHref: '#sec-esercizi',
      jumpLabel: 'Metti in pratica con i 6 Esercizi Svolti ↓',
      tip: '<strong>Piano d’attacco ora:</strong> gioca con i <strong>4 Laboratori Interattivi</strong>, svolgi su carta i <strong>6 Esercizi Ufficiali</strong> qui sotto (ogni conto e ogni cofattore è esplicitato!) e spunta la <strong>Checklist Orale</strong>!',
      beats: [
        {
          phase: 0,
          label: '1 · Le 4 mosse infallibili per lo scritto del Capitolo 2',
          text: '1) Calcola la <strong>Matrice di Gram $G$</strong> sfruttando la simmetria (per segnali reali $G_{ji}=G_{ij}$) e gli zeri gratis dei supporti disgiunti! 2) Calcola $\\det G$: se è $0$, individua e scarta il segnale doppione prima di procedere! 3) Per proiettare su base generica risolvi $G^T\\boldsymbol{\\alpha} = \\mathbf{b}$; per la base reciproca calcola $C = (G^T)^{-1}$ e leggi le <strong>colonne</strong>. 4) Per Gram-Schmidt <strong>parti sempre dai segnali già disgiunti</strong> per dimezzare i calcoli!',
          speak: 'Complimenti, hai terminato tutta la videolezione approfondita del Capitolo due! Facciamo un riepilogo ordinato delle quattro mosse infallibili per lo scritto: prima, costruisci la Matrice di Gram usando la simmetria e gli zeri gratuiti dei supporti disgiunti; seconda, calcola il determinante di Gram per capire se c’è un doppione da scartare; terza, per proiettare su una base storta risolvi G trasposta per alfa uguale b, e per la base reciproca inverti G trasposta leggendo le colonne; quarta, in Gram-Schmidt scegli sempre di partire dai segnali già ortogonali!',
          formula: {
            tex: 'G_{ij} = \\inner{s_i}{s_j}, \\qquad G^T \\boldsymbol{\\alpha} = \\mathbf{b}, \\qquad C_{\\text{recip}} = (G^T)^{-1}',
            meaning: 'Queste 3 formule coprono il 100% degli esercizi di Mangione (Es. 2) e Comitini (Lez. 03 + Es. 03)!'
          }
        },
        {
          phase: 1,
          label: '2 · I 3 cavalli di battaglia dell’Orale (e il ponte al Capitolo 3)',
          text: 'Per l’orale porta sempre pronti in tasca i 3 pilastri del Prof. Garbo: <strong>1) Teorema di Gram</strong> ($\\det G = 0 \\iff$ dipendenti, andata con Cramer + ritorno con Rouché-Capelli e $\\|s\\|^2 = 0$); <strong>2) Teorema della Proiezione</strong> (espandi $\\|s - s_n\\|^2$, somma e sottrai $\\sum_{i=1}^{n}|\\inner{s}{u_i}|^2$, azzera il quadrato per $\\alpha_i = \\inner{s}{u_i}$ e verifica $\\inner{s - \\tilde{s}_n}{u_j} = 0$); <strong>3) Gram-Schmidt</strong> + <strong>Bessel / Completezza / Parseval</strong>, che nel Capitolo 3 diventeranno subito la <strong>Serie di Fourier</strong>!',
          speak: 'E per l’orale porta con te le tre dimostrazioni più amate dal professor Garbo: il Teorema di Gram sia all’andata con Cramer sia al ritorno con Rouché-Capelli; il Teorema della Proiezione completando il quadrato e dimostrando che l’errore è ortogonale al sottospazio; e il procedimento di Gram-Schmidt insieme a Bessel, completezza e Parseval! Ora scendi nei quattro laboratori interattivi e nei sei esercizi svolti riga per riga, e sarai prontissimo per il Capitolo tre sulla Serie di Fourier!',
          formula: {
            tex: '\\det G = 0 \\iff \\text{dipendenti} \\quad\\Big|\\quad \\tilde{s}_n(t) = \\sum_{i=1}^{n} \\inner{s}{u_i} u_i(t) \\quad\\Big|\\quad \\|s\\|^2 = \\sum_{i=1}^{\\infty} |\\inner{s}{u_i}|^2',
            meaning: 'Buono studio: nel Capitolo 3 useremo la base ortonormale complessa $\\left\\{\\frac{1}{\\sqrt{T}}e^{j2\\pi n t/T}\\right\\}$ per costruire tutta la Serie di Fourier!'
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
     4. AVVIO TRAMITE MOTORE CONDIVISO (videolezione-engine.js)
     ------------------------------------------------------------------------ */
  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
