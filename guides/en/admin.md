# Manage a community

Open the shield in the channel header to reach **管理中心** (Management). On iPhone you can also select your avatar. On Android open **我的** (Me). Each account sees the tools its roles allow.

## Run the community from your phone

![Management on an iPhone showing the available tools](../../site/assets/manager.png)

| Task | Where to start |
| --- | --- |
| Find a member, check presence or review devices | Open **成员管理** and search by nickname, username or ID. Select the member. |
| Reset a password, sign someone out, disable or enable an account | Confirm the target on the member page. Deliver the one-time reset code privately. |
| Invite a member | Open **邀请码**, set a lifetime and use count, then share the invitation privately. You can revoke it early. |
| Delegate tasks | Create a role in **角色与权限** and assign it on the member page. Use **权限覆写** for individual channel rules. |
| Set the default voice room, groups and announcements | Open **频道与论坛**. Headings organize the list. Forums only carry text and attachments. |
| Grant a badge or title | In **装扮库**, provide a still and optional animation. Grant, expire or revoke it on the member page. |
| Set a theme or welcome message | Open [Client configuration](doc:config-cloud), add a rule and preview it before publishing. Set an end time or restore an earlier revision. |
| Announce an update | Open [版本分发](doc:release), preview the signed manifest for a channel and confirm. |
| Moderate uploads | In **媒体存储**, filter by account ID and check the upload ID and purpose before removal. Cached copies may persist. |
| Check presence and changes | **运行状态** shows voice and messaging presence. A dash means the voice heartbeat expired. Inspect changes in **操作审计**. |

Operators without member-list access can enter a member ID. A moderator who only manages messages works from the message or topic menu. Storage credentials stay on the host.

## Set up operators

1. [Initialize accounts](doc:identity). Keep a protected Owner account and check member access using an ordinary account.
2. Give each operator the [roles](doc:roles) they need for invitations, channels, cosmetics and audit access. Member lookup and account management have separate permissions.
3. Set a [default voice room](doc:channels) and check [native access control](doc:acl). Enable the standalone [web console](doc:console) if needed.
4. [Back up both databases](doc:backup) before important changes. Follow [privacy rules](doc:region) for connection addresses.

## Troubleshoot missing tools

Check the server address, build number and actual permissions. A custom role named Administrator still needs the relevant bits. Priority and protected-role rules apply to every action, including attempts to change your own access.

Online clients refresh when an existing role changes. Assigning or removing a role invalidates the affected member's sessions. Sign in again. If direct uploads are disabled, the operator needs to enable [object storage](doc:media). iOS build 5 and earlier lack the full mobile management screen.

## Install a plugin or authorize a bot

Account schema 15 adds extension management through the desktop shield, the mobile management center and the browser console. Viewing, editing and revoking require the relevant [permissions](doc:roles). Extra capabilities require their own underlying rights.

- Use [Wasm plugins](doc:wasm) for local level rules or moderation. Select a trusted module, check the digest and grants, and test in one channel first. Disable it if it fails.
- Use [external bots](doc:bots) for match results and notifications. Grant only required channels, events and posting rights. The new credential is available once. Rotate it if lost.
