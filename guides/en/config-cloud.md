# Remote configuration and icons

Phase four resolves a snapshot for each device. It can specify colors, font preferences, backgrounds, launch art, banners, flags and entry points. The server independently authorizes every operation.

## Resolve layers

Apply global defaults, level tier, role or group, platform and version, user, then device. Within a layer, use explicit priority and stable ID. Merge objects recursively, replace arrays and use explicit deletion markers. Use UTC windows and stable rollout buckets so reconnections preserve assignment.

Preview matching rules, origins and the final diff for a target device and user. Record the publisher and revision. End an event or roll back with a fresh revision and an auditable history.

## Transport and fallback

Signpost snapshots with `schema_version`, `revision` and a checksum of canonical content. Fetch with HTTP and ETag. The [event stream](doc:events) only announces changes. If validation fails, use the last valid cache and then the bundled theme. Local game mode keeps [static assets](doc:assets) in control. Config cannot override audio priorities or force continuous repaints.

## Change icons

`preset_icon_id` selects a bundled icon. Windows and macOS may also receive `custom_icon_key`. iOS uses CFBundleAlternateIcons and Android uses activity-alias. Compare the device's `icon_pack_version` to `min_icon_pack_version`. If the icon is missing, keep a compatible preset and suggest an [update](doc:release).
