/* ==========================================================================
   VIDEOLEZIONE CINEMA 16:9 — MODULO 4B (Teoremi 10, 11 e 12 · Capitolo 4)
   Teorema 10 (Parseval 🔥 2×) · Teorema 11 (Derivazione t & f) · Teorema 12 (TF in L²)
   Formato 1 Formula per Volta · 8 Capitoli · 24 Slide sincronizzate
   Voce calda e posata da professore (it-IT-DiegoNeural MP3) + SVG GSAP
   ========================================================================== */
(() => {
  'use strict';

  const STEPS = [
    /* ======================================================================
       CAPITOLO 1: DA ZERO — PERCHÉ QUESTI 3 TEOREMI & 6 REFUSI PDF (3 SLIDE)
       ====================================================================== */
    {
      id: 'da-zero-mod4b',
      shortTitle: 'Da Zero',
      topic: 'Introduzione al Modulo 4B',
      title: 'Parseval, Derivazione e salvataggio in L²: a cosa servono?',
      beats: [
        {
          eyebrow: 'DA ZERO · CONSERVAZIONE DELL’ENERGIA',
          headline: 'L’energia di un segnale è identica nel tempo e nella frequenza',
          theme: 'cyan',
          tex: 'E = \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t = \\int_{-\\infty}^{+\\infty} |S(f)|^2\\dd f',
          takeaway: '💡 La funzione $W(f) = |S(f)|^2$ si chiama <strong>densità spettrale di energia</strong>: dice dove vive l’energia lungo le frequenze.',
          subtitle: 'Il Teorema di Parseval stabilisce che l’area sotto |s(t)|² nel tempo è uguale all’area sotto |S(f)|² in frequenza.',
          speak: 'Benvenuto nel Modulo quattro B, dedicato ai Teoremi dieci, undici e dodici del Capitolo quattro. Cominciamo capendo in modo molto semplice che cosa stiamo per studiare. Un segnale ad energia finita possiede una certa energia totale, che puoi misurare nel tempo integrando il modulo di s di t al quadrato. Il Teorema di Parseval dimostra che, se passi in frequenza e integri il modulo dello spettro S di f al quadrato, ottieni esattamente lo stesso identico numero. Osserva il grafico qui sopra: l’area azzurra nel tempo e l’area verde in frequenza coincidono perfettamente.',
          buildSvg: svgParsevalBalance
        },
        {
          eyebrow: 'MAPPA DEL MODULO 4B · 3 TEOREMI CHIAVE',
          headline: 'Energia, Derivate e Inversione in $\\Ltwo$: il trio che chiude il Capitolo 4',
          theme: 'violet',
          tex: '\\text{Th. 10: } \\|s\\|^2 = \\|S\\|^2 \\quad|\\quad \\text{Th. 11: } s^{(n)} \\leftrightarrow (j2\\pi f)^n S \\quad|\\quad \\text{Th. 12: } \\tilde{s}(t) \\stackrel{\\text{q.o.}}{=} s(t)',
          takeaway: '💡 Parseval calcola integrali e bande in dB; la Derivazione risolve rampe e segnali a tratti; il Th. 12 rende la Trasformata 100% invertibile in $\\Ltwo$.',
          subtitle: 'Tre strumenti complementari: Parseval per l’energia, Derivazione per gli esercizi e Teorema 12 per l’inversione rigorosa in L².',
          speak: 'Ecco la mappa dei tre teoremi di questo modulo. Con il Teorema dieci, Parseval, calcoliamo integrali difficili e la banda di un segnale in decibel. Con il Teorema undici, la derivazione nel tempo e in frequenza, trasformiamo in pochi secondi rampe, segnali a tratti e gaussiane. Infine, con il Teorema dodici, risolviamo il limite emerso nel Modulo quattro A: estendiamo la Trasformata a tutto lo spazio L due e dimostriamo che antitrasformando riotteniamo il segnale di partenza quasi ovunque.'
        },
        {
          eyebrow: 'ATTENZIONE AI 6 REFUSI REALI DEI PDF UFFICIALI',
          headline: 'Errori del materiale d’esame da NON ripetere mai alla lavagna',
          theme: 'coral',
          tex: '\\text{Th. 10: antitrasformata } (e^{+j2\\pi ft}) \\quad|\\quad \\text{Th. 11: } (-j2\\pi t)^n \\quad|\\quad \\text{Th. 12: } s \\in \\Ltwo,\\; \\|\\tilde{s}-s\\|^2=0 \\Rightarrow \\tilde{s}\\stackrel{\\text{q.o.}}{=}s',
          takeaway: '💡 In <code>Blocco Teoremi</code> p. 2 ci sono refusi su tutti e 3 i teoremi (trasformata invece di antitrasformata, segno meno mancante, ipotesi $\\Lone$ sbagliata): qui li correggiamo tutti.',
          subtitle: 'Occhio ai refusi dei riassunti: antitrasformata nel Th. 10, segno meno nella derivata in frequenza nel Th. 11, spazio L² nel Th. 12.',
          speak: 'Prima di iniziare le dimostrazioni, un avviso molto importante sui PDF ufficiali. Nel riassunto Blocco Teoremi a pagina due ci sono tre sviste serie: nel Teorema dieci scrive trasformata al posto di antitrasformata; nel Teorema undici sbaglia la derivata dell’esponenziale e dimentica il segno meno nella derivata in frequenza; nel Teorema dodici scrive L uno invece di L due e inverte la freccia logica finale. Qui impari la versione completamente esatta, verificata sul libro del professor Garbo.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 2: TEOREMA 10 — PARSEVAL (ENUNCIATO E 4 PASSI) (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema10-parseval',
      shortTitle: 'Th. 10 · Parseval 🔥',
      topic: 'Teorema 10 · Parseval (🔥 2×)',
      title: 'Dimostrazione completa in 4 passi del Teorema di Parseval',
      beats: [
        {
          eyebrow: 'TEOREMA 10 · ENUNCIATO (🔥 CHIESTO 2× ALL’ORALE)',
          headline: 'Se $s(t) \\in \\Ltwo$, l’energia nel tempo eguaglia l’integrale di $|S(f)|^2$',
          theme: 'cyan',
          tex: 's(t) \\in \\Ltwo \\;\\Longrightarrow\\; E = \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t = \\int_{-\\infty}^{+\\infty} |S(f)|^2\\dd f',
          takeaway: '💡 Chiesto agli orali del 09/07/2021 e del 17/09/2021: dimostrazione brevissima in 4 passi puliti, impossibile sbagliarla se ricordi il Passo 2.',
          subtitle: 'Enunciato del Teorema 10: la norma al quadrato nel tempo coincide con la norma al quadrato dello spettro S(f).',
          speak: 'Passiamo subito al Teorema dieci, il celebre Teorema di Parseval, chiesto due volte negli orali raccolti. L’ipotesi è che s di t sia un segnale ad energia finita, cioè appartenente ad L due di R, con trasformata di Fourier S grande di f. La tesi afferma che l’energia integrata nel tempo, modulo di s di t al quadrato in de t, coincide con l’integrale in frequenza del modulo di S di f al quadrato in de f.'
        },
        {
          eyebrow: 'TEOREMA 10 · PASSI 1 E 2 (LA MOSSA DECISIVA)',
          headline: 'Scriviamo $|s(t)|^2 = s(t)s^*(t)$ e sostituiamo SOLO $s(t)$ con l’antitrasformata',
          theme: 'amber',
          prevTex: 'E = \\int_{-\\infty}^{+\\infty} |s(t)|^2\\dd t = \\int_{-\\infty}^{+\\infty} s(t)\\,s^*(t)\\dd t',
          tex: 'E = \\int_{-\\infty}^{+\\infty} s^*(t)\\left(\\int_{-\\infty}^{+\\infty} S(f)\\,e^{j2\\pi f t}\\dd f\\right)\\dd t',
          takeaway: '💡 Regola d’oro: lascia fermo $s^*(t)$ e sostituisci <strong>solo $s(t)$</strong> con la sua <strong>antitrasformata</strong> (esponente <strong>$+$</strong>!).',
          subtitle: 'Passo 1: |s(t)|² = s(t)·s*(t). Passo 2: sostituiamo solo s(t) con ∫ S(f) exp(+j2πft) df.',
          speak: 'Ecco i primi due passi della dimostrazione. Passo uno: scriviamo il modulo al quadrato di s di t come il prodotto di s di t per il suo complesso coniugato s asterisco di t. Passo due, la mossa decisiva: lasciamo fermo il termine coniugato s asterisco di t e sostituiamo soltanto il fattore s di t con la sua antitrasformata di Fourier, cioè l’integrale su f di S di f per e alla più j due pi greco f t in de f. Attenzione all’esponente col segno più, perché è l’antitrasformata.'
        },
        {
          eyebrow: 'TEOREMA 10 · PASSI 3 E 4 (SCAMBIO, CONIUGATO E CHIUSURA)',
          headline: 'Scambiamo gli integrali, portiamo fuori il coniugato e riconosciamo $S^*(f)$',
          theme: 'emerald',
          prevTex: 's^*(t)\\,e^{j2\\pi f t} = \\big(s(t)\\,e^{-j2\\pi f t}\\big)^*',
          tex: 'E = \\int_{-\\infty}^{+\\infty} S(f)\\underbrace{\\left(\\int_{-\\infty}^{+\\infty} s(t)\\,e^{-j2\\pi f t}\\dd t\\right)^{\\!*}_{\\;=\\,S^*(f)}}\\dd f = \\int_{-\\infty}^{+\\infty} |S(f)|^2\\dd f \\quad \\blacksquare',
          takeaway: '💡 Il segreto del Passo 3 è l’identità $(e^{-j2\\pi f t})^* = e^{+j2\\pi f t}$: portando l’asterisco fuori appare la trasformata diretta $S(f)$ coniugata!',
          subtitle: 'Scambiando gli integrali e portando il coniugato fuori, l’integrale in dt diventa S*(f) e otteniamo ∫ |S(f)|² df.',
          speak: 'Passi tre e quattro. Scambiamo l’ordine di integrazione portando S di f fuori dall’integrale in de t. Dentro resta s asterisco di t per e alla più j due pi greco f t. Ora notiamo un fatto elementare dei numeri complessi: e alla più j due pi greco f t è il complesso coniugato di e alla meno j due pi greco f t. Possiamo quindi portare il segno di coniugazione fuori dall’integrale interno. Ciò che rimane dentro parentesi è esattamente la trasformata diretta S di f. Con l’asterisco fuori diventa S asterisco di f, e integrando S di f per S asterisco di f otteniamo l’integrale del modulo di S di f al quadrato. Teorema dimostrato.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 3: RIGORE (NOTA 9), PARSEVAL GENERALIZZATO & BANDA dB (3 SLIDE)
       ====================================================================== */
    {
      id: 'parseval-rigore-gen',
      shortTitle: 'Parseval Gen. & dB',
      topic: 'Rigore, Isometria & Banda dB',
      title: 'Nota 9 di Garbo, Parseval Generalizzato e calcolo banda in dB',
      beats: [
        {
          eyebrow: 'DETTAGLIO DA 30 E LODE · NOTA 9 DI GARBO',
          headline: 'Lo scambio degli integrali è formale: come si rende 100% rigoroso?',
          theme: 'violet',
          tex: 's \\in \\Lone \\cap \\Ltwo \\;\\xrightarrow{\\;\\phi(t)=e^{-t^2}\\text{ + II Th. Lebesgue}\\;}\\; \\|s\\|^2 = \\|S\\|^2 \\;\\xrightarrow{\\text{estensione}}\\; \\forall\\,s \\in \\Ltwo',
          takeaway: '💡 In Garbo §4.2 (e Nota 9, p. 99) si giustifica lo scambio usando la gaussiana smorzante $e^{-t^2}$ e il II Teorema di Lebesgue, poi si estende per continuità a tutto $\\Ltwo$.',
          subtitle: 'Citate la Nota 9 di Garbo all’orale se il professore chiede se lo scambio di integrali nel Passo 3 sia sempre lecito.',
          speak: 'Un dettaglio prezioso per prendere trenta e lode all’orale. Lo scambio tra i due integrali nel Passo tre è formale, perché richiede che le funzioni siano sommabili. Nella Nota nove a pagina novantanove e nel paragrafo quattro punto due, il professor Garbo dimostra il risultato in modo completamente rigoroso prima per i segnali che stanno sia in L uno sia in L due, introducendo una funzione ausiliaria gaussiana smorzante e applicando il Secondo Teorema di Lebesgue, e poi lo estende a tutto L due per continuità.'
        },
        {
          eyebrow: 'PARSEVAL GENERALIZZATO · ISOMETRIA IN L²',
          headline: 'La Trasformata di Fourier conserva anche il prodotto scalare tra due segnali',
          theme: 'cyan',
          tex: '\\inner{s_1}{s_2} = \\int_{-\\infty}^{+\\infty} s_1(t)\\,s_2^*(t)\\dd t = \\int_{-\\infty}^{+\\infty} S_1(f)\\,S_2^*(f)\\dd f = \\inner{S_1}{S_2}',
          takeaway: '💡 Ripetendo gli stessi 4 passi con $s_1(t)$ e $s_2^*(t)$ si dimostra che segnali ortogonali nel tempo hanno spettri ortogonali in frequenza!',
          subtitle: 'Parseval generalizzato: ⟨s₁, s₂⟩ = ⟨S₁, S₂⟩. La Trasformata conserva sia lunghezze (energie) sia angoli.',
          speak: 'Se nella dimostrazione di Parseval, invece di prendere lo stesso segnale due volte, prendi due segnali diversi s uno di t ed s due coniugato di t, gli stessi identici quattro passaggi dimostrano il Teorema di Parseval Generalizzato: il prodotto scalare nel tempo tra s uno ed s due è uguale al prodotto scalare in frequenza tra S uno ed S due. In geometria si dice che la Trasformata di Fourier è un’isometria: conserva sia le energie, cioè le lunghezze, sia l’ortogonalità tra i segnali.'
        },
        {
          eyebrow: 'APPLICAZIONE D’ESAME · ENERGIA IN BANDA & SOGLIA dB',
          headline: 'Quanta energia si perde tagliando uno spettro alla banda $[-f_m, +f_m]$?',
          theme: 'amber',
          tex: '\\varepsilon(f_m) = \\frac{E - E(f_m)}{E} = \\frac{\\int_{|f| > f_m} |S(f)|^2\\dd f}{\\int_{-\\infty}^{+\\infty} |S(f)|^2\\dd f}, \\qquad \\varepsilon_{\\text{dB}} = 10\\log_{10}\\varepsilon(f_m)',
          takeaway: '💡 Errore $\\le -20\\text{ dB}$ significa $\\varepsilon \\le 10^{-2}$ ($1\\%$); errore $\\le -30\\text{ dB}$ significa $\\varepsilon \\le 10^{-3}$ ($0.1\\%$). Frequenza di Nyquist: $f_c = 2f_m$.',
          subtitle: 'Con la densità spettrale W(f) = |S(f)|² calcoliamo l’errore relativo fuori banda e la frequenza minima di campionamento.',
          speak: 'Vediamo subito come Parseval entra negli esercizi scritti più frequenti, come quelli di Comitini e Mangione. Quando filtriamo un segnale tenendo solo le frequenze tra meno f con m e più f con m, l’energia che perdiamo è l’area rossa delle code esterne di modulo di S di f al quadrato, come vedi nel grafico sopra. L’errore relativo epsilon è il rapporto tra energia persa ed energia totale. Imporre un errore minore o uguale a meno venti decibel significa chiedere che l’errore relativo non superi un centesimo; meno trenta decibel significa un millesimo.',
          buildSvg: svgBandEnergy
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 4: TEOREMA 11 (PARTE A) — DERIVAZIONE NEL TEMPO (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema11-tempo',
      shortTitle: 'Th. 11 · Tempo',
      topic: 'Teorema 11 · Derivata nel Tempo',
      title: 'Derivazione nel tempo: F[s⁽ⁿ⁾(t)] = (j2πf)ⁿ S(f)',
      beats: [
        {
          eyebrow: 'TEOREMA 11 · PARTE A (ENUNCIATO & IPOTESI COMPLETE)',
          headline: 'Derivare $n$ volte nel tempo moltiplica lo spettro per $(j2\\pi f)^n$',
          theme: 'cyan',
          tex: 's^{(n-1)}(t)\\text{ continua, } s^{(n)}(t) \\in \\Ltwo \\;\\Longrightarrow\\; \\F\\!\\left[\\frac{\\dd^n s(t)}{\\dd t^n}\\right] = (j2\\pi f)^n\\,S(f)',
          takeaway: '💡 Chiesto all’orale del 12/11/2021 e usato in 4 esercizi d’orale: ricorda l’ipotesi completa di continuità della derivata $(n-1)$-esima!',
          subtitle: 'Enunciato Parte A: se la derivata (n−1)-esima è continua e s⁽ⁿ⁾ ∈ L², allora F[s⁽ⁿ⁾(t)] = (j2πf)ⁿ S(f).',
          speak: 'Passiamo ora al Teorema undici, la derivazione della Trasformata di Fourier, chiesto come domanda teorica il dodici novembre duemilaventuno e usato in tantissimi esercizi. Cominciamo dalla Parte A, la derivazione nel dominio del tempo. Se il segnale s di t ha derivata di ordine n meno uno continua ed è derivabile n volte quasi ovunque con derivata n-esima in L due, allora la trasformata della derivata n-esima è uguale a j due pi greco f elevato alla n moltiplicato per S grande di f.'
        },
        {
          eyebrow: 'TEOREMA 11 · DIMOSTRAZIONE PARTE A (1° ORDINE)',
          headline: 'Partiamo dall’antitrasformata (esponente $+$) e deriviamo rispetto a $t$',
          theme: 'violet',
          prevTex: 's(t) = \\F^{-1}[S(f)] = \\int_{-\\infty}^{+\\infty} S(f)\\,e^{+j2\\pi f t}\\dd f',
          tex: '\\frac{\\dd s(t)}{\\dd t} = \\int_{-\\infty}^{+\\infty} \\Big[(j2\\pi f)\\,S(f)\\Big]\\,e^{+j2\\pi f t}\\dd f \\;\\Longleftrightarrow\\; \\F\\!\\left[\\frac{\\dd s(t)}{\\dd t}\\right] = (j2\\pi f)\\,S(f)',
          takeaway: '💡 Dentro l’integrale di antitrasformazione, la variabile $t$ compare <strong>solo nell’esponenziale $e^{+j2\\pi f t}$</strong>: la sua derivata fa scendere esattamente $+j2\\pi f$.',
          subtitle: 'Derivando l’antitrasformata rispetto a t, dall’esponenziale exp(+j2πft) scende il fattore +j2πf.',
          speak: 'La dimostrazione è molto pulita. Partiamo dall’antitrasformata: s di t è l’integrale su f di S di f per e alla più j due pi greco f t in de f. Osserva dove si trova la variabile t a destra: solo dentro l’esponenziale. Derivando entrambi i membri rispetto a t sotto il segno di integrale, S di f si comporta come una costante rispetto a t, mentre la derivata di e alla più j due pi greco f t fa scendere il fattore più j due pi greco f. Leggendo il risultato al contrario, vediamo che s primo di t è l’antitrasformata di j due pi greco f per S di f.'
        },
        {
          eyebrow: 'TEOREMA 11 · GENERALIZZAZIONE ALL’ORDINE n (+ REFUSO GARBO)',
          headline: 'Derivando $n$ volte rispetto a $t$ scendono $n$ fattori $(j2\\pi f)$',
          theme: 'emerald',
          tex: '\\frac{\\dd^n s(t)}{\\dd t^n} = \\int_{-\\infty}^{+\\infty} (j2\\pi f)^n\\,S(f)\\,e^{j2\\pi f t}\\dd f \\;\\Longleftrightarrow\\; \\F\\!\\left[\\frac{\\dd^n s(t)}{\\dd t^n}\\right] = (j2\\pi f)^n\\,S(f)',
          takeaway: '💡 Occhio al refuso di stampa in Garbo §4.5 p. 60 (eq. 4.5.20): lì manca la $t$ all’esponente ($e^{j2\\pi f}$ invece di $e^{j2\\pi f t}$). Scriviamola sempre completa!',
          subtitle: 'Iterando la derivazione n volte, ciascun passo aggiunge un fattore (+j2πf), ottenendo (j2πf)ⁿ S(f).',
          speak: 'Ripetendo questa derivazione rispetto a t esattamente n volte, a ogni derivata scende un nuovo fattore j due pi greco f dall’esponenziale e alla j due pi greco f t. Otteniamo così la formula generale: la trasformata della derivata n-esima nel tempo è j due pi greco f alla n per S di f. Nota una piccola svista tipografica sul libro di Garbo a pagina sessanta, dove manca la t all’esponente: ovviamente l’esponenziale completo è sempre e alla j due pi greco f t.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 5: TEOREMA 11 (PARTE B) — DERIVAZIONE IN FREQUENZA (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema11-frequenza',
      shortTitle: 'Th. 11 · Frequenza',
      topic: 'Teorema 11 · Derivata in Frequenza',
      title: 'Derivazione in frequenza e il segno − rispetto al tempo',
      beats: [
        {
          eyebrow: 'TEOREMA 11 · PARTE B (DIMOSTRAZIONE IN FREQUENZA)',
          headline: 'Partiamo dalla trasformata diretta (esponente $-$) e deriviamo $n$ volte rispetto a $f$',
          theme: 'coral',
          prevTex: 'S(f) = \\F[s(t)] = \\int_{-\\infty}^{+\\infty} s(t)\\,e^{-j2\\pi f t}\\dd t',
          tex: '\\frac{\\dd^n S(f)}{\\dd f^n} = \\int_{-\\infty}^{+\\infty} \\Big[(-j2\\pi t)^n\\,s(t)\\Big]\\,e^{-j2\\pi f t}\\dd t = \\F\\!\\left[(-j2\\pi t)^n\\,s(t)\\right] \\quad \\blacksquare',
          takeaway: '💡 Questa volta partiamo dalla <strong>trasformata diretta</strong> che ha $e^{-j2\\pi f t}$: derivando rispetto a $f$ scende <strong>$-j2\\pi t$</strong> (col segno <strong>meno</strong>!).',
          subtitle: 'Derivando n volte la trasformata diretta S(f) rispetto a f, dall’esponenziale exp(−j2πft) scende (−j2πt)ⁿ.',
          speak: 'Passiamo alla Parte B del Teorema undici: la derivazione nel dominio della frequenza. Stavolta partiamo dalla trasformata diretta, S di f uguale all’integrale su t di s di t per e alla meno j due pi greco f t in de t. Qui la variabile f si trova solo nell’esponenziale, che però ha il segno meno davanti. Derivando n volte rispetto a f sotto il segno di integrale, a ogni passaggio scende il fattore meno j due pi greco t. Concludiamo che la derivata n-esima di S di f è esattamente la trasformata di meno j due pi greco t alla n moltiplicato per s di t.'
        },
        {
          eyebrow: 'CONFRONTO VISIVO · MAI PIÙ CONFONDERE I SEGNI',
          headline: 'Tempo usa l’antitrasformata ($+$); Frequenza usa la trasformata diretta ($-$)',
          theme: 'amber',
          tex: '\\frac{\\dd^n s(t)}{\\dd t^n} \\;\\longleftrightarrow\\; (+j2\\pi f)^n\\,S(f) \\qquad\\text{vs}\\qquad (-j2\\pi t)^n\\,s(t) \\;\\longleftrightarrow\\; \\frac{\\dd^n S(f)}{\\dd f^n}',
          takeaway: '💡 Se hai un dubbio sul segno all’esame, scrivi l’esponenziale di partenza: $e^{+j2\\pi f t}$ dà $+j2\\pi f$, mentre $e^{-j2\\pi f t}$ dà $-j2\\pi t$. Zero memoria meccanica!',
          subtitle: 'Schema anti-errore sui segni: +j2πf viene da exp(+j2πft), mentre −j2πt viene da exp(−j2πft).',
          speak: 'Fermiamoci un istante su questo confronto, perché scambiare il segno tra le due formule è l’errore più comune agli esami. Guarda lo schema qui sopra: non devi memorizzare i segni a caso. Quando derivi nel tempo, parti dall’antitrasformata che ha esponente positivo, quindi ottieni più j due pi greco f. Quando derivi in frequenza, parti dalla trasformata diretta che ha esponente negativo, quindi ottieni meno j due pi greco t.',
          buildSvg: svgSignContrast
        },
        {
          eyebrow: 'FORMA OPERATIVA PER GLI ESERCIZI SCRITTI E ORALI',
          headline: 'Come trasformare $t^n s(t)$ in un solo passaggio (usato all’orale 09/07/2021!)',
          theme: 'emerald',
          prevTex: '\\frac{1}{-j2\\pi} = +\\frac{j}{2\\pi} \\qquad \\Big(\\text{perché } \\frac{1}{-j} = \\frac{j}{-j^2} = +j\\Big)',
          tex: '\\F\\!\\left[t^n\\,s(t)\\right] = \\left(\\frac{j}{2\\pi}\\right)^n \\frac{\\dd^n S(f)}{\\dd f^n}',
          takeaway: '💡 Esempio lampo (Es. 5 di questo modulo!): per trasformare la rampa $\\frac{t}{T}\\Pi(t/T)$ basta derivare $T\\sinc(fT)$ rispetto a $f$ e moltiplicare per $\\frac{j}{2\\pi T}$!',
          subtitle: 'Dividendo per (−j2π)ⁿ e ricordando che 1/(−j) = +j, ricaviamo la comodissima formula F[tⁿ s(t)] = (j/(2π))ⁿ S⁽ⁿ⁾(f).',
          speak: 'Negli esercizi reali spesso trovi un segnale moltiplicato per t o per t al quadrato, come la rampa troncata chiesta all’orale del nove luglio duemilaventuno. Per isolare la trasformata di t alla n per s di t, dividiamo entrambi i membri per meno j due pi greco alla n. Poiché uno diviso meno j vale più j, otteniamo la forma operativa più comoda di tutte: la trasformata di t alla n per s di t è uguale a j su due pi greco elevato alla n, per la derivata n-esima dello spettro S di f.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 6: TEOREMA 12 — SETUP IN L² E TRONCATE s_T, S_B (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema12-setup',
      shortTitle: 'Th. 12 · Troncate L²',
      topic: 'Teorema 12 · Trasformata in L²',
      title: 'Perché servono le troncate s_T(t) e S_B(f) e Passo 1 della prova',
      beats: [
        {
          eyebrow: 'TEOREMA 12 · PERCHÉ SERVONO LE TRONCATE IN L²',
          headline: 'Un segnale in $\\Ltwo$ può non stare in $\\Lone$: lo ritagliamo su $[-T/2, T/2]$',
          theme: 'cyan',
          tex: 's_T(t) = s(t)\\,\\Pi\\!\\left(\\frac{t}{T}\\right) \\in \\Lone \\cap \\Ltwo, \\qquad S_B(f) = S(f)\\,\\Pi\\!\\left(\\frac{f}{B}\\right) \\in \\Lone \\cap \\Ltwo',
          takeaway: '💡 Per la Disuguaglianza di Schwarz (Teorema 2!), ogni segnale di $\\Ltwo$ con supporto limitato è automaticamente <strong>anche in $\\Lone$</strong>!',
          subtitle: 'Le versioni troncate s_T(t) ed S_B(f) stanno sia in L¹ sia in L², quindi i loro integrali classici esistono sempre.',
          speak: 'Arriviamo al Teorema dodici, che corona tutto il Capitolo quattro: la Trasformata di Fourier nello spazio L due di R. Ricordi il problema emerso nel Modulo quattro A? Segnali fondamentali come la funzione sinc oppure uno su uno più j t hanno energia finita, quindi stanno in L due, ma non stanno in L uno, perciò il loro integrale classico di Fourier non converge assolutamente. Come risolviamo? Tagliamo il segnale su una finestra larga T ottenendo s con pedice T di t. Grazie alla disuguaglianza di Schwarz del Teorema due, un segnale in L due su intervallo finito sta automaticamente anche in L uno.'
        },
        {
          eyebrow: 'TEOREMA 12 · DEFINIZIONE IN L² & ENUNCIATO',
          headline: 'Definiamo $S(f)$ e $\\tilde{s}(t)$ come limiti in media quadratica in $\\Ltwo$',
          theme: 'violet',
          tex: 'S(f) = \\lim_{T\\to\\infty}\\int_{-\\infty}^{+\\infty} s_T(t)\\,e^{-j2\\pi ft}\\dd t, \\quad \\tilde{s}(t) = \\lim_{B\\to\\infty}\\int_{-\\infty}^{+\\infty} S_B(f)\\,e^{j2\\pi ft}\\dd f \\;\\Longrightarrow\\; \\tilde{s}(t) \\stackrel{\\text{q.o.}}{=} s(t)',
          takeaway: '💡 Per Parseval $\\|S_{T\\prime} - S_T\\| = \\|s_{T\\prime} - s_T\\| \\to 0$, quindi $\\{S_T\\}$ è di Cauchy e converge in $\\Ltwo$ (completezza!). Usiamo <strong>coerentemente $B$</strong> per la banda!',
          subtitle: 'S(f) è il limite in L² di S_T(f), mentre s̃(t) è il limite in L² delle antitrasformate di S_B(f). Tesi: s̃(t) = s(t) quasi ovunque.',
          speak: 'Possiamo quindi calcolare senza problemi la trasformata classica S con pedice T di f di ogni segnale troncato. Per Parseval, la distanza tra due trasformate troncate è uguale alla distanza tra i segnali nel tempo, che tende a zero; dunque la famiglia è di Cauchy e, poiché L due è completo, converge a un unico spettro S di f in L due. Allo stesso modo, troncando lo spettro sulla banda B otteniamo S con pedice B di f e definiamo l’antitrasformata s tilde di t come limite per B che tende a infinito. La tesi del Teorema dodici è che s tilde di t coincide con s di t quasi ovunque.'
        },
        {
          eyebrow: 'TEOREMA 12 · PASSO 1 (ENERGIA DELLA DIFFERENZA)',
          headline: 'Per provare $\\tilde{s}(t) \\stackrel{\\text{q.o.}}{=} s(t)$, mostriamo che $\\|\\tilde{s}(t) - s(t)\\|^2 = 0$',
          theme: 'amber',
          tex: '\\|\\tilde{s}(t) - s(t)\\|^2 = \\int_{-\\infty}^{+\\infty}|s(t)|^2\\dd t + \\int_{-\\infty}^{+\\infty}|\\tilde{s}(t)|^2\\dd t - \\int_{-\\infty}^{+\\infty} s(t)\\,\\tilde{s}^*(t)\\dd t - \\int_{-\\infty}^{+\\infty} s^*(t)\\,\\tilde{s}(t)\\dd t \\quad (1)',
          takeaway: '💡 Sviluppiamo $|\\tilde{s} - s|^2 = (\\tilde{s} - s)(\\tilde{s}^* - s^*)$ in <strong>4 integrali</strong>: se mostriamo che ciascuno vale $\\int|S(f)|^2\\dd f$, la somma farà $E + E - E - E = 0$!',
          subtitle: 'Passo 1: espandiamo la norma al quadrato dell’errore ||s̃ − s||² in quattro integrali (equazione 1).',
          speak: 'Iniziamo i sei passi della dimostrazione. Passo uno: per dimostrare che s tilde di t e s di t sono uguali quasi ovunque, calcoliamo l’energia della loro differenza, cioè la norma al quadrato di s tilde meno s. Sviluppando il prodotto tra s tilde meno s e il suo coniugato, otteniamo quattro integrali, che chiamiamo equazione uno: l’energia di s, più l’energia di s tilde, meno il prodotto misto s per s tilde coniugato, meno il suo coniugato s asterisco per s tilde. L’idea ora è semplicissima: faremo vedere che tutti e quattro gli integrali valgono la stessa quantità.'
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 7: TEOREMA 12 — PASSI 2–6 FINO A ||s̃ - s||² = 0 (3 SLIDE)
       ====================================================================== */
    {
      id: 'teorema12-prova',
      shortTitle: 'Th. 12 · Prova q.o.',
      topic: 'Teorema 12 · Dimostrazione',
      title: 'Parseval, Fubini rigoroso sulle troncate e chiusura E+E−E−E = 0',
      beats: [
        {
          eyebrow: 'TEOREMA 12 · PASSO 2 (PARSEVAL SUI PRIMI DUE TERMINI)',
          headline: 'Sia $s(t)$ sia $\\tilde{s}(t)$ hanno la stessa energia dello spettro $S(f)$',
          theme: 'cyan',
          tex: '\\int_{-\\infty}^{+\\infty}|s(t)|^2\\dd t = \\int_{-\\infty}^{+\\infty}|\\tilde{s}(t)|^2\\dd t = \\int_{-\\infty}^{+\\infty}|S(f)|^2\\dd f',
          takeaway: '💡 I primi due integrali della $(1)$ sono già risolti in una riga grazie al Teorema di Parseval (Th. 10)!',
          subtitle: 'Passo 2: per Parseval, sia ∫|s(t)|² dt sia ∫|s̃(t)|² dt coincidono con ∫|S(f)|² df.',
          speak: 'Passo due: occupiamoci subito dei primi due integrali dell’equazione uno. Per il Teorema di Parseval, l’energia di s di t è uguale all’integrale di modulo di S di f al quadrato. Ma lo stesso vale anche per l’antitrasformata s tilde di t, anch’essa legata allo spettro S di f per isometria in L due. Quindi i primi due termini della formula valgono entrambi l’energia dello spettro.'
        },
        {
          eyebrow: 'TEOREMA 12 · PASSI 3 E 4 (FUBINI RIGOROSO SUL TERMINE MISTO)',
          headline: 'Sostituiamo $s_T$ e $S_B \\in \\Lone$, scambiamo con Fubini e riconosciamo $S_T(f)$',
          theme: 'violet',
          prevTex: '\\int s(t)\\,\\tilde{s}^*(t)\\dd t = \\lim_{T,B\\to\\infty} \\int_{-\\infty}^{+\\infty} s_T(t)\\left[\\int_{-\\infty}^{+\\infty} S_B^*(f)\\,e^{-j2\\pi ft}\\dd f\\right]\\dd t',
          tex: '= \\lim_{\\substack{T\\to\\infty \\\\ B\\to\\infty}} \\int_{-\\infty}^{+\\infty} S_B^*(f)\\underbrace{\\left[\\int_{-\\infty}^{+\\infty} s_T(t)\\,e^{-j2\\pi ft}\\dd t\\right]}_{=\\,S_T(f)}\\dd f = \\int_{-\\infty}^{+\\infty} |S(f)|^2\\dd f \\quad (2)',
          takeaway: '💡 Qui vedi la genialità delle troncate: poiché $s_T, S_B \\in \\Lone$, lo scambio degli integrali è <strong>100% rigoroso per il Teorema di Fubini</strong>!',
          subtitle: 'Passi 3–4: portando i limiti fuori e applicando Fubini sulle troncate in L¹, il termine misto vale ∫|S(f)|² df (eq. 2).',
          speak: 'Passi tre e quattro, il vero cuore rigoroso del Teorema dodici. Prendiamo il primo integrale misto, s di t per s tilde coniugato di t. Sostituiamo s di t con il limite delle troncate s con pedice T, ed s tilde coniugato con il limite dell’integrale di S con pedice B coniugato per e alla meno j due pi greco f t. Poiché il prodotto scalare è continuo in L due, portiamo i due limiti fuori. Adesso dentro abbiamo funzioni troncate che stanno entrambe in L uno, quindi lo scambio degli integrali è rigorosamente garantito dal Teorema di Fubini. L’integrale interno in de t diventa esattamente S con pedice T di f, e passando al limite otteniamo ancora l’integrale di modulo di S di f al quadrato, che chiamiamo equazione due.'
        },
        {
          eyebrow: 'TEOREMA 12 · PASSI 5 E 6 (CHIUSURA DELLA DIMOSTRAZIONE)',
          headline: 'Il secondo misto è il coniugato del primo: $E + E - E - E = 0 \\implies \\tilde{s} \\stackrel{\\text{q.o.}}{=} s$',
          theme: 'emerald',
          prevTex: '\\int_{-\\infty}^{+\\infty} s^*(t)\\,\\tilde{s}(t)\\dd t = \\left[\\int_{-\\infty}^{+\\infty} s(t)\\,\\tilde{s}^*(t)\\dd t\\right]^* = \\int_{-\\infty}^{+\\infty}|S(f)|^2\\dd f \\quad (3)',
          tex: '\\|\\tilde{s}(t) - s(t)\\|^2 = E + E - E - E = 0 \\;\\Longrightarrow\\; \\tilde{s}(t) \\stackrel{\\text{q.o.}}{=} s(t) \\quad \\blacksquare',
          takeaway: '💡 L’integrale di $|\\tilde{s}(t) - s(t)|^2 \\ge 0$ vale $0$ se e solo se la differenza è nulla quasi ovunque! La Trasformata è <strong>biunivoca</strong> in $\\Ltwo$!',
          subtitle: 'Passi 5–6: tutti e quattro i termini valgono E = ∫|S(f)|² df, perciò ||s̃ − s||² = 0 e dunque s̃(t) = s(t) quasi ovunque.',
          speak: 'Passi cinque e sei per chiudere alla perfezione. Il secondo termine misto, s asterisco di t per s tilde di t, è semplicemente il complesso coniugato del primo; ma il primo è un numero reale positivo, quindi resta identico e vale anch’esso E. Sostituendo tutto nell’equazione uno otteniamo E più E meno E meno E, cioè esattamente zero. Poiché l’integrale del quadrato di un modulo vale zero se e solo se la funzione è nulla quasi ovunque, concludiamo che s tilde di t è uguale a s di t quasi ovunque. Come vedi nel grafico sopra, aumentando la banda B l’energia dell’errore si annulla completamente.',
          buildSvg: svgL2Convergence
        }
      ]
    },

    /* ======================================================================
       CAPITOLO 8: RIEPILOGO ORALE IN 30 SECONDI & ESERCIZI (3 SLIDE)
       ====================================================================== */
    {
      id: 'riepilogo-mod4b',
      shortTitle: 'Riepilogo Orale',
      topic: 'Schema Orale in 30 Secondi',
      title: 'Scaletta completa per l’orale dei Teoremi 10, 11 e 12',
      beats: [
        {
          eyebrow: 'SCHEMA ORALE IN 30 SECONDI · TEOREMI 10 E 11',
          headline: 'Le mosse esatte per non esitare mai su Parseval e Derivazione',
          theme: 'cyan',
          tex: '\\text{Th. 10: } s \\to \\F^{-1}[S] \\;\\Rightarrow\\; \\|s\\|^2=\\|S\\|^2 \\qquad|\\qquad \\text{Th. 11: } \\frac{\\dd^n}{\\dd t^n}\\leftrightarrow (+j2\\pi f)^n,\\; (-j2\\pi t)^n\\leftrightarrow \\frac{\\dd^n}{\\dd f^n}',
          takeaway: '💡 Parseval: sostituisci SOLO $s(t)$ con l’antitrasformata e porta fuori il coniugato. Derivazione: antitrasformata ($+$) nel tempo, trasformata diretta ($-$) in frequenza.',
          subtitle: 'Ricorda: nel Th. 10 sostituisci solo s(t) con F⁻¹; nel Th. 11 il segno + viene dal tempo e il segno − dalla frequenza.',
          speak: 'Chiudiamo il Modulo quattro B con la scaletta orale in trenta secondi. Per il Teorema dieci, Parseval, scrivi s per s coniugato, sostituisci solo s di t con la sua antitrasformata, scambi gli integrali portando fuori il coniugato e riconosci S asterisco di f; come bonus da trenta e lode aggiungi la Nota nove di Garbo e Parseval generalizzato. Per il Teorema undici, derivi l’antitrasformata nel tempo ottenendo più j due pi greco f alla n, e derivi la trasformata diretta in frequenza ottenendo meno j due pi greco t alla n.'
        },
        {
          eyebrow: 'SCHEMA ORALE IN 30 SECONDI · TEOREMA 12',
          headline: 'I 6 passi di $\\|\\tilde{s} - s\\|^2 = 0 \\implies \\tilde{s} \\stackrel{\\text{q.o.}}{=} s$ in un colpo d’occhio',
          theme: 'violet',
          tex: 's_T, S_B \\in \\Lone\\cap\\Ltwo \\;\\to\\; \\|\\tilde{s}-s\\|^2 \\text{ (eq. 1)} \\;\\to\\; \\text{Parseval} \\;\\to\\; \\text{Fubini su } s_T, S_B \\text{ (eq. 2)} \\;\\to\\; E+E-E-E=0',
          takeaway: '💡 Ricorda sempre la freccia logica giusta: PRIMA dimostri $\\|\\tilde{s} - s\\|^2 = 0$, POI ne deduci $\\tilde{s}(t) \\stackrel{\\text{q.o.}}{=} s(t)$!',
          subtitle: 'Th. 12: troncate in L¹∩L² → espansione ||s̃−s||² → Parseval sui primi 2 → Fubini sul misto → 0 ⇒ s̃ = s q.o.',
          speak: 'Per il Teorema dodici, ricordi in un attimo la catena logica: definisci S ed s tilde come limiti in L due usando le troncate s con pedice T ed S con pedice B che stanno in L uno; espandi la norma al quadrato di s tilde meno s in quattro integrali; sui primi due applichi Parseval; sul primo misto usi la continuità del prodotto scalare e Fubini sulle troncate riconoscendo S con pedice T; il secondo misto è il coniugato del primo; ottieni E più E meno E meno E uguale a zero, da cui s tilde coincide con s quasi ovunque.'
        },
        {
          eyebrow: 'PRONTO PER L’ESAME · LAB PARSEVAL & 6 ESERCIZI UFFICIALI',
          headline: 'Verifica dal vivo le bande in dB, risolvi i 6 esercizi e spunta Th. 10, 11 e 12',
          theme: 'emerald',
          tex: '\\text{12 / 30 Teoremi d’Esame Coperti! } \\quad \\text{Prossimo: Modulo 4C (Wiener-Khinchine, Th. 17 } \\bigstar\\text{ 5}\\times\\text{)}',
          takeaway: '💡 Scorri qui sotto per il <strong>Lab Parseval &amp; Banda dB Live</strong>, i <strong>6 esercizi ufficiali</strong> (Garbo, Mangione, Comitini, Orale 09/07/2021) e la checklist!',
          subtitle: 'Sperimenta nel Lab Parseval/dB, svolgi i 6 esercizi ufficiali d’esame e spunta i Teoremi 10, 11 e 12 nella checklist.',
          speak: 'Ottimo lavoro: con questi tre teoremi sei già arrivato a dodici teoremi su trenta del programma d’esame. Adesso scorri qui sotto, prova il laboratorio interattivo di Parseval per vedere dal vivo i tagli a meno venti e meno trenta decibel, svolgi con calma i sei esercizi tratti dagli appelli ufficiali e spunta i Teoremi dieci, undici e dodici nella checklist. Ci vediamo nel Modulo quattro C con il Teorema di Wiener-Khinchine.'
        }
      ]
    }
  ];

  /* ========================================================================
     4 GRAFICI VETTORIALI SVG WIDE (760x185) SINCRONIZZATI CON GSAP
     ======================================================================== */

  function svgParsevalBalance(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Sinistra: |s(t)|² = e^(-2t) u(t)
    const lAx = S.addAxes(root, 24, 24, 326, 152, 86, 134, 't', '|s(t)|²');
    const lTx = (t) => 86 + (t / 3.0) * 218;
    const lTy = (y) => 134 - y * 88;
    const tCurveD = S.curvePath((t) => Math.exp(-2 * t), 0, 3.0, 100, lTx, lTy);
    const tAreaD = `M ${lTx(0)} 134 L ${lTx(0)} ${lTy(1)} ${tCurveD.replace(/^M/, 'L')} L ${lTx(3.0)} 134 Z`;
    const tArea = S.el('path', { d: tAreaD, fill: C.cyanSoft, stroke: 'none' }, root);
    const tCurve = S.el('path', { d: tCurveD, fill: 'none', stroke: C.cyan, 'stroke-width': 2.8, filter: 'url(#vlGlow)' }, root);
    const lLbl = S.addText(root, 180, 170, 'Area Tempo: ∫ |s(t)|² dt = E', { fill: C.cyan, size: 11.5, mono: true });

    // Badge centrale "="
    const eqG = S.el('g', {}, root);
    S.el('circle', { cx: 380, cy: 90, r: 22, fill: '#0f172a', stroke: C.amber, 'stroke-width': 2.6 }, eqG);
    S.addText(eqG, 380, 97, '=', { fill: C.amber, size: 24, weight: 800 });
    S.addText(eqG, 380, 128, 'PARSEVAL', { fill: C.amber, size: 9.5, mono: true, weight: 700 });

    // Destra: |S(f)|² = 1 / (1 + 4π²f²)
    const rAx = S.addAxes(root, 434, 24, 736, 152, 585, 134, 'f', '|S(f)|²');
    const rTx = (f) => 585 + (f / 1.4) * 134;
    const rTy = (y) => 134 - y * 88;
    const fFn = (f) => 1 / (1 + 4 * Math.PI * Math.PI * f * f);
    const fCurveD = S.curvePath(fFn, -1.4, 1.4, 140, rTx, rTy);
    const fAreaD = `M ${rTx(-1.4)} 134 ${fCurveD.replace(/^M/, 'L')} L ${rTx(1.4)} 134 Z`;
    const fArea = S.el('path', { d: fAreaD, fill: C.emeraldSoft, stroke: 'none' }, root);
    const fCurve = S.el('path', { d: fCurveD, fill: 'none', stroke: C.emerald, 'stroke-width': 2.8, filter: 'url(#vlGlow)' }, root);
    const rLbl = S.addText(root, 585, 170, 'Area Freq.: ∫ |S(f)|² df = E', { fill: C.emerald, size: 11.5, mono: true });

    S.animReveal(tl, [lAx.g, rAx.g], 0.05, 0.45);
    S.animDraw(tl, tCurve, 1.1, dur * 0.14);
    S.animReveal(tl, [tArea, lLbl], dur * 0.28, 0.55);
    S.animPop(tl, eqG, dur * 0.44, 0.55);
    S.animDraw(tl, fCurve, 1.2, dur * 0.54);
    S.animReveal(tl, [fArea, rLbl], dur * 0.68, 0.55);
    return tl;
  }

  function svgBandEnergy(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const axes = S.addAxes(root, 44, 20, 716, 154, 380, 138, 'f', 'W(f) = |S(f)|²');
    const tx = (f) => 380 + (f / 3.2) * 300;
    const ty = (y) => 138 - y * 96;
    const wFn = (f) => Math.exp(-1.15 * Math.abs(f));

    // Area verde dentro [-1.4, 1.4]
    const inCurve = S.curvePath(wFn, -1.4, 1.4, 100, tx, ty);
    const inArea = S.el('path', {
      d: `M ${tx(-1.4)} 138 ${inCurve.replace(/^M/, 'L')} L ${tx(1.4)} 138 Z`,
      fill: C.emeraldSoft, stroke: 'none'
    }, root);

    // Code rosse fuori [-1.4, 1.4]
    const leftTail = S.curvePath(wFn, -3.2, -1.4, 60, tx, ty);
    const rightTail = S.curvePath(wFn, 1.4, 3.2, 60, tx, ty);
    const tailL = S.el('path', {
      d: `M ${tx(-3.2)} 138 ${leftTail.replace(/^M/, 'L')} L ${tx(-1.4)} 138 Z`,
      fill: C.coralSoft, stroke: 'none'
    }, root);
    const tailR = S.el('path', {
      d: `M ${tx(1.4)} 138 ${rightTail.replace(/^M/, 'L')} L ${tx(3.2)} 138 Z`,
      fill: C.coralSoft, stroke: 'none'
    }, root);

    const fullCurve = S.el('path', {
      d: S.curvePath(wFn, -3.2, 3.2, 180, tx, ty),
      fill: 'none', stroke: C.emerald, 'stroke-width': 2.8, filter: 'url(#vlGlow)'
    }, root);

    const cutL = S.el('line', { x1: tx(-1.4), y1: 30, x2: tx(-1.4), y2: 142, stroke: C.amber, 'stroke-width': 2.0, 'stroke-dasharray': '6 4' }, root);
    const cutR = S.el('line', { x1: tx(1.4), y1: 30, x2: tx(1.4), y2: 142, stroke: C.amber, 'stroke-width': 2.0, 'stroke-dasharray': '6 4' }, root);
    const lblFmL = S.addText(root, tx(-1.4), 156, '−f_m', { fill: C.amber, size: 11.5, mono: true });
    const lblFmR = S.addText(root, tx(1.4), 156, '+f_m', { fill: C.amber, size: 11.5, mono: true });
    const lblIn = S.addText(root, 380, 174, 'Verde: energia catturata E(f_m)   ·   Rosso: errore fuori banda (dB)', { fill: C.text, size: 11, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.4);
    S.animDraw(tl, fullCurve, 1.2, dur * 0.12);
    S.animDraw(tl, cutL, 0.6, dur * 0.28);
    S.animDraw(tl, cutR, 0.6, dur * 0.30);
    S.animReveal(tl, [lblFmL, lblFmR], dur * 0.36, 0.4);
    S.animReveal(tl, inArea, dur * 0.44, 0.55);
    S.animReveal(tl, [tailL, tailR, lblIn], dur * 0.60, 0.55);
    return tl;
  }

  function svgSignContrast(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    // Box Sinistro: Tempo -> Antitrasformata -> +j2πf
    const boxL = S.el('g', {}, root);
    S.el('rect', { x: 28, y: 20, width: 326, height: 146, rx: 14, fill: 'rgba(16,185,129,0.10)', stroke: C.emerald, 'stroke-width': 2.2 }, boxL);
    S.addText(boxL, 191, 46, 'DERIVATA NEL TEMPO  (d/dt)', { fill: C.emerald, size: 13, weight: 800 });
    S.addText(boxL, 191, 76, 'Parto dall’ANTITRASFORMATA', { fill: C.text, size: 12 });
    S.addText(boxL, 191, 104, 'esponente  +j2πft  →  scende  +(j2πf)', { fill: C.amber, size: 13, mono: true, weight: 700 });
    S.addText(boxL, 191, 138, 'F[ s⁽ⁿ⁾(t) ]  =  (+j2πf)ⁿ S(f)', { fill: C.emerald, size: 13.5, mono: true, weight: 800 });

    // Badge centrale VS
    const vsG = S.el('g', {}, root);
    S.el('circle', { cx: 380, cy: 93, r: 20, fill: '#0f172a', stroke: C.amber, 'stroke-width': 2.0 }, vsG);
    S.addText(vsG, 380, 98, 'VS', { fill: C.amber, size: 12, weight: 800 });

    // Box Destro: Frequenza -> Trasformata diretta -> -j2πt
    const boxR = S.el('g', {}, root);
    S.el('rect', { x: 406, y: 20, width: 326, height: 146, rx: 14, fill: 'rgba(251,113,133,0.10)', stroke: C.coral, 'stroke-width': 2.2 }, boxR);
    S.addText(boxR, 569, 46, 'DERIVATA IN FREQUENZA  (d/df)', { fill: C.coral, size: 13, weight: 800 });
    S.addText(boxR, 569, 76, 'Parto dalla TRASFORMATA DIRETTA', { fill: C.text, size: 12 });
    S.addText(boxR, 569, 104, 'esponente  −j2πft  →  scende  (−j2πt)', { fill: C.amber, size: 13, mono: true, weight: 700 });
    S.addText(boxR, 569, 138, 'F[ (−j2πt)ⁿ s(t) ]  =  S⁽ⁿ⁾(f)', { fill: C.coral, size: 13.5, mono: true, weight: 800 });

    S.animPop(tl, boxL, dur * 0.12, 0.55);
    S.animPop(tl, vsG, dur * 0.36, 0.45);
    S.animPop(tl, boxR, dur * 0.50, 0.55);
    return tl;
  }

  function svgL2Convergence(svg, gsap, dur, S) {
    const { root } = S.setupBoard(svg, 760, 185);
    const tl = gsap.timeline({ paused: true });
    const C = S.COL;

    const axes = S.addAxes(root, 44, 22, 716, 152, 380, 132, 't', 'ampiezza');
    const tx = (t) => 380 + (t / 2.2) * 290;
    const ty = (y) => 132 - y * 86;

    // Segnale target rettangolare s(t) = Π(t)
    const targetPath = `M ${tx(-2.2)} ${ty(0)} L ${tx(-0.5)} ${ty(0)} L ${tx(-0.5)} ${ty(1)} L ${tx(0.5)} ${ty(1)} L ${tx(0.5)} ${ty(0)} L ${tx(2.2)} ${ty(0)}`;
    const target = S.el('path', { d: targetPath, fill: 'none', stroke: C.muted, 'stroke-width': 2.2, 'stroke-dasharray': '6 4' }, root);

    // Approssimazione a banda bassa B1 (larga) e banda alta B2 (aderente -> errore -> 0)
    const approxFn = (B) => (t) => {
      let sum = 0;
      const steps = 40;
      const df = B / steps;
      for (let k = 0; k < steps; k++) {
        const f = (k + 0.5) * df;
        const sincf = Math.sin(Math.PI * f) / (Math.PI * f);
        sum += 2 * sincf * Math.cos(2 * Math.PI * f * t) * df;
      }
      return sum;
    };
    const lowB = S.el('path', {
      d: S.curvePath(approxFn(1.8), -2.2, 2.2, 200, tx, ty),
      fill: 'none', stroke: C.amber, 'stroke-width': 2.2
    }, root);
    const highB = S.el('path', {
      d: S.curvePath(approxFn(7.5), -2.2, 2.2, 260, tx, ty),
      fill: 'none', stroke: C.emerald, 'stroke-width': 2.8, filter: 'url(#vlGlow)'
    }, root);

    const lbl = S.addText(root, 380, 172, 'B → ∞  ⇒  || s̃_B(t) − s(t) ||² → 0   ⇒   s̃(t) = s(t) quasi ovunque', { fill: C.emerald, size: 11.5, mono: true });

    S.animReveal(tl, axes.g, 0.05, 0.4);
    S.animDraw(tl, target, 0.9, dur * 0.12);
    S.animDraw(tl, lowB, 1.1, dur * 0.28);
    tl.to(lowB, { opacity: 0.28, duration: 0.5 }, dur * 0.52);
    S.animDraw(tl, highB, 1.4, dur * 0.54);
    S.animReveal(tl, lbl, dur * 0.74, 0.45);
    return tl;
  }

  if (window.TDSVideoLesson && typeof window.TDSVideoLesson.mount === 'function') {
    window.TDSVideoLesson.mount(STEPS);
  }
})();
