# Manage a community

On Windows and Mac, select the shield on the left to open **管理中心** (Management). On Android, use the top-left menu in the chat list. On iPhone, tap your avatar. You only see tools your account can use.

In the active voice roster, select the microphone beside a participant to toggle server mute. Use the separate move arrow to pick another voice channel. On desktop, you can also use the expanded voice overlay. **管理员闭麦** blocks sending voice across channels and devices. Listening stays available. **解除管理员闭麦** lifts that restriction. Personal mute, OS permissions and channel rules still apply. This requires user management permission and higher role priority. You cannot mute yourself or the Owner.

![Choosing the destination channel after selecting the move arrow in the floating roster](../../site/assets/voice-actions.png)

## Find the right tool

Starting with desktop preview 11, Windows and Mac open a separate management window. You can stay in a call while you manage members or channels. Closing this window preserves your chat draft. If your desktop client lacks member management, use a phone or [update the app](doc:downloads).

![Desktop member management with search, account actions and role assignment](../../site/assets/desktop-members.png)

![Management on an iPhone showing the available tools](../../site/assets/manager.png)

| Task | Where to start |
| --- | --- |
| Find a member, check presence or review devices | Open **成员管理** and search by nickname, username or ID. Select the member. |
| Reset a password, sign someone out, disable or enable an account | Confirm the target on the member page. Deliver the one-time reset code privately. |
| Invite a member | Open **邀请码**, set a lifetime and use count, then share the invitation privately. You can revoke it early. |
| Delegate tasks | Create a role in **角色与权限** and assign it on the member page. Use **权限覆写** for individual channel rules. |
| Set the default voice room, groups and announcements | Open **频道与论坛**. Select **上传频道头像** for a picture and optionally choose a fallback emoji. Headings organize the list. Forums only carry text and attachments. |
| Grant a badge or title | In **装扮库**, provide a still and optional animation. Grant, expire or revoke it on the member page. |
| Set a theme or welcome message | Open [Client configuration](doc:config-cloud), add a rule and preview it before publishing. Set an end time or restore an earlier revision. |
| Announce an update | Open [版本分发](doc:release), preview the signed manifest for a channel and confirm. |
| Moderate uploads | In **媒体存储**, filter by account ID and check the upload ID and purpose before removal. Cached copies may persist. |
| Check presence and changes | **运行状态** shows voice and messaging presence. A dash means the voice heartbeat expired. Inspect changes in **操作审计**. |

Operators without member-list access can enter a member ID. A moderator who only manages messages works from the message or topic menu. Storage credentials stay on the host.

## Change group membership and move callers

- In **成员管理**, select members and choose **批量改组** (or **批量管理用户组** on mobile). Add, remove or leave each custom role unchanged. A single operation covers up to 100 people and 16 roles. Members whose roles change will be disconnected and need to sign in again.
- In **角色与权限**, open a custom role, check the member count and choose **删除用户组**. This removes its permission overrides and cosmetic bindings. The built-in Member and Owner roles cannot be deleted.
- To move a participant, open their controls in the voice roster and select the destination. Only rooms the participant can enter appear. If they switched rooms or reconnected, reopen the roster and check again.
- See [group cosmetic grants](doc:cosmetics) for role titles and event badges.

![Choosing which roles to add, remove or keep for selected members on desktop](../../site/assets/desktop-groups.png)

## Issue a one-time password reset code

1. Verify the member’s identity and server privately. Check that they can set a new password within 15 minutes.
2. Open **管理中心 → 成员管理**. Search by username or ID and verify both on the detail page. Members may share a nickname. Operators with account management but no directory access can use **按成员 ID 管理**.
3. Choose **重置密码** and confirm. **The old password stops working and all devices sign out immediately.** Give the code only to the member and send them the [reset instructions](doc:account#s4). The member sets their own password.

![Administrator checks the username and member ID before disabling the previous password and sessions](../../site/assets/reset-confirm.png)

On desktop, choose **安全复制** within 60 seconds. On a phone, choose **复制** to copy the code. Use **显示** only when you need to read it. Once you dismiss the code it cannot be retrieved. Issuing a replacement invalidates the old code. You cannot reset the current account or a disabled account. If you cannot see the action, check your account management permission and the target’s role priority.

## Let members send photos

As Owner, open **管理中心 → 角色与权限 → 默认成员**, enable **上传媒体** and confirm. This affects existing and future members. Channel file uploads, media moderation and catalog management each have separate permissions. If the photo button is missing in a specific channel, check posting access, [overrides](doc:roles) and storage availability.

![Owner viewing the default permissions with media uploads enabled and file uploads separate](../../site/assets/desktop-permissions.png)

## Set up operators

1. [Initialize accounts](doc:identity). Keep a protected Owner account and check member access using an ordinary account.
2. Give each operator the [roles](doc:roles) they need for invitations, channels, cosmetics and audit access. Member lookup and account management have separate permissions.
3. Set a [default voice room](doc:channels) and check [native access control](doc:acl). Enable the standalone [web console](doc:console) if needed.
4. [Back up both databases](doc:backup) before important changes. Follow [privacy rules](doc:region) for connection addresses.

## Troubleshoot missing tools

Check the server address, build number and actual permissions. A custom role named Administrator still needs the relevant bits. Priority and protected-role rules apply to every action, including attempts to change your own access.

Online clients refresh when an existing role changes. Assigning or removing a role invalidates the affected member's sessions. Sign in again. If direct uploads are disabled, the operator needs to enable [object storage](doc:media). iOS build 5 and earlier lack the full mobile management screen.

## Install a plugin or authorize a bot

Account schema 15 adds extension management through the desktop management window, the mobile management center and the browser console. Viewing, editing and revoking require the relevant [permissions](doc:roles). Extra capabilities require their own underlying rights.

- Use [Wasm plugins](doc:wasm) for local level rules or moderation. Select a trusted module, check the digest and grants, and test in one channel first. Disable it if it fails.
- Use [external bots](doc:bots) for match results and notifications. Grant only required channels, events and posting rights. The new credential is available once. Rotate it if lost.
