# Caleira PartnerConnect · Management Pitch (Agentur Super Trooper)

Interaktive Präsentation für den FHGR-Pitch «Digital Relationship Management» vom 10.12.2026. React + Vite, läuft offline aus `dist/`.

## Start

```bash
npm install
npm run dev          # http://127.0.0.1:5173
npm run build        # Ausgabe in dist/, offline: npx serve dist
npm test             # Navigation, Zeiten, Sprechblöcke, Annahmen
```

## Bedienung

- → / Leertaste / Bild ↓: weiter (zuerst durch die Schritte einer Szene). ← / Bild ↑: zurück. Pos1 / Ende: erste / letzte Szene. F: Vollbild. Esc: Overlay schliessen.
- `#scene-6/3` öffnet Szene 6, Schritt 3. `#backup-2` öffnet Backup B2.
- Notizsymbol: Kernaussage, Script, Timer. Daraus «Separates Presenter-Fenster» (synchron).

## Wo was liegt

- `src/content/scenes.de.ts`: alle Inhalte (siehe `EDITING.md`).
- `src/scenes/`: Layout je Szene. `src/components/`: Bausteine des Design-Systems. `src/shell/`: Chrome, Overlays, Presenter.
- `docs/design-system/`: Tokens und Regeln. `docs/source/`: Deck (Quelle der Wahrheit).
- `public/prototype/index.html`: klickbarer Prototyp, eigene Seite, wird nicht verändert.
- `REVIEW.md`: offene Punkte für das Team.
