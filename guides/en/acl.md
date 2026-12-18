# Native voice ACLs

Voice ACLs define user and group access on each channel. Account roles apply independently. A member who can connect to the server can still lack permission to enter or speak in a particular room.

## Trace the channel tree

Inspect inheritance from root to destination. Record whether each rule applies here, to descendants, and who belongs to the selected group at this point. A child can deny access allowed on its parent. Native ACL ordering and bit positions differ from account masks.

| Symptom | Check native permissions |
|---|---|
| Visible but cannot join | Traverse, Enter |
| Can hear but cannot talk | Speak, server mute and suppression |
| Voice works but text fails | TextMessage, then mixed mode and account permissions |
| Cannot administer native rules | Write ACL and corresponding management rights |

## Combine with account permissions

[Roles](doc:roles) control voice tickets and channel messaging. The voice process confirms the actual room and TextMessage permission before accounts lets that device post. Hiding a channel from the directory alone cannot enforce an Enter denial.

## Test a change

On an isolated copy, prepare one allowed and one denied member. Test the default destination, voluntary moves, the previous room after denial and reconnects. Preserve a recovery path for administrators. The Rble console handles [channel layout](doc:channels) and application permissions. A full upstream ACL editor is outside this build.
