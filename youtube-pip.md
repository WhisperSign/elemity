# YouTube userscripts (Grok)

Compactify-aware fixes for `m.youtube.com`, plus the new desktop watch UI.

## YouTube Picture-in-Picture (Grok)

Install: https://raw.githubusercontent.com/WhisperSign/elemity/main/youtube-picture-in-picture.user.js

- Restores the Compactify action row when YouTube hides it
- Main chips: Like / Dislike / PiP / ⋮
- Moves Share into the overflow menu

## Return YouTube Dislike (Grok)

Install: https://raw.githubusercontent.com/WhisperSign/elemity/main/return-youtube-dislike-mobile.user.js

- Shows like + dislike counts on Compactify / slim icon buttons
- On the new desktop watch UI, replaces the native like label and adds the missing dislike count
- Uses https://returnyoutubedislikeapi.com
- Current version: 1.0.7. Safari Userscripts needs this version or newer; 1.0.5 leaves the desktop dislike button empty
- Disable or ignore the stock Anarios mobile path if it conflicts; this script targets the new DOM where `.button-renderer-text` is gone

## Layouts covered

- New mobile Compactify action bar
- Legacy mobile slim action bar
- New desktop watch action bar (`segmented-like-dislike-button-view-model`)
