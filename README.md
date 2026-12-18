# Tempo & Tone — Playlist Mood Matcher

**Tempo & Tone** is a warm hi-fi studio playlist mood matcher that recommends music genres, tempo profiles (lo-fi, instrumental, mid-tempo groove, upbeat, high-tempo sprint), instrumentation, and session pacing for studying, cleaning, exercising, and everyday routines.

It ships as a **zero-dependency standalone single HTML file** (`playlist-mood-matcher.html`) that opens directly in any modern browser—even completely offline—alongside a live interactive web preview with a one-click **Download HTML** button.

---

## Quick Start (Single HTML File)

1. Locate `playlist-mood-matcher.html` in the project root (or click **Download HTML** in the top bar of the live app).
2. Double-click `playlist-mood-matcher.html` or drag it into Chrome, Safari, Firefox, or Edge.
3. No build step, server, or package installation is required.

---

## Supported Routines & Default Tempo Profiles

| Routine | Tempo Style | BPM Band | Default Vocal Fit | Signature Genres |
| :--- | :--- | :--- | :--- | :--- |
| **Studying** | Lo-Fi & Steady | 70–88 BPM | Instrumental | Lo-Fi Beats, Felt Piano, Jazzhop |
| **Cleaning** | Upbeat Groove | 112–128 BPM | Full Vocals | Nu-Disco, Classic Funk, Indie Pop |
| **Exercising** | High-Tempo Drive | 132–172 BPM | Light Vocals | Drum & Bass, Driving Rock, Synthwave |
| **Deep Work** | Instrumental Pulse | 92–114 BPM | Instrumental | Minimal Electronica, Post-Rock, Chillhop |
| **Cooking** | Warm Mid-Tempo | 94–114 BPM | Light Vocals | Bossa Nova, Vinyl Jazz, Vintage Soul |
| **Unwinding** | Downtempo Calm | 60–76 BPM | Instrumental | Tape Ambient, Felt Piano, Acoustic Folk |

---

## Features

- **Six Calibrated Routine Presets**: Switch effortlessly between *Studying*, *Cleaning*, *Exercising*, *Deep Work*, *Cooking*, and *Unwinding*.
- **3-Channel Acoustic Tuner**: Fine-tune **Energy** (`1–10`), **Tempo Target** (`60–170 BPM`), and **Vocal Level** (*Instrumental*, *Light Vocals*, *Full Vocals*) in real time.
- **Weighted Matching Engine**: Ranks 16 curated genre profiles continuously based on BPM window proximity, energy alignment, vocal tolerance, and activity affinity—never a dead-end lookup table.
- **Calibrated Harmonic Cadence Display**: Deterministic inline SVG waveform and BPM rail showing your current tempo target against the active genre's natural BPM band.
- **Session Pacing Arc & Playlist Brief**: Every match includes a 3-phase session pacing guide, instrumentation breakdown, seed artists, playlist search keywords, and a one-click **Copy Playlist Brief** action.
- **Close Alternatives & Reference Matrix**: Inspect the top 3 runner-up genres, snap the faders to any inspected genre, or jump directly to any routine from the bottom reference table.

---

## Customizing the Single HTML File

All data and styling live inside `playlist-mood-matcher.html`:

- **Theme colors**: Edit the CSS custom properties in `:root` (`--bg`, `--surface`, `--accent`, etc.) at the top of `<style>`.
- **Activities**: Add or adjust presets inside the `ACTIVITIES` array inside the `<script>` tag.
- **Genre catalog**: Add new genre/tempo entries to the `GENRES` array with `bpmMin`, `bpmMax`, `idealEnergy`, `vocalFit` (`0` = Instrumental, `1` = Light Vocals, `2` = Full Vocals), `artistAnchors`, and `sessionArc`.
