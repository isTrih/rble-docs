# Channels and sections

One account has one active voice connection per server. Mixed rooms carry voice and chat. Voice-only rooms disable chat. Forums group text posts and replies and cannot be joined by voice or set as the default voice destination. A section is a heading with a position. It cannot be clicked, joined or selected as the default room.

## Create and organize

Create a room or forum in [mobile management](doc:admin) or the [console](doc:console). Forums appear directly in the directory. Its name must be unique among existing and pending rooms, with at most 48 characters. For voice rooms, the account service queues the operation and voice applies it to its own database. Refresh after `applied`. For `rejected` or `expired`, check permissions and the voice connection.

Add section titles, order them and put each channel in at most one section. A layout accepts 64 sections with titles of up to 48 characters. Choose an actual room as the default destination. Submit the layout `revision` when saving. On `layout_changed`, fetch the latest layout and merge.

## Edit the profile

Allow up to 48 characters for the nickname, 512 for the announcement and 1024 for the description. In **频道与论坛**, choose a channel, select **上传频道头像** or **更换头像**, pick a picture and save. Select **恢复图标** and save to restore the optional fallback emoji. Clear the nickname to restore the native name. Authorized participants can send [messages](doc:messages) in the main and mixed rooms. Voice-only mode hides the composer and rejects writes on the server.

Changing the image requires `CHANNELS_MANAGE`. Request a `channel_icon` upload with the channel instance in `channel`. Use a square still up to 2048 pixels per side and 4 MiB. After confirmation, submit the operator’s `upload_id` for this channel as `icon_upload_id` with the profile and current revision. Omit it to keep the current image or send `0` to remove it. Listings and details include the reference. Reads enforce channel visibility.

The default destination still respects [voice ACLs](doc:acl). The client gates transmission until the move is confirmed and preserves mic and speaker preferences. Test the default with a regular account.

## Before archiving

Move participants out, select another default and allow previous presence records to expire. You can archive a forum or an idle voice room created through the managed API. Root and inherited voice channels are protected. Messages belong to a channel instance. Reusing a numeric ID cannot inherit the old messages or channel overrides.
