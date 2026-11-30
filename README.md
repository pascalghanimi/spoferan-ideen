# SPOFERAN Ideen

Kleine statische Seite mit drei Ideen für SPOFERAN: Shorts, Redaktion und Bestzeiten. Alle Profile, Zeiten und Einträge sind Beispieldaten.

## Online

Die Seite wird über GitHub Pages aus dem Zweig `main` ausgeliefert. Suchmaschinen sind per `noindex` ausgeschlossen.

## Lokal starten

Im Ordner der Seite:

```powershell
node server.mjs
```

Dann <http://localhost:4173> öffnen. Beenden mit Strg+C. Benötigt nur Node.js, keine Pakete.

## Beispielvideo

Das Video liegt als `media/short.mp4` im Ordner und läuft stumm im Handy-Rahmen. Ein Klick schaltet den Ton ein, „Vollbild“ (oder Doppelklick) zeigt es groß mit Ton, Esc oder „Schließen“ beendet. Zum Austauschen die Datei ersetzen.

## Dateien

`index.html` (Inhalt), `styles.css` (Design und Animationen), `app.js` (Interaktion und Beispieldaten), `server.mjs` (lokaler Server).
