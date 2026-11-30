# SPOFERAN Konzeptseite (intern, nur lokal)

Klickbarer Prototyp zu „SPOFERAN: Von der ersten Story bis zur neuen Bestzeit“ nach `outputs/SPOFERAN_Wachstum_Claude_Code_Briefing.md`.

## Starten

Im Projektordner `Spoferan`:

```powershell
node outputs\spoferan-konzeptseite\server.mjs
```

Dann <http://localhost:4173> öffnen. Beenden mit Strg+C. Anderer Port: `$env:PORT=5000; node outputs\spoferan-konzeptseite\server.mjs`.

Benötigt nur Node.js, keine Pakete. Der Server lauscht ausschließlich auf 127.0.0.1.

## Beispielvideo

Das Video liegt als `media/short.mp4` im Ordner und läuft automatisch stumm im Handy-Rahmen; ein Klick schaltet den Ton ein, „Vollbild“ (oder Doppelklick) zeigt es groß mit Ton, Esc oder „Schließen“ beendet. Zum Austauschen die Datei ersetzen. Alternativ das Video im Browser direkt auf den Rahmen ziehen (bleibt lokal, kein Upload).

## Bedienung

Pfeiltasten blättern durch die Kapitel. Im Profil wechseln die Reiter zwischen persönlichen Bestleistungen und Saisonbestleistungen; ein Klick auf eine Disziplin zeigt ihren Verlauf.

## Grenzen

- Keine Verbindung zu SPOFERAN, Teams, Social-Media-Konten oder anderen Live-Systemen; kein Deployment.
- Alle Personen, Vorgänge, Zeiten und Artikeltexte sind Demodaten. Echt sind nur der Eventname und der Link zur SPOFERAN-Distanzauswahl des Dreiburgenland Marathon.
- Das Voiceover ist zeichengenau aus dem Briefing übernommen.
- Alle Bilder sind gezeichnete Platzhalter.

## Dateien

`index.html` (Inhalt), `styles.css` (Dark-Design, Animationen, responsiv), `app.js` (Interaktion und Demodaten), `server.mjs` (lokaler Server).
