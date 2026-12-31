# Telegram Media Downloader (browser extension)

Works in Chrome, Edge, Brave, Opera and other Chromium browsers, version 111 or newer.

## Install

1. Unzip this folder somewhere permanent. The browser loads it from there each time.
2. Open `chrome://extensions` (Edge: `edge://extensions`).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and pick the folder that contains `manifest.json`.
5. Turn off the old userscript in Tampermonkey, then refresh any open Telegram Web tab.

## Use

Open a photo, video or story on Telegram Web and click the download button in its toolbar.
For voice messages, use https://web.telegram.org/k/, play the message, then click the
download button in the player bar at the top. Keep the tab open until downloads finish.

## Update

When a new userscript version comes out, replace `tel_download.js` with the new file, then
click the reload icon on the extension's card.

## Credits and license

Original userscript: Nestor Qin, https://github.com/Neet-Nestor/Telegram-Media-Downloader
License: GNU GPLv3 (see `LICENSE`).
Changed on 2026-12-31: packaged userscript v2.02 as a browser extension by adding a manifest,
popup and icons. `tel_download.js` itself is unmodified.
