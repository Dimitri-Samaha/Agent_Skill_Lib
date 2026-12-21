Use this module for testing, performance, and publishing on the App Store and Google Play.

## Before release
- Test on real devices, both platforms, slow network, airplane mode, rotation, small screens.
- Crash reporting and analytics set up (respecting privacy and consent).
- App size: compress images, remove unused libraries.

## Publishing checklist
1. Developer accounts (Apple Developer Program, Google Play Console).
2. App identity: name, bundle id / application id, icons, screenshots for required sizes, description, keywords, category, age rating.
3. Privacy: a privacy policy URL, the store's data-collection forms (App Privacy, Data safety), permission explanations.
4. Signing: certificates and provisioning (Apple), upload key and Play App Signing (Google).
5. Test tracks: TestFlight, internal/closed testing on Play.
6. Submit, answer review questions, fix rejections (the reason is in the review message).

## Updates
Version and build numbers increase every release; release notes in plain language; staged rollout on Play; keep old API versions working for users who don't update.

Rules and screens of the consoles change often: point the user to Apple's and Google's current documentation for exact steps.
