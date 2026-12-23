# GameDevTemplate

- **Stack:** Phaser 4, TypeScript und Vite. Leere Phaser-Szene und responsiver Canvas.
- **Voraussetzungen:** Git, Node.js 24 LTS und Python 3.10+ mit `venv`.
- **Start:** `npm run dev` prüft und installiert fehlende npm-Pakete, Playwright Chromium und Graphify. `npm run setup` führt denselben Check ohne Dev-Server aus.
- **Build und Tests:** `npm run build` erzeugt `dist/`. `npm test` startet Playwright auf Desktop und emuliertem Mobilgerät.
- **GitHub Actions:** Installiert die Build- und Testabhängigkeiten auf dem Runner und prüft den Produktionsbuild.
- **Codex:** GameDev-Skills und Graphify-Navigation. Der lokale Codegraph wird beim Setup erstellt und nach Commits aktualisiert.
- **Projekttitel:** `<title>` in `index.html`.
