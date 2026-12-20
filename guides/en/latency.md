# Measure voice latency and quality

Record both devices, operating systems, actual sample rates, callback sizes, network and processing options. Measure continuous speech, first syllables, double talk and recovery separately. Keep P50, P95, P99, maximum delay and frame counts for every run.

## Reproduce a software run

Run release tests from the root of `rble` on an idle host. The first command probes synthetic signals and double talk. The second simulates independent capture and playback clocks. Neither opens a microphone.

```sh
cargo test --locked --release -p rble-core --test quality -- --ignored --nocapture --test-threads=1
cargo test --locked --release -p rble-core --test latency duplex:: -- --ignored --nocapture --test-threads=1
cargo test --locked --release -p rble-core --test latency bursts:: -- --ignored --nocapture --test-threads=1
cargo test --locked --release -p rble-core --test latency mixing_budget -- --ignored --nocapture --test-threads=1
cargo test --locked --release -p rble-core --test latency -- --test-threads=1
```

The 36-second suite crosses nine pairs of device periods with three clock rates. The 81 three-minute cases cover ±200 ppm skew, two simultaneous speakers drifting in opposite directions, 0 / 5 / 9 ms fixed path offsets and reordered pairs. Every original must decode exactly once. Each long case allows at most eight concealed ticks. The P99 limit after subtracting the fixed offset is 70 ms, or 85 ms for cases with a 960-sample callback. The short suite uses tighter limits.

Check original frame retention, algorithmic signal shift and near-end levels during double talk. The counter combines PLC and FEC. Count original frames separately. Synthetic correlation detects regressions. Use a fixed, blinded listening set to judge perceptual quality. Compare mixes with identical speaker counts and build settings.

The short-call test sends twenty 320 ms turns with consecutive sequence numbers from one speaker. Check the first frame, duplicate decodes and the difference between early and late turns. Reduce startup time only after a second of consecutive spare frames. A different sender, channel, device or sequence discontinuity resets this estimate.

A digitally silent render reference lets the processor bypass AEC3. When remote sound starts, keep the first near-end frame and crossfade into cancellation over the next tick. Bypass resumes only after one second of silent output and a quiet frame on both capture paths. Measure one-way speech and double talk separately.

## Interpret the numbers

| Metric | Scope |
|---|---|
| UDP RTT | A probe round trip, including both network legs |
| `udp_io_errors` | Failed or timed-out local UDP socket operations |
| `udp_rejected` | Incoming datagrams with invalid lengths or failed validation |
| Local queue drops | Send and receive queues at capacity or past their deadline. Excludes deliberate mutes and room changes |
| DSP + encode + relay + decode | Processing input through remote decoder output |
| Signal shift | Codec lookahead and waveform displacement after processing |
| Simulated duplex | First sample of a tick to the simulated output callback, including period and clock skew effects |
| Acoustic end to end | Physical source to the remote sound output across the entire path |

With local diagnostics enabled, compare consecutive samples around a stall. Check how the network, queue and playback counters changed, then check the route and audio device. UDP counters reset on reconnect. An individual socket error does not establish an audio loss rate.

Running `paced_opus_relay` on a dedicated loopback instance requires a private test CA, a test invitation and `RBLE_TEST_ROOT`. It creates two temporary members. Verify [UDP](doc:voice) at both ends. Run three eight-second passes on the same connections for raw speech, noise suppression with a silent far end and simultaneous speech. In the last pass the receiver decodes the reverse UDP stream for the render reference, simulating 20 ms of playout buffering and a 60 ms acoustic echo. The measured waveform shift must stay at or below 10 ms with a silent far end and below 20 ms during double talk.

Each direction requires P99 under 30 ms, at least 99% delivery and zero local queue drops. Those bounds apply only to local forwarding. Do not add percentiles from different stages.

```sh
cargo test --locked --release -p rble-core --test latency paced_opus_relay -- --ignored --nocapture --test-threads=1
```

The same private fixture supports a scheduling test on a default 48 kHz output device. Leave system volume, device and nominal sample rate unchanged.

```sh
cargo test --locked --release -p rble-core --lib driver_clocked_relay -- --ignored --nocapture --test-threads=1
```

A silent output clock paces synthetic speech through DSP, Opus, encrypted UDP and mixing. Only digital silence reaches the device. The microphone stays closed. Timing spans DSP input to observation of the callback consuming the corresponding sample, including worker wake-up. Measure waveform shift, frame assembly and physical output latency separately. Only samples that pass the age and channel checks count. A discarded sample fails the test. Compare percentiles, concealment, software queue shortfalls and driver-reported xruns across runs.

