# Ruhrdenkmal 3D

3D-Projekt rund um ein Denkmal aus dem Ruhrgebiet – Dark-Fantasy-Stil, Hybrid-3D im Browser (three.js), Desktop und Android/WebView. Eigenständige Neuentwicklung neben [Denkmal TD2](https://github.com/imbaaalanced-dot/a) und [Denkmal Ansturm](https://github.com/imbaaalanced-dot/Denkmal-ansturm).

Aktueller Stand: Skeleton mit lauffähiger Prototyp-Szene (Denkmal-Platzhalter, Boden, Bäume) und Orbit-Steuerung (Drehen, Pinch-Zoom, Pan). Lädt automatisch `assets/models/denkmal.glb`, solange nicht vorhanden bleibt der Platzhalter sichtbar.

## Quickstart

ES-Module, three.js per CDN über Importmap. Offline läuft der Prototyp über einen lokalen Webserver:

```bash
python3 -m http.server 8000
```

Dann öffnen: `http://localhost:8000` (Desktop-Browser oder Android-WebView). Kein npm-Install und kein Build-Schritt nötig.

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
│   ├── main.js         # Bootstrap: Engine, Welt, GLB-Ladeversuch
│   ├── engine.js       # Renderer, orthografische Kamera + OrbitControls, Licht
│   ├── world.js        # Prototyp-Szene: Boden, Denkmal-Platzhalter, Bäume
│   └── loader.js       # Lädt assets/models/denkmal.glb, Fallback: Platzhalter
├── assets/
│   └── models/         # Fotogrammetrie-GLBs (denkmal.glb)
├── docs/
│   └── DESIGN-BRIEF.md # Produktentscheidungen + nächste Schritte
├── package.json
└── README.md
```
