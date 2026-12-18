# Cosmetics and equipment

The catalog defines an item. A grant records who owns it, why and until when. Equipment determines display order. A single item can go to many members for different durations.

## Edit the catalog

Catalog editing and item grants require separate [permissions](doc:roles). Set a name, description, sort order, style and [asset descriptor](doc:assets). Every item needs a static image. Refer to prepared resources by object key. Accounts accepts metadata only.

| Type | Main style fields |
|---|---|
| Avatar, profile and UI backgrounds | Static base, optional animation and render settings |
| Badge | Icon, description and sort order |
| Title | Custom text, color or gradient, nameplate artwork |
| Avatar frame | Up to four extra layers, scale and offset |
| Chat bubble | Nine-slice insets, padding, text and link colors, optional corner |

## Grant and revoke

A manual grant records the operator and `admin` source. Use a future Unix timestamp in seconds for expiry, or leave it empty for an indefinite grant. Expired and revoked grants disappear from effective inventory and equipment. Level unlocks and plugin grants await future rule processing.

## Order equipment

Submit the whole ordered list of the member's `grant_id` values. Equip up to 16 badges and one item of every other kind. The same catalog item cannot appear twice. Public member cards and [channel messages](doc:messages) group `equipment` by type in the wearer's chosen order. Each reference exposes only `id`, `asset_id`, `revision` and an optional `label`. Grant IDs, sources and expiration details stay private.

Desktop and iOS show plain text for titles and badges. The title uses `style.text` and a badge uses its name. Hide missing labels when reading older data. This build supports both static and animated asset descriptors. Full animation playback is pending.
