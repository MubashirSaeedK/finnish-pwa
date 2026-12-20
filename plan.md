# Tala YKI

Lyssna på svenska modellsvar för Berätta. Ämne 1–3 har ljud för alla 36 meningar. Ämne 4–10 finns som text. Frågorna kan fällas ut.

- **Lyssna** startar det valda ämnet. **Spela alla** går igenom alla valda meningar med ljud i ämnesordning.
- Tryck på pilen vid en mening för att lyssna på just den. Under uppspelning kan du trycka på texten för att hoppa fram i kön. Välj **En mening i taget** för att följa med utan att bläddra.
- Avmarkera meningar du redan kan. Rutan ovanför svaret ändrar alla i ämnet. **Göm kända** döljer avmarkerade rader. Dina val sparas i webbläsaren.
- **Loopa** upprepar det du spelar. **Upprepa-paus** ger dig tid att säga efter. Hastighetsknappen växlar mellan 1× och 0,75×.

## Lokal körning

Öppna `index.html` direkt eller dubbelklicka på `Starta Tala.command` på Mac för att öppna appen på localhost. När appen körs via localhost eller HTTPS kan du välja **Inställningar → Spara ljud offline**. Sparade ämnen, val och läspositioner hör till den aktuella webbläsaren och adressen.

## Nya inspelningar

1. Lägg nya meningar som MP3 i `audio/fraser/` med samma id som i `fraser.json`. Berätta 1–10 använder y1180–y1292. Extra röster kan läggas i `audio/fraser-2/`.
2. Kör `python3 scripts/export_tasks.py` från den här mappen. Det skapar `tasks.js` med de godkända uppgifterna och `clips.js` med deras befintliga inspelningar. Ändra APPROVED först om fler uppgifter godkänns. Appen laddar aldrig hela källfilen `fraser.json`.
3. Höj versionsnumret i `service-worker.js` när appfilerna ändras. Håll fillistorna i service worker och startprogrammet uppdaterade.

Äldre klipp i `audio/fraser/` används av övningssidorna i YKI-mappen.
