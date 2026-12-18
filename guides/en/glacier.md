# Glacier2 router reference

Glacier2 routes Ice sessions. Some legacy systems use it to isolate administrative endpoints. The router needs its own authentication, maintenance and monitoring.

## Draw access boundaries

Map script-to-router and router-to-[Ice service](doc:endpoint) connections separately. Limit the backend to trusted sources, encrypt transport and restrict objects by authorization. Never reuse authentication examples from historical configurations.

## Migrate and retire

Check session creation, cleanup and timeouts. Identify clients still connecting directly. After migrating the last caller, close unused listeners, revoke legacy credentials and review the audit trail.
