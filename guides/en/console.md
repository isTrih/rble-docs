# Bilingual admin console

Accounts serves an optional administration page, disabled by default. Members use native clients. Switch between Chinese and English before or after sign-in.

## Configure one origin

Use the HTTPS host, port and certificate of the [managed service](doc:managed). Replace the example hostname before first start. An existing service needs a maintenance window to recreate its container with a changed environment.

```sh
export RBLE_ADMIN_ORIGIN=https://voice.example.org:64739
docker compose config -q
```

Visit `/admin/` on that origin. Omit paths and the trailing slash from the setting. Proxies must preserve the browser Origin and allow the same-origin HTTPS API. Avoid saving administrator passwords in shared browsers.

## Manage members and devices

Sign in with administrative privileges. The page keeps this session in memory. Check the member ID, devices, application and icon pack versions and online state before revoking a device. Forced sign-out and password reset invalidate all previous sessions for that member.

The page shows a new [invite](doc:identity) or reset credential only once. Transfer it securely before switching windows. Sign out explicitly to revoke the session immediately. Refreshing the page only clears local state.

## Delegate and audit

Assign [roles](doc:roles). Channel managers can edit [profiles and layout](doc:channels). Cosmetic managers maintain the [catalog and grants](doc:cosmetics). Check the target and audit entry after a change. Some pages may be hidden, and the server checks each request independently. Use [Client configuration](doc:config-cloud) to preview a theme for a device or restore a revision. Review extension permissions and expiration under [Plugins](doc:wasm) and [Bots](doc:bots).
