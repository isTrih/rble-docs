# In-game overlay and floating window

The upstream Mumble overlay shows members and speaking status inside games. Rble uses a separate floating window driven by state changes. Legacy overlay code remains in the repository.

## Choose a display

The [desktop client](doc:slint) floating window works with a regular desktop or borderless window. Exclusive full screen may prevent other windows from appearing above it. Use a second display where needed and respect game protections.

## Measure overhead

Keep the game scene and display refresh rates fixed. Compare frame times and voice continuity with the main window hidden, the floating window open and game mode active. Record refresh rates, VRR, GPU and driver version. For the historical design, see [filter rules](doc:overlay-config), [Linux](doc:overlay-linux) and [macOS](doc:overlay-mac).
