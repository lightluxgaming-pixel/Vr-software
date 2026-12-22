# VoidLux — Spatial System

VoidLux is an independent spatial-interface concept for Meta Quest 3S, built as a WebXR prototype. The current build is **v0.3**.

## Launch

1. In GitHub, open **Settings → Pages**.
2. Set **Deploy from a branch**, choose `main`, and select `/(root)`.
3. Open the published HTTPS page in Meta Quest Browser.
4. Choose **Void Space**, **Passthrough**, or **Desktop Preview**.

## v0.3 features

- Three launch modes: immersive VR, WebXR passthrough (when supported), and desktop preview.
- A floating spatial shell with a persistent bottom navigation dock.
- Home, Apps, Worlds, Files, and System modules.
- World atmosphere presets, floor-grid toggle, ambient-light toggle, and interface recenter action.
- Controller ray + trigger selection.
- Hand pinch selection when the browser exposes WebXR hand tracking.
- Lightweight Three.js rendering tuned for mobile VR hardware.

## Important platform boundary

This is a WebXR experience running inside Quest Browser. It is **not** a replacement for Horizon OS, the Quest home environment, or the native system launcher. A browser page cannot independently launch arbitrary installed Android apps, control headset-level settings, or access unrestricted local files. Those capabilities require a separate native Quest application and appropriate platform permissions.

Passthrough uses the WebXR `immersive-ar` session mode and a transparent WebGL canvas. Availability depends on headset/browser support and user permissions; the app feature-detects support before enabling the button.

## Project structure

- `index.html` — launch screen and page shell.
- `app.js` — Three.js scene, WebXR sessions, spatial UI, modules, and input.

Three.js is loaded from jsDelivr, so the first launch requires an internet connection.
