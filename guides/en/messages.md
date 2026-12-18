# Channel messages, replies and pins

The main channel carries voice too. The current login session must be in the requested channel. Other devices on the account cannot read along. Sections have no message stream. Voice-only channels return empty lists and reject writes.

## Read channel state

`GET /api/v1/channels/{channel}` returns the channel instance, profile, permissions, revision, up to 32 messages and up to 12 public pins. Use `before` for older messages or `since` for changes. Never combine them. Merge an incremental result only when `delta=true`. If changes exceed one page, replace the current view with the latest snapshot. Keep recent messages and pins when paging backward.

Subscribe to [events](doc:events) and update by channel instance and message ID. Authors include a nickname, current [equipment](doc:cosmetics) and `profile_revision`. Treat a missing profile revision as zero. Apply a newer card to matching authors in both history and pins. Recheck after merging an older page. Preserve the channel revision and scroll position.

On `voice_required` or `channel_changed`, wait for voice confirmation. Never automatically resend an old draft to another channel.

## Send and reply

Send this shape to `POST /api/v1/channels/{channel}/messages`. Generate a new random `nonce` of 16 to 64 letters, digits, hyphens or underscores. Retry with the same nonce to get the same ID for that author and channel. Each author may send up to 60 messages per minute.

```json
{
  "nonce": "example-post-00001",
  "body": {
    "text": "**Ready** for round two?",
    "card": {
      "title": "Round two",
      "icon": "🎧",
      "fields": [{ "label": "Start", "value": "20:00" }]
    }
  }
}
```

Add a top-level `reply_to` with a visible message ID in the same instance. Cards allow up to eight fields. `InteractiveCardV1` is reserved for future authorized apps. Member submissions cannot contain callbacks or actions. See [rich text](doc:markup).

## Edit and moderate

Append `/{id}` to the messages path. Authors can PATCH a replacement body or DELETE their own message. Moderators may remove abusive messages. PUT to `/{id}/pin` to pin for the entire channel and DELETE to unpin. Withdrawal clears the content, public pin and quotation excerpt. Clients should invalidate cached copies too.
