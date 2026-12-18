# Audio setup and loopback

Mumble separates input, output and transmit mode in its settings. Change one variable at a time and start with wired headphones as a baseline.

## Check the signal path

Confirm device names, system input level and access. Try quiet speech and short phrases with plosives. Watch for clipped onsets or peaks. Compare push to talk with voice activation. With speakers, compare echo cancellation on and off and avoid stacking processing layers.

## Separate local and network effects

Upstream local loopback isolates the devices. Server loopback also includes transport. Disable loopback before joining a live channel. In Rble, run the [latency tests](doc:latency) and check a second device to judge what others hear.
