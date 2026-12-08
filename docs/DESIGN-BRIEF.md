# Design-Brief – Ruhrdenkmal 3D

## Status

Skeleton: lauffähige three.js-Prototyp-Szene mit prozeduralem Denkmal-Platzhalter. Kein Spiel-Loop, keine Fotogrammetrie-Assets.

## Technische Basis

- three.js 0.160.0 per Importmap (CDN), ES-Module, kein Build-Schritt
- Orthografische Iso-Kamera, Dark-Fantasy-Palette wie bei Denkmal Ansturm
- Zielplattformen: Desktop-Browser und Android-WebView (Hochformat)

## Offene Entscheidungen

- Konkretes Denkmal / Zielort im Ruhrgebiet (z. B. Hohensyburg, Kirchende, Westhofen)
- Genre: reiner 3D-Viewer / Erkundung oder Spiel-Loop wie bei Denkmal Ansturm
- Asset-Pipeline: Fotogrammetrie-GLBs vs. prozedurale Platzhalter
- Steuerung: Orbit-Kamera, Touch-Gesten, Performance-Budget für Android
