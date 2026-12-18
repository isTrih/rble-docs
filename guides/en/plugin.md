# Positional data adapters

This plugin is an upstream local position adapter. The planned [server WASM runtime](doc:wasm) has a different permission model with no game-process or microphone access.

## Divide responsibilities

Obtain avatar and camera poses through an authorized telemetry interface and convert them to [Link](doc:link) coordinates. Handle connection, scene transitions, pose updates and disconnection separately. Send only required positional fields and omit account and device identifiers.

## Handle errors

Clear the snapshot and preserve ordinary speech on exit, version changes, telemetry pauses or invalid values. Verify [synthetic scenes](doc:guide) before integration. Use debugging tools in [authorized environments](doc:tools) only.
