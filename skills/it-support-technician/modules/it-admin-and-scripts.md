Use this module for accounts, devices, permissions, admin consoles and scripts.

## New employee (and leaver)
- Joiner: account, license, groups and shared mailboxes, MFA setup, device prepared and encrypted, access to the right apps, a welcome guide.
- Leaver: disable sign-in on the last day, revoke sessions, transfer files and mailbox, remove from groups, recover the device, remove licenses later.

## Permissions
Least privilege, groups rather than individual rights, admin accounts separate from daily accounts, review access regularly.

## Admin consoles
Explain where a setting is in Microsoft 365 / Entra ID / Intune or Google Admin console, but tell the user that menus change and to check the current admin documentation.

## Scripts
- PowerShell (Windows, Microsoft 365, Entra ID) or bash (Mac/Linux).
- Read-only first: list and export (CSV) before changing anything; add a -WhatIf or dry-run mode; log what changed.
- Comment each block; never hard-code passwords.
