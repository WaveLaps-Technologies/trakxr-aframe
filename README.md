# TrakXR samples for A-Frame

The [TrakXR SDK](https://www.npmjs.com/package/@wavelaps/trakxr-sdk) with [A-Frame](https://aframe.io), for web AR on
phones: a video on a poster, an AR business card on a poster, and placing a forest scene on your floor.

## Run

```sh
npm install
npm start          # http://localhost:8791/landing.html
```

1. Write your key into each page's `apiKey: 'YOUR_API_KEY'` line.
2. Phones need https for the camera: open the pages through an https address that serves this folder.
3. For the poster pages, open `image-targets/skylark_horizontal.jpg` on a computer screen and point the phone at it.

## Pages

| Page | What it shows |
|---|---|
| `marker-video.html` | A video playing on the poster |
| `marker-business-card.html` | A business card with buttons on the poster |
| `world-place.html` | Tap the floor to place a scene, pinch to resize, twist to turn |

## Using TrakXR in your own A-Frame page

`trakxr-aframe.js` joins the two. Call `TrakXRAFrame.takeOver(sceneEl)` once, then put
`TrakXRAFrame.pipelineModule(sceneEl, {followPose})` in the camera pipeline: `followPose: true` for world tracking,
`false` for poster tracking.

`loader.js` is the pages' one loader, from page open until AR runs: Start shows the download of the engine and the
scene, a status stays up after the tap until the first tracked frame, and errors come with Retry. It runs on the SDK's
loading events (`trakxr:stage`, `trakxr:progress`, `trakxr:ready`, `trakxr:error` on `window`).

See LICENSE and THIRD_PARTY_NOTICES.md.
