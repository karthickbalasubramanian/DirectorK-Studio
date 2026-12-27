# Director K Studio · Muse Video 2

**[Open the studio](https://director-k-studio-gnani.piledferret2048.chatgpt.site/muse)**

Sign in with the authorized account to use the video editor. The same address works on mobile and desktop.

1. Add reference images in order and describe the shot. Tap a numbered image tag to include it in the prompt.
2. Set a duration from 4 to 45 seconds. Camera motion is optional.
3. For 31–45 seconds, write the first 15 seconds in Opening. Add an optional prompt for the continuation. Keep the tab open so it can start the second generation.
4. Select **Generate video** and review the duration. When the video is ready, play it or choose **Download MP4**. Use **Recent videos** to reopen earlier shots while available.

The public repository contains the editor and a GitHub Pages entry in `docs/index.html`. The authenticated service handles generation and key storage. The browser joins compatible H.264/AAC tracks with [Mediabunny 1.66.8](https://www.npmjs.com/package/mediabunny/v/1.66.8) bundled from `join.mjs`. Each part is also available separately.
