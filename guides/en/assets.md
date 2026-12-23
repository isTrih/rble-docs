# Static, animated and nine-slice assets

Every image-backed [cosmetic](doc:cosmetics) needs a static image that can render independently. Only text titles can omit `asset` or send `null`. When `text_only` is true, render the text with `color` and skip image requests. The service validates AssetDescriptor and style fields. Clients choose a rendition they can display.

## Title variants

| Appearance | Catalog fields | Client rendering |
| --- | --- | --- |
| Text | Omit `asset` and provide `style.text` | When `text_only` is true, fit the label to its content |
| Image | Provide `asset` and omit `style.text` | When `image_only` is true, cap the height, preserve aspect ratio and use `label` for accessibility |
| Text over a plate | Provide both fields | Draw the label over the image |

Use `style.text_color` first and fall back to `style.color`. Set `style.background_color` independently. Use `#RRGGBB` or `#RRGGBBAA`, with opacity in the final byte. Public references provide `color` and `background_color`. Older servers omit the new fields, so clients fall back to the original plate rendering.

## Descriptor and formats

Object keys have at most 512 bytes. Separate nonempty segments with slashes. Use ASCII letters, digits, dots, hyphens and underscores. Reject single-dot and double-dot segments. Each dimension is 1 to 8192 pixels with at most 16,777,216 pixels in total. Static formats are `webp`, `avif`, `png` and `jpeg`.

Supply animation key and format together with a key distinct from the fallback. Allowed values are `rive`, `dotlottie`, `animated_webp`, `animated_avif`, `hevc_alpha` and `webm_alpha`. GIF is excluded. Rendering parameters include a 1 to 120000 ms duration, looping, opacity and normalized anchors from 0 to 1, scale from 0.05 to 8 and absolute offsets up to 4096.

The cosmetic editor detects Animated WebP from the file contents. Upload both `.awebp` and `.webp` animations as `image/webp` and set `animated_format` to `animated_webp`. The `static_key` points to the still generated from the first frame.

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
    "fixed_regions": {
      "corners": [true, true, true, true],
      "edges": [[300, 700], null, null, null]
    },
    "text_box": { "x": 40, "y": 24, "size": 32 },
    "padding": [12, 28, 12, 20],
    "text_color": "#193534",
    "link_color": "#005B61"
  }
}
```

`insets` lists source pixels in top, right, bottom, left order. Opposing insets must sum to less than the matching dimension. The 128 × 80 image above has vertical guides at x = 24 and 110 and horizontal guides at y = 16 and 64. Stretch the top and bottom horizontally, the sides vertically and the 86 × 48 center along both axes. By default all four corners stay at the template scale. Even a short message must reserve space for both corners and a stretchable center. Map the source guides to decoded frame pixels before drawing.

`text_box` marks the location of one sample character. `x` and `y` specify the top left. `size` is the positive side length of the square. All three values use source pixels. The entire square must fit in the image. Use a uniform scale of `min(16 / size, 128 / width, 96 / height)`. At 0.5 in this example, the space around the square becomes `[12, 28, 12, 20]` logical units. Keep this scale across message lengths and line counts. Text uses the normal chat font size.

Upload right-facing artwork as seen by the sender. For incoming messages, mirror the artwork horizontally and swap the left and right insets and text margins. Keep text upright. Use `text_color` for body text and `link_color` for links. Multiply image alpha by `render.opacity` and leave transparent areas clear. An optional `corner` ornament uses its own descriptor.

When `text_box` is present, the server also saves compatible `padding` capped at 32 per side for older clients. Legacy templates without a text box retain `padding` with a server limit of 1024 per side and a display range of 0 to 32.

Bubbles and profile frames accept optional `style.fixed_regions`. The corner flags run clockwise from the top left. Edges run top, right, bottom and left. A `null` edge stretches its entire span. Omitting the field keeps four fixed corners and no fixed edge intervals.

Here `[300,700]` protects the section between 30% and 70% of the top edge between the two vertical guides. Measure horizontal edges from the left and vertical edges from the top in thousandths. Require `0 < start < end < 1000`, positive edge thickness and at least three source pixels between the two perpendicular guides. The text box still sets the text position.

**Profile covers and frames** are stored separately. Members upload a `profile_cover` still, up to 4 MiB and 2048 pixels per side. After confirmation send `upload_id` to `PUT /api/v1/me/cover`. Use `DELETE /api/v1/me/cover` to remove it.

The catalog’s `profile_background` is a frame drawn on top of the whole card. Keep the center transparent, reserve space beyond the rounded clip and pass clicks through to the card. This example leaves extra room for a crown at the top. It links the left and right edges while keeping the top and bottom independent.

```json
{
  "kind": "profile_background",
  "name": "Crown",
  "asset": {
    "static_key": "frames/crown/base.webp",
    "static_format": "webp",
    "width": 400,
    "height": 480
  },
  "style": {
    "frame_outsets": [24, 16, 12, 16],
    "frame_links": [true, false],
    "frame_outset": 24
  }
}
```

Only `profile_background` accepts these three fields.

- `frame_outsets` lists top, right, bottom and left in that order. Each value is an integer from 0 to 48 in logical pixels. The slice `insets` still use source pixels.
- The first flag in `frame_links` links left and right. The second links top and bottom. Both default to `false`. Send equal values for each linked pair.
- If an older template lacks `frame_outsets`, apply `frame_outset` to all edges. If both are absent, use 16 for each edge. On save, the server writes the largest outset to `frame_outset` so older clients can apply it uniformly.

## Loading and caching

Use the member card's `asset_id` to request `GET /api/v1/assets/{id}` after sign-in. Compare `cosmetic.revision` with the card's `revision` before drawing. The `resources` map contains only confirmed files bound to this item, including extra layers and corners. Older clients can use `static_file`. Personal avatars have no catalog style. Typing an object key grants no read access.

Use a WebP, JPEG or PNG still. Native clients play Animated WebP with dimensions up to 1024 pixels per side, 2 to 36 frames and up to 24 million source pixels in total. Playback uses at most 320 pixels on the longer side and at least 100 ms per frame. Provide a compatible still for other motion formats. Uploaded renditions and downloaded images share the [local media cache](doc:chat).

## Client fallback

Paint `static_key` first. Freeze animations in game mode, with reduced motion, on decoder failure or on unsupported formats. Suspend submissions and release textures when hidden. Invalidate caches by asset ID and revision. Prepare renditions with the [direct upload flow](doc:media). Keep fetching and decoding away from the audio thread.