The instrumented `driver_clocked_relay` gives each endpoint a dedicated voice worker. Read `Driver gaps` to find out where an original frame was when the mixer decided to conceal a 10 ms gap. A frame can miss two deadlines and still play later. Compare received frames, rendered originals and concealment ticks separately.

| Field | State at the playout decision |
|---|---|
| `not_sent` | The encoder had yet to finish this frame. |
| `send_queue` | Encoding finished, but the sender had yet to dequeue a valid frame. |
| `not_received` | The frame left the send queue but never reached the test listener by the end of the run. |
| `transport` | The frame arrived later. The receiving socket task had yet to finish processing it. |
| `delivery` | The socket task finished, but the event was still pending delivery. |
| `mixer` | The listener received the event. The mixer thread had yet to take it. |
| `buffered` | The mixer thread had the frame. Check ordering and the playout queue. |

`Driver transport` includes framing, scheduling on both endpoints, the network and the relay. A spike in this interval alone cannot establish packet loss or a server stall. The test uses application timestamps and prints only aggregate measurements.

## Qualify physical devices

Feed an offline test signal into a reference track and the sender. Capture the reference and the remote output on the same recorder. Keep levels safe and isolate acoustic leakage. Estimate the offset by cross-correlation and subtract the calibrated fixture delay. Repeat for each route, separating cold starts and continuous speech.

Test wired, Bluetooth and speaker routes separately. Add game load, 2% loss, reordering and a temporary UDP block. Track clipped onsets, stalls, recovery time and echo. Check for stale speech after channel changes and PTT release. Investigate callback underruns, codec time and routing before increasing buffering.

## Recovery after a short stall

Packets can arrive in a burst after a stall. When at least 40 ms of extra playout delay has accumulated and the buffer has been stable for 180 ms, the player checks the next five packets. An early pitch match requires no detected reordering in this talkspurt, consecutive 10 ms packets at the same gain and no end marker. A safe match can shorten the waveform by up to 10 ms while keeping at least three packets in reserve. Otherwise the usual 600 ms observation window applies. Startup timing stays the same.

`interrupted_playout` exercises a single stall, repeated stalls, a capture delay, a longer path, loss and reordering over the same synthetic double talk. It crosses six stall lengths from 44 to 104 ms with eight start positions. Each case runs on five strict callback clocks and a 960-sample clock with the reorder grace of a stable device, for 1,728 cases.

Compare `original` (decoded originals), `skipped` (received originals that did not play), `concealed` (10 ms compensation ticks) and `slow` (originals taking at least 110 ms). Each reordered case must retain at least 98% of received originals and each other case at least 99.5%. Use `slow` to compare recovery under forced outages. The live loopback test still requires simulated playout P99 below 110 ms on every strict clock.

## Distinguish late delivery, missing packets and missed playout

The [reordering change on the development branch](https://github.com/isTrih/rble/commit/366b4357ec8fe47fcc123f9ecd4cb354b3153d97) has yet to ship in a client. The `bursts::` command above also runs `two_queued_successors`. After a stall, the test delays one packet in every 29 by 26 ms so the next two can arrive first. Seven stall lengths, six starting points and six callback settings give 252 cases, including 15 ms callbacks that fall between 10 ms speech frames. If the mixer has just concealed a gap and both consecutive successors are still queued, it can play the late 10 ms CELT-only original in sequence within the same talkspurt. It adds no wait for this case.

The isolated media test sends 600 frames per phase, first at idle, then twice during transfers and once more at idle. Read the reports in order.

| Report | How to read it |
|---|---|
| `RECEIPTS` | Count unique sequence numbers. `in_window` counts arrivals within the trial. If any are missing, observe up to 4.5 seconds longer. `after_window` counts arrivals in that extra time and `missing` counts frames still absent. A late arrival cannot turn a failed trial into a pass. |
| `PLAYOUT` | Compare originals decoded on strict deadlines (`strict_decoded`) with a replay that assumes 2.5 ms of available device headroom (`grace_decoded`). The corresponding concealment counts are `strict` and `grace`. Even a complete set of packets can miss playout deadlines. |
| `RELAY` | Compare IPv4 UDP traffic, buffer errors and socket drops in the relay container across phases. Datagram counts include heartbeats and probes. Zero errors here cannot rule out loss elsewhere. |
