# Managed accounts and voice

Start on a fresh Linux host with Docker Engine, BuildKit, Compose v2.24 or later and OpenSSL. Native clients require trusted TLS on both services.

## Build a matching pair

Place the development branches in sibling directories. For a release, check out the tested full commit IDs for both repositories and record the platform image digests.

```sh
git clone --branch feat/community-directory --recurse-submodules https://github.com/isTrih/rble.git
git clone --branch feat/managed-community-storage https://github.com/isTrih/rble-docker.git
cd rble-docker
export RBLE_REV=$(sed -n 's/^  RBLE_REV: //p' .github/workflows/managed.yml)
test "$(git -C ../rble rev-parse HEAD)" = "$RBLE_REV" || exit 1
export COMPOSE_PROJECT_NAME=rble-managed
export COMPOSE_FILE=compose.managed.yaml:compose.storage.yaml
export RBLE_DATA_ROOT=/srv/rble-data
docker compose config -q
docker compose build
```

This builds `rble-accounts:dev` and `rble-managed:dev` for the host architecture. For another architecture or a restricted network, see [offline installs](doc:offline). Keep using the same shell and directory for the remaining commands.

For avatar and attachment storage, configure [optional S3 uploads](doc:media). They are disabled by default.

## Prepare persistent storage

Review the [TLS requirements](doc:network). Substitute paths to your chain and matching unencrypted PEM key. Protect those files. The target must be new and its parent controlled by the operator.

```sh
sudo bash scripts/prepare-managed.sh "$RBLE_DATA_ROOT" /etc/rble/tls/fullchain.pem /etc/rble/tls/privkey.pem
docker compose run --rm -T --no-deps accounts init
```

The script creates `accounts`, `voice`, `private` and `czdb`. Services run as UID 10001. Each database has its own writer. Run `init` once to create `private/first-admin.invite`. Transfer it privately to a password manager and follow [account initialization](doc:identity). Keep its contents out of terminal output.

## Start and check

```sh
docker compose up -d --no-build --pull never --wait
docker compose ps
docker compose exec -T accounts rble-accounts check
docker compose exec -T server rble-health
```

Expect two `healthy` services. [Verify locally](doc:verify). To serve the management page, configure the exact [console origin](doc:console). Choose [offline or automatic updates](doc:region) separately for IP data. Save the project name, overlay order and storage paths for future invocations.

## Maintain an existing deployment

[Back up both databases](doc:backup) before replacing containers. If a database goes missing or migration checks fail, stop and restore the matching release. Never run `init` again or substitute the standalone Compose file.
