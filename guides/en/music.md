# Channel jukebox and interactive cards

The Rust types for a jukebox and interactive cards live in `crates/rble-protocol/src/chat.rs`. The first build defines interfaces only. It has no playback process, media receiver, callback route or remote execution entry point.

## Commands and state

`JukeboxV1` exposes `command` and `now_playing`. The authorized host supplies the current channel instance and verified actor. Ignore self-reported identity. `JukeboxCommandV1` includes `enqueue`, `remove`, `vote_skip`, `pause` and `resume`. Accept only controlled catalog track IDs. This example shows a protocol value.

```json
{ "op": "enqueue", "track_id": "demo-track-01" }
```

`NowPlayingV1` carries instance, revision, queue item ID, title, requester, position in milliseconds and pause state. Invalidate old state on a move. Future playback traffic needs a separate budget with speech taking priority.

## Interactive cards

`InteractiveCardV1` combines an app ID, a display card and actions. Actions carry only `action_id` and a label. The host must recheck user, channel, app and action permissions before dispatch to an [authorized application](doc:wasm). [Channel messages](doc:messages) can display older cards. Members cannot send or edit cards.
