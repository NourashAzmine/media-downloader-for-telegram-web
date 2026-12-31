# Media Downloader for Telegram Web

A browser extension that adds a download button for photos, videos, GIFs, stories and voice messages on Telegram Web. No Tampermonkey needed, and it collects no data.

Only save content you own or have permission to keep. This project is not affiliated with Telegram.

## Install

1. Click **Code > Download ZIP** on this page and unzip it somewhere permanent.
2. Open `chrome://extensions` (in Edge, `edge://extensions`) and turn on **Developer mode**.
3. Click **Load unpacked** and choose the `extension` folder.
4. Refresh any open Telegram Web tab.

Works in Chrome, Edge, Brave, Opera and other Chromium browsers, version 111 or newer. A Firefox package is included but has not been tested in Firefox yet.

## Use

Open a photo, video or story on [Telegram Web K](https://web.telegram.org/k/) and click the download button in its toolbar. For voice messages, play the message and use the button in the player bar at the top. Keep the tab open until the download finishes.

## What's in this repository

| Folder | Contents |
|---|---|
| `extension` | Source code, with the Chrome, Edge and Opera manifest |
| `firefox` | The manifest that replaces it for Firefox |
| `ready-to-upload` | Packages for the browser stores |
| `store` | Listing text and images |
| `tests` | Automated tests |

To run the tests: `npm ci`, `npx playwright-core install chromium`, then `npm test`.

## Changes from the original

- Packaged as a standalone extension.
- A sender can no longer make a download save as a program or web page, or hide its real file type.
- Reserved, hidden and over-long file names are cleaned up.
- Media is fetched only from Telegram Web itself.
- Bad file details no longer break the download button.

## License

Copyright (C) 2026 Nourash Azmine Chowdhury (modifications, made 31 December 2026).

Based on [Telegram Media Downloader](https://github.com/Neet-Nestor/Telegram-Media-Downloader) v2.02, copyright (C) Nestor Qin.

Released under the GNU General Public License, version 3, with no warranty. See [LICENSE](LICENSE). Privacy policy: [PRIVACY.md](PRIVACY.md).
