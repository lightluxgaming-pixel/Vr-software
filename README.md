# VoidLux VR

A full-immersion WebXR shell prototype for Meta Quest 3S. This is the browser-test foundation for the larger VoidLux VR system—not an Android launcher or a replacement for Quest OS.

## Run on Quest 3S

1. Host this repository over **HTTPS** (WebXR immersive sessions require a secure context).
2. Open the hosted page in Meta Quest Browser.
3. Select **Enter VoidLux VR** and allow VR access.
4. Allow hand tracking when prompted. Controllers remain supported as a fallback.

GitHub Pages can host the static files: repository **Settings → Pages → Deploy from a branch → main → /(root)**. Wait for the Pages URL, then open it in Quest Browser.

## Current prototype

- Immersive VR scene (`immersive-vr` only; no AR/passthrough session).
- VoidLux dark-metal / violet visual identity.
- Floating spatial control deck with selectable panels.
- Controller ray interaction and trigger selection.
- Optional WebXR hand input with pinch-to-select.
- Desktop preview mode for layout testing.
- Responsive Quest Browser UI and session status.

## Scope and limitations

This is a WebXR application running inside Quest Browser. A browser page cannot replace the Quest system shell, launch arbitrary native apps, or provide OS-level permissions. Those require a separate native Android/OpenXR project and appropriate platform APIs.

Three.js is loaded from a CDN, so the first load needs internet access.