# Channel Viewer Protocol

The upstream Channel Viewer Protocol is a third-party convention for exporting a tree from Ice. Rble managed mode has no public CVP endpoint. Native clients read the [REST directory](doc:api).

## Read a historical snapshot

CVP uses UTF-8 JSON or XML. A server has an ID, a name and a root channel. Each channel describes its parent, position, name, description, links, users and children. Extensions use the `x_` prefix. Ignore unknown fields and treat empty values as unset.

## Protect member privacy

The historical format allows address extensions. Strip addresses, certificate data, sessions and other private fields from public views. Recompute visibility for the requesting user and isolate caches accordingly. Do not attach legacy JSONP or public [Ice](doc:ice) interfaces to the account service.
