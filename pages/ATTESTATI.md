# Manutenzione delle pagine attestati

Le sei schede estendono il portfolio statico esistente. Si modificano direttamente i file HTML e il foglio di stile condiviso: non servono un nuovo runtime, dipendenze di progetto o una fase di build.

## File e collegamenti

I percorsi della prima colonna sono relativi a `pages/`; tutti i PDF originali si trovano in `pages/attestati/`.

| Pagina HTML | Nome esatto del PDF originale |
| --- | --- |
| `attestato_CAME_E_Learning.html` | `CAME  E-LEARNING rev.01.pdf` |
| `attestato_PON_Laboratorio_di_Domotica.html` | `Attestato PON Laboratorio di domotica .pdf` |
| `attestato_Digitale_RFI.html` | `Attestato Digitale RFI PCTO.pdf` |
| `attestato_Digitale_Facciamo_Luce.html` | `Attestato Digitale Facciamo Luce PCTO.pdf` |
| `attestato_Sicurezza_Studenti_Lavoratori.html` | `Certificazione sicurezza studenti laviratori.pdf` |
| `attestato_Aeronautica_Militare_2_RTC.html` | `Attestato Aeronautica Militare-2° RTC.pdf` |

Conservare i nomi originali: CAME contiene **due spazi** dopo `CAME`, il PDF domotica contiene uno spazio prima di `.pdf` e il PDF sicurezza usa la grafia `laviratori`.

La sezione `index.html#certifications` contiene i sei collegamenti. Ogni scheda offre il ritorno alla stessa sezione e la navigazione precedente/successivo fra gli attestati. La copia dell’indice precedente all’intervento è `backups/prima-pagine-attestati/index.html`, dalla radice del sito.

## Stile e anteprime

Gli stili, prima in `pages/attestati.css`, sono ora interni a ciascuna scheda HTML. La grafica resta quella originale. Il confronto con il codice dell’indice conferma la continuità di sfondo navy `#0f172a`, superfici `#1e293b`, carattere Inter e contenitore massimo di 1100 px. Inter viene richiesto a Google Fonts; le schede prevedono `Segoe UI` e `sans-serif` come alternative.

Il titolo principale usa `clamp(2rem, 3.5vw, 3.125rem)`, i titoli di sezione 1,25 rem e i paragrafi 0,9375–1 rem. Le varianti sono selezionate tramite `data-theme` sul `body`: CAME usa l’azzurro di base; domotica, RFI, Facciamo Luce, sicurezza e Aeronautica hanno accenti distinti. Questi dettagli descrivono l’implementazione delle schede e non impongono nuove regole globali al portfolio.

Le anteprime WebP generate dai documenti sono in `pages/attestati/anteprime/`. Mostrano la prima pagina, salvo sicurezza, che mostra la seconda delle due pagine. Anche domotica ha due pagine nel PDF. L’immagine è un’anteprima: il documento integrale resta accessibile dai collegamenti.

## Visualizzatore esistente

Il pulsante «Visualizza attestato» e l’anteprima aprono `pages/pdf_viewer.html?file=...`. Il parametro `file` contiene il percorso relativo del PDF, codificato per l’URL; il visualizzatore lo inserisce in un iframe con `#toolbar=0&navpanes=0&scrollbar=0`. La resa e il rispetto di questi parametri dipendono dal supporto PDF del browser.

«Apri PDF» e il collegamento nella nota finale aprono direttamente l’originale in una nuova scheda, con `rel="noopener"`. Sono l’alternativa quando l’iframe non visualizza il documento. Il visualizzatore preesistente mostra un avviso se manca `file` e intercetta alcune scorciatoie e il menu contestuale nella pagina esterna; questo comportamento non costituisce una protezione dei PDF.

## Modifiche future

1. Usare i PDF originali come fonte per date, durata, ente, contenuti e natura del titolo. Non aggiungere competenze, programmi, qualifiche o abilitazioni non documentati. Distinguere partecipazione, completamento e certificazione.
2. Aggiornare in modo coerente titolo, descrizione della pagina, testo, dati riepilogativi e didascalia. Per sicurezza, mantenere distinte la formazione del 2022 e l’integrazione del 2024.
3. Se cambia un PDF, aggiornare tutti i collegamenti della scheda e rigenerare la relativa anteprima dal documento corretto. Conservare proporzioni, attributi `width`/`height`, testo alternativo e numero della pagina mostrata.
4. Per aggiunte o rinomine, aggiornare anche l’indice e i collegamenti precedente/successivo. Codificare correttamente spazi e caratteri speciali negli URL.
5. Applicare le modifiche comuni a `attestati.css`, preservando focus visibile, collegamento «Vai al contenuto», gerarchia dei titoli, adattamento alle larghezze ridotte e preferenza di movimento ridotto. Il foglio include anche regole di stampa.

## Evidenze e limiti delle verifiche

Il rapporto `tmp/attestati-review/browser-report.json` registra controlli sulle sei schede alle larghezze **1440, 768 e 390 px** in Edge desktop con viewport emulate: nessun overflow orizzontale rilevato, un titolo principale per pagina, anteprime caricate e collegamenti e risorse richiesti dal markup verificati. Riporta inoltre la verifica del collegamento da tastiera al contenuto, del movimento ridotto e della pagina Cisco IT Essentials con il suo visualizzatore. La richiesta automatica del browser a `favicon.ico` restituisce un 404 preesistente: l’esito sui collegamenti non significa assenza globale di richieste 404.

Il controllo aggiuntivo sui colori effettivi delle nuove schede ha rilevato rapporti di contrasto di 17,06:1 per il testo principale, 9,54:1 per il secondario e 7,82:1 per le note; il minimo dei sei accenti su navy, anche per il testo navy dei pulsanti, è 8,33:1. Tutte queste combinazioni superano 4,5:1.

La revisione visiva ha utilizzato **12 screenshot**, uno a 1440 px e uno a 390 px per scheda, presenti nella stessa cartella. I controlli Playwright del percorso PDF e dei byte del file non equivalgono a un’ispezione visiva del contenuto raster del plugin PDF: le scansioni dei documenti sono state lette separatamente. La revisione conclusiva ha dato esito favorevole alla consegna.

Queste evidenze non coprono dispositivi mobili fisici, una matrice di browser o un audit completo di accessibilità. Non è stato prodotto un punteggio Lighthouse. La documentazione è stata confrontata con i sorgenti esistenti; nessun sistema grafico globale è stato creato o ridefinito.
