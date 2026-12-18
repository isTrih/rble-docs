# Upstream Python bindings

Use this page to identify legacy Python and ZeroC Ice integrations. New Rble deployment tools use Bun. Prefer the [account API](doc:api) for administration.

## Identify generated modules

Compare zeroc-ice and server Ice versions in isolation. In 1.5, `slice2py MumbleServer.ice` generates the MumbleServer module and support files. If an older package imports Murmur, check the namespace and release series.

## Review lifecycle

A script initializes a communicator, resolves the proxy, checks the Meta type, selects a virtual server and destroys the communicator on exit. Bound timeouts and retries. For mismatches, check Slice provenance in [binding generation](doc:compile).
