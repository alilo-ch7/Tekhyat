# Tekhyat
[![GitHub Stars](https://img.shields.io/github/stars/esslm/Tekhyat?style=for-the-badge)](https://github.com/esslm/Tekhyat/stargazers)
[![GitHub Release](https://img.shields.io/github/v/release/esslm/Tekhyat?style=for-the-badge)](https://github.com/esslm/Tekhyat/releases/tag/ESSO)
---
Play and explore the **Tekhyat** game source code — playable directly in your browser on **PC or mobile**, or downloadable as a **PC release**.

> ⭐ **Enjoying this repo?** If you find this project useful or fun to explore, please give it a **Star** at the top of the page to support future updates!

---

## Play & Download

* **Play on Web (PC & Mobile):** [Play Now!](https://takhyat.pages.dev/)
* **Download for PC (Releases):** [Tekhyat Release `v2`](https://github.com/esslm/Tekhyat/releases/tag/v2)

### Activation Code

```txt
ESSS0122

```

---

## Repository Structure & Local Setup

1. Clone the repository:
```bash
git clone https://github.com/esslm/Tekhyat.git
cd Tekhyat

```


2. Open the project files or serve them locally with any static server (or check the `ESSO` release assets for prebuilt PC binaries).

---

## Building with Electron

The desktop build wraps the web game inside an **Electron** shell using CommonJS modules (`*.cjs`):

| Path / File | Role in the Build |
| :--- | :--- |
| `main.cjs` | Electron main process — creates the app window, lifecycle hooks, and IPC wiring |
| `preload.cjs` | Preload bridge — safely exposes controlled APIs between Electron and the renderer |
| `game/` | Core game files and web assets loaded by the app |
| `shell/` | Desktop shell UI, wrappers, or supporting views |
| `activation.cjs` | Activation flow logic (use `ESSS0122` when prompted) |
| `licence.cjs` | License validation and state handling |
| `machine.cjs` | Machine/device identification helpers for desktop builds |
| `public-key.json` | Public key data used for verification checks |
| `icon` (`.ico`) | Windows application icon |
| `package.json` | Project metadata, scripts, and Electron / packager configuration |

### How to Run & Package Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the Electron app in development / unpacked mode:
   ```bash
   npx electron .
   ```
3. Build a distributable PC package (check the scripts inside `package.json` for your configured builder, e.g. `electron-builder` or `electron-forge`):
   ```bash
   npm run build
   ```


---

## Credits & Attribution

* **Repository & Maintainer:** [esslm](https://github.com/esslm/)
* **Official Developer:** Full credit also goes to the official developer behind [Tekhyat](https://tekhyat.pages.dev/) for the original game and experience.

---

## Contributing & Support

Issues, pull requests, and feedback are welcome. If you share or mirror this project, please keep both credits intact and consider starring the repository.

---

# KHAYET HNA Android Edition

**Android Developer:** alilo.ch7

KHAYET HNA is an Android adaptation and development edition based on the original TEKHYAT game.

## Android Project Information

| Item | Details |
|---|---|
| Project Name | KHAYET HNA |
| Developer | alilo.ch7 |
| Platform | Android |
| Application ID | `com.alilo.tekhyat` |
| Version | 1.0.0 |
| Minimum Android | Android 8.0 (API 26) |
| Target SDK | 35 |
| Orientation | Landscape |
| Rendering | Android WebView with hardware acceleration |

## Android Features

- Dedicated Android application.
- Android-specific mobile interface adaptations.
- Local game asset loading through Android WebView.
- Redesigned garage and vehicle information panel.
- Interactive vehicle-part exploration.
- Smooth camera focus transitions.
- Custom startup screen and application branding.
- Android build and compatibility improvements.

## Original Android Contributions

Original contributions developed specifically for the KHAYET HNA Android edition include:

- Android application architecture, configuration, and integration.
- WebView configuration and local asset loading.
- Android-specific interface adaptations.
- Garage redesign and vehicle information panel.
- Interactive vehicle-part exploration and camera focus functionality.
- Android branding and garage adaptation scripts.
- Android build configuration and compatibility improvements.

These contributions are documented in the project Git history under the `alilo-ch7` author identity.

## Original Project and Third-Party Credits

KHAYET HNA is based on the original TEKHYAT project.

**Original Repository and Maintainer:** [esslm](https://github.com/esslm/)

The original TEKHYAT source code and pre-existing game materials, including vehicle models, maps, audio, and other assets, remain subject to the rights and licenses of their respective authors and owners.

Third-party libraries, fonts, tools, and assets remain subject to their respective licenses and attribution requirements.

## Copyright Notice

Copyright (c) 2026 alilo.ch7.

All rights reserved for the original contributions created specifically for the KHAYET HNA Android adaptation.

This notice does not claim ownership of the original TEKHYAT project or any pre-existing or third-party materials.
