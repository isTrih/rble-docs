# Test a positional adapter

Use a controlled test application to generate positions and orientations without running a game. Cover data conversion, session isolation and resource consumption.

## Use fixed poses

Put the listener at the origin facing positive Z. Move a source from left to right, then from one meter to ten. Verify stereo direction, attenuation and channel consistency with the up vector fixed. Rotate only the camera and confirm that the listener follows it. See [coordinate conventions](doc:link).

## Test failure and performance

Simulate a context mismatch, stalled updates and a producer restart. Confirm speech continues and no old pose leaks into a new scene. Record [latency](doc:latency), callback underruns and CPU time with the adapter enabled and disabled. Audio must never wait for external data.
