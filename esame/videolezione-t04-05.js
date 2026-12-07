/* ==========================================================================
   VIDEOLEZIONE CINEMA 16:9 — MODULO 2 (Teoremi 4, 5 & Gram-Schmidt)
   Gram (5× Orale) + Proiezione (6× Orale) + Gram-Schmidt (4× Orale)
   Formato 1 Formula per Volta · 8 Capitoli · 21 Slide sincronizzate
   Voce calda e posata da professore (it-IT-DiegoNeural MP3) + SVG GSAP
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    /* ======================================================================
       CAPITOLO 1: TEOREMA 4 — GRAM (C.N.) (3 SLIDE)
       ====================================================================== */
    {
      id: 'matrice-gram-cn',
      shortTitle: 'Gram (C.N.)',
      topic: 'Teorema 4 · Gram (C.N. · 🔥 5×)',
      title: 'Matrice di Gram G e Condizione Necessaria',
      beats: [
        {
          eyebrow: 'TEOREMA 4 · MATRICE DI GRAM (🔥 5× ALL’ORALE)',
          headline: 'La tabella di tutti i prodotti scalari $G_{ij} = \\inner{s_i}{s_j}$',
          theme: 'cyan',
          tex: 'G_{ij} = \\inner{s_i}{s_j}, \\qquad \\{s_1(t), \\dots, s_n(t)\\}\\text{ dipendenti} \\;\\Longleftrightarrow\\; \\det G = 0',
          takeaway: '💡 Sulla diagonale trovi le energie $\\|s_i\\|^2$; fuori diagonale $G_{ji} = G_{ij}^*$ (è hermitiana)!',
          subtitle: 'La Matrice di Gram raccoglie tutti i prodotti scalari tra gli n segnali: essi sono dipendenti se e solo se det G = 0.',
          speak: 'Benvenuto nel Modulo due, il blocco più richiesto dell’intera prima parte all’esame orale: Gram, Proiezione e Gram-Schmidt. Cominciamo con calma dal Teorema quattro, il Teorema di Gram. Dati n segnali in L due, costruiamo la Matrice di Gram G mettendo al posto i virgola j il prodotto scalare tra s con i ed s con j. Sulla diagonale principale troviamo dunque le energie, e fuori diagonale le sovrapposizioni. Il teorema afferma che i segnali sono linearmente dipendenti se e solo se il determinante di G è uguale a zero.'
        },
        {
          eyebrow: 'CONDIZIONE NECESSARIA · PASSO 1',
          headline: 'Supponiamo i segnali dipendenti e facciamo il prodotto scalare con ogni $s_j(t)$',
          theme: 'amber',
          prevTex: '\\exists\\,(c_1,\\dots,c_n) \\neq \\mathbf{0} : \\; \\sum_{i=1}^{n} c_i s_i(t) = 0 \\text{ q.o.}',
          tex: '\\sum_{i=1}^{n} c_i\\inner{s_i}{s_j} = 0 \\quad (\\forall\\,j = 1,\\dots,n) \\qquad\\Longleftrightarrow\\qquad G^T\\mathbf{c} = \\mathbf{0}',
          takeaway: '💡 Dettaglio da 30 all’orale: la matrice del sistema è <strong>$G^T$ (trasposta)</strong>, perché $i$ varia sulle righe di $G$!',
          subtitle: 'Facendo il prodotto scalare della combinazione nulla con ogni s_j otteniamo il sistema lineare omogeneo Gᵀ c = 0.',
          speak: 'Dimostriamo prima la Condizione Necessaria: supponiamo che i segnali siano dipendenti e proviamo che il determinante di G fa zero. Per definizione esistono n costanti c uno fino a c con n, non tutte nulle, tali che la combinazione lineare somma di c con i per s con i sia uguale a zero quasi ovunque. Facciamo ora il prodotto scalare di questa equazione con ciascun segnale s con j. Per linearità a sinistra, la somma e le costanti escono fuori, dando il sistema lineare omogeneo G trasposto per c uguale a zero.'
        },
        {
          eyebrow: 'CONDIZIONE NECESSARIA · TEOREMA DI CRAMER',
          headline: 'Soluzione non banale $\\mathbf{c} \\neq \\mathbf{0}$ ⇒ $\\det G^T = \\det G = 0$',
          theme: 'emerald',
          prevTex: 'G^T\\mathbf{c} = \\mathbf{0} \\quad\\text{con } \\mathbf{c} \\neq \\mathbf{0}',
          tex: '\\text{Teorema di Cramer} \\;\\Longrightarrow\\; \\det(G^T) = \\det(G) = 0 \\quad \\checkmark',
          takeaway: '💡 Se $\\det(G^T) \\neq 0$, il sistema omogeneo avrebbe solo la soluzione nulla $\\mathbf{c} = \\mathbf{0}$ (assurdo!).',
          subtitle: 'Per il Teorema di Cramer, un sistema omogeneo ha soluzione non banale solo se il determinante è nullo.',
          speak: 'Il sistema lineare omogeneo G trasposto per c uguale a zero ammette dunque una soluzione non banale, perché le costanti c non sono tutte nulle. Per il Teorema di Cramer, ciò è possibile soltanto se il determinante della matrice dei coefficienti è nullo. E poiché una matrice e la sua trasposta hanno lo stesso determinante, otteniamo esattamente det G uguale a zero. La prima freccia è dimostrata.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 2: TEOREMA 4 — GRAM (C.S.) (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema-gram-cs',
      shortTitle: 'Gram (C.S.)',
      topic: 'Teorema 4 · Gram (C.S.)',
      title: 'Condizione Sufficiente: det G = 0 ⇒ Dipendenti',
      beats: [
        {
          eyebrow: 'CONDIZIONE SUFFICIENTE · PASSO 1 (ROUCHÉ-CAPELLI)',
          headline: 'Da $\\det G = 0$ otteniamo una $n$-upla non nulla $(\\lambda_1, \\dots, \\lambda_n)$',
          theme: 'violet',
          tex: '\\det G^T = 0 \\;\\xrightarrow{\\text{Rouché-Capelli}}\\; \\exists\\,(\\lambda_1,\\dots,\\lambda_n) \\neq \\mathbf{0} : \\; \\sum_{i=1}^{n}\\lambda_i\\inner{s_i}{s_j} = 0 \\quad (\\forall\\,j)',
          takeaway: '💡 Con questi pesi non tutti nulli costruiamo il segnale combinazione lineare $s(t) \\triangleq \\sum_{i=1}^{n}\\lambda_i s_i(t)$!',
          subtitle: 'Per Rouché-Capelli esiste una soluzione non banale λ del sistema omogeneo Gᵀ λ = 0.',
          speak: 'Passiamo alla seconda freccia, la Condizione Sufficiente: partiamo dall’ipotesi det G uguale a zero e dimostriamo che i segnali sono linearmente dipendenti. Poiché anche det G trasposto fa zero, per il Teorema di Rouché-Capelli il sistema lineare omogeneo G trasposto per lambda uguale a zero ammette sicuramente una soluzione non banale, lambda uno fino a lambda con n non tutti nulli. Con questi pesi costruiamo ora il segnale combinazione lineare s di t, uguale alla somma di lambda con i per s con i.'
        },
        {
          eyebrow: 'CONDIZIONE SUFFICIENTE · PASSO 2 (OCCHIO A λⱼ*!)',
          headline: 'Calcoliamo l’energia $\\|s\\|^2 = \\inner{s}{s}$ tirando fuori $\\lambda_j^*$ coniugato',
          theme: 'amber',
          prevTex: 's(t) = \\sum_{i=1}^{n}\\lambda_i s_i(t)',
          tex: '\\|s\\|^2 = \\inner{\\sum_{i=1}^{n}\\lambda_i s_i}{\\sum_{j=1}^{n}\\lambda_j s_j} = \\sum_{j=1}^{n}\\lambda_j^* \\left(\\sum_{i=1}^{n}\\lambda_i\\inner{s_i}{s_j}\\right)',
          takeaway: '💡 Dal <strong>secondo argomento</strong> $\\lambda_j$ esce <strong>coniugato $\\lambda_j^*$</strong> (antilinearità a destra!), poi scambiamo le due somme!',
          subtitle: 'Scambiando le due somme finite e ricordando λⱼ* dal secondo argomento, compare esattamente il sistema di partenza!',
          speak: 'Calcoliamo adesso l’energia di questo segnale, cioè il prodotto scalare di s con sé stesso. Dal primo posto portiamo fuori la somma su i e lambda con i normali; dal secondo posto, per antilinearità a destra, portiamo fuori la somma su j e lambda con j coniugato. Scambiando l’ordine delle due somme finite, dentro la parentesi appare esattamente la somma su i di lambda con i per il prodotto scalare tra s con i ed s con j.'
        },
        {
          eyebrow: 'CONDIZIONE SUFFICIENTE · PASSO 3 (CHIUSURA ■)',
          headline: 'Ogni parentesi vale $0$ ⇒ $\\|s\\|^2 = 0$ ⇒ $s(t) = 0$ q.o.!',
          theme: 'emerald',
          prevTex: '\\sum_{i=1}^{n}\\lambda_i\\inner{s_i}{s_j} = 0 \\quad (\\forall\\,j)',
          tex: '\\|s\\|^2 = \\sum_{j=1}^{n}\\lambda_j^* \\cdot 0 = 0 \\;\\Longrightarrow\\; \\sum_{i=1}^{n}\\lambda_i s_i(t) = 0 \\text{ q.o.} \\quad \\blacksquare',
          takeaway: '💡 Combinazione lineare nulla con coefficienti non tutti nulli ⇒ <strong>segnali linearmente dipendenti!</strong>',
          subtitle: 'Poiché l’energia ||s||² è zero, la combinazione lineare è nulla quasi ovunque con pesi non banali: dipendenti!',
          speak: 'Ma quella parentesi vale zero per ogni indice j grazie al sistema di partenza. Dunque l’energia di s vale zero, e quindi s di t è il segnale nullo quasi ovunque, pur avendo coefficienti lambda non tutti nulli. I segnali sono perciò linearmente dipendenti, e il Teorema di Gram è dimostrato in entrambe le direzioni.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 3: TEOREMA 5 — PROIEZIONE (PARTE 1) (3 SLIDE)
       ====================================================================== */
    {
      id: 'proiezione-sviluppo',
      shortTitle: 'Proiezione (1)',
      topic: 'Teorema 5 · Proiezione (🔥 6×)',
      title: 'Impostazione geometrica e sviluppo dell’errore ||s − sₙ||²',
      beats: [
        {
          eyebrow: 'TEOREMA 5 · PROIEZIONE (🔥 6× ALL’ORALE!)',
          headline: 'Trovare in $S_n$ l’approssimazione $s_n(t)$ che minimizza l’energia dell’errore',
          theme: 'cyan',
          tex: 's_n(t) = \\sum_{i=1}^{n}\\alpha_i u_i(t) \\in S_n, \\qquad \\inner{u_i}{u_j} = \\delta_{ij}, \\qquad \\min_{\\alpha_1,\\dots,\\alpha_n}\\|s - s_n\\|^2',
          takeaway: '💡 Geometricamente, cerchiamo l’<strong>ombra a 90°</strong> di $s$ sul piano $S_n$ (errore $e = s - \\tilde{s}_n \\perp S_n$)!',
          subtitle: 'Fissata una base ortonormale {u₁,…,uₙ} in Sₙ, cerchiamo i pesi αᵢ che minimizzano ||s − sₙ||².',
          speak: 'Eccoci al Teorema cinque, il Teorema della Proiezione, il teorema più richiesto in assoluto della prima parte. Guardiamo l’idea geometrica nel disegno qui sopra: abbiamo un segnale s fuori da un sottospazio S con n, nel quale scegliamo una base ortonormale u uno fino a u con n. Vogliamo trovare i coefficienti alfa con i della combinazione s con n che rendono minima l’energia dell’errore, cioè la norma al quadrato di s meno s con n, dimostrando che l’errore ottimo è perpendicolare a tutto S con n.',
          buildSvg: svgProjectionGeo
        },
        {
          eyebrow: 'PASSO 2A · ESPANDIAMO ||e||² = ⟨s − sₙ, s − sₙ⟩',
          headline: 'Sviluppiamo il prodotto scalare della differenza in 4 termini',
          theme: 'violet',
          tex: '\\|e\\|^2 = \\inner{s - s_n}{s - s_n} = \\|s\\|^2 - \\inner{s}{s_n} - \\inner{s}{s_n}^* + \\|s_n\\|^2',
          takeaway: '💡 Abbiamo usato la simmetria hermitiana $\\inner{s_n}{s} = \\inner{s}{s_n}^*$ nel terzo addendo!',
          subtitle: 'Sviluppando ⟨s − sₙ, s − sₙ⟩ otteniamo ||s||² meno ⟨s, sₙ⟩ meno il suo coniugato più ||sₙ||².',
          speak: 'Iniziamo i conti al Passo due con molta calma. Sviluppiamo l’energia dell’errore come prodotto scalare di s meno s con n con sé stesso. Otteniamo norma di s al quadrato, meno prodotto scalare tra s ed s con n, meno prodotto scalare tra s con n ed s, che riscriviamo come coniugato di prodotto scalare tra s ed s con n, più la norma di s con n al quadrato.'
        },
        {
          eyebrow: 'PASSO 2B · SOSTITUIAMO sₙ = Σ αᵢ uᵢ (BASE ORTONORMALE!)',
          headline: 'Grazie a $\\inner{u_i}{u_j} = \\delta_{ij}$ resta $\\|s_n\\|^2 = \\sum_{i=1}^n |\\alpha_i|^2$',
          theme: 'amber',
          prevTex: '\\|e\\|^2 = \\|s\\|^2 - \\inner{s}{s_n} - \\inner{s}{s_n}^* + \\|s_n\\|^2',
          tex: '\\|e\\|^2 = \\|s\\|^2 - \\sum_{i=1}^{n}\\alpha_i^*\\inner{s}{u_i} - \\sum_{i=1}^{n}\\alpha_i\\inner{s}{u_i}^* + \\sum_{i=1}^{n}|\\alpha_i|^2',
          takeaway: '💡 In $\\inner{s}{\\sum \\alpha_i u_i}$ lo scalare $\\alpha_i$ esce <strong>coniugato $\\alpha_i^*$</strong> (antilinearità a destra)!',
          subtitle: 'Sostituendo sₙ nella base ortonormale otteniamo i tre termini pronti per il completamento del quadrato.',
          speak: 'Adesso sostituiamo s con n uguale alla somma di alfa con i per u con i. Nel prodotto scalare tra s ed s con n, per antilinearità a destra esce alfa con i coniugato; nel suo coniugato esce alfa con i normale per il coniugato del prodotto scalare; infine, nella norma di s con n al quadrato, poiché la base è ortonormale sopravvivono soltanto i termini con i uguale j, lasciando la somma dei moduli al quadrato di alfa con i.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 4: TEOREMA 5 — PROIEZIONE (PARTE 2) (3 SLIDE)
       ====================================================================== */
    {
      id: 'proiezione-completamento',
      shortTitle: 'Proiezione (2)',
      topic: 'Teorema 5 · Conclusione',
      title: 'Completamento del quadrato, minimo assoluto e e ⊥ Sₙ',
      beats: [
        {
          eyebrow: 'PASSO 3 · LA MOSSA CHIAVE (AGGIUNGO ZERO!)',
          headline: 'Sommiamo e sottraiamo $\\sum_{i=1}^n |\\inner{s}{u_i}|^2$ per completare il quadrato!',
          theme: 'amber',
          tex: '\\|e\\|^2 = \\underbrace{\\left(\\|s\\|^2 - \\sum_{i=1}^{n}|\\inner{s}{u_i}|^2\\right)}_{\\text{fisso (non dipende da }\\alpha_i\\text{)}} + \\underbrace{\\sum_{i=1}^{n}\\big|\\alpha_i - \\inner{s}{u_i}\\big|^2}_{\\ge\\,0}',
          takeaway: '💡 Verifica: $|\\alpha_i - \\inner{s}{u_i}|^2 = |\\alpha_i|^2 - \\alpha_i^*\\inner{s}{u_i} - \\alpha_i\\inner{s}{u_i}^* + |\\inner{s}{u_i}|^2$!',
          subtitle: 'Sommando e sottraendo Σ|⟨s,uᵢ⟩|² separiamo una parte fissa e una somma di quadrati sempre ≥ 0.',
          speak: 'Ecco la mossa decisiva del Teorema della Proiezione, quella che chiude i giochi. Aggiungiamo e sottraiamo esattamente la somma dei moduli al quadrato dei prodotti scalari tra s e u con i. La parte con il meno resta a sinistra insieme a norma di s al quadrato, ed è una costante che non dipende dalla scelta degli alfa con i. La parte con il più entra nella sommatoria a destra e forma esattamente la somma dei moduli al quadrato di alfa con i meno prodotto scalare tra s e u con i.'
        },
        {
          eyebrow: 'PASSO 4 · MINIMO ASSOLUTO DELL’ERRORE',
          headline: 'Il minimo si ottiene quando ogni quadrato vale zero: $\\alpha_i = \\inner{s}{u_i}$!',
          theme: 'emerald',
          prevTex: '\\|e\\|^2 = \\Big(\\|s\\|^2 - \\sum|\\inner{s}{u_i}|^2\\Big) + \\sum|\\alpha_i - \\inner{s}{u_i}|^2',
          tex: '\\alpha_i = \\inner{s}{u_i} \\;\\Longrightarrow\\; \\tilde{s}_n(t) = \\sum_{i=1}^{n}\\inner{s}{u_i}u_i(t), \\qquad \\|e_{\\min}\\|^2 = \\|s\\|^2 - \\sum_{i=1}^{n}|\\inner{s}{u_i}|^2',
          takeaway: '💡 Ogni coordinata ottima è semplicemente il <strong>prodotto scalare $\\inner{s}{u_i}$</strong> (la proiezione su $u_i$)!',
          subtitle: 'Azzerando ogni quadrato troviamo i coefficienti ottimi αᵢ = ⟨s, uᵢ⟩ e l’energia minima dell’errore.',
          speak: 'Poiché la seconda sommatoria è una somma di numeri maggiori o uguali a zero, il minimo assoluto dell’errore si raggiunge se e solo se ciascun addendo si annulla, cioè scegliendo alfa con i esattamente uguale al prodotto scalare tra s e u con i. Questa è la migliore approssimazione s tilde con n, e la sua energia di errore minimo è norma di s al quadrato meno la somma dei moduli al quadrato dei prodotti scalari.'
        },
        {
          eyebrow: 'PASSO 5 · VERIFICA DI ORTOGONALITÀ (e ⊥ Sₙ) ■',
          headline: 'Dimostriamo che l’errore ottimo è ortogonale a ogni versore $u_j$ della base',
          theme: 'cyan',
          tex: '\\inner{s - \\tilde{s}_n}{u_j} = \\inner{s}{u_j} - \\sum_{i=1}^{n}\\inner{s}{u_i}\\underbrace{\\inner{u_i}{u_j}}_{\\delta_{ij}} = \\inner{s}{u_j} - \\inner{s}{u_j} = 0 \\quad \\blacksquare',
          takeaway: '💡 Mai dimenticare quest’ultima riga all’orale: essendo ortogonale a ogni $u_j$, si ha <strong>$e \\perp S_n$</strong>!',
          subtitle: 'Il prodotto scalare tra l’errore ottimo s − s̃ₙ e qualsiasi u_j vale zero: dunque l’errore è ortogonale a tutto Sₙ.',
          speak: 'Non dimentichiamo l’ultimo passo, che i professori chiedono sempre all’orale: verificare l’ortogonalità dell’errore. Facciamo il prodotto scalare tra s meno s tilde con n e un generico versore u con j. Per ortonormalità sopravvive soltanto il termine con i uguale j, e quindi otteniamo prodotto scalare tra s e u con j meno sé stesso, che fa esattamente zero. L’errore ottimo è dunque ortogonale a tutto il sottospazio S con n. Il Teorema della Proiezione è dimostrato.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 5: GRAM-SCHMIDT (3 SLIDE)
       ====================================================================== */
    {
      id: 'gram-schmidt-procedura',
      shortTitle: 'Gram-Schmidt',
      topic: 'Gram-Schmidt (🔥 4× Orale)',
      title: 'Procedimento di ortonormalizzazione di Gram-Schmidt',
      beats: [
        {
          eyebrow: 'GRAM-SCHMIDT · PASSI 1 E 2 (🔥 4× ALL’ORALE)',
          headline: 'Normalizzo $s_1$, poi tolgo a $s_2$ la sua ombra su $u_1$ per ottenere un vettore a $90^\\circ$!',
          theme: 'violet',
          tex: 'u_1(t) = \\frac{s_1(t)}{\\|s_1\\|}, \\qquad e_2(t) = s_2(t) - \\inner{s_2}{u_1}u_1(t), \\qquad u_2(t) = \\frac{e_2(t)}{\\|e_2\\|}',
          takeaway: '💡 Per il Teorema 5, $e_2(t)$ è automaticamente ortogonale a $u_1(t)$: basta normalizzarlo!',
          subtitle: 'Prima normalizziamo s₁ in u₁; poi sottraiamo a s₂ la sua proiezione lungo u₁, ottenendo e₂ a 90° da normalizzare.',
          speak: 'Passiamo alla terza colonna portante del Modulo due: il procedimento di ortonormalizzazione di Gram-Schmidt, che applica direttamente il Teorema della Proiezione. Osserviamo il disegno qui sopra. Al Passo uno prendiamo il primo segnale non nullo s uno e lo dividiamo per la sua norma, ottenendo il primo versore u uno. Al Passo due prendiamo s due e gli sottraiamo la sua ombra lungo u uno: il residuo e due che rimane è automaticamente perpendicolare a u uno, e dividendolo per la sua norma otteniamo il secondo versore u due.',
          buildSvg: svgGramSchmidt
        },
        {
          eyebrow: 'GRAM-SCHMIDT · PASSO GENERICO i',
          headline: 'A ogni nuovo segnale $s_i(t)$ sottraiamo la proiezione su TUTTI i versori già pronti',
          theme: 'cyan',
          prevTex: 'e_2(t) = s_2(t) - \\inner{s_2}{u_1}u_1(t)',
          tex: 'e_i(t) = s_i(t) - \\sum_{j=1}^{k}\\inner{s_i}{u_j}u_j(t), \\qquad e_i(t) \\neq 0 \\;\\Longrightarrow\\; u_{k+1}(t) = \\frac{e_i(t)}{\\|e_i\\|}',
          takeaway: '💡 Verifica immediata: $\\inner{e_i}{u_r} = \\inner{s_i}{u_r} - \\inner{s_i}{u_r} = 0$ per ogni $r = 1, \\dots, k$!',
          subtitle: 'Al passo i togliamo a sᵢ la somma delle sue proiezioni su tutti i k versori precedenti e normalizziamo il residuo.',
          speak: 'La regola al passo generico i è del tutto identica. Supposti già costruiti i primi k versori ortonormali da u uno fino a u con k, sottraiamo ad s con i la somma delle sue proiezioni su tutti i versori già trovati. Il residuo e con i risulta perpendicolare a ciascuno di essi, e se non è nullo lo dividiamo per la sua norma per ottenere il nuovo versore u con k più uno.'
        },
        {
          eyebrow: 'COSA SUCCEDE SE eᵢ(t) = 0 QUASI OVUNQUE?',
          headline: 'Se il residuo si annulla, $s_i(t)$ era un doppione dipendente: lo scartiamo!',
          theme: 'amber',
          tex: 'e_i(t) = 0 \\text{ q.o.} \\;\\Longleftrightarrow\\; s_i(t) = \\sum_{j=1}^{k}\\inner{s_i}{u_j}u_j(t) \\;\\Longrightarrow\\; \\text{SCARTA } s_i(t)!',
          takeaway: '💡 Alla fine ottieni una base ortonormale di esattamente $m \\le n$ versori (la vera dimensione di $S_n$)!',
          subtitle: 'Se eᵢ = 0 q.o., sᵢ era già combinazione lineare dei precedenti: si scarta e si passa al segnale successivo.',
          speak: 'Cosa facciamo se a un certo passo il residuo e con i viene uguale a zero quasi ovunque? Significa che il segnale s con i era già combinazione lineare dei versori precedenti, cioè era linearmente dipendente. In quel caso semplicemente lo scartiamo e passiamo al segnale successivo. Al termine del procedimento avremo costruito una base ortonormale della vera dimensione del sottospazio.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 6: BASE RECIPROCA, BESSEL & PARSEVAL (2 SLIDE)
       ====================================================================== */
    {
      id: 'base-reciproca-parseval',
      shortTitle: 'Reciproca & Parseval',
      topic: 'Base Reciproca & Parseval',
      title: 'Base Reciproca G⁻¹, Disuguaglianza di Bessel e Parseval',
      beats: [
        {
          eyebrow: 'BASE RECIPROCA {rₖ(t)} (ESERCIZIO 2 MANGIONE)',
          headline: 'Per una base NON ortogonale, le coordinate si trovano con $C = (G^T)^{-1}$',
          theme: 'cyan',
          tex: '\\inner{r_k}{s_j} = \\delta_{kj} \\;\\Longleftrightarrow\\; C = (G^T)^{-1} \\qquad\\big(\\text{segnali reali: } C = G^{-1}\\big)',
          takeaway: '💡 Le colonne di $G^{-1}$ ti danno direttamente i pesi di $r_1(t), \\dots, r_n(t)$!',
          subtitle: 'Invertendo la Matrice di Gram (G⁻¹ per segnali reali) si leggono per colonne i vettori della base reciproca.',
          speak: 'Vediamo due strumenti conclusivi fondamentali. Il primo è la base reciproca, richiesta spesso negli esercizi scritti. Quando la base di partenza non è ortonormale, i segnali reciproci r con k soddisfano prodotto scalare tra r con k ed s con j uguale al delta di Kronecker. Per calcolarli rapidamente basta invertire G trasposto, cioè G alla meno uno per segnali reali: le colonne di questa matrice inversa danno direttamente i coefficienti della base reciproca.'
        },
        {
          eyebrow: 'DAL TEOREMA 5 IN 2 RIGHE · BESSEL E PARSEVAL',
          headline: 'Sempre $\\le \\|s\\|^2$ (Bessel); se la base è completa vale $= \\|s\\|^2$ (Parseval)!',
          theme: 'emerald',
          tex: '\\sum_{i=1}^{+\\infty}|\\inner{s}{u_i}|^2 \\le \\|s\\|^2 \\;\\text{ (Bessel)} \\qquad\\xrightarrow{\\text{base completa}}\\qquad \\|s\\|^2 = \\sum_{i=1}^{+\\infty}|\\inner{s}{u_i}|^2 \\;\\text{ (Parseval)}',
          takeaway: '💡 Parseval è il <strong>Teorema di Pitagora a infinite dimensioni</strong>: è il ponte diretto verso Fourier!',
          subtitle: 'L’energia catturata dalle proiezioni non supera mai ||s||² (Bessel) e la eguaglia esattamente se la base è completa (Parseval).',
          speak: 'Il secondo strumento nasce in due righe dal Teorema della Proiezione ed è il ponte verso la Serie di Fourier. Poiché l’energia dell’errore è sempre maggiore o uguale a zero, la somma delle energie delle proiezioni non può mai superare l’energia del segnale: questa è la Disuguaglianza di Bessel. Quando il sistema ortonormale è completo, l’errore tende a zero e il barra di energia qui sopra raggiunge il cento per cento: è l’Uguaglianza di Parseval.',
          buildSvg: svgParsevalBar
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 7: STRATEGIA ESERCIZI SCRITTI CAP. 2 (2 SLIDE)
       ====================================================================== */
    {
      id: 'esercizi-strategia-mod2',
      shortTitle: 'Trucchi Esercizi',
      topic: 'Strategia Scritti Cap. 2',
      title: 'I 3 trucchi salva-tempo per gli esercizi scritti',
      beats: [
        {
          eyebrow: 'TRUCCO 1 & 2 · RETTANGOLI E DETERMINANTE DI k·M',
          headline: 'Sui rettangoli zero integrali; in $\\det(k M_{n\\times n})$ la costante esce a $k^n$!',
          theme: 'amber',
          tex: '\\det(k\\,M_{n\\times n}) = k^n \\det(M), \\qquad (k\\,M)^{-1} = \\frac{1}{k}\\,M^{-1}',
          takeaway: '💡 Su una matrice $3\\times 3$, raccogliere $\\frac{T}{2}$ fa uscire <strong>$\\left(\\frac{T}{2}\\right)^3 = \\frac{T^3}{8}$</strong> nel determinante!',
          subtitle: 'Per i rettangoli basta altezze × sovrapposizione; attento a elevare alla potenza n ogni costante raccolta in det G!',
          speak: 'Prima di passare agli esercizi, fissiamo due accorgimenti pratici per lo scritto. Primo: tra impulsi rettangolari il prodotto scalare è semplicemente il prodotto delle altezze per la larghezza della sovrapposizione, senza scrivere integrali lunghi. Secondo: se raccogli un fattore comune k fuori da una matrice di Gram n per n, nel determinante quel fattore esce elevato alla potenza n, quindi al cubo per una matrice tre per tre, mentre nell’inversa esce semplicemente come uno su k.'
        },
        {
          eyebrow: 'TRUCCO 3 · ORDINE FURBO & CONTROLLO RAPIDO',
          headline: 'In Gram-Schmidt parti sempre dai segnali con <strong>supporti disgiunti</strong>!',
          theme: 'emerald',
          tex: '\\text{Supporti disgiunti} \\;\\Longrightarrow\\; \\inner{s_i}{s_j} = 0 \\;\\text{ (già ortogonali!)}',
          takeaway: '💡 E su rettangoli disgiunti, la proiezione ottima di una rampa è semplicemente la sua <strong>media</strong> su ogni intervallo!',
          subtitle: 'Partire dai segnali disgiunti dimezza i conti di Gram-Schmidt; se det G = 0 scarta subito il segnale dipendente.',
          speak: 'Terzo accorgimento: l’ordine dei segnali in Gram-Schmidt è libero, quindi comincia sempre dai segnali che non si sovrappongono, perché sono già ortogonali tra loro e ti fanno risparmiare metà dei calcoli. Inoltre, se il determinante di Gram vale zero, individua subito quale segnale è combinazione degli altri e scartalo prima di calcolare la proiezione.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 8: CATENA D'ORO ORALE 30 SECONDI (2 SLIDE)
       ====================================================================== */
    {
      id: 'riepilogo-modulo-2',
      shortTitle: 'Catena Orale',
      topic: 'Riepilogo Orale 30s',
      title: 'La catena d’oro del Modulo 2 in 30 secondi',
      beats: [
        {
          eyebrow: 'CATENA D’ORO · 15 APPARIZIONI AGLI ORALI!',
          headline: 'Gram (5×) → Gram-Schmidt (4×) → Proiezione (6×)',
          theme: 'cyan',
          tex: '\\det G = 0 \\;\\xrightarrow{\\text{Gram}}\\text{ dip.} \\quad|\\quad e_i = s_i - \\sum\\inner{s_i}{u_j}u_j \\quad|\\quad \\tilde{s}_n = \\sum\\inner{s}{u_i}u_i \\;\\text{ con } e \\perp S_n',
          takeaway: '💡 Tre pilastri collegati: Gram verifica l’indipendenza, Gram-Schmidt ortonormalizza, la Proiezione approssima!',
          subtitle: 'Gram: Cramer + Rouché-Capelli; Proiezione: completamento del quadrato + e ⊥ Sₙ; Gram-Schmidt: togli le proiezioni.',
          speak: 'Chiudiamo il Modulo due con un breve riepilogo ordinato. Uno, Teorema di Gram: dipendenza se e solo se det G uguale a zero, dimostrato con Cramer per la necessaria e con Rouché-Capelli più energia nulla per la sufficiente. Due, Teorema della Proiezione: sviluppo dell’errore, completamento del quadrato sommando e sottraendo la somma dei quadrati dei prodotti scalari, minimo in alfa con i uguale prodotto scalare tra s e u con i, e verifica di ortogonalità. Tre, Gram-Schmidt: normalizzi il primo e a ogni passo sottrai le proiezioni sui versori già trovati.'
        },
        {
          eyebrow: 'ALLENAMENTO PRATICO · 2 LAB & 6 ESERCIZI',
          headline: 'Prova i 2 Laboratori interattivi e i 6 esercizi di Mangione e Comitini!',
          theme: 'emerald',
          tex: '\\text{Lab 1 (Gram)} \\;+\\; \\text{Lab 2 (Proiezione)} \\;+\\; \\text{6 Esercizi d’Esame} \\;\\longrightarrow\\; \\text{Modulo 3 (Fourier)}',
          takeaway: '💡 Spunta i Teoremi 4 e 5 in fondo alla pagina per aggiornare la barra dei 30 Teoremi in Home!',
          subtitle: 'Ora fai pratica sui 2 laboratori e sui 6 esercizi qui sotto, poi spunta i Teoremi 4 e 5 per proseguire!',
          speak: 'Ora hai padroneggiato il blocco più richiesto della prima parte dell’esame. Sperimenta i due laboratori interattivi qui sotto, svolgi su carta almeno gli esercizi uno, tre e quattro confrontando ogni passo con le soluzioni, spunta i Teoremi quattro e cinque, e poi ci vediamo al Modulo tre sulla Serie di Fourier.'
        }
      ]
    }
  ];

  /* --- 3 Grafici SVG wide (760x185) per il Modulo 2 --- */
  function svgProjectionGeo(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const plane = S.el('polygon', {
      points: '110,162 560,170 676,106 226,98',
      fill: 'rgba(56,189,248,0.12)', stroke: 'rgba(56,189,248,0.48)', 'stroke-width': 1.6
    }, root);
    const pLbl = S.addText(root, 178, 152, 'Sottospazio Sₙ = span{u₁,…,uₙ}', { fill: C.cyan, size: 11, mono: true, anchor: 'start' });

    const ox = 240, oy = 138, tipX = 450, tipY = 24, projX = 450, projY = 138;
    const vS = S.addArrow(root, ox, oy, tipX, tipY, 'cyan', { width: 3.2, label: 's (segnale)', ldx: -14, ldy: 4 });
    const vProj = S.addArrow(root, ox, oy, projX, projY, 'emerald', { width: 3.2, label: 's̃ₙ = Σ αᵢ uᵢ (ombra ottima)', ldx: -20, ldy: 18 });
    const vErr = S.addArrow(root, projX, projY, tipX, tipY + 6, 'coral', { width: 3, label: 'e = s - s̃ₙ ⊥ Sₙ (90°!)', ldx: 12, ldy: 50 });
    const sq90 = S.el('rect', { x: projX - 13, y: projY - 13, width: 13, height: 13, fill: 'none', stroke: C.emerald, 'stroke-width': 1.8, opacity: 0 }, root);

    S.animReveal(tl, [plane, pLbl], 0.05, 0.55);
    S.animDraw(tl, vS.line, 0.8, dur * 0.14); S.animReveal(tl, vS.g, dur * 0.14, 0.4, 0);
    S.animDraw(tl, vProj.line, 0.8, dur * 0.36); S.animReveal(tl, vProj.g, dur * 0.36, 0.4, 0);
    S.animDraw(tl, vErr.line, 0.8, dur * 0.58); S.animReveal(tl, vErr.g, dur * 0.58, 0.4, 0);
    tl.to(sq90, { opacity: 1, duration: 0.4 }, dur * 0.72);
    return tl;
  }

  function svgGramSchmidt(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    const ox = 230, oy = 152;
    const u1 = S.addArrow(root, ox, oy, ox + 220, oy, 'emerald', { width: 3.2, label: 'u₁ = s₁/||s₁||', ldx: 10, ldy: 4 });
    const s2 = S.addArrow(root, ox, oy, ox + 150, oy - 118, 'cyan', { width: 3.0, label: 's₂ (inclinato)', ldx: 10, ldy: -4 });
    const sh = S.el('line', { x1: ox, y1: oy + 6, x2: ox + 150, y2: oy + 6, stroke: C.amber, 'stroke-width': 3.6, 'stroke-linecap': 'round' }, root);
    const shLbl = S.addText(root, ox + 75, oy + 20, 'ombra ⟨s₂,u₁⟩u₁', { fill: C.amber, size: 10.5, mono: true });
    const drop = S.el('line', { x1: ox + 150, y1: oy, x2: ox + 150, y2: oy - 118, stroke: C.coral, 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, root);
    const u2 = S.addArrow(root, ox, oy, ox, oy - 118, 'violet', { width: 3.4, label: 'u₂ = e₂/||e₂|| (90°!)', ldx: -12, ldy: 4 });
    const sq = S.el('rect', { x: ox, y: oy - 13, width: 13, height: 13, fill: 'none', stroke: C.violet, 'stroke-width': 1.8, opacity: 0 }, root);

    S.animDraw(tl, u1.line, 0.8, dur * 0.10); S.animReveal(tl, u1.g, dur * 0.10, 0.4, 0);
    S.animDraw(tl, s2.line, 0.8, dur * 0.28); S.animReveal(tl, s2.g, dur * 0.28, 0.4, 0);
    S.animDraw(tl, sh, 0.7, dur * 0.46); S.animReveal(tl, shLbl, dur * 0.48, 0.4);
    S.animDraw(tl, drop, 0.6, dur * 0.60);
    S.animDraw(tl, u2.line, 0.8, dur * 0.72); S.animReveal(tl, u2.g, dur * 0.72, 0.4, 0);
    tl.to(sq, { opacity: 1, duration: 0.35 }, dur * 0.82);
    return tl;
  }

  function svgParsevalBar(svg, gsap, dur, S) {
    const { root, W } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;
    S.addText(root, W / 2, 46, 'ENERGIA TOTALE DEL SEGNALE   ||s||² = 100%', { fill: C.amber, size: 12.5, mono: true });
    S.el('rect', { x: 64, y: 70, width: 632, height: 48, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: C.axis, 'stroke-width': 1.6 }, root);
    const fillBar = S.el('rect', { x: 64, y: 70, width: 632, height: 48, rx: 12, fill: C.emeraldSoft, stroke: C.emerald, 'stroke-width': 2.5 }, root);
    S.addText(root, W / 2, 94, 'Σ |⟨s, uᵢ⟩|²  ≤  ||s||² (Bessel)   →   = ||s||² (Parseval!)', { fill: C.bright, size: 12.5, mono: true });
    const foot = S.addText(root, W / 2, 148, 'Base incompleta → resta errore ||e||² > 0   |   Base COMPLETA → 100% energia catturata!', { fill: C.muted, size: 11.5 });

    tl.fromTo(fillBar, { scaleX: 0.14, transformOrigin: 'left center' }, { scaleX: 0.68, duration: 1.5, ease: 'power2.out' }, dur * 0.12);
    tl.to(fillBar, { scaleX: 1.0, duration: 1.6, ease: 'power2.inOut' }, dur * 0.56);
    S.animReveal(tl, foot, dur * 0.4, 0.5);
    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
