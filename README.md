# Ruhrdenkmal 3D

3D-Projekt rund um ein Denkmal aus dem Ruhrgebiet – Dark-Fantasy-Stil, Hybrid-3D im Browser (three.js), Desktop und Android/WebView. Eigenständige Neuentwicklung neben [Denkmal TD2](https://github.com/imbaaalanced-dot/a) und [Denkmal Ansturm](https://github.com/imbaaalanced-dot/Denkmal-ansturm).

Aktueller Stand: Skeleton mit lauffähiger Prototyp-Szene (Denkmal-Platzhalter, Boden, Bäume). Kein Spiel-Loop, keine echten Assets.

## Quickstart

ES-Module, three.js per CDN über Importmap. Offline läuft der Prototyp über einen lokalen Webserver:

```bash
cd ruhrdenkmal-3d   # zuerst in das geklonte Projektverzeichnis wechseln
python3 -m http.server 8000 --bind 127.0.0.1
```

Dann öffnen: `http://localhost:8000` (Desktop-Browser oder Android-WebView). `--bind 127.0.0.1` hält den Server auf Loopback – ohne Angabe hört er auf allen Netzwerkschnittstellen und serviert das jeweils aktive Verzeichnis (z. B. das Home-Verzeichnis mit `.ssh/`, `.bash_history`). Alternativ `npm run serve` (läuft immer aus dem Projektverzeichnis). Kein npm-Install und kein Build-Schritt nötig.

## Prüfen

```bash
npm run check
```

`node --check` über alle Dateien in `src/`.

## Projektstruktur

```text
ruhrdenkmal-3d/
├── index.html          # Einstieg + HUD-Overlay + Importmap (three.js CDN)
├── src/
│   ├── main.js         # Bootstrap: Engine, Welt, Render-Loop
│   ├── engine.js       # Renderer, orthografische Iso-Kamera, Licht, Resize
│   └── world.js        # Prototyp-Szene: Boden, Denkmal-Platzhalter, Bäume
├── docs/
│   └── DESIGN-BRIEF.md # offene Produktentscheidungen
├── package.json
└── README.md
```
