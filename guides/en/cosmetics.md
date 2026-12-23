# Cosmetics and equipment

The catalog defines an item. A grant records who owns it, why and until when. Equipment determines display order. A single item can go to many members for different durations.

For a title such as “🌙 Navigator”, enter text and emoji, choose text and background colors, then save and grant it. Members can equip it without downloading an image. Use the artwork steps below for an animated plate, frame, badge or bubble.

## Edit the catalog

Catalog editing and item grants require separate [permissions](doc:roles). On desktop, click the shield and choose **管理中心 → 装扮管理**. On mobile, open the catalog in the administration center.

1. Add an item, choose a type and enter a name. For an image-only title the name identifies the item in the catalog. The type stays fixed after saving.
2. If the item needs artwork, select **选择图片** and pick a PNG, JPEG or WebP up to 32 MiB. For Animated WebP, use either `.awebp` or `.webp`. The client extracts a still from the first frame, processes the artwork locally and uploads it directly to object storage. Identical uploads can reuse an existing object.
3. For frames and corner ornaments, drag a layer in the desktop preview to move it or drag its lower-right handle to scale it proportionally. Double-click the layer to reset its transform. Use the sliders for fine adjustments or expand **高级设置** for [rendering parameters](doc:assets).
4. Save the item before granting it. Deactivating an item immediately unequips it for everyone.

**If you saw “无法读取本机预览”** and the item is still unsaved, update the desktop app. Click **选择图片** or **更换图片**, select the original image once more and click **保存装扮**. You can leave your cache intact.

Earlier versions could miss the local preview after successfully uploading or reusing artwork. Desktop preview 23, iOS build 37 and Android build 26 fix this issue. The updated desktop editor keeps confirmed artwork and lets you save the item even when the preview is temporarily unavailable.

Choose **文字** to set separate text and background colors. **纯图片** displays the artwork at its original aspect ratio up to 19 logical pixels high. **图片加文字** places the title over a plate. Check legibility next to the nickname in the preview.

![Choosing a violet title with an emoji and previewing it on a member card](../../site/assets/studio-title.png)

Upload a bubble with the tail pointing right, as you would see your own message. Other people see the artwork mirrored horizontally. Text stays upright. Transparent pixels reveal the conversation background. Set opacity to 100% to preserve the original colors.

1. Drag **字** to the desired text position. Resize its square with the round handle at the lower right. A larger sample character makes the artwork smaller relative to the text. Chat font size stays the same.
2. Drag two horizontal and two vertical guides to set the stretch area. By default corners stay fixed, the top and bottom stretch horizontally, and the sides stretch vertically. The center expands with the message. Use the separate white grips when lines are close.
3. Choose **文字色** for body text and **链接色** for links. Compare short and long messages and check the corners and tail. Click the eye icon to enlarge the artwork.

![Editing nine-slice insets and viewing a chat bubble on desktop](../../site/assets/studio-bubble.png)

| Type | Main style fields |
|---|---|
| Avatar and UI backgrounds | Static base, optional animation and render settings |
| Profile frame | Full-card overlay, independent edge outsets, text color and optional fixed regions |
| Badge | Icon, description and sort order |
| Title | Standalone image, text with independent colors, or text over a plate |
| Avatar frame | Up to four extra layers, scale and offset |
| Chat bubble | Nine-slice insets, padding, text and link colors, optional corner |

Bubbles and profile frames have independent toggles for four corners and a section on each edge. For a crown at the top, turn on **上边** and drag both handles to bracket the crown. When the card grows, the pattern on either side stretches and the crown keeps its proportions.

The **profile frame** (资料卡边框) sits on top of the entire card. Leave the center transparent so the avatar, nickname and buttons stay visible. Choose a readable text color. Members can change the cover separately. The nine-slice guides control how the pattern stretches. Outsets control how far the frame extends past each edge.

Each outset ranges from 0 to 48 and defaults to 16. To make room for a crown, set the top, right, bottom and left to 24, 16, 12 and 16. Enable only **左右联动** (link left and right). Both links start off. Linking left and right copies the left value to the right. Linking top and bottom (**上下联动**) copies the top value to the bottom. Editing either linked edge then updates both.

| Platform | Adjust the outsets |
| --- | --- |
| Windows / macOS | Drag a preview edge and fine-tune its value under **边框向外延伸**. |
| Android | Drag a preview edge under **边框外扩** and use ± for 1 dp steps. |
| iPhone | Adjust each slider under **边框外扩** and use ± for 1 pt steps. |
| Web admin | Enter values under **边框向外延伸** and check the diagram. |

Older clients apply the largest outset to every edge. To check that layout, preview the frame with all four values set to the maximum you chose.

![Full profile frame with a crown and corner ornaments extending beyond the card](../../site/assets/profile-frame.png)

## Grant items to a group

On desktop, select **按组发放** next to an item and choose a role. On mobile, open **管理中心 → 按组发放装扮**, choose a role and select the item. Check the name, member count and expiry before confirming.

| Example | Choose | When membership changes |
| --- | --- | --- |
| A title for current hosts | 绑定用户组 (Bind to role) | New hosts get the item automatically. Leaving the role, expiry or removing the binding ends that grant. |
| A badge for this season’s participants | 批量发给个人 (Grant to current members) | Only current active members receive the item. They keep it until expiry or revocation, even after leaving the role. |

Removing a binding preserves grants from other roles or individual awards. Members decide whether to wear an item.

## Grant an item to one member

On desktop, enter the member ID and select **查看持有** to review current grants. Return to the catalog to grant an item. On mobile, start from the member detail screen. Leave the day count blank for an indefinite grant. Check the member and item before revoking. Expired and revoked grants leave both inventory and equipment.

Manual grants record the operator and `admin` source. The API expects a future Unix timestamp in seconds. An authorized [plugin](doc:wasm) can revoke only its own grants.

## Order equipment

Submit the whole ordered list of the member's `grant_id` values. Equip up to 16 titles, 16 badges and one item of each other kind. The same catalog item cannot appear twice. Public member cards and [channel messages](doc:messages) group `equipment` by type in the wearer's chosen order. References include the identifiers and display fields needed to render the item. Grant IDs, sources and expiration details stay private.

All four clients display the still first and play compatible animations when available. Text titles use `style.text`. Badges use their names. An image-only title reserves its label for accessibility and tooltips.

## Group grant API

This operation requires `COSMETICS_GRANT`. Request `GET /api/v1/admin/role-grants` for eligible groups, active member counts and existing bindings. Send `role_id`, `cosmetic_id` and `mode` to `POST /api/v1/admin/role-grants`. The optional `expires_at` is a future Unix timestamp in seconds.

Use `bind` to follow later membership changes or `individual` to grant the item to current active members only. To remove a binding, call `DELETE /api/v1/admin/role-grants/{id}` using the binding record ID. Other grants of the same item remain valid.
