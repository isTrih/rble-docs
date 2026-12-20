# Opus and encrypted UDP

Voice prefers `64738/UDP`. The [TLS control stream](doc:control) negotiates keys and counters for both directions. The relay uses channel membership, targets and ACLs. Media packets stay off the identity service and UI thread.

Where supported, the Linux relay and native clients request DSCP EF for voice UDP sockets (46 with both ECN bits clear). Linux, macOS and iOS request it on IPv4 and IPv6. Windows currently requests it on IPv4 only. This socket hint is optional. The OS can decline it and routers can ignore it. Actual priority depends on the network. Account and chat traffic retain their ordinary class.

## Read a packet

Use the 1.5 encrypted envelope. Verify the peer, integrity and replay window before parsing. The first plaintext byte is 0 for `Audio` or 1 for `Ping`. See `src/MumbleUDP.proto` for fields. The sender sets a target. Receivers distinguish talkers by the server-provided `sender_session`. Use the stable member ID for persistent preferences.

Each tick is 480 mono samples at 48 kHz. Advance `frame_number` in 10 ms units, so a two-tick packet advances it by 2. End a turn with `is_terminator`. The client caps plaintext media at 1024 bytes and reserves 32 bytes for headers at the Opus send boundary.

## Balance speech levels

New clients report the smoothed attenuation of active speech in the uplink field `Audio.rble_speech_db`. For managed members the server targets −20 dBFS with `clamp(attenuation − 20, −12, 6)` dB of correction. Only values from 1 through 42 qualify. Missing, zero and out-of-range values leave the gain unchanged. The relay adjusts gain metadata and preserves the Opus payload. The listener then applies local volume preferences for each member.

## Budget the bitrate

| Server bandwidth limit | Packet duration |
|---|---|
| Unlimited or at least 56 kbps | 10 ms |
| 30 to under 56 kbps | 20 ms |
| Below 30 kbps | 40 ms |

Allow for relay header charges and headroom. Prefer 64 kbps Opus LowDelay where possible. Below a 40 kbps codec budget, switch to voice mode with in-band FEC. Receivers handle timing, gain and loss concealment per speaker, then soft-clip the mix.

## Recover connectivity

Only matching probe replies establish two-way UDP connectivity. A late reply or brief reordering should not cause route flapping. Use the type 1 TLS tunnel during sustained UDP loss and keep probing. Verify the return path for listen-only members after recovery. Discard outbound speech older than 50 ms. The receiver shares a single 50 ms deadline across its transport and mixer queues, starting when the transport receives a packet. Every confirmed move invalidates both capture and playout from the preceding visit, including a quick return to the same room. Check transitions and dropouts with the [test procedure](doc:latency).

Capture and playback keep separate clocks. If either stops advancing for more than 50 ms during a call, discard that side’s buffered audio before resuming. Capture drops incomplete packets across the gap. Playout drops even the remainder of a partly decoded packet. These checks require no idle polling.
