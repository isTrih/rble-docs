# Deploy with Docker Compose

Install Docker Engine and Compose v2 on Linux. This builds from a pinned Rble commit. The first build downloads source and Ubuntu packages. [Offline images](doc:offline) are available for restricted networks.

## Start the service

```sh
git clone https://github.com/isTrih/rble-docker.git
cd rble-docker
docker compose config -q
docker compose up -d --build --wait
docker compose ps
```

Wait for `server` to become `healthy`. The process runs as UID 10001 with a read-only root filesystem. A volume named `state` supplies writable storage at `/data`. The first start generates a random guest password there. Recreating the container preserves it.

## Get the connection details

The default host endpoint is `127.0.0.1:64738`. Read the guest password in a private terminal without screen recording. Keep configuration out of support tickets and logs.

```sh
docker compose exec -T server sed -n 's/^serverpassword=//p' /data/rble.ini
```

[Set the admin password separately](doc:identity). The internal `0.0.0.0` listener is reachable on the container network, so keep untrusted workloads separate.

## Change the host port

Add these lines to the project’s `.env` file. This example keeps host access local and the internal port at 64738.

```ini
RBLE_BIND_IP=127.0.0.1
RBLE_PORT=26473
```

```sh
docker compose up -d --wait
docker compose port server 64738
docker compose port --protocol udp server 64738
```

Changing port mappings recreates the container. Review [networking and TLS](doc:network) before opening access. A welcome message or a guest password can be [updated live](doc:reload).

## Routine operations

```sh
docker compose logs --tail 50 server
docker compose exec -T server cat /usr/local/share/doc/rble/REVISION
docker compose exec -T server rble-health
```

The health check uses a local UDP status query and requires `allowping=true`. Stop with `docker compose stop server`. Avoid `down -v` on a production project because it deletes persistent volumes.
