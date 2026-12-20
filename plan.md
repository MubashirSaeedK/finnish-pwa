# Tala YKI

Välj uppgiftstyp på startsidan. Appen kommer ihåg den senaste typen, läspositionen och sparade ämnen.

- **Berätta 1–10**, **Reagera 1–20** och **Åsikt 1–10** har 318 inspelade svarsmeningar och 40 uppgifter. Öppna Frågor, Situation eller Uppgift för att spela frågan separat.
- **Samtal 1–6** följer sidans numrering. Kön spelar båda rollerna och ett svar per tur. Under **Fler sätt att svara** kan du spela de 56 alternativa svaren separat.

## Engelska

Tryck på **EN** bredvid en mening, en fråga eller en replik för att visa engelskan under den svenska texten. Tryck igen för att dölja den. **EN** i det övre verktygsfältet växlar alla översättningar och sparar valet i webbläsaren. Ljudet fortsätter på svenska.

Översättningarna för Berätta och Reagera kommer från `fraser.json`. Dialogerna och instruktionerna översätts i `scripts/samtal-en.json`. Rubriker, frågor och situationer finns i `scripts/prompts-en.json`. Allt följer med i `tasks.js` för offlinebruk.

## Ljud

- **Lyssna** startar det valda ämnet. **Spela alla** går igenom alla valda meningar med ljud i den valda kategorin i ämnesordning.
- Tryck på pilen vid en mening för att lyssna på just den. Under uppspelning kan du trycka på texten för att hoppa fram i kön. Välj **En mening i taget** för att följa med utan att bläddra.
- Avmarkera meningar du redan kan. Rutan ovanför svaret ändrar alla i ämnet. **Göm kända** döljer avmarkerade rader. Dina val sparas i webbläsaren.
- **Loopa** upprepar det du spelar. **Upprepa-paus** ger dig tid att säga efter. Hastighetsknappen växlar mellan 1× och 0,75×.

## Lokal körning

Öppna `index.html` direkt eller dubbelklicka på `Starta Tala.command` på Mac för att öppna appen på localhost. När appen körs via localhost eller HTTPS kan du välja **Inställningar → Spara ljud offline**. Sparade ämnen, val och läspositioner hör till den aktuella webbläsaren och adressen.

## Nya inspelningar

1. Lägg nya meningar som MP3 i `audio/fraser/` med samma id som i `fraser.json`. Berätta 1–10 använder y1180–y1292. Extra röster kan läggas i `audio/fraser-2/`.
2. Kör `python3 scripts/export_tasks.py` från den här mappen. Det skapar `tasks.js` med de godkända uppgifterna och `clips.js` med deras befintliga inspelningar. Skriptet använder den gemensamma filen `fraser.json` och läser även `../YKI/yki_samtal.html` och `../YKI/yki_audio/samtal.json` via `scripts/dialogues.py`. Exporten kopierar godkända frågor och dialoger till `audio/yki/` och behåller originalen. Appen laddar aldrig hela källfilen `fraser.json`.
3. Höj versionsnumret i `service-worker.js` när appfilerna ändras. Håll fillistorna i service worker och startprogrammet uppdaterade.

Äldre klipp i `audio/fraser/` används av övningssidorna i YKI-mappen.
