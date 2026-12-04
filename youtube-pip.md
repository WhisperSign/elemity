# YouTube mobile userscripts (Grok)

Compactify-aware fixes for `m.youtube.com`.

## YouTube Picture-in-Picture (Grok)

Install: https://raw.githubusercontent.com/WhisperSign/elemity/main/youtube-picture-in-picture.user.js

- Restores the Compactify action row when YouTube hides it
- Main chips: Like / Dislike / PiP / ⋮
- Moves Share into the overflow menu

## Return YouTube Dislike (Grok)

Install: https://raw.githubusercontent.com/WhisperSign/elemity/main/return-youtube-dislike-mobile.user.js

- Shows like + dislike counts on Compactify / slim icon buttons
- Uses https://returnyoutubedislikeapi.com
- Disable or ignore the stock Anarios mobile path if it conflicts; this script targets the new DOM where `.button-renderer-text` is gone

## Layouts covered

- New mobile Compactify action bar
- Legacy mobile slim action bar
