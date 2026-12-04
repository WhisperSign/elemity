# YouTube Picture-in-Picture (Grok)

Userscript that adds a Picture-in-Picture button next to Like / Share on YouTube.

Based on [dinoosauro/yt-picture-in-picture-trigger](https://github.com/dinoosauro/yt-picture-in-picture-trigger) / [Greasy Fork 520451](https://greasyfork.org/scripts/520451-youtube-picture-in-picture).

## What broke

YouTube’s 2026 mobile web UI replaced `.slim-video-action-bar-actions` with:

`yt-compactify-video-action-bar-view-model` → `.ytCompactifyVideoActionBarViewModelActionButtons`

The old script only looked for the slim bar, so the button disappeared.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/), [Violentmonkey](https://violentmonkey.github.io/), or Userscripts (iOS).
2. Open:

   https://raw.githubusercontent.com/WhisperSign/elemity/main/youtube-picture-in-picture.user.js

3. Confirm install. Disable or remove the old Greasy Fork copy so they don’t conflict.

## Layouts covered

- New mobile Compactify action bar
- Legacy mobile slim action bar
- Desktop `#top-level-buttons-computed`
