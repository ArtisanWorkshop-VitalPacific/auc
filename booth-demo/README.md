# AUC Telehealth Booth Demo

A front-end-only iPad kiosk of the Accelerated Urgent Care telehealth journey. Visitors can tap from the marketing site through a Solv-style booking flow and into a video visit with Dr. Artin Massihi. Nothing is booked, stored, or sent.

The clinic walkthrough at the repo root is a separate site. This app lives entirely in `booth-demo/` and does not change that deploy.

## Flow

1. AUC homepage. **Schedule TeleHealth Call** opens booking. **Start Your Weight Loss Journey** opens the same booking with Weight Loss selected. **Services → Virtual Care → Schedule Your Online Visit** is the other path in.
2. Solv-style booking: visit type, today/tomorrow, 15-minute slots in Pacific time (8:00 am–10:00 pm).
3. Reason, mobile phone, 4-digit code, patient details, insurance or self-pay, review, and confirm.
4. “You’re booked”, then **Your provider is joining**.
5. **Enter visit** starts `public/media/provider.mp4` with sound, inside that tap (`playsinline`, not muted). The clip plays once (about 8 seconds: he speaks, then nods). The last frame is held, then **Demo complete** shows a QR code to https://acceleratedurgentcare.com/virtual-care/ and **Start over**.
6. Other links on the copied pages do nothing.

Fields start filled with obvious demo data (Alex Demo, `(555) 555-5555`, code `1234`, self-pay). The phone screen shows the real error state for a bad number such as `(555) 555-0100`. The code screen says **Demo: enter any code**. Any 4 digits continue.

Nothing is written to `localStorage` or `sessionStorage`. The kiosk returns to the homepage after 60 seconds without a touch, and 20 seconds after Demo complete.

## Provider video

These files are already the real clip and stills:

| File | Role |
|---|---|
| `public/media/provider.mp4` | 1280×720 H.264 + AAC, 8.04s. Dr. Artin Massihi speaks, then nods. |
| `public/media/provider-last-frame.jpg` | Poster, and the frozen frame if the clip cannot play. |
| `public/media/massihi.jpg` | Headshot on the waiting-room card: “Dr. Artin Massihi, MD · Emergency Physician”. |

To swap the clip later, replace `provider.mp4` (keep that filename) and, if the ending changed, replace `provider-last-frame.jpg`. Rebuild and redeploy. The service worker precaches the file by content hash, so a new build is what publishes it. No code change is required.

If the mp4 fails to load, the last-frame still is shown and the demo still finishes.

## Offline kiosk

The production build is a PWA. The service worker precaches the app, images, fonts, and `provider.mp4`. Video requests are answered from that precache, including the byte ranges browsers use for playback, so the visit still plays after the first online load.

`manifest.webmanifest` plus `apple-mobile-web-app-capable` make it installable full screen.

## Deploy on Vercel

Create a **separate** Vercel project. Do not point the existing clinic-walkthrough project at this folder.

- Root directory: `booth-demo`
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

`booth-demo/vercel.json` only adds `noindex` headers for this project.

## Install on an iPad

1. Deploy, then open the URL in Safari (the first open must be online).
2. Share → **Add to Home Screen**. Open it from the home screen so it is full screen.
3. Walk the flow once while online so you can confirm the visit plays with sound.
4. Turn on Guided Access: Settings → Accessibility → Guided Access → On. Set a passcode.
5. Open the demo, triple-click the side or top button, and start Guided Access.

Landscape and portrait both work (including 1024×768, 1180×820, and 1366×1024). Controls are sized for touch and do not depend on hover.

## Develop

```bash
cd booth-demo
npm install
npm test
npm run dev
npm run build && npm run preview
```

Screenshots of the flow at iPad size are in `docs/screenshots/`.
