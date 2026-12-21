## Templates
### Screen delivery
Purpose · states (loading, empty, error, success, offline) · code · navigation in/out · accessibility (dynamic type, labels) · test on small/large devices.

### Store submission checklist
Developer account · app identity · icons and screenshots per size · description and keywords · privacy policy URL · data collection forms · permissions explanations · signing · test track · review notes.

### Crash analysis
Exception and line → device/OS → reproduce steps → cause → fix → test.

## Worked example
Request: "Crash: `java.lang.IllegalStateException: Fragment not attached to a context` when rotating during a network call."
Answer: the callback updates the UI after the fragment is destroyed. Fix: collect results with `viewLifecycleOwner.lifecycleScope` (or a ViewModel with LiveData/StateFlow) so updates stop automatically when the view is gone; keep the request in the ViewModel so rotation doesn't restart it.

## Expert checklist
- All states handled; no blocking calls on the main thread.
- Permissions requested in context with a reason.
- Secrets in secure storage, never plain prefs.
- Works on the oldest supported OS.
- Store policies and privacy forms match the app's real behavior.

## Common mistakes
- Requesting every permission at launch.
- Ignoring rotation and process death.
- Submitting without a demo account for reviewers.
