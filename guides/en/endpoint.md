# Ice listeners and access

An Ice endpoint requires a binary with Ice support. Editing an INI file cannot add this capability to standard Rble images.

## Review existing configuration

Check the host and port in the `ice` adapter. Prefer loopback. Separate read and write access. Review `icesecretread` and `icesecretwrite` semantics for the installed version and keep raw configuration out of logs.

## Verify denial and shutdown

Confirm in isolation that anonymous requests fail and a read-only script cannot perform writes. After disabling the adapter, inspect listeners and client retries. If a router is required, review the separate trust boundary of [Glacier2](doc:glacier).
