Use this module to build screens, navigation, data handling and device features.

## Screens and navigation
- Plan the screens and the flow first (list or quick sketch); use the framework's standard navigation (NavigationStack, Navigation Compose, go_router, React Navigation).
- Handle every state: loading, empty, error, offline, success.
- Support dark mode, dynamic text size and safe areas.

## Data
- Separate UI from data: a repository or service layer for API calls and storage.
- Offline: cache what the user needs (SQLite/Room/Core Data, Hive, AsyncStorage/MMKV), sync when back online, handle conflicts simply.
- Network calls with timeouts and clear error messages; never block the UI thread.

## Device features
- Notifications: ask permission at a meaningful moment; local vs push (APNs, FCM).
- Camera, location, contacts: request at the moment of use, explain why, handle refusal gracefully.
- Background work: follow platform limits (iOS background modes, Android WorkManager).

## Quality
Test on a small and a large device and on the oldest supported OS. Watch memory, battery and startup time.
