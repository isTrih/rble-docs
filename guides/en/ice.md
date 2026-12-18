# ZeroC Ice administration

Upstream remote procedure calls use ZeroC Ice. A Slice file defines types and operations. Generated bindings in different languages share one interface version.

## Identify the version

The 1.5 series uses `src/murmur/MumbleServer.ice`. Earlier versions may use the Murmur name. Match the server release, Slice and Ice runtime before generating bindings. See [building Ice](doc:compile).

## Read server objects

Legacy management software obtains the Meta object and then selects a virtual server. Handle invalid objects, timeouts and stopped servers separately. Check [listener security](doc:endpoint) before using the [Python](doc:python) or [PHP bindings](doc:php).
