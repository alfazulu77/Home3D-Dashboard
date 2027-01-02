# Home3D Dashboard

![Home3D Dashboard](images/icon.png)

**v1.16.0** · [Italiano](#italiano) · [English](#english)

**🎨 [Scarica i temi per Home3D / Get the themes for Home3D](https://github.com/alfazulu77/Home3D-Theme)**

![Tablet and PC](images/dollhouse-tablet.png)
![Light timers and motion](images/timers.png)
![Outdoors and Christmas lights](images/outdoors.png)
![Move the items](images/move.png)
![Parties](images/parties.png)
![Rooms below](images/tablet.png)
![Toy Bricks theme](images/toy-bricks.png)
![Phone](images/phone.png)
![Dollhouse](images/dollhouse.png)
![Power use](images/power.png)
![Animated gates](images/gates.png)
![Washers and dryers](images/appliances.png)
![Automations](images/automations.png)
![Shutters](images/shutters.png)
![Editor](images/edit.png)

## Italiano

Una plancia per Home Assistant in una sola card: la casa disegnata in alto, i contatori, le stanze a riquadri e il collegamento alla casa 3D di [Home3D](https://github.com/alfazulu77/Home3D). Si adatta da sola a telefono, tablet e PC e si configura dallo schermo, senza scrivere codice.

### 🆕 Novità e come si usano

**1.16.0 – In atto adesso**

- Sotto la casa compare **In atto adesso**: le luci accese che un'automazione spegnerà da sola, con l'ora di accensione, l'ora di spegnimento e quanto manca (es. accese al tramonto, spente alle 06:00), più i timer in corso. Se non c'è niente in atto la sezione non si vede.
- Nella scheda **Automazioni** c'è anche **Nelle prossime 24 ore**. Un tocco su una riga apre l'automazione.
- Legge gli orari fissi e quelli di alba e tramonto, anche con `choose`, `if`, attese e script. Dove c'è una condizione che non si può prevedere scrive «se le condizioni sono vere».
- L'**ora di spegnimento** si vede anche sulle luci, nello stesso posto dei timer: sulla casa disegnata, in alto, nel riquadro e nella scheda della stanza. Si toglie da **Personalizza → Testata e contatori → Ora di spegnimento sulle luci**. Con [Home3D](https://github.com/alfazulu77/Home3D) 1.13.0 si vede anche nella casa 3D.
- La sezione si nasconde da **Personalizza → Testata e contatori** oppure con `programs: false`. Le automazioni le legge solo un amministratore; gli altri utenti vedono il riassunto salvato nei dati di Home Assistant (`home3d_programs`).

**1.15.0 – Cantina e piano interrato**
- Una stanza sottoterra si disegna sotto il livello del prato, con il taglio del terreno: sotto la casa oppure sotto il garage. Si vede con la casa aperta.
- Nuova icona **cantina**, con scaffali, conserve, vino e botte.
- *Come*: **Personalizza → Aggiungi una stanza**. In **Piano o zona** scrivi `Interrato` (valgono anche `Cantina`, `Taverna`, `Seminterrato`), scegli l'icona e, se serve, attiva **Opzioni → Sotto il garage**. In YAML: `under_garage: true` nella stanza.

**1.14.0 – Sposta gli oggetti**
- Mobili, lampade, quadri, tappeti, albero, auto, pali con i fari, abete e presepe si trascinano dove vuoi. In casa ogni oggetto resta nella sua stanza.
- *Come*: **Personalizza → Sposta gli oggetti**, trascina e **Salva**. La freccia annulla l'ultimo spostamento, **Rimetti a posto** torna alla disposizione iniziale. Telefono e schermo grande hanno posizioni separate; valgono per tutti gli utenti.
- Nelle due zone esterne hanno la precedenza quelle con un faro o un sensore.

**1.13.0 – Fuori casa: fari, sensori e luci di Natale**
- **Zone esterne**: di fianco alla casa c'è un palo con le luci della zona (fari, fili di lampadine, lanterne) e il sensore di movimento. Si disegnano fino a due zone.
  - *Come*: una stanza con icona cortile, parcheggio o cancello e almeno una luce o un sensore. Il tipo di luce si capisce dal nome o dall'icona (faro, lampadine).
- **Sensori di movimento**: se Home Assistant considera il sensore una porta, attiva **Personalizza → stanza → È un sensore di movimento**.
- **Luci di Natale esterne**: tetto con cascata, abete e presepe davanti a casa. Si vedono con la festa Natale o quando sono accese; toccale per comandarle.
  - *Come*: **Personalizza → Testata e contatori → Luci di Natale esterne**. Quelle che mancano si prendono dagli addobbi messi all'esterno nella casa 3D.
- **Timer negli script**: il conto alla rovescia vale anche per gli script con un'attesa prima dello spegnimento.

**1.12.0 – Timer delle luci, movimento e addobbi**
- **Timer delle luci**: ogni luce accesa che si spegnerà da sola mostra il suo nome e il tempo che resta, sulla stanza disegnata, in alto, nel riquadro e nella scheda. Con [Home3D](https://github.com/alfazulu77/Home3D) 1.10.0 si vede anche nella casa 3D.
  - *Come*: il tempo si ricava da solo dalle automazioni che spengono la luce, dalle entità `timer` e dal conto alla rovescia del dispositivo. Se il timer è dentro il relè e Home Assistant non lo vede: **Personalizza → stanza → luce → Si spegne dopo** e scrivi i minuti. Serve solo a mostrare il conto, la luce la spegne il relè.
  - Un'automazione con condizioni che la card non sa prevedere (modelli, sole) non mostra il conto.
  - Per mostrare i timer anche a chi non è amministratore, la card tiene nei dati di Home Assistant (`home3d_timers`) un riassunto delle automazioni che spengono luci: nomi delle entità e durate. Non esce da Home Assistant.
- **Movimento**: quando un sensore vede qualcuno si accende una lucina verde nella sua stanza. Se il movimento fa ripartire il timer, il conto torna al tempo pieno e riparte quando il movimento finisce.
  - *Come*: aggiungi il sensore in **Personalizza → stanza → Dispositivi**. Con i minuti scritti a mano attiva **Il movimento lo fa ripartire**.
- **Addobbi in soggiorno**: Natale, Halloween, Carnevale e Compleanno, gli stessi scelti in Home3D con 🎉. Cambiano insieme. Albero e lucine si accendono toccandoli.
  - *Come*: è automatico. In **Personalizza → Testata e contatori → Addobbi in sala** scegli **Come nella casa 3D**, **Secondo la data** o **Mai**, e i dispositivi di albero e lucine. Senza Home3D decide la data.

**1.11.0 – Temi: Mattoncini**
- Un tema cambia anche i disegni, non solo i colori. Con Mattoncini la casa, i mobili, il tetto, le nuvole e i riquadri diventano di mattoncini, di giorno e di notte.
- *Come*: **Aspetto → Temi → Mattoncini**. Vale solo per il dispositivo in uso. Per tornare indietro scegli un colore in **Colori**. Per averlo già all'inizio: `theme: mattoncini`.
- Lo stesso tema per la casa 3D è nel pacchetto [Home3D – Temi](https://github.com/alfazulu77/Home3D-Theme) 2.2.0.

**1.10.0 – Casa a tutto schermo su tablet e PC**
- La prima schermata è tutta per la casa, con contatori, cancelli rapidi e riscaldamento. Le stanze stanno sotto. Sul telefono non cambia nulla.
- *Come*: è automatico. Scorri, o tocca **Stanze**, per vedere i riquadri. Per tornare alla disposizione di prima: matita → **Modifica** sulla card → **Disposizione → Casa a sinistra, stanze a destra** (`layout: columns`).

**1.9.0 – Lavatrici e asciugatrici**
- In alto compare la macchina con il cestello che gira e il tempo rimasto. Nella stanza vedi fase, programma e ora di fine. Quando finisce appare «Ha finito», che sparisce aprendo lo sportello.
- Se hai la card [Bucato+](https://github.com/alfazulu77/laundry-plus-card), **Comandi e avvisi** la apre con le impostazioni che ha già. Senza, i comandi principali restano nella stanza.
- *Come*: **Personalizza → stanza → Lavatrici e asciugatrici → Aggiungi o togli** → scegli il sensore di stato (di solito finisce con *machine status*, *operation state* o *device state*) → **Salva**. Programma, tempo, sportello e comandi li trova da sola: le spunte mostrano che cosa ha trovato. **Prova** mostra l'animazione senza avviare la macchina.
- Avviare e fermare chiedono due tocchi. Per l'avvio serve il controllo remoto acceso sulla macchina. Provata con le entità di un'asciugatrice Candy; le altre marche solo con dati di esempio.

**1.8.0 – Chi esce dal cancello, colori e sfondo**
- Dal cancello possono uscire furgoncino, furgone, utilitaria, berlina, familiare, SUV, sportiva, una o due persone, una bicicletta. Colore a scelta. Dal cancelletto passano solo persone e biciclette.
- Dietro al cancello: casa o capannone.
- *Come*: **Personalizza → stanza → Cancelli** → menu di chi esce, **Colore**, **Sfondo**. **Prova** mostra la scena senza comandare il cancello, poi **Salva**.

**1.7.0 – Cancelli animati**
- Quando un cancello si apre si vede la scena: due ante, cancelletto o scorrevole, con il lampeggiante.
- *Come*: **Personalizza → stanza → Cancelli** → tocca **Animazione** per cambiare tipo e **Lampeggiante** per accenderlo o toglierlo.

**1.6.0 – Consumi in tempo reale**
- Contatore con la lancetta in alto, watt su stanze, luci e prese.
- *Come*: compare da solo se i dispositivi hanno un sensore in W o kW. Tocca il contatore per l'elenco. Il contatore generale si sceglie in **Personalizza → Consumi**.

**1.5.0 – Automazioni e Simula presenza**
- Crei e modifichi le automazioni di Home Assistant dalla plancia; le luci si accendono da sole quando sei fuori.
- *Come*: tasto **Automazioni** in fondo → scegli un modello o parti da zero. Per la presenza: interruttore **Presenza** sulla casa, scegli stanze e orari, **Salva**.

**1.4.0 e 1.3.0 – Casa di bambola**
- La casa in alto si apre e mostra le stanze arredate, con le luci vere.
- *Come*: tasto **Dentro / Facciata**. Tocca una lampada per accenderla, il resto della stanza per aprire la scheda.

**1.2.0 – Tapparelle**
- *Come*: **Personalizza → Tapparelle → Aggiungi o togli**. Se si muovono al contrario attiva **Comandi invertiti**.

**1.1.0 – Stufa, tende, stampanti e meteo**
- *Come*: **Personalizza → Collega le altre card che ho già**. Per il meteo tocca il tempo in alto.

### Come aggiornare

1. **Con HACS**: Home3D Dashboard → ⋮ → **Aggiorna informazioni**, poi **Scarica di nuovo**.
2. **A mano**: sostituisci `home3d-dashboard.js` e cambia il numero dopo `?v=` in **Impostazioni → Plance → ⋮ → Risorse**.
3. Ricarica con Ctrl + F5; su telefono e tablet chiudi e riapri l'app.
4. In fondo alla plancia deve comparire il numero della versione nuova. Stanze e scelte salvate restano.

### 🎨 Temi per la casa 3D

La casa di Home3D può cambiare aspetto con il pacchetto **[Home3D – Temi](https://github.com/alfazulu77/Home3D-Theme)**: Castello delle Lanterne, Isola Gommosa, Scheda Madre, Officina a Vapore e Mattoncini. Quei temi valgono per la casa in 3D. Per questa plancia scegli da **Aspetto → Temi**: per ora c'è Mattoncini.

### Installazione con HACS

1. **HACS** → **⋮** → **Repository personalizzati**.
2. Incolla `https://github.com/alfazulu77/Home3D-Dashboard`, categoria **Dashboard**, **Aggiungi**.
3. Cerca **Home3D Dashboard**, scaricala e ricarica la pagina. Poi vai al punto 3 qui sotto.

### Installazione a mano

1. Copia `home3d-dashboard.js` in `/config/www/`.
2. Impostazioni → Plance → ⋮ → Risorse → Aggiungi: `/local/home3d-dashboard.js?v=1.16.0`, tipo *Modulo JavaScript*.
3. Per la parte 3D installa anche Home3D. Senza, la plancia funziona lo stesso.
4. Crea una vista di tipo *Pannello (scheda singola)* con questa card:

```yaml
type: custom:home3d-dashboard
```

### Personalizzare

Il tasto **Personalizza** compare solo agli amministratori.

- **Prendi le stanze dalla casa 3D**: importa stanze, piani e dispositivi già collegati in Home3D. Si può ripetere: aggiunge solo ciò che manca.
- **Aggiungi una stanza**: nome, piano, icona, luci, prese, porte, telecamere, cancelli, temperatura e umidità.
- **Testata e contatori**: colori della casa, foto al posto del disegno, contatori da mostrare.
- **Collega le altre card che ho già**: collega le card Stove+, Tenda+, Tapparella+, Stampa3D+ e Bucato+ che hai già nelle plance.
- **Riscaldamento, Tende da sole, Stampanti 3D**: scegli i dispositivi e, con **Disegno e opzioni**, cambia aspetto e comandi della card.
- **Meteo**: servizio meteo e sensori tuoi. Tocca il tempo in alto per vedere ore e giorni; avvisa se la tenda è aperta con vento o pioggia.
- Prese, batterie e collegamenti ad altre pagine.

**Salva** vale per tutti gli schermi. **Aspetto** (colori, giorno/notte, riquadri) vale solo per il dispositivo in uso.

**Casa di bambola:** il tasto **Dentro / Facciata** nella casella in alto apre la casa sul davanti. Ogni stanza ha i mobili del suo tipo e segue le sue luci in tempo reale, con luminosità, colore e ombre. Tocca una **lampada** per accenderla o spegnerla, il resto della stanza per aprirne la scheda. Per averla già aperta: `house_view: inside`.

### Consumi

I dispositivi che misurano la potenza mostrano i **watt in tempo reale**, con un'animazione più veloce e più rossa quando consumano di più.

- **Dove**: contatore con la lancetta in alto, riquadri delle stanze, luci e prese nelle schede. Tocca il contatore per la scheda **Consumi**, dal dispositivo che consuma di più al più basso.
- **Quali**: i sensori in W o kW dello stesso apparecchio vengono trovati da soli. Per sceglierne un altro: **Personalizza → stanza → Consumo**. Una presa senza misuratore non può mostrare i watt.
- **Tutta la casa**: in **Personalizza → Consumi** scegli il contatore generale e la potenza massima. Senza, il totale è la somma dei soli dispositivi misurati.
- Per nascondere il contatore: **Personalizza → Testata e contatori**.

### Cancelli animati

Quando un cancello si apre, la plancia mostra la scena in un riquadro che sparisce da solo. Parte dal comando dato qui (con il secondo tocco) o da un'apertura fatta altrove, se la plancia è sullo schermo. La stessa scena è nella scheda **Cancelli**.

In **Personalizza → stanza → Cancelli** scegli per ognuno:

- **Animazione**: due ante, cancelletto, scorrevole oppure nessuna.
- **Chi esce**: nessuno, furgoni, automobili, persone o bicicletta, con il **Colore** che vuoi.
- **Sfondo**: casa o capannone.
- **Lampeggiante** acceso o spento. **Prova** mostra la scena senza comandare il cancello.

In YAML, su un cancello: `anim: ante | pedone | scorre | false`, `vehicle: piccolo | grande | utilitaria | berlina | familiare | suv | sportiva | persona | persone | bici`, `color: '#2456a8'`, `background: casa | capannone`, `beacon: true | false`.

È un'animazione con tempi fissi: non conferma che il cancello vero si sia mosso.

### Automazioni

Il tasto **Automazioni** compare solo agli amministratori. Crea e modifica automazioni vere di Home Assistant: restano anche senza questa card.

- **Elenco**: tutte quelle che hai già, con l'ultima volta che sono partite e l'interruttore per metterle in pausa. Toccane una per leggere cosa fa, eseguirla, modificarla o eliminarla.
- **Compilatore**: scegli *Quando*, *Solo se* e *Allora* da menu: orari, alba e tramonto, dispositivi, sensori, persone, luci, tapparelle, temperatura, scene, notifiche, attese.
- **Modelli pronti**: luci al tramonto, buonanotte, luce con il movimento, esco di casa, torno a casa, porta rimasta aperta.
- Se un'automazione ha parti che qui andrebbero perse, si apre nell'editor di Home Assistant.
- Cancelli, serrature e accensione del riscaldamento non sono tra le azioni disponibili. Attenzione: uno script o una scena può comunque comandarli.

**Simula presenza** accende e spegne le luci come se ci fosse qualcuno. Scegli stanze e orari, salva e attivala quando esci.

- Comincia **quando fa buio** oppure **quando la attivi**: in questo caso quel giorno parte subito, anche con la luce, e dai giorni dopo quando fa buio. Un riavvio di Home Assistant conta come una nuova attivazione. Cucina all'ora di cena, soggiorno dopo, camere prima di dormire, bagno per pochi minuti. Orari e durate cambiano ogni giorno.
- Il tipo di stanza viene dalla sua icona. Le stanze esterne partono escluse.
- L'interruttore **Presenza** è anche sulla casa in alto. La prima volta apre la scelta di stanze e orari; poi accende e spegne.
- Funziona con la plancia chiusa e riprende dopo un riavvio. Si comanda anche con l'interruttore `input_boolean.home3d_simula_presenza`, per esempio da una scena o con la voce.
- Con [CustomBand](https://github.com/alfazulu77/CustomBand) la comandi dai tasti di una smart band: **Tasti → Imposta → Scegli da Home Assistant → Home3D simula presenza**. Ogni pressione la accende o la spegne.
- Quando la spegni, spegne le luci scelte rimaste accese, tranne quelle accese da un utente dall'app.
- Se vuoi, si ferma da sola quando qualcuno torna a casa.

È un aiuto, non un sistema di sicurezza.

### Opzioni YAML

| Opzione | Effetto |
|---|---|
| `id: mare` | configurazione separata, per avere più plance |
| `layout: columns` | su tablet e PC casa a sinistra e stanze a destra |
| `layout: phone` | sempre una colonna |
| `editor: false` | nasconde Personalizza |
| `automations: false` | nasconde Automazioni |

Cancelli e riscaldamento chiedono un secondo tocco. Nascondere un comando a un utente non è una protezione: per bloccarlo davvero usa i permessi di Home Assistant.

## English

A Home Assistant dashboard in a single card: your house drawn at the top, counters, room tiles and a link to the [Home3D](https://github.com/alfazulu77/Home3D) 3D house. It adapts to phone, tablet and desktop and is set up on screen, with no code.

### 🆕 What's new and how to use it

**1.16.0 – Running now**

- Below the house you get **Running now**: lights that are on and that an automation will turn off by itself, with the time they came on, the time they go off and how long is left (e.g. on at sunset, off at 06:00), plus running timers. The section is hidden when nothing is running.
- The **Automations** sheet also shows **In the next 24 hours**. Tap a row to open the automation.
- It reads fixed times and sunrise/sunset, also inside `choose`, `if`, waits and scripts. When a condition cannot be predicted it says “if its conditions are met”.
- The **switch-off time** also shows on the lights, in the same places as timers: on the drawn house, at the top, on the tile and in the room sheet. Turn it off in **Customise → Header and counters → Switch-off time on lights**. With [Home3D](https://github.com/alfazulu77/Home3D) 1.13.0 it shows in the 3D house too.
- Hide the section from **Customise → Header and counters** or with `programs: false`. Only an administrator can read automations; other users see the saved summary, kept in Home Assistant's own data (`home3d_programs`).

**1.15.0 – Cellar and basement**
- An underground room is drawn below the lawn, with the ground cut open: under the house or under the garage. Visible with the house open.
- New **cellar** icon, with shelves, jars, wine and a barrel.
- *How*: **Customise → Add a room**. In **Floor or area** type `Basement` (`Cellar` works too), pick the icon and, if needed, turn on **Options → Under the garage**. In YAML: `under_garage: true` on the room.

**1.14.0 – Move the items**
- Furniture, lamps, pictures, rugs, tree, car, floodlight poles, fir and nativity can be dragged where you like. Indoors each item stays in its room.
- *How*: **Customise → Move the items**, drag and **Save**. The arrow undoes the last move, **Put back** restores the initial layout. Phone and large screen keep separate positions; they apply to every user.
- For the two outdoor areas, those with a floodlight or a sensor come first.

**1.13.0 – Outdoors: floodlights, sensors and Christmas lights**
- **Outdoor areas**: next to the house there is a pole with the area's lights (floodlights, string lights, lanterns) and its motion sensor. Up to two areas are drawn.
  - *How*: a room with the courtyard, parking or gate icon and at least one light or sensor. The kind of light comes from its name or icon (floodlight, string).
- **Motion sensors**: if Home Assistant treats the sensor as a door, turn on **Customise → room → It is a motion sensor**.
- **Outdoor Christmas lights**: roof with icicles, a fir and a nativity in front of the house. Shown with the Christmas party or when they are on; tap to switch them.
  - *How*: **Customise → Header and counters → Outdoor Christmas lights**. Missing ones come from the decorations placed outside in the 3D house.
- **Timers in scripts**: the countdown also works for scripts that wait before turning a light off.

**1.12.0 – Light timers, motion and decorations**
- **Light timers**: every lit light that will switch itself off shows its name and the time left, on the drawn room, at the top, on the tile and in the room sheet. With [Home3D](https://github.com/alfazulu77/Home3D) 1.10.0 it shows in the 3D house too.
  - *How*: the time is worked out from the automations that turn the light off, from `timer` entities and from the device's own countdown. If the timer lives inside the relay and Home Assistant cannot see it: **Customise → room → light → Turns off after** and type the minutes. This only shows the countdown, the relay does the switching.
  - An automation with conditions the card cannot predict (templates, sun) shows no countdown.
  - To show timers to non-administrators too, the card keeps a summary of the automations that turn lights off in Home Assistant's own data (`home3d_timers`): entity names and durations. It never leaves Home Assistant.
- **Motion**: when a sensor sees someone, a small green light turns on in its room. If motion restarts the timer, the countdown goes back to the full time and starts again when motion ends.
  - *How*: add the sensor in **Customise → room → Devices**. With typed minutes turn on **Movement restarts it**.
- **Living-room decorations**: Christmas, Halloween, Carnival and Birthday, the same one picked in Home3D with 🎉. They change together. Tap the tree and the fairy lights to switch them.
  - *How*: it is automatic. In **Customise → Header and counters → Living-room decorations** choose **Same as the 3D house**, **By date** or **Never**, and the devices for tree and lights. Without Home3D the date decides.

**1.11.0 – Themes: Toy Bricks**
- A theme changes the drawings too, not only the colours. With Toy Bricks the house, furniture, roof, clouds and tiles are made of toy bricks, by day and by night.
- *How*: **Look → Themes → Toy Bricks**. It applies to the current device only. To go back pick a colour under **Colours**. To start with it: `theme: mattoncini`.
- The same theme for the 3D house is in the [Home3D – Themes](https://github.com/alfazulu77/Home3D-Theme) pack 2.2.0.

**1.10.0 – Full-screen house on tablet and PC**
- The first screen is all for the house, with counters, quick gates and heating. The rooms are below. Nothing changes on phones.
- *How*: it is automatic. Scroll, or tap **Rooms**, to see the tiles. To go back to the previous layout: pencil → **Edit** on the card → **Layout → House on the left, rooms on the right** (`layout: columns`).

**1.9.0 – Washers and dryers**
- The machine appears at the top with its drum turning and the time left. The room shows phase, programme and end time. When it ends you see “Finished”, which goes away when you open the door.
- If you have the [Laundry+](https://github.com/alfazulu77/laundry-plus-card) card, **Controls and alerts** opens it with the settings it already has. Without it, the main controls stay in the room.
- *How*: **Customise → room → Washers and dryers → Add or remove** → choose the state sensor (it usually ends with *machine status*, *operation state* or *device state*) → **Save**. Programme, time, door and controls are found automatically: the ticks show what was found. **Try it** plays the animation without starting the machine.
- Start and stop ask for two taps. Starting needs remote control switched on at the machine. Tested with the entities of a Candy dryer; other brands with sample data only.

**1.8.0 – Who comes out of the gate, colours and background**
- A small van, large van, city car, saloon, estate, SUV, sports car, one or two people or a bicycle can come out. Any colour. Only people and bicycles use the pedestrian gate.
- Behind the gate: a house or a warehouse.
- *How*: **Customise → room → Gates** → menu of who comes out, **Colour**, **Background**. **Try it** plays the scene without operating the gate, then **Save**.

**1.7.0 – Animated gates**
- When a gate opens you see the scene: double leaf, pedestrian or sliding, with the flashing light.
- *How*: **Customise → room → Gates** → tap **Animation** to change type and **Flashing light** to switch it on or off.

**1.6.0 – Live power use**
- Needle meter at the top, watts on rooms, lights and sockets.
- *How*: it appears by itself when devices have a W or kW sensor. Tap the meter for the list. Choose the main meter in **Customise → Power use**.

**1.5.0 – Automations and presence simulation**
- Create and edit Home Assistant automations from the dashboard; lights switch by themselves while you are away.
- *How*: **Automations** button at the bottom → pick a template or start from scratch. For presence: **Presence** switch on the house, choose rooms and times, **Save**.

**1.4.0 and 1.3.0 – Dollhouse**
- The house at the top opens to show furnished rooms with their real lights.
- *How*: **Inside / Front** button. Tap a lamp to switch it, the rest of the room to open its sheet.

**1.2.0 – Shutters**
- *How*: **Customise → Shutters → Add or remove**. If they move the wrong way turn on **Inverted controls**.

**1.1.0 – Stove, awnings, printers and weather**
- *How*: **Customise → Link the other cards I already have**. For the weather tap it at the top.

### How to update

1. **With HACS**: Home3D Dashboard → ⋮ → **Update information**, then **Redownload**.
2. **Manually**: replace `home3d-dashboard.js` and change the number after `?v=` in **Settings → Dashboards → ⋮ → Resources**.
3. Reload with Ctrl + F5; on phones and tablets close and reopen the app.
4. The new version number must appear at the bottom of the dashboard. Saved rooms and choices are kept.

### 🎨 Themes for the 3D house

The Home3D house can change its look with the **[Home3D – Themes](https://github.com/alfazulu77/Home3D-Theme)** pack: Lantern Castle, Gummy Island, Motherboard, Steamworks and Toy Bricks. Those themes apply to the 3D house. For this dashboard use **Look → Themes**: Toy Bricks is the first one.

### Install with HACS

1. **HACS** → **⋮** → **Custom repositories**.
2. Paste `https://github.com/alfazulu77/Home3D-Dashboard`, category **Dashboard**, **Add**.
3. Search for **Home3D Dashboard**, download it and reload the page. Then go to step 3 below.

### Manual install

1. Copy `home3d-dashboard.js` to `/config/www/`.
2. Settings → Dashboards → ⋮ → Resources → Add: `/local/home3d-dashboard.js?v=1.16.0`, type *JavaScript module*.
3. For the 3D part install Home3D too. The dashboard also works without it.
4. Create a *Panel (single card)* view with this card:

```yaml
type: custom:home3d-dashboard
```

### Customising

The **Customise** button is shown to administrators only.

- **Get the rooms from the 3D house**: imports rooms, floors and devices already linked in Home3D. You can repeat it: only missing items are added.
- **Add a room**: name, floor, icon, lights, sockets, doors, cameras, gates, temperature and humidity.
- **Header and counters**: house colours, a photo instead of the drawing, which counters to show.
- **Link the other cards I already have**: links the Stove+, Awning+, Shutter+, Printer3D+ and Laundry+ cards you already have.
- **Heating, Awnings, 3D printers**: choose the devices and, with **Drawing and options**, change the card's look and controls.
- **Weather**: weather service and your own sensors. Tap the weather at the top for hours and days; it warns you if the awning is out in wind or rain.
- Sockets, batteries and links to other pages.

**Save** applies to every screen. **Look** (colours, day/night, tiles) applies to the current device only.

**Dollhouse:** the **Inside / Front** button in the top box opens the front of the house. Each room is furnished by its type and follows its own lights live, with brightness, colour and shadows. Tap a **lamp** to switch it on or off, the rest of the room to open its sheet. To start with it open: `house_view: inside`.

### Power use

Devices that measure power show their **watts live**, with an animation that gets faster and redder the more they use.

- **Where**: needle meter at the top, room tiles, lights and sockets in the sheets. Tap the meter for the **Power use** sheet, sorted from the highest consumer.
- **Which**: W or kW sensors of the same device are found automatically. To pick another one: **Customise → room → Power**. A socket without a meter cannot show watts.
- **Whole house**: in **Customise → Power use** pick the main meter and the maximum power. Without it, the total is the sum of the measured devices only.
- To hide the meter: **Customise → Header and counters**.

### Animated gates

When a gate opens, the dashboard shows the scene in a card that goes away by itself. It starts from the command given here (second tap) or from an opening made elsewhere, if the dashboard is on screen. The same scene is in the **Gates** sheet.

In **Customise → room → Gates** choose for each one:

- **Animation**: double leaf, pedestrian gate, sliding or none.
- **Who comes out**: nobody, vans, cars, people or a bicycle, in the **Colour** you like.
- **Background**: house or warehouse.
- **Flashing light** on or off. **Try it** plays the scene without operating the gate.

In YAML, on a gate: `anim: ante | pedone | scorre | false` (double leaf, pedestrian, sliding, none), `vehicle: piccolo | grande | utilitaria | berlina | familiare | suv | sportiva | persona | persone | bici` (small van, large van, city car, saloon, estate, SUV, sports car, one person, two people, bicycle), `color: '#2456a8'`, `background: casa | capannone` (house, warehouse), `beacon: true | false`.

It is an animation with fixed timing: it does not confirm that the real gate has moved.

### Automations

The **Automations** button is shown to administrators only. It creates and edits real Home Assistant automations: they keep working without this card.

- **List**: all the ones you already have, with the last run and a switch to pause them. Tap one to read what it does, run it, edit it or delete it.
- **Builder**: pick *When*, *Only if* and *Then* from menus: times, sunrise and sunset, devices, sensors, people, lights, shutters, temperature, scenes, notifications, waits.
- **Ready-made templates**: lights at sunset, good night, motion light, leaving home, coming home, door left open.
- If some parts of an automation would be lost here, it opens in the Home Assistant editor instead.
- Gates, locks and switching on the heating are not available as actions. Mind that a script or scene can still control them.

**Presence simulation** switches lights on and off as if somebody were home. Choose rooms and times, save, and turn it on when you leave.

- It starts **when it gets dark** or **when you turn it on**: in that case it starts right away that day, even in daylight, and when it gets dark on the following days. Restarting Home Assistant counts as turning it on again. Kitchen at dinner time, living room afterwards, bedrooms before sleep, bathroom for a few minutes. Times and durations change every day.
- The kind of room comes from its icon. Outdoor rooms start excluded.
- The **Presence** switch is also on the house at the top. The first tap opens the choice of rooms and times; then it turns on and off.
- With [CustomBand](https://github.com/alfazulu77/CustomBand) you control it from the buttons of a smart band: pick the *Home3D simula presenza* entity for a button. Each press turns it on or off.
- It runs with the dashboard closed and resumes after a restart. You can also control it with the `input_boolean.home3d_simula_presenza` switch, for example from a scene or by voice.
- When you turn it off, it switches off the selected lights still on, except those a user turned on from the app.
- Optionally, it stops by itself when somebody comes home.

It is a helping hand, not a security system.

### YAML options

| Option | Effect |
|---|---|
| `id: beach` | separate configuration, for more than one dashboard |
| `layout: columns` | on tablet and PC, house on the left and rooms on the right |
| `layout: phone` | always one column |
| `editor: false` | hides Customise |
| `automations: false` | hides Automations |

Gates and heating ask for a second tap. Hiding a control from a user is not protection: use Home Assistant permissions to really block it.

## Funziona con / Works with

**Italiano.** Queste card si integrano tra loro. Ognuna funziona anche da sola.

| Card | Cosa aggiunge |
|---|---|
| [Home3D](https://github.com/alfazulu77/Home3D) | la casa in 3D: toccando stufa, tenda o stampante si apre la sua card |
| [Home3D – Temi](https://github.com/alfazulu77/Home3D-Theme) | i temi per la casa in 3D |
| [Stove+](https://github.com/alfazulu77/stove-plus-card) | la stufa disegnata, con comandi e orari |
| [Tenda+ / Awning+](https://github.com/alfazulu77/awning-plus-card) | la tenda da sole, con meteo e automazioni |
| [Tapparella+ / Shutter+](https://github.com/alfazulu77/shutter-plus-card) | la tapparella elettrica, con automazioni e comandi per tutte |
| [Stampa3D+ / Printer3D+](https://github.com/alfazulu77/bambulab-printer3d-card) | le stampanti Bambu Lab con AMS e accessori |
| [Bucato+ / Laundry+](https://github.com/alfazulu77/laundry-plus-card) | lavatrice e asciugatrice animate secondo il programma, con comandi e avvisi |

Le card collegate usano **le impostazioni che hanno già** nelle tue plance: colori, sensori, comandi invertiti. In **Personalizza** premi **Collega le altre card che ho già**.

**English.** These cards work together. Each one also works on its own.

| Card | What it adds |
|---|---|
| [Home3D](https://github.com/alfazulu77/Home3D) | your house in 3D: tap the stove, awning or printer to open its card |
| [Home3D – Themes](https://github.com/alfazulu77/Home3D-Theme) | themes for the 3D house |
| [Stove+](https://github.com/alfazulu77/stove-plus-card) | your stove, drawn, with controls and schedules |
| [Tenda+ / Awning+](https://github.com/alfazulu77/awning-plus-card) | your awning, with weather and automations |
| [Tapparella+ / Shutter+](https://github.com/alfazulu77/shutter-plus-card) | your roller shutters, with automations and group controls |
| [Stampa3D+ / Printer3D+](https://github.com/alfazulu77/bambulab-printer3d-card) | Bambu Lab printers with AMS and accessories |
| [Bucato+ / Laundry+](https://github.com/alfazulu77/laundry-plus-card) | washer and dryer animated by programme, with controls and alerts |

Linked cards use **the settings they already have** in your dashboards: colours, sensors, inverted controls. In **Customise** press **Link the other cards I already have**.

## Versioni / Changelog

- **1.16.0** – sezione «In atto adesso» e prossime 24 ore delle automazioni (`programs`) / running now and next 24 hours of automations
- **1.15.0** – piano interrato sotto la casa o sotto il garage (`rooms[].under_garage`), icona cantina / basement drawn under the house or the garage, cellar icon
- **1.14.0** – gli oggetti della casa disegnata si trascinano dove vuoi (`positions`); scelta migliore delle zone esterne / items of the drawn house can be dragged anywhere (`positions`); better choice of outdoor areas
- **1.13.0** – zone esterne con fari, lampadine e sensori; luci di Natale esterne; timer negli script; sensori di movimento segnati a mano / outdoor areas with floodlights, string lights and sensors; outdoor Christmas lights; timers in scripts; motion sensors marked by hand
- **1.12.0** – tempo che resta alle luci con il timer (`rooms[].lights[].off_after`, `timer`, `motion`), lucina quando c'è movimento, addobbi in soggiorno collegati alle feste di Home3D (`decorations`) / time left on lights with a timer, a small light when there is motion, living-room decorations linked to Home3D parties
- **1.11.0** – temi che cambiano anche i disegni: Mattoncini / themes that change the drawings too: Toy Bricks
- **1.10.0** – su tablet e PC la casa occupa tutto lo schermo e le stanze stanno sotto; `layout: columns` per la disposizione di prima / on tablet and PC the house fills the screen and the rooms are below; `layout: columns` for the previous layout
- **1.9.0** – lavatrici e asciugatrici: contatore, stanza, avviso di fine e collegamento a Bucato+ (`rooms[].appliances`) / washers and dryers: counter, room, end notice and link to Laundry+
- **1.8.0** – dai cancelli escono anche auto, persone e biciclette; colore e sfondo a scelta; novità e istruzioni nel README / cars, people and bicycles come out of the gates; choice of colour and background; what’s new and how-to in the README
- **1.7.0** – cancelli animati: due ante, cancelletto o scorrevole, con lampeggiante e furgone che esce / animated gates: double leaf, pedestrian or sliding, with flashing light and a van driving out
- **1.6.0** – consumi in tempo reale: contatore con la lancetta, watt su stanze, luci e prese, scheda Consumi animata / live power use: needle meter, watts on rooms, lights and sockets, animated Power use sheet
- **1.5.1** – la facciata è la stessa casa di quando è aperta, con una finestra per stanza; tasto Presenza un po' più in basso / the front is now the same house as when open, one window per room; Presence switch slightly lower
- **1.5.0** – sezione Automazioni: elenco di quelle esistenti, compilatore «Quando / Solo se / Allora», modelli pronti e Simula presenza / Automations section: list of existing ones, “When / Only if / Then” builder, ready-made templates and presence simulation
- **1.4.0** – nella casa di bambola si toccano le lampade per accendere e spegnere le luci / tap the lamps in the dollhouse to switch the lights
- **1.3.1** – con la casa di bambola aperta le schede si aprivano vuote: risolto / panels opened empty while the dollhouse was open: fixed
- **1.3.0** – casa di bambola: la casetta in alto si apre e mostra le stanze arredate, con luci e ombre in tempo reale / dollhouse: the house at the top opens to show furnished rooms with live lights and shadows
- **1.2.0** – tapparelle: contatore, scheda con comandi per tutte e collegamento a Tapparella+ (`shutters:`) / shutters: counter, sheet with group controls and link to Shutter+
- **1.1.4** – sensori di movimento: scritta «movimento» e simbolo sulla stanza, senza contarli tra le porte (`motion: true` se HA non li riconosce) / motion sensors get their own label and room badge and no longer count as doors
- **1.1.3** – risolto l'errore all'apertura su telefoni e tablet («clientWidth») / fixed the error when opening on phones and tablets (“clientWidth”)
- **1.1.2** – se un file non arriva o la card si blocca, si riprende da sola e scrive il motivo / recovers by itself from a missing file or a failure, and shows why
- **1.1.1** – su telefono e tablet la card non sparisce più con «Errore di configurazione» / no more “Configuration error” on phones and tablets
- **1.1.0** – stufa, tende e stampanti con le loro card, pagina meteo / stove, awnings and printers with their own cards, weather page
- **1.0.0** – prima versione / first version

## License

MIT
