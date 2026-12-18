# Global shortcuts and push to talk

The Rble [desktop client](doc:slint) provides dedicated push to talk. The upstream client's arbitrary key bindings and hardware plugins are maintained separately.

## Test in Rble

Enable push to talk and check the mute state. F8 is the default. Alternatives are F6, F7, F9, F10, Ctrl+Space and Alt+V. Speech should stop when you release the key. Ask a test listener to verify behavior across games, focus changes, channel switches, the tray and rebinding.

Choose another combination if the binding is occupied. Some macOS function keys default to media controls. Check keyboard preferences. Microphone permission and hotkey registration are separate concerns.

## Older hardware bindings

Upstream global input support varies by platform and device. Check whether vendor software maps [dedicated keys](doc:keys) over regular ones. Prefer on-screen controls over granting broad access for one shortcut.
