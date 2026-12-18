# Positional data for developers

Positional audio maps sources, listeners and the current scene into a shared coordinate system. Collect data only from applications you own or have permission to integrate.

## Choose a source

When you control the application, publish [Link](doc:link) data directly. With an official SDK, an [adapter](doc:plugin) can translate supported events. Without a source, try [manual placement](doc:manual). Regular voice should remain available.

## Define timing

Update positions and orientations on state changes. Update identity and context on transitions such as joining, leaving or switching teams. Audio reads only the latest valid snapshot. Validate finite values, normalization, timestamps and timeouts. Clear stale scenes.
