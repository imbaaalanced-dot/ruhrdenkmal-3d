# Design-Brief – Ruhrdenkmal 3D

## Status

Skeleton: lauffähige three.js-Prototyp-Szene mit prozeduralem Denkmal-Platzhalter. Kein Spiel-Loop, keine Fotogrammetrie-Assets.

## Technische Basis

- three.js 0.160.0 per Importmap (CDN), ES-Module, kein Build-Schritt
- Orthografische Iso-Kamera, Dark-Fantasy-Palette wie bei Denkmal Ansturm
- Zielplattformen: Desktop-Browser und Android-WebView (Hochformat)

## Entscheidungen

- **Denkmal:** Kriegerdenkmal Herdecke-Kirchende – der steinerne Löwe auf dem Sockel (L01 aus [Denkmal Ansturm](../Denkmal-ansturm)). Begründung: bereits 8 Referenzfotos vorhanden, klein und frei zugänglich, von allen Seiten fotografierbar – ideal für Fotogrammetrie.
- **Genre:** Reiner 3D-Viewer / interaktive Erkundung des Denkmals. Keine Tower-Defense-Mechanik – die deckt Denkmal Ansturm ab; Ruhrdenkmal 3D ist die technische und inhaltliche Ergänzung (fotorealistisches Denkmal in 3D).
- **Asset-Pipeline:** Fotogrammetrie-GLB als Herzstück (Ziel: 80–120 Fotos des Löwen reihum, vgl. To-do in Denkmal Ansturm docs/LEVELS.md). Bis dahin prozedurale Platzhalter wie im Skeleton.
- **Steuerung:** Orbit-Kamera (OrbitControls: Drehen, Pinch-Zoom, Pan), Touch-optimiert.
- **Performance-Budget Android:** Assets < 100 MB gesamt, Texturen komprimiert (KTX2/WebP), Ziel: erste Interaktion < 3 s auf mittelklassigem Android-Gerät.

## Nächste Schritte

- [ ] Foto-Set Löwe Kirchende aufnehmen (80–120 Fotos) und Fotogrammetrie-Pipeline testen
- [x] OrbitControls in `src/engine.js` integrieren, Platzhalter-Szene beibehalten
- [x] GLB-Ladepfad (`assets/models/denkmal.glb`) in `src/loader.js`, Fallback auf Platzhalter
- [ ] Kurzprofil des Denkmals für die Info-Anzeige (Baujahr, Bildhauer, Widmung) mit Beleg recherchieren
