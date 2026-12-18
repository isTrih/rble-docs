# Topics, mentions and member DMs

Phase three extends [voice channel messages](doc:messages) with a dedicated Rust messaging module. Existing modules retain ownership of accounts, channel instances, permissions and cosmetics.

## Channels and topics

Maintain one active voice connection for every joinable room. Model text grouping, order and discussion views separately. Resolve view, send, post and upload permissions with [resource overrides](doc:roles). Attachments need confirmed, accessible [media references](doc:media).

A Forum starts with topics. A Thread branches from a message. Both use titles, tags, opening posts, replies, pins, locks, archives and a last-activity index. Locking stops regular replies. Archiving preserves visible history. Recheck access to any quoted or replied-to content.

## Mentions and unread counts

Authorize member, role and everyone mentions independently. Update recipients and unread cursors on commit. Retries cannot double notify. Version edits and remove excerpts on withdrawal. Notifications invalidate state. Recheck permissions on fetch and replay. Refresh badges, titles, frames and bubbles by member and revision.

## Direct conversations

Order the stable IDs of two active members on the same server and enforce one conversation per pair. Only those participants may access text, images, video, replies and read state. Disable subscriptions when membership ends. Friends, stranger discovery and cross-server social graphs are outside the scope.
