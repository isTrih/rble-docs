# Channels and sections

One account has one active voice connection per server. Mixed rooms carry voice and chat. Voice-only rooms disable chat. Forums group text posts and replies and cannot be joined by voice or set as the default voice destination. A section is a heading with a position. It cannot be clicked, joined or selected as the default room.

## Create and organize

Open **频道与论坛** in the desktop or mobile [management center](doc:admin), or use the [console](doc:console) to create a room or forum. Forums appear directly in the directory. Choose a name of up to 48 characters, unique among existing and pending rooms. For voice rooms, the account service queues the operation and voice applies it to its own database. Refresh after `applied`. For `rejected` or `expired`, check permissions and the voice connection.

Add section titles, order them and put each channel in at most one section. A layout accepts 64 sections with titles of up to 48 characters. Choose an actual room as the default destination. Submit the layout `revision` when saving. On `layout_changed`, fetch the latest layout and merge.

## Edit the profile

Allow up to 48 characters for the nickname, 512 for the announcement and 1024 for the description. Clear the nickname to restore the native name. Authorized participants can send [messages](doc:messages) in the main and mixed rooms. Voice-only mode hides the composer and rejects writes on the server.

In **频道与论坛**, select the channel and follow the row for your device.

| Device | Pick a picture | Confirm crop | After upload |
|---|---|---|---|
| Windows, Mac | 上传频道头像 / 更换头像 | 确认上传 | 保存设置 |
| iPhone | 选择频道图片 | 使用 | 保存 |
| Android | 上传频道图标 | 使用 | 保存频道 |

Drag and zoom to frame the picture. **重置** centers it again. **Save the channel profile after the upload finishes** to apply the new icon. To restore the fallback emoji, remove the picture and save again. Leave the fallback blank or enter a single emoji.

Changing the image requires `CHANNELS_MANAGE`. Request a `channel_icon` upload with the channel instance in `channel`. Use a square still up to 2048 pixels per side and 4 MiB. After confirmation, submit the operator’s `upload_id` for this channel as `icon_upload_id` with the profile and current revision. Omit it to keep the current image or send `0` to remove it. Listings and details include the reference. Reads enforce channel visibility.

The default destination still respects [voice ACLs](doc:acl). The client gates transmission until the move is confirmed and preserves mic and speaker preferences. Test the default with a regular account.

## Before archiving

Move participants out, select another default and allow previous presence records to expire. You can archive a forum or an idle voice room created through the managed API. Root and inherited voice channels are protected. Messages belong to a channel instance. Reusing a numeric ID cannot inherit the old messages or channel overrides.
