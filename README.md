# Portfolio di Antonio Tagarelli

Progetto statico completo, pronto per GitHub Pages: nessuna dipendenza da installare e nessuna compilazione. La cartella contiene il sito pubblicabile, senza i file dell'ambiente Grok o copie di lavoro.

## Pubblicazione su GitHub Pages

1. Crea o apri il repository destinato al sito.
2. Carica **il contenuto di questa cartella** nella radice del repository: `index.html` deve trovarsi direttamente nella radice, insieme alle cartelle `assets`, `immagini` e `pages`.
3. In **Settings → Pages**, scegli **Deploy from a branch**, il branch `main` e la cartella **/(root)**. Salva.
4. Attendi il completamento della pubblicazione e apri l'indirizzo mostrato da GitHub Pages.

Non caricare lo ZIP come unico file del repository: estrailo e carica il suo contenuto. I percorsi relativi supportano anche un sito pubblicato sotto `/nome-repository/`. Non serve configurare un dominio personalizzato.

## Anteprima locale

Apri `index.html` nel browser. Per una verifica equivalente alla pubblicazione, puoi usare un qualsiasi server statico; con Python disponibile: `python -m http.server 8000`, poi apri `http://localhost:8000`.

## Contenuti

- `index.html`: homepage, profilo, competenze, formazione, esperienze, credenziali, passioni e contatti.
- `assets/refinements.css`: rifiniture visive e comportamento responsive della homepage.
- `assets/site.js`: menu accessibile, animazioni d'ingresso e sezione attiva.
- `assets/documents.css`: stile condiviso delle pagine dei documenti.
- `pages/`: 9 pagine Cisco, 6 pagine attestati, visualizzatore PDF e tutti i 15 PDF originali.
- `immagini/`: immagini WebP ottimizzate della versione Grok.
- `CONFRONTO-E-VERIFICHE.md`: scelte effettuate e verifiche.

Mantieni i nomi dei PDF esattamente come sono, inclusi spazi e caratteri speciali. I collegamenti distinguono maiuscole e minuscole su GitHub Pages.

Il sito non usa account, database, moduli di invio, tracciamento o chiavi API. Email e telefono aprono le applicazioni del visitatore. Il badge esterno apre Credly. I font della homepage sono caricati da Google Fonts, con caratteri di sistema di riserva; i PDF di certificati e attestati si aprono nel visualizzatore integrato con la barra dei comandi nascosta. Essendo file statici pubblici, il browser non può impedire in modo assoluto che vengano salvati o stampati.
