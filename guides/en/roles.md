# Roles and permission bits

Each account inherits Member and can hold several other roles. Global grants combine with bitwise OR. Scoped overrides follow priority. API masks are decimal strings.

## Who can change the defaults

Starting at schema 18, new communities use Member mask `"3841"` for voice, viewing channels, sending messages, starting topics and uploading media. Upgrades add bit 11 once while retaining the existing grants and overrides. Disabling uploads survives a restart. Photos, videos and avatars use bit 11. Channel file uploads use bit 23.

Only a holder of the built-in Owner role may edit Member permissions or change overrides targeting Member. Everyone inherits Member. Its name, priority and metadata are fixed. Owner permissions are locked. Role management, a matching mask or a high custom priority cannot substitute for ownership. Clients read `can_edit_permissions` for the current actor. The server checks authority again on write.

## Read the bit positions

Bits start at zero. A single mask is `1 << bit`. Use `BigInt` in JavaScript. Viewing members and managing invitations together yields `"10"`. Unknown bits are rejected.

| Bit | Identifier | Mask | Permission |
|---|---|---|---|
| 0 | `VOICE_CONNECT` | `1` | Connect to voice |
| 1 | `MEMBERS_VIEW` | `2` | View members |
| 2 | `USERS_MANAGE` | `4` | Manage accounts |
| 3 | `INVITES_MANAGE` | `8` | Manage invitations |
| 4 | `ROLES_MANAGE` | `16` | Manage roles |
| 5 | `COSMETICS_MANAGE` | `32` | Manage cosmetics |
| 6 | `COSMETICS_GRANT` | `64` | Grant or revoke cosmetics |
| 7 | `AUDIT_READ` | `128` | Read audit log |
| 8 | `CHANNEL_VIEW` | `256` | View channels |
| 9 | `MESSAGES_SEND` | `512` | Send messages |
| 10 | `THREADS_CREATE` | `1024` | Create topics |
| 11 | `MEDIA_UPLOAD` | `2048` | Upload media |
| 12 | `MENTION_ALL` | `4096` | Mention everyone |
| 13 | `MESSAGES_MODERATE` | `8192` | Moderate messages |
| 14 | `CONFIG_PUBLISH` | `16384` | Publish config |
| 15 | `RELEASE_PUBLISH` | `32768` | Publish releases |
| 16 | `PLUGINS_MANAGE` | `65536` | Manage plugins |
| 17 | `BOTS_MANAGE` | `131072` | Manage bots |
| 18 | `IP_HISTORY_VIEW` | `262144` | View IP history of other accounts (Owner only) |
| 19 | `CHANNELS_MANAGE` | `524288` | Manage channels |
| 20 | `MESSAGES_PIN` | `1048576` | Manage public pins |
| 21 | `MEDIA_MANAGE` | `2097152` | Review storage and remove media |
| 22 | `STATUS_VIEW` | `4194304` | Inspect service health and presence counts |
| 23 | `FILES_UPLOAD` | `8388608` | Upload [channel files](doc:files) |

Bit 12 controls role and everyone mentions. Bit 14 controls preview, publication and rollback of [client configuration](doc:config-cloud). Previewing another member also requires bits 1 and 2. Bits 15, 16 and 17 govern release publication, WASM plugins and bots respectively. Bit 18 requires the built-in Owner. Everyone can inspect their own records. `metadata` must be a JSON object of at most 4096 serialized bytes.

## Apply overrides

1. Combine Member and assigned roles. Reject a disabled account or invalid session first.
2. Traverse the scopes supplied by the operation. Channel chat applies `server` then `channel`. The `group` and `resource` scopes are reserved.
3. Within each scope apply lower priorities first, higher priorities next, and user overrides last. Deny wins at equal priority.
4. Allow and Deny cannot overlap within a rule. Setting both to `"0"` removes it, restoring inheritance.

For a read-only announcement room, apply `deny="512"` to Member and `allow="512"` to a higher-priority editor role. Check [native text permission](doc:acl) too, and keep the room in mixed mode.

## Prevent privilege escalation

Delegated roles must rank below the actor and contain only permissions the actor has. Scoped overrides cannot create global administration powers. Removing a denial also requires the corresponding permission. Granting or revoking a role forces a new sign-in for the target. Verify using a second test account in the [console](doc:console).

## Update and delete groups

The API calls a group a role. Administrators with `ROLES_MANAGE` can manage custom roles and members within their authority.

- `POST /api/v1/admin/roles/batch` accepts 1 to 100 distinct user IDs in `users`. Across `add` and `remove`, provide 1 to 16 distinct custom role IDs. A role can appear in only one list. The service checks every target before committing the batch. The response counts changed members in `affected` and the rest in `unchanged`. Only changed members have to sign in again.
- `DELETE /api/v1/admin/roles/{id}` removes a custom group, memberships, corresponding overrides and cosmetics granted through that binding. It keeps accounts and independent grants. The retired role ID cannot be assigned again.

See [cosmetics](doc:cosmetics) for the difference between binding an item to a group and issuing individual grants.
