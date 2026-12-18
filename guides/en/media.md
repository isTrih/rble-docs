# S3 uploads, MinIO and CDN

Phase two connects devices directly to object storage. The account service handles authorization, quotas, short-lived signatures and metadata. Keep upload bytes, thumbnails, transcoding, external fetches and media proxies outside application services.

## Three-step confirmation

1. The client declares purpose, MIME type, length, dimensions, duration, hash and derivative relationships. Check roles, quotas, rate and size limits. Reserve capacity transactionally and assign an unpredictable object key.
2. Issue a short-lived SigV4 PUT bound to the key, Content-Type, Content-Length and supported checksum. Upload directly with those values. Test conditional writes or version binding to prevent a second PUT from changing a confirmed object.
3. The client confirms. Use only HeadObject and check ownership, reservation, version, length, type and available checksum. Retries must not charge twice. A multipart ETag is unsuitable as a SHA-256 digest.

Scope lifecycle cleanup to unconfirmed objects and release expired reservations. Remove confirmed objects from temporary cleanup before publishing references. Test enforcement independently for AWS S3, OSS, COS, R2 and MinIO. Disable providers that cannot enforce required constraints.

## Self-hosting and access URLs

Run MinIO as a separate Compose service with dedicated storage, ingress, CPU and I/O limits. Create a private bucket and separate signing, confirmation and CDN read permissions. Restrict the management port to a private network. Exercise wrong lengths, expired signatures and repeated confirmations before launch.

Store relative keys only. `MEDIA_PUBLIC_BASE_URL` determines the origin and scheme, for example `https://media.example.org/community/`. Native clients may read public media over HTTP or HTTPS according to policy. Use HTTPS for grants and uploads. A future web client requires HTTPS throughout. External links are a client responsibility.

## Prepare on the device

Crop avatars and [cosmetics](doc:assets) and generate static fallbacks. Confirm originals and thumbnails separately. Use a hardware encoder or FFmpeg for MP4 or WebM, then extract a poster. These local commands assume an MP4-compatible input.

```sh
ffmpeg -i input.mp4 -c copy -movflags +faststart ready.mp4
ffmpeg -ss 1 -i ready.mp4 -frames:v 1 -vf scale=640:-2 poster.webp
```

Hash each rendition. Write references to [messages](doc:im) only after confirming all required objects.
