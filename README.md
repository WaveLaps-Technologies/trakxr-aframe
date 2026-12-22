# TrakXR samples for A-Frame

Starter web AR pages combining the [TrakXR SDK](https://www.npmjs.com/package/@wavelaps/trakxr-sdk) (`^0.1.6`) with [A-Frame](https://aframe.io): play a video on a printed poster, show an interactive AR business card on the poster, or tap the floor to place a 3D scene.

- **Docs & glossary:** [trakxrdocs.wavelaps.com](https://trakxrdocs.wavelaps.com)
- **Get an API key & build targets:** [console.trakxr.wavelaps.com](https://console.trakxr.wavelaps.com)
- **Public SDK build files:** [github.com/WaveLaps-Technologies/trakxr-sdk](https://github.com/WaveLaps-Technologies/trakxr-sdk)

## Run locally

```sh
npm install
npm start          # http://localhost:8791/landing.html
```

1. Replace `'YOUR_API_KEY'` in each HTML page with your key from [console.trakxr.wavelaps.com](https://console.trakxr.wavelaps.com).
2. Phones require **HTTPS** for camera access — open the pages through an HTTPS URL serving this folder.
3. For the poster pages, open `image-targets/skylark_horizontal.jpg` on a screen (or print it) and point your phone camera at it.

## Pages

| Page | What it does |
|---|---|
| `marker-video.html` | Plays a video locked onto the printed poster (**marker tracking**) |
| `marker-business-card.html` | Shows an interactive business card with buttons on the poster |
| `world-place.html` | Tap the floor to place a 3D scene, pinch to resize, twist to rotate (**world tracking**) |

## Use TrakXR in your own A-Frame page

`trakxr-aframe.js` connects TrakXR's camera pipeline to your A-Frame `<a-scene>`:

1. Call `TrakXRAFrame.takeOver(sceneEl)` once so TrakXR manages the camera and background video.
2. Add `TrakXRAFrame.pipelineModule(sceneEl, {followPose})` to `SLAM.addCameraPipelineModules([...])`:
   - Set `followPose: true` for **world tracking** (the 3D camera moves as you walk around).
   - Set `followPose: false` for **marker tracking** (the camera stays fixed while the poster content moves).

`loader.js` powers the single loading UI from page open until AR begins: progress on the Start button, a status line until the first tracked frame, and a Retry button on errors. It listens to `trakxr:stage`, `trakxr:progress`, `trakxr:ready`, and `trakxr:error` on `window`.

## Key terms

| Term | Plain-English meaning |
| --- | --- |
| **Marker tracking / image target** | Recognizing a flat printed poster or card and pinning 3D content or video onto it. |
| **World tracking** | Detecting the floor around your phone so users can place 3D objects with no printed poster. |
| **Pipeline module** | Small JS plug-in object (`onStart`, `onUpdate`, ...) that runs inside TrakXR's camera loop. |
| **`followPose`** | `true` moves the 3D camera with your phone (floor/world tracking); `false` keeps the camera fixed (poster tracking). |
| **`trakxr:stage` / `progress` / `ready` / `error`** | Window events fired during startup so `loader.js` can show progress, errors, and hide the loader once AR is live. |

More terms: [trakxrdocs.wavelaps.com/glossary.html](https://trakxrdocs.wavelaps.com/glossary.html).

See `LICENSE` and `THIRD_PARTY_NOTICES.md`.
