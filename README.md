# Procedural Collection

Prototipo v0.1.0: universo deterministico, coordinate 3D, ambienti combinabili, minerali contestuali, relitti e SVG.

## Avvio
Dalla cartella del repository: `python3 -m http.server 8000`, poi aprire http://localhost:8000. Nessuna dipendenza esterna.
Test: `node --test tests/*.test.mjs` (Node 20+).

## Principi
Seed e coordinate identificano il settore di base. Il DNA di origine è separato dallo stato. Giocatori e NPC avranno regole e dotazione iniziale identiche, con estetica variabile.
Le proprietà sono indici di gioco provvisori, non misure fisiche. Le famiglie minerali sono per ora un piccolo catalogo. I relitti hanno origine e danno semplificati; non esiste ancora una simulazione storica o un sistema di composizione industriale.
Prossimi passi: materiali compositi, persistenza delle modifiche, navicelle iniziali, movimento e scansione, NPC, economia e PvE.
