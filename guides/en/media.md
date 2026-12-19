# Configure S3 uploads, MinIO and CDN

Managed installations with migration 008 support optional object storage. Uploads are off by default. The identity service issues grants, verifies metadata and manages references. Devices send files directly to storage. Use the composer to choose an image or video, or upload an unchanged file through [channel files](doc:files).

## Choose storage

Use an existing S3-compatible service or a separate self-hosted store. Create a dedicated private bucket and use separate identities for the application, storage administration and CDN. Allow the CDN to read published objects only under `media/`. Deny public writes, listing and staging access. Anyone who obtains a public media address may be able to view its contents.

The [RustFS deployment and access policies](https://github.com/isTrih/rble-docker/tree/feat/unmetered-members/media) include a single-node example. Integration testing used RustFS 1.1.0. For an existing MinIO cluster, use its HTTPS S3 API endpoint for signing. Keep its management console private. Mount persistent storage and configure backups. Prefer separate hosts and bandwidth budgets for storage and voice.

Verify conditional SigV4 PUT, checksum-enabled HEAD, conditional CopyObject and DELETE on your chosen version. Support on AWS S3, OSS, COS, R2 and MinIO varies by version and region. Keep uploads disabled if length or checksum enforcement fails.

## Enable the managed service

Continue in the [managed deployment](doc:managed) shell and directory, keeping existing settings. Rehearse migration and recovery in isolation. Store the scoped application credentials in two separate 0600 files readable by UID 10001. Configure only paths. Exclude signed query strings from logs.

| Setting | Meaning |
| --- | --- |
| `MEDIA_S3_ENDPOINT` | HTTPS origin reachable by devices and the account service, without paths, credentials or queries |
| `MEDIA_S3_REGION`, `MEDIA_S3_BUCKET`, `MEDIA_S3_STYLE` | Actual region, dedicated bucket and `path` or `virtual` addressing |
| `MEDIA_S3_ACCESS_KEY_FILE`, `MEDIA_S3_SECRET_KEY_FILE` | Two absolute paths for the scoped application identity |
| `MEDIA_PUBLIC_BASE_URL` | Published media base with optional path. Native apps support HTTP and HTTPS. Prefer HTTPS on public networks |
| `RBLE_UNMETERED_MEMBERS` | Set to `1` for private communities to exempt verified sessions from personal quotas and API, upload, and message rate limits. Login and permission checks stay active |
| `MEDIA_USER_QUOTA_BYTES` | Per-member quota including active reservations, default 2 GiB. Ignored for unmetered members |
| `MEDIA_TOTAL_QUOTA_BYTES` | Optional server cap on confirmed, reserved and pending deletion bytes. Leave room for staging, backups and object metadata. |

```sh
export COMPOSE_FILE="${COMPOSE_FILE}:compose.media.yaml"
docker compose config -q
```

Grant bit 11 to [roles](doc:roles) that can share images or videos. Channel file uploads require bit 23 separately. Channel overrides are available. Bit 21 controls storage review and takedowns in the console. Native clients need no browser CORS settings. SQLite stores relative keys so the origin and scheme can change independently.

## Serve HTTPS on a separate port

Add `compose.rustfs-tls.yaml` to the RustFS project and mount a dedicated read-only certificate and key directory with `RBLE_STORAGE_TLS_DIR`. Keep the storage administrator separate from the application account. RustFS checks the certificate every five seconds. Verify the bucket policy over loopback before exposing the port.

For example, sign using `https://chat.example.org:64740` and serve under `https://chat.example.org:64740/rble-media`. Only the published `media/` prefix may allow anonymous reads. Deny listing, anonymous writes and public reads of `incoming/` and `private/`. Verify TLS on the same endpoint from both clients and the account container before enabling uploads.

## Upload and confirm

1. Read availability and quota with `GET /api/v1/media`. Submit purpose, MIME, byte count, dimensions, duration and lowercase hexadecimal SHA-256 of the encoded files to `POST /api/v1/media/prepare`. If the owner still has access and all parts and visibility match, reuse the returned ID and skip upload and confirmation. Under the default policy each account may hold eight pending requests and make twenty requests in sixty seconds. Unmetered members have neither limit.
2. PUT every part to storage within 180 seconds. Match the signed key, type, length, checksum and `If-None-Match`. Never send account tokens to storage.
3. Call `POST /api/v1/media/uploads/{id}/confirm` within fifteen minutes of reservation. The service rechecks permissions, verifies HEAD, performs an ETag-conditional in-bucket copy and checks the independent final key before publishing. Retries do not charge twice.

Give `incoming/` a separate one-day lifecycle rule. Staged files and transient copies consume storage. Invalidate CDN caches and review object versions after a takedown.

## Prepare files on the device

| Purpose | Primary file | Companion |
| --- | --- | --- |
| Avatar | Static, 4 MiB, longest edge 2048 | Optional same-size animation, 12 MiB |
| [Cosmetic](doc:assets) | Static, 12 MiB, longest edge 4096 | Optional same-size animation, 32 MiB |
| Image | 24 MiB, longest edge 8192 | Required thumbnail, 2 MiB, longest edge 2048 |
| Video | MP4 or WebM, 256 MiB, up to one hour | Required poster, 2 MiB, longest edge 2048 |

Static files support WebP, AVIF, PNG and JPEG. The pixel limit is 40 million. Avatar and cosmetic animations can last up to 120 seconds. The table lists server limits. Native apps encode chat images, avatars, thumbnails and video posters locally as WebP at quality 72, preserving transparency. Their longest edges are capped at 2560, 512, 480 and 640 pixels respectively.

Devices encode clips as H.264 MP4 at up to 720p with the index at the front for seeking. If the source has audio, the app keeps it as AAC. Windows prefers the system transcoder, Apple devices use AVFoundation and Android uses Media3. Desktop apps also support local FFmpeg. Hash the final bytes. If conversion fails, the app stops before uploading the original. The application server never decodes or proxies media. See the [messaging design](doc:im) for channel attachments.

## Protect voice and private files

Channel files retain their original bytes. Private message media and channel files use `private/`. Each 1 MiB range needs a fresh access check and a download with the signed Range header within 60 seconds. Save only verified files. Under the default policy, the two grant endpoints share a separate budget of 2,048 requests per IP per minute. Verified sessions on unmetered servers are exempt. On a 429 response, wait 60 seconds and retry that grant once. Stop on cancellation or loss of access.

## Move from colocated RustFS to a third-party S3 service

When voice and storage share an uplink, optional traffic shaping belongs on the storage host. Stable calls run without shaping. Reduce storage egress only when downloads coincide with increased round trips, loss, late packets or a change to a fallback transport. Release it on the first healthy sample. Neither the account service nor the apps require this policy.

Verify signing, checksums, conditional writes, range reads and anonymous access on the destination. Copy objects between stores with identical keys, checking counts, sizes and digests. Briefly pause new writes and deletions for cutover. Resolve pending uploads and copy the final changes. Update the endpoint, bucket, scoped identity and public base. Test public media, private ranges and revocation. Keep the old bucket and origin for existing links. If the public base changes, sign in again on connected devices to refresh the preview origin. Update installer links on the website separately. Once verified, disable any local traffic guard and check that its queue is gone. Media stays outside the application service.
