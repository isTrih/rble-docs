# Accounts, invites and sessions

In managed mode each member signs in separately. The login name stays stable while nickname and biography can change. Voice links to a persistent user ID.

## Create the first administrator

[Initialization](doc:managed) writes a one-use `private/first-admin.invite`. Register with it on a trusted native client. Success revokes the bootstrap invitation and attempts to remove the file. Confirm its removal. An ordinary invitation creates a regular member even if used first.

Usernames contain 3 to 32 basic Chinese characters, ASCII letters, digits or underscores. Periods and hyphens are allowed after the first character. ASCII letters are case-insensitive. Registration, password changes and resets require at least 8 characters and at most 128 UTF-16 code units. Passwords cannot consist entirely of whitespace or contain control characters. Credentials use individually salted Argon2id.

## Invite teammates

Issue invitations in the [console](doc:console) with a purpose, expiry and use count. Revoke unused ones. The plain invitation appears only at creation. Uses are consumed when a registration transaction commits.

Alternatively set `RBLE_INVITE_CODE_FILE` to a private path inside the accounts container, such as `/private/member.invite`. Set mode 0600 and use the service UID. The standalone binary also supports `RBLE_INVITE_CODE`. Choose one source. Use a random sequence of 8 to 128 ASCII letters, digits, underscores or hyphens. `RBLE_INVITE_USES` accepts 1 to 1000 uses and `RBLE_INVITE_HOURS` accepts 1 to 8760 hours. Reloading an existing value does not renew or reactivate it.

## Lost device or password

An account has up to eight sessions. Signing in again on the same device revokes the previous session. Remembered sign-in stores a rotating resume credential in the system vault. Regular access lasts 24 hours with a 30-day resume window. For Owners or positive-priority roles these limits are one hour and seven days.

Revoke a lost device first. An administrator-initiated reset invalidates old sessions and clears the old password immediately. The single-use reset code lasts 15 minutes. Confirm the member's identity separately before delivery. Invalidate compromised codes immediately.

## Standalone voice mode

Standalone servers retain guests, certificate registration and SuperUser. A new database disables SuperUser password access. To enable it, stop during maintenance and use `-readsupw` with the same configuration and service identity, supplying protected standard input. Managed mode rejects SuperUser and subjects the Owner to [native ACLs](doc:acl).
