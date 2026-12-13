# Matching e rifiniture

## Base scelta

La versione `site/` dell'archivio Grok è stata confrontata con il progetto originale. La copia `public/site/` di Grok è identica a `site/`. Il wrapper React reindirizzava al sito statico: non è necessario per pubblicare su GitHub Pages.

## Miglioramenti di Grok conservati

- Organizzazione e contenuti delle sezioni, nuova composizione iniziale, indicatori sintetici e schema sensore–controllo–attuatore.
- Immagini WebP ottimizzate, favicon, impaginazione responsive, schede interamente cliccabili e collegamento pubblico Credly.
- Navigazione precedente/successivo nelle pagine Cisco e negli attestati, anteprime documentali e percorsi dei PDF.
- Identità blu navy, font Inter e dettagli monospaziati.

## Correzioni e aggiunte

- Ripristinate tutte le 15 icone originali delle certificazioni e degli attestati, con contenitori più leggibili.
- Titoli, enti e date dei certificati su righe distinte; etichette e valori dei contatti separati anche nel riepilogo del profilo.
- Ritratto centrato con proporzioni corrette: modificato il ritaglio CSS, senza ritoccare il volto o alterare l'immagine.
- Movimento delle schede al passaggio del mouse ripristinato: l'effetto d'ingresso e il sollevamento non sovrascrivono più la stessa proprietà. Eliminati i ritardi che rendevano lenta la risposta.
- Ombre più leggere, contorni e spaziature coerenti, feedback alla pressione e focus visibile.
- Menu mobile con Escape, gestione del focus e chiusura al cambio di larghezza. Contenuti leggibili anche senza JavaScript.
- Rispetto di movimento ridotto, maggiore contrasto e trasparenza ridotta.
- Pagine Cisco uniformate al blu navy; rimossa la dicitura non comprovata “Certificazione Verificata”.
- Visualizzatore PDF con ritorno al portfolio e apertura diretta, senza bloccare stampa, salvataggio o menu contestuale.
- Rimossi dai testi pubblici i commenti redazionali di Grok; nessuna qualifica o esperienza aggiunta.

## Verifiche effettuate

- Homepage e tutte le 15 pagine di dettaglio provate in Chromium a 1440, 768 e 390 pixel: nessun overflow orizzontale rilevato.
- Controllo visivo delle schermate desktop e mobile, ritratto, certificazioni, contatti e pagine campione dei documenti.
- Verificati hover effettivo delle schede, apertura/chiusura menu, Escape, ritorno del focus, collegamenti di sezione, movimento ridotto e contenuti senza JavaScript.
- Nessun errore JavaScript durante le prove browser.
- Controllati 208 riferimenti locali, incluse ancore HTML e documenti richiamati dal visualizzatore: nessun riferimento mancante.
- Tutti i 15 PDF rispondono HTTP 200 con tipo application/pdf; verificati anche apertura del visualizzatore, collegamento originale, rifiuto di URL esterni e navigazione al certificato successivo.
- Verificati ciclo del focus nel menu mobile con Tab/Shift+Tab e chiusura passando alla larghezza desktop.
- Tutti i 15 PDF conservano gli stessi byte degli originali: verifica SHA-256. Il nome del PDF Aeronautica mantiene il carattere `°` corretto della versione Grok, evitando l'errore di decodifica presente nell'estrazione dell'altro ZIP.

## Limiti della verifica

La pubblicazione su un account GitHub non è stata eseguita. Le prove browser sono state effettuate su Chromium desktop con dimensioni simulate, non su dispositivi fisici o Safari. La disponibilità dei servizi esterni e il lettore PDF dipendono dal browser e dalla connessione; è sempre disponibile il collegamento al file originale.
