# Server scripting

Upstream servers can use separately built RPC components for management scripts. The default Rble build disables Ice. Start new tools with the [console](doc:console) and [account API](doc:api).

## Inventory integrations

List reads, writes, event subscriptions and permissions per script. Distinguish read-only [CVP](doc:cvp) exports from channel actions and authentication. Record each endpoint's version, exposure and last use.

## Migrate in order

Back up the old configuration. Compare read-only results in isolation, then migrate authorized writes one at a time with rollback available. For event consumers, review [external bot plans](doc:bots). Never mount the account database or authentication socket into a migration script.
