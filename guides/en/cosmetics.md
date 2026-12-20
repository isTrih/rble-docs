# Cosmetics and equipment

The catalog defines an item. A grant records who owns it, why and until when. Equipment determines display order. A single item can go to many members for different durations.

For a title such as “🌙 Navigator”, enter text and emoji, choose a text color, save and grant it. Members can equip it without downloading an image. Use the artwork steps below for an animated plate, frame, badge or bubble.

## Edit the catalog

Catalog editing and item grants require separate [permissions](doc:roles). On desktop, go to **装扮 → 管理装扮**. On mobile, open the catalog in the administration center.

1. Add an item, choose a type and enter a name. Titles also need display text. The type stays fixed after saving.
2. Select **选择图片** and pick a PNG, JPEG or WebP. The client processes the image locally and uploads it directly to object storage. Animated WebP generates a still automatically. Repeating the same upload can reuse an existing object.
3. Check the preview, dimensions and active status. For advanced styling, expand the manual fields and see the [asset descriptor](doc:assets).
4. Save the item before granting it. Deactivating an item immediately unequips it for everyone.

| Type | Main style fields |
|---|---|
| Avatar, profile and UI backgrounds | Static base, optional animation and render settings |
| Badge | Icon, description and sort order |
| Title | Custom text, color or gradient, nameplate artwork |
| Avatar frame | Up to four extra layers, scale and offset |
| Chat bubble | Nine-slice insets, padding, text and link colors, optional corner |

## Grant and revoke

On desktop, enter the member ID and select **查看持有** to review current grants. Return to the catalog to grant an item. On mobile, start from the member detail screen. Leave the day count blank for an indefinite grant. Check the member and item before revoking. Expired and revoked grants leave both inventory and equipment.

Manual grants record the operator and `admin` source. The API expects a future Unix timestamp in seconds. An authorized [plugin](doc:wasm) can revoke only its own grants.

## Order equipment

Submit the whole ordered list of the member's `grant_id` values. Equip up to 16 badges and one item of every other kind. The same catalog item cannot appear twice. Public member cards and [channel messages](doc:messages) group `equipment` by type in the wearer's chosen order. Each reference exposes only `id`, `asset_id`, `revision` and an optional `label`. Grant IDs, sources and expiration details stay private.

All four clients display the still first and play compatible animations when available. A title uses `style.text` and a badge uses its name. Display `label` as plain text and hide it when an older server omits the field.
