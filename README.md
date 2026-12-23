# GameDevTemplate

Browsergame-Starter mit Phaser 4, TypeScript und Vite. Er startet mit einer leeren Phaser-Szene.

## Ein neues Spiel starten

Mit Node.js 24 LTS den fertigen Template-Stand in einen Ordner mit dem gewünschten Projektnamen klonen.

```sh
git clone https://github.com/Luc307/GameDevTemplate.git mein-spiel
cd mein-spiel
npm ci
npm run dev
```

In `index.html` den Inhalt von `<title>` ändern, um den Titel des Browser-Tabs festzulegen. Die Phaser-Szene steht in `src/main.ts` und das Layout in `src/style.css`. Der npm-Paketname ist bei diesem privaten Starter unabhängig vom sichtbaren Spielnamen.

## Build und Browsertest

```sh
npm run build
npx playwright install chromium
npm test
```

`npm run build` prüft TypeScript und erzeugt die statischen Dateien in `dist/`. `npm run preview` zeigt diesen Build lokal an. Playwright testet den Build mit Desktop- und emulierter Mobil-Ansicht.

## Codex und Graphify

Die GameDev-Skills und `AGENTS.md` werden mit dem Projekt übernommen. Für einen lokalen Codegraphen kann Graphify separat installiert und aus dem Projektordner gestartet werden.

```sh
python -m pip install --user graphifyy
python -m graphify extract . --code-only
```

Git-Hooks gehören zum jeweiligen Checkout. Die lokale Graphify-Einrichtung des Ausgangsprojekts wird beim Klonen nicht übernommen.
