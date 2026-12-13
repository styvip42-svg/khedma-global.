# Project memory

## Product intent & audience

- KHEDMA: Expo / React Native marketplace connecting clients with workers.
- Bilingual (English/Arabic) app.
- Core flows: Explore tab (search + categories), Post tab (publish job requests with photos), Wallet tab (point packages + manual payment methods), Profile tab, request detail screen with point-based contact unlocking, informational admin screen.
- All data persisted locally on device (no backend); nothing lost between sessions.

## Brand personality & voice

- Bilingual experience implies RTL support and Arabic-friendly typography/layout considerations.
- Marketplace tone: practical, service-oriented.

## Visual design & UX direction

- Bottom tab navigation: Explore, Post, Wallet, Profile.
- Uses an icon set library plus Expo vector fonts.
- Point-based economy drives key interactions (unlocking contact info).
- Preserved as-is per project constraints — no redesign done.

## Decisions, constraints & rationale

- Imported from GitHub; preservation mandate: no deletions, no new project, no publishing, no paid services.
- Startup-blocking fix (only intervention): installed two missing support packages (icon set dependency + navigation dependency) in Expo-matched versions; this also resolved a version conflict where an older font package had been pulled in by the icon package.
- No source files or features were modified — package-level fixes only.
- Verified with TypeScript/type check (clean) and a full production web build (success, all screens compile).

## Open questions & assumptions

- Assumes local storage is acceptable long-term; no backend/sync requirement confirmed yet.
- Manual payment methods in Wallet appear unverified — assume offline/trust-based flow.
- Admin screen is informational only; no auth gate observed — unclear if one is intended.
- Arabic RTL rendering not yet verified in preview.