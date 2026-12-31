# Media Downloader for Telegram Web

A browser extension that adds a download button for photos, videos, GIFs, stories and voice
messages on Telegram Web. Not affiliated with Telegram.

## Try it locally

Unzip, open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and pick the
folder that contains `manifest.json`. Refresh any open Telegram Web tab.

## Security changes from the original v2.02

- A sender can no longer make a download save as a program, script or web page.
- Hidden and text-reversing characters that disguise a file type are removed from names.
- Windows reserved names, leading or trailing dots and over-long names are handled.
- Only media served by Telegram Web itself is fetched, and redirects are refused.
- Malformed file details can no longer break the download button.
- The extension will not run twice alongside the original userscript.
- The popup runs no scripts, and its security policy blocks them.

## License

Copyright (C) 2026 Nourash Azmine Chowdhury (modifications, made 2026-12-31).
Based on Telegram Media Downloader v2.02, Copyright (C) Nestor Qin,
https://github.com/Neet-Nestor/Telegram-Media-Downloader

GNU General Public License, version 3. See `LICENSE`. There is no warranty.
