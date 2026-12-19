# Channels and sections

One account has one active voice connection per server. Mixed rooms carry voice and chat. Voice-only rooms disable chat. Forums group text posts and replies and cannot be joined by voice or set as the default voice destination. A section is a heading with a position. It cannot be clicked, joined or selected as the default room.

## Create and organize

Create a room or forum in [mobile management](doc:admin) or the [console](doc:console). Forums appear directly in the directory. Its name must be unique among existing and pending rooms, with at most 48 characters. For voice rooms, the account service queues the operation and voice applies it to its own database. Refresh after `applied`. For `rejected` or `expired`, check permissions and the voice connection.

Add section titles, order them and put each channel in at most one section. A layout accepts 64 sections with titles of up to 48 characters. Choose an actual room as the default destination. Submit the layout `revision` when saving. On `layout_changed`, fetch the latest layout and merge.

## Edit the profile

Use a nickname of up to 48 characters, an optional emoji, a 512-character announcement and a 1024-character description. Clear the nickname to restore the native name. Authorized participants can send [messages](doc:messages) in the main and mixed rooms. Voice-only mode hides the composer and rejects writes on the server.

The default destination still respects [voice ACLs](doc:acl). The client gates transmission until the move is confirmed and preserves mic and speaker preferences. Test the default with a regular account.

## Before archiving

Move participants out, select another default and allow previous presence records to expire. You can archive a forum or an idle voice room created through the managed API. Root and inherited voice channels are protected. Messages belong to a channel instance. Reusing a numeric ID cannot inherit the old messages or channel overrides.
