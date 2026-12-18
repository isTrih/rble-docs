# Review PHP and Ice setup

The original article covers Apache, Debian, Ubuntu and XAMPP on Windows. Its historical setup steps remain in the source. Check support status for every component before maintenance.

## Compare process environments

CLI and web processes can load different php.ini files, extension directories and include paths. Record their versions and loaded modules separately. Keep environment diagnostics private and place interface files outside the web root.

## Isolate multiple versions

Use separate processes or containers and read-only dependencies for different Slice versions on one host. Exercise a read-only query in staging and check error pages for exposed proxies or credentials. Recheck [binding types](doc:php) after upgrades.
