# VoidLux VR

VoidLux is a full-immersion-first spatial interface prototype for Meta Quest 3S, with an optional passthrough mode where Quest Browser exposes WebXR `immersive-ar`.

## Launch on Quest 3S

1. Enable GitHub Pages in **Settings → Pages → Deploy from a branch → `main` → `/(root)`**.
2. Open the published HTTPS site in Meta Quest Browser.
3. Choose **Void Space** for immersive VR or **Passthrough** to place the VoidLux interface over your room.
4. Use controller pointing + trigger, or pinch your index finger and thumb to select dock items.

## Interface

- Persistent floating bottom dock: Home, Apps, Worlds, Files, System.
- Context panel above the dock for the selected module.
- Void Space: custom dark environment, violet lighting, and spatial grid.
- Passthrough: transparent WebXR scene so the real room remains visible behind the interface.
- Hand tracking pinch interaction and controller ray selection.
- Desktop preview for layout testing.

## Browser/platform notes

Passthrough availability depends on the headset, browser version, permissions, and WebXR feature support. The app checks `immersive-ar` support and disables the Passthrough button if the browser does not expose it. It does not request camera access directly.

This is a WebXR app running inside Quest Browser—not a replacement for Quest OS. A browser app cannot become the system launcher, run arbitrary native apps, or grant OS-level permissions. Those features require a separate native Android/OpenXR implementation.

Three.js is loaded from jsDelivr, so the first load requires internet access.