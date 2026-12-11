# Procedural Collection
v0.1.1 — universo gerarchico. [Prototipo online](https://mexpe.github.io/procedural-collection-/).
Avvio locale: python3 -m http.server 8000. Test: node --test tests/*.test.mjs (Node 20+).
I settori contengono corpi e strutture; i giacimenti appartengono a corpi specifici e i materiali recuperabili ai relitti. Gravità superficiale calcolata da massa e raggio, assumendo corpi sferici uniformi. DNA nascosto salvo apertura dei dati tecnici. Le proprietà dei materiali sono indici provvisori; gas e materiali artificiali usano ancora un modello semplificato. Generatore versione 2: le coordinate della versione precedente possono produrre contenuti differenti. Navigazione gerarchica, non ancora movimento fisico o scansione a distanza. Persistenza, composizione industriale, NPC, economia e PvE da sviluppare.

v0.1.2: geografia deterministica aggiunta senza cambiare il seed di base (VERSION 2). Coordinate locali in UA, proiezione XY, orbite statiche quasi circolari, temperature di equilibrio indicative, atmosfere ipotetiche, relitti raggruppati. Nessuna dinamica orbitale o viaggio. Simboli non in scala; le etichette possono sovrapporsi. Le condizioni locali non sono ancora integrate nella generazione dei materiali.

## v0.2.0 Material Engine
Gioco basato sui dati, non simulatore astrofisico. Fisica e grafica sono strumenti di gameplay. Catalogo iniziale di elementi reali e immaginari, ricette di composizione, DNA strutturato, proprietà derivate e condizioni locali. Composizione della frazione utile (purezza separata); indici di gioco 0–100 e densità indicative, gas a condizioni di riferimento non simulate. Materiali artificiali con stato separato. Non ancora crafting, estrazione, prezzi o elementi fondamentali generati liberamente. Le identità dei settori restano invariate, i materiali vengono rigenerati.

## v0.2.1 Environmental Engine
Quattro assi 0–100: radiazioni, energia, metallicità, chimica. Ogni livello eredita con variazione massima ±15. I minerali naturali devono essere compatibili con tutti gli antenati e il corpo ospite; un deposito incompatibile viene omesso. Durezza ed energia hanno intervalli espliciti per famiglia; purezza e stabilità intervalli comuni. Gas e materiali industriali hanno regole separate. I parametri fisici non influenzano più i minerali naturali. Versione universo 3: le coordinate precedenti possono generare contenuti diversi. Intervalli provvisori da bilanciare.

### v0.2.1a
Solo gli ambienti naturali possiedono i quattro assi. Strutture, relitti, anomalie e depositi non hanno un ambiente proprio; i materiali industriali non sono filtrati dalla compatibilità locale.

## v0.2.2
Contesti storici deterministici con ID condiviso, età, indizi osservabili e oggetti raggruppati spazialmente. Cinque modelli iniziali; 12% di settori forzatamente vuoti, altri possono risultare vuoti. Le strutture non ereditano assi ambientali. La storia completa resta nei dati, non nell'interfaccia. Generazione dei contenuti modificata: coordinate già visitate possono cambiare.

## v0.3.0 Entity Engine
DNA estetico e funzionale separati, moduli con capacità nominale, integrità e materiali industriali, SVG deterministico. starterShip(id) genera capacità identiche indipendentemente dall'identità; anteprima comparativa nell'interfaccia. Nessuna simulazione operativa, inventario o equipaggiamento modificabile ancora. Materiali recuperabili preesistenti restano separati dai moduli e non costituiscono ancora un bilancio di massa.

## v0.4.0 Navigation Engine
Modalità navigazione separata dalla consultazione. Identità locale, partenza deterministica, carburante, crediti iniziali, scansione a 5 UA, salti adiacenti e viaggi locali istantanei. Costi provvisori: 5 per settore, 1 per UA con motore iniziale. Stato in memoria durante la sessione; solo identità conservata localmente. Nessun rifornimento, persistenza server, tempo di viaggio o garanzia di risorse vicine ancora.

## v0.4.1
Mappa XY della navigazione con posizione reale della nave, contatti scansionati, selezione sincronizzata e conferma del viaggio. Il simbolo della nave è leggermente rialzato rispetto alla posizione effettiva per non coprire il bersaglio. Viaggi ancora istantanei; nessuna modifica alle regole di consumo.

## v0.4.2
Mappa stellare Canvas con proiezione 3D ruotabile, 125 settori centrati sul pilota, zoom, selezione alternativa e salti con costo reale. Distanza convenzionale 5 AL per passo; settori non classificati per non rivelare contenuti non scansionati. Generatore invariato. Arrivo ancora al centro del settore.

## v0.4.3
Campi ambientali 3D deterministici per i quattro assi, interpolazione smoothstep su reticoli di 12 e 4 settori (pesi 80/20). Nessun confine netto; ereditarietà naturale invariata. Versione universo 4: contenuti e identità precedenti possono cambiare. Distribuzione di stelle, vuoti e storia ancora indipendente a livello di settore; nessuna mappa ambientale remota. Valori locali visibili nella navigazione.

## v0.4.4
Filtri ambientali della mappa stellare: neutro, radiazioni, energia, metallicità, chimica. Valori reali del campo regionale calcolati una volta per settore visibile, legenda 0–100, valori e famiglie compatibili del settore selezionato. Il filtro resta attivo dopo i salti. Informazioni ambientali previste disponibili per tutti i 125 settori per il prototipo; non rivelano oggetti o giacimenti e non dipendono ancora dalla capacità dello scanner. Generatore versione 4 invariato.
