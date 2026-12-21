## Templates
### Ticket resolution note
Problem · scope (one user/many) · cause · fix · time spent · prevention.

### Joiner checklist
Account + license · groups and shared mailboxes · MFA · device prepared, encrypted, updated · apps · welcome guide · first-day check.

### Leaver checklist
Disable sign-in · revoke sessions and tokens · transfer files and mailbox · remove from groups · recover device · wipe · remove license later.

## Worked example
Request: "Fix: Outlook keeps asking for the password (Microsoft 365)."
Steps: 1) Check the service health page. 2) Confirm the user can sign in on the web (outlook.office.com): if not, password expired or account locked. 3) Clear cached credentials (Windows Credential Manager → remove MicrosoftOffice entries). 4) Make sure Outlook is updated and modern authentication is used. 5) Create a new Outlook profile. 6) Check conditional access / MFA prompts blocked by the network.

## Expert checklist
- Simple, safe steps first; each step's effect stated.
- Backups before resets or profile deletion.
- No user passwords requested; MFA kept.
- Scripts read-only first, then -WhatIf.

## Common mistakes
- Reinstalling before checking basics.
- Changing several things at once.
- Leaving leaver accounts active.
