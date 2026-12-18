# Measure voice latency and quality

Record both devices, operating systems, actual sample rates, callback sizes, network and processing options. Measure continuous speech, first syllables, double talk and recovery separately. Keep P50, P95, P99, maximum delay and frame counts for every run.

## Reproduce a software run

Run release tests from the root of `rble` on an idle host. The first command probes synthetic signals and double talk. The second simulates independent capture and playback clocks. Neither opens a microphone.

```sh
cargo test --locked --release -p rble-core --test quality -- --ignored --nocapture --test-threads=1
cargo test --locked --release -p rble-core --test latency different_devices -- --ignored --nocapture --test-threads=1
cargo test --locked --release -p rble-core --test latency mixing_budget -- --ignored --nocapture --test-threads=1
cargo test --locked --release -p rble-core --test latency -- --test-threads=1
```

Check original frame retention, algorithmic signal shift and near-end levels during double talk. Count PLC and FEC reconstructions separately. Synthetic correlation detects regressions. Use a fixed, blinded listening set to judge perceptual quality. Compare mixes with identical speaker counts and build settings.

## Interpret the numbers

| Metric | Scope |
|---|---|
| UDP RTT | A probe round trip, including both network legs |
| DSP + encode + relay + decode | Processing input through remote decoder output |
| Signal shift | Codec lookahead and waveform displacement after processing |
| Simulated duplex | First sample of a tick to the simulated output callback, including period and clock skew effects |
| Acoustic end to end | Physical source to the remote sound output across the entire path |

Running `paced_opus_relay` on a dedicated loopback instance requires a private test CA, a test invitation and `RBLE_TEST_ROOT`. It creates temporary members. Verify [UDP](doc:voice) at both ends. The loopback test requires P99 under 30 ms and at least 99% delivery. Those bounds apply only to local forwarding. Do not add percentiles from different stages.

## Qualify physical devices

Feed an offline test signal into a reference track and the sender. Capture the reference and the remote output on the same recorder. Keep levels safe and isolate acoustic leakage. Estimate the offset by cross-correlation and subtract the calibrated fixture delay. Repeat for each route, separating cold starts and continuous speech.

Test wired, Bluetooth and speaker routes separately. Add game load, 2% loss, reordering and a temporary UDP block. Track clipped onsets, stalls, recovery time and echo. Check for stale speech after channel changes and PTT release. Investigate callback underruns, codec time and routing before increasing buffering.
