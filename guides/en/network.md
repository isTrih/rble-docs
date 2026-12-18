# Networking and TLS

Voice and accounts share a hostname. Native clients accept a hostname or IP and use two fixed ports.

## Ports and transports

| Port | Purpose | Check |
|---|---|---|
| 64738 TCP | TLS control and fallback audio tunnel | Raw TCP support beyond HTTP proxying |
| 64738 UDP | Encrypted voice and probes | Both directions reach the same voice instance |
| 64739 TCP | HTTPS, WSS and optional console | Certificate, origins and WebSocket upgrade |

Compose binds to `127.0.0.1` by default. Decide which networks may connect, set `RBLE_BIND_IP` to the intended interface and reapply that project during maintenance. The container setting `host=0.0.0.0` alone does not publish the service. Keep the internal Unix socket and databases private.

## Verify certificates

The certificate SAN must include the DNS name entered by the user. IP connections require a matching IP SAN. Native clients use Rust trust validation. Serve the full chain from a trusted CA. Substitute your hostname and check the loopback mappings on an authorized host.

```sh
host=voice.example.org
curl -fsS --resolve "$host:64739:127.0.0.1" "https://$host:64739/readyz"
openssl s_client -connect 127.0.0.1:64738 -servername "$host" -verify_hostname "$host" -verify_return_error -brief </dev/null
```

When rotating certificates check both copies separately. Accounts can [reload TLS](doc:reload). Keep validation enabled and test roots out of release builds.

## Reverse proxies and origins

`RBLE_CORS_ORIGINS` takes a comma-separated list of exact HTTPS origins without paths, wildcards or trailing slashes. Native clients usually leave it empty. Set up the [same-origin console](doc:console) separately. The service uses the direct socket peer and ignores client forwarding headers. A reverse proxy can aggregate attribution and rate limits under its address. See [region privacy](doc:region).
