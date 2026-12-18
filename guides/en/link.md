# Link positional interface

The upstream Link plugin reads local shared data published by the game. The original article contains structure definitions and initialization examples. Verify field widths, encoding and version for the target platform.

## Convert coordinates

Use a left-handed coordinate system with X right, Y up and Z forward. Measure position in meters. Provide position and unit forward and up vectors for both avatar and camera. A forward-facing listener can use (0, 0, 1) forward and (0, 1, 0) up. Keep the two directions orthogonal.

## Publish scene state

Write a coherent pose and advance the update counter. Change context only on transitions such as entering a different scene or team. Use a minimal local identity. Clear state on exit. Follow the [test steps](doc:guide) for direction, distance and cross-scene fallback.
