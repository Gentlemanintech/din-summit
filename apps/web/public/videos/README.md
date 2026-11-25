# Hero video assets

The approved source is `UNIDO_2.mp4`, supplied by the user in Google Drive (file ID `1hyFhWOSsiqz2RF_UKd5Xps71Z8BEXUTN`). The original is approximately 1.15 GB and 8 minutes 30 seconds long.

`din-preview.mp4` is an 18-second silent excerpt from 00:30–00:48, optimized to 960×540, 24 fps H.264, approximately 441 KB. The poster is a frame from this excerpt. The hero loops this preview muted, with reduced-motion support and offscreen/hidden-tab pausing.

Watch full video mounts the Google Drive embedded player only when opened. Closing the modal removes the embedded player and resumes appropriate preview playback. Drive may require pressing its own play control. The native dialog supports Escape and focus containment.

Later, set `HERO_FULL_VIDEO_SRC` to an approved direct MP4/WebM URL to use native playback instead of Drive. Set `HERO_PREVIEW_VIDEO_SRC` to replace the excerpt and `HERO_VIDEO_CAPTIONS_SRC` for reviewed WebVTT captions in the native player. The media view model in `src/content/media.ts` is the future CMS integration boundary; no admin is implemented.

Host the full film on suitable media storage/CDN before production; do not commit the 1.15 GB original. Drive embeds depend on the file remaining publicly viewable.
