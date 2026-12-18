# Offline installs and mirrors

Import tested runtime images on the voice host. Compile on a separate build machine and first confirm the target is Linux amd64 or Linux arm64.

## Export an image pair

After the [managed build](doc:managed), run these commands in the same shell. The `dev` tag is local. Build and test each target architecture separately.

```sh
docker image inspect --format '{{.Os}}/{{.Architecture}} {{.Id}}' rble-managed:dev rble-accounts:dev
docker image save -o rble-pair.tar rble-managed:dev rble-accounts:dev
sha256sum rble-pair.tar > SHA256SUMS
```

Record the digest, source commits and both image IDs through a trusted channel. Archive only images. Protect certificates, databases, environment files, invitations and backups separately.

## Verify on the destination

```sh
sha256sum -c SHA256SUMS
docker image load -i rble-pair.tar
docker image inspect --format '{{.Id}} {{.Architecture}}' rble-managed:dev rble-accounts:dev
```

Compare with trusted records and apply unique release tags. Select them with `RBLE_MANAGED_IMAGE` and `RBLE_ACCOUNT_IMAGE`. A new instance still needs directories and certificates. [Back up](doc:backup) existing installations first.

## Registry mirrors

Put a mirror prefix in the image reference, preserving the namespace, repository and version. Mirror public images only. Verify the publisher's platform manifest digest and compare the resulting image ID. A prefix with a path must never enter Docker's `insecure-registries`. Stop the rollout on any mismatch.
