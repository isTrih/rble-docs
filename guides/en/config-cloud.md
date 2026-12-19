# Community themes and icons

Desktop preview 5, Android build 6 and iPhone build 11 can display a community's welcome text, colors, font, background and shortcuts. A live theme change preserves the current call, microphone and speaker state. Mobile clients keep the light appearance.

## Choose whether to follow the app icon

Use **图标跟随服务器** in iPhone settings or the Android **我的** tab. On iPhone it starts off because iOS may show a system notice. Android enables it by default. Phones wait until the call ends and the app is in the foreground. Desktop clients change the window and tray icons. macOS also updates the running app in the Dock.

Classic, Mint and Sunset ship with the app. If the requested preset needs a newer icon pack, the app falls back to Classic and suggests an [update](doc:release). Themes leave operating system appearance settings alone.

## Publish an event theme

1. Open **客户端云控** from mobile management, the settings icon in the desktop sidebar or the [web console](doc:console). Confirm the server and your [publish permission](doc:roles).
2. Add a rule with a stable ID such as `league`. For a first trial, target your account or device. Pick a welcome message, accent color and icon, then save to the draft.
3. Preview locally or choose a device. Check the matching rules and the merged result. Previewing another member requires both member lookup and account management. Other members still see the current theme.
4. For a scheduled event, select local start and end times on mobile or in the console. Simulate dates on both sides of the window. Check the audience and rollout percentage, then publish and confirm.
5. The previous appearance returns when the event expires. To end it early, restore an earlier revision or the built-in defaults in the history. A restore creates a new revision and audit entry.

If another administrator publishes first, the server rejects the stale draft. Keep a copy of your edits, reload the latest document and merge them. Drafts are local to the editor.

## Resolve overlapping rules

From lowest to highest priority, the layers are everyone, level range, role or custom group, platform and version, member, then device. Within each layer the server sorts by priority and then ID, both ascending. Objects merge by field. Arrays, icons and images are replaced as a unit. Omit a field to inherit its value or use `null` to clear it.

Rollout uses a stable account and rule ID pair. Expanding from 10% to 20% keeps the first group. Changing the ID reshuffles the group. Display flags and shortcuts cannot grant permissions. Game mode uses stills and hidden views suspend animation.

## Use rule JSON

The desktop rule list, mobile advanced settings and web console share the same fields. The following example can replace an empty desktop rule list. Use the advanced field only for settings outside the form.

```json
[
  {
    "id": "league",
    "target": { "kind": "platform", "platform": "windows", "version": ">=0.1.0, <1.0.0" },
    "priority": 10,
    "rollout": 1000,
    "settings": {
      "welcome": "Rble League · 20:00",
      "colors": { "accent": "#03624C", "tint": "#E7F6EE" },
      "font": "rounded",
      "icon": { "preset_icon_id": "mint", "min_icon_pack_version": 2 },
      "shortcuts": ["files", "sound"]
    }
  }
]
```

A document holds up to 128 rules. A `rollout` of 10000 means everyone. UTC Unix seconds specify an inclusive start and an exclusive end. Platform rules match app versions using SemVer ranges. Each custom group holds up to 256 members.

Backgrounds (`background`) and welcome art (`splash`) reference confirmed public cosmetic assets. Include a `static_key` and optionally an `animated_key` from the same upload. A desktop `custom_icon_key` must reference an icon upload. Use object keys from [direct uploads](doc:media). The service rejects chat attachments, private files and arbitrary URLs. Animated WebP backgrounds play within a fixed decoding budget. Unsupported or oversized animations use the [still](doc:assets). Theme files share the account cache and its [clear action](doc:chat).

## Connect a client

Identity schema 14 supports these [REST endpoints](doc:api) under `/api/v1`.

| Request | Behavior |
| --- | --- |
| `GET /api/v1/client-config` | Resolve the session account and device. A matching `If-None-Match` returns 304. |
| `GET /api/v1/admin/config` | Read the rules and up to 30 recent revisions. |
| `POST /api/v1/admin/config/preview` | Preview with `account`, `device_id` and optional `rules` and `at`. No writes occur. |
| `PUT /api/v1/admin/config` | Submit `expected_revision` and the full `rules` array. A conflict returns 409. |
| `POST /api/v1/admin/config/rollback` | Submit `expected_revision` and a target `revision`. Use 0 for built-in defaults. |

A snapshot carries `schema_version`, `revision`, `next_change`, `settings`, `icon_update_required`, `resources` and a SHA-256 checksum. The shared Rust client validates the snapshot and downloads only relevant files. A [change event](doc:events) triggers a refresh. If validation fails, a valid cached snapshot lasts until expiry, then the app uses its built-in appearance. Config cannot run scripts or change audio settings.
