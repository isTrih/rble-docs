# Channel messages, replies and pins

Fetch `GET /api/v1/community` for the visible directory. Key channels by `instance` and use the permitted members, announcements, excerpts and unread counts. Browsing is independent of audio. Authorized sessions can chat in ordinary rooms. Rooms guarded by a native ACL require voice admission on that device. Sections have no message stream. Voice-only rooms reject text.

## Read channel state

`GET /api/v1/channels/{channel}` returns the channel instance, profile, permissions, revision, up to 32 messages and up to 12 public pins. Use `before` for older messages or `since` for changes. Never combine them. Merge an incremental result only when `delta=true`. If changes exceed one page, replace the current view with the latest snapshot. Keep recent messages and pins when paging backward.

Subscribe to [events](doc:events) and update by channel instance and message ID. Authors include a nickname, current [equipment](doc:cosmetics) and `profile_revision`. Treat a missing profile revision as zero. Apply a newer card to matching authors in both history and pins. Recheck after merging an older page. Preserve the channel revision and scroll position.

On `voice_required`, wait for admission on this device. On `channel_changed`, fetch the directory again and evict the previous instance. Never automatically resend an old draft to another channel.

## Image geometry and photo stacks

At [direct upload](doc:media), send the primary image dimensions after orientation correction and compression. On send or edit, each image in `body.attachments` still carries only `kind` and `upload_id`. When reading history, deltas, pins or a topic opener, look for the optional read-only `content.image_sizes` array. A 1920 by 1080 image can have an entry such as `{"upload_id":42,"width":1920,"height":1080}`.

Match by `upload_id`, compute `width / height` and reserve space before requesting the thumbnail. Use a stable placeholder if the entry is missing or either dimension falls outside 1–8192. Replace only the image on decode. Existing messages require no rewrite. Omit this field from edits.

A message can have up to four attachments. Display two photos on their own side by side. Group three or more uploaded photos into a fixed-size stack in attachment order. Keep videos and external links separate. Use the selected upload ID for viewing, navigation and forwarding.

## Send and reply

Send this shape to `POST /api/v1/channels/{channel}/messages`. Generate a new random `nonce` of 16 to 64 letters, digits, hyphens or underscores. Retry with the same nonce to get the same ID for that author and channel. Each author may send up to 60 messages per minute.

```json
{
  "nonce": "example-post-00001",
  "body": {
    "text": "**Ready** for round two?"
  }
}
```

Add a top-level `reply_to` with a visible message ID in the same instance. Only authorized [bots](doc:bots) and [plugins](doc:wasm) can send notification cards. Members can read these cards and cannot edit them. `InteractiveCardV1` is reserved for future authorized apps. See [rich text](doc:markup).

## Forums and threads

Call `POST /api/v1/channels/{channel}/topics`. Use `post` with a new message nonce and body in a forum, or `source` with the ID of a visible top-level message in a mixed room. Supply exactly one of them. Titles accept 96 characters. Include up to six unique tags of at most 24 characters each.

Pass `topic` when reading or sending replies. Topics sort by pin and last activity. Page with `topics_before`. Use `PATCH /api/v1/channels/{channel}/topics/{id}` to pin, lock or archive. Advance the read marker through a visible message with `PUT /api/v1/channels/{channel}/read/{id}`. A stale device cannot move it backwards.

## Edit and moderate

Append `/{id}` to the messages path. Authors can PATCH a replacement body or DELETE their own message. Moderators may remove abusive messages. PUT to `/{id}/pin` to pin for the entire channel and DELETE to unpin. Withdrawal clears the content, public pin and quotation excerpt. Clients should invalidate cached copies too.
