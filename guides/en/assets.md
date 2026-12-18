# Static, animated and nine-slice assets

Every [cosmetic](doc:cosmetics) needs a static image that can render independently. The service validates AssetDescriptor and style fields. Clients choose a rendition they can display.

## Descriptor and formats

Object keys have at most 512 bytes. Separate nonempty segments with slashes. Use ASCII letters, digits, dots, hyphens and underscores. Reject single-dot and double-dot segments. Each dimension is 1 to 8192 pixels with at most 16,777,216 pixels in total. Static formats are `webp`, `avif`, `png` and `jpeg`.

Supply animation key and format together with a key distinct from the fallback. Allowed values are `rive`, `dotlottie`, `animated_webp`, `animated_avif`, `hevc_alpha` and `webm_alpha`. GIF is excluded. Rendering parameters include a 1 to 120000 ms duration, looping, opacity and normalized anchors from 0 to 1, scale from 0.05 to 8 and absolute offsets up to 4096.

## Bubble example

```json
{
  "kind": "chat_bubble",
  "name": "Tide",
  "asset": {
    "static_key": "bubbles/tide/base.webp",
    "static_format": "webp",
    "animated_key": "bubbles/tide/glow.riv",
    "animated_format": "rive",
    "width": 128,
    "height": 80,
    "render": { "looping": true, "opacity": 0.95 }
  },
  "style": {
    "insets": [16, 18, 16, 24],
    "padding": [12, 16, 12, 20],
    "text_color": "#193534",
    "link_color": "#005B61"
  }
}
```

Arrays use source pixels in top, right, bottom, left order. Preserve corners and stretch only edges and center. Opposing `insets` must sum to less than the matching dimension. Each `padding` value is at most 1024. Colors use a hash followed by six or eight hex digits. An optional `corner` needs its own descriptor.

## Client fallback

Paint `static_key` first. Freeze animations in game mode, with reduced motion, on decoder failure or on unsupported formats. Suspend submissions and release textures when hidden. Invalidate caches by asset ID and revision. Prepare renditions with the planned [direct upload flow](doc:media). Keep fetching and decoding away from the audio thread.
