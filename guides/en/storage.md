# Legacy settings and storage

The upstream client stores server data separately from preferences. These are historical defaults. Portable, sandboxed and other versions can differ.

## Locate files

| System | Upstream database | Preferences |
|---|---|---|
| Windows | `%APPDATA%\Mumble\mumble.sqlite` | Software\Mumble\Mumble under the current user's registry |
| macOS | `~/Library/Application Support/Mumble/Mumble/.mumble.sqlite` | `~/Library/Preferences/net.sourceforge.mumble.Mumble.plist` |
| Linux | `~/.local/share/Mumble/Mumble/mumble.sqlite` | `~/.config/Mumble/Mumble.conf` |

## Back up before migrating

Close the client and wait for writes to finish. Use a consistent SQLite backup and preserve the [personal certificate](doc:cert) separately. Old databases may contain sensitive data. Keep them out of public repositories. Rble stores grants in OS secure storage. Sign in again on the new client.
