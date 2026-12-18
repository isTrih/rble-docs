# WASM plugins and host functions

Phase five will evaluate Wasmtime or Extism for isolated modules. The SDK and binary ABI remain provisional. Capability and failure contracts come first. Audio callbacks and real-time forwarding must never run plugins.

## Manifest and lifecycle

Declare a module ID, version, target ABI, digest, subscribed events, synchronous hooks and requested capabilities. Deny files, network, process environment and database access by default. Grant minimum rights and revalidate each load. Bound Fuel, memory, execution time and event queues.

Validate and warm uploaded code in isolation. Switch instances only after health checks, then stop new work on the old instance and drain it within a deadline. Keep the previous version on failure. Revoke capabilities on disable or unload. Expose redacted errors, resource usage and suspension status in the console.

## Synchronous hooks

| Name | Purpose and failure behavior |
|---|---|
| `before_message_send` | Inspect a bounded draft before commit. Reject on mandatory policy timeout |
| `check_custom_permission` | Check additional rules within host permissions. Deny on error |
| `resolve_client_config` | Return a validated allowlisted change. Retain known-good config on failure |

## Asynchronous events and capabilities

Read from the [event stream](doc:events) after commit and process idempotently by event ID. XP, roles, cosmetics, system messages and namespaced KV access go through audited host functions. Never modify other modules’ tables directly. Delegate network-heavy work to [external bots](doc:bots).
