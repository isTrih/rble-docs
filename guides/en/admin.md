# Manage a community

Create a protected Owner account, then delegate specific jobs. Administration uses the same HTTPS API across interfaces.

## Opening checklist

1. [Initialize accounts](doc:identity) and compare Owner and ordinary member access.
2. Enable the [console](doc:console) if needed and restrict its origin.
3. Assign separate [roles](doc:roles) for invites, rooms, cosmetics and audit access. Test with ordinary accounts.
4. Set the [default channel](doc:channels) and review [native access control](doc:acl).

## Investigate permission errors

Check that the account is active and the right device is connected. Inspect global roles, resource overrides, channel ACLs and room mode, in that order. Seeing a button does not guarantee authority over a particular target. Every write rechecks the acting account.

## Maintenance and audit

[Back up both databases](doc:backup) before important changes. Use audit records to compare actor, target, timestamp and action. Share anonymized connection statistics and follow [privacy rules](doc:region) for raw addresses.
