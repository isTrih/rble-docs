# Linux overlay reference

The upstream Linux desktop used a dedicated launch wrapper for its in-game overlay. Linux hosts the server in the first Rble build and has no bundled graphical runtime.

## Identify legacy launchers

Check whether a desktop shortcut invokes `mumble-overlay`. Record application version, session type and graphics driver. Window systems, process architecture and container boundaries all affect legacy support.

## Isolate the server

Keep [server](doc:linux) systemd and container launch commands independent of desktop graphics. Reproduce UI issues only under a local test account. See the [overlay overview](doc:overlay) for other platforms.
