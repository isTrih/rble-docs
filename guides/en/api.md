# Account REST API

Fetch the deployed OpenAPI contract from `https://voice.example.org:64739/openapi.json`. Business routes start with `/api/v1`. Bodies use JSON and timestamps count Unix seconds in UTC.

## Verify the service

```sh
base=https://voice.example.org:64739
curl --fail --silent --show-error "$base/healthz"
curl --fail --silent --show-error "$base/readyz"
curl --fail --silent --show-error "$base/openapi.json" -o openapi.json
```

The request body limit is 32 KiB and the HTTP route timeout is 15 seconds. Only submit metadata. The optional [direct upload flow](doc:media) sends file bytes to object storage.

## Establish a session

`POST /api/v1/register` needs an invitation. For `POST /api/v1/login` send a username, password, optional `remember` and device object. The example shows the Device inside Login. Generate a random installation identifier for each server.

```json
{
  "device_id": "demo-desktop-01",
  "platform": "windows",
  "app_version": "0.1.0",
  "icon_pack_version": 2
}
```

Use the Bearer scheme in `Authorization` on subsequent calls. Read the current identity with `GET /api/v1/me`. To restore a login, call `POST /api/v1/session/resume` with the single-use grant from secure storage and replace it on success. `POST /api/v1/logout` revokes the current session. See [session management](doc:identity).

## Handle failures

Clear invalid access credentials on 401 and check [roles and overrides](doc:roles) on 403. Inspect the error code and reload the resource on 409. Back off on 429. Only retry idempotent operations or sends with the same message nonce.

[Voice access](doc:control) and [live events](doc:events) use separate authorization flows. Keep request headers, passwords, invitations, tickets, IP addresses and raw bodies out of diagnostic logs.
