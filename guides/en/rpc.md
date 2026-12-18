# Upstream client RPC

Some Mumble releases from 1.3 onward accept local RPC subcommands for a running client. These commands are separate from remote server administration.

## Confirm local support

Run `mumble rpc --help` for the installed release. Common commands include `mute`, `unmute`, `deaf` and `undeaf`. Check state in a test session first. Toggle operations are unsafe to retry blindly.

## Pair speaking transitions

Older scripts must pair `starttalking` with `stoptalking` and handle interruption. Rble has no equivalent CLI. See [push to talk](doc:shortcut) for desktop controls. Never execute local commands from incoming messages.
