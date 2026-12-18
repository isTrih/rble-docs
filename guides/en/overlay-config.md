# Upstream overlay filters

Legacy overlay settings control the information displayed and the target application. Support varies by release, OS and graphics backend.

## Interpret existing rules

Launcher filters follow process relationships. An allowlist enables only listed programs. A blocklist starts enabled and excludes selected programs. The historical `nooverlay` marker disables display. Check the actual application executable when reviewing rules.

## Minimize impact

Compare results only on supported test applications. Disable the old feature on frame-time regressions or compatibility warnings. The Rble [floating window](doc:overlay) has independent controls and ignores upstream process lists.
