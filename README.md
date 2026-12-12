# Khedma

Khedma is an Expo / React Native marketplace starter for finding local tradespeople and online skills. It uses Expo Router, TypeScript, Arabic/English copy, RTL-aware layouts, and AsyncStorage for a local prototype.

## Run locally

```sh
npm install
npm start
```

Use the Expo Go app or an iOS/Android simulator. `npm run typecheck` runs the TypeScript check.

## App structure

- `app/` contains the Explore, Post Request, Request Details, Wallet, Profile, and Admin configuration routes.
- `src/config/index.ts` defines categories, point packages, country-aware payment methods, and app constants.
- `src/config/requestFields.ts` defines the request form fields rendered by the Post Request screen.
- `src/i18n/translations.ts` contains English and Arabic interface strings.
- `src/state/AppContext.tsx` provides language, wallet, request, unlock, and top-up state, persisted locally for this prototype.

Add skills and payment methods to the exported configuration arrays, and add request fields to `POST_REQUEST_FIELDS` with a matching key on the request model and form submission when the field should be stored.

## Production integration notes

This repository is a mobile UI and local-flow starter, not a payment or identity backend. Request contacts, point balances, unlocks, and manual top-up receipts are stored on-device in this prototype. Before production, move these records to an authenticated API and enforce unlock deductions and contact authorization on the server. Manual payments require administrator review; PayPal and RedotPay are displayed as configurable options but checkout is not connected. Do not treat a client-side balance or unlock as secure authorization.

The Algeria manual payment flow displays the configured CCP / Edahabia reference account `00799999004020146291`. Confirm account ownership and payment instructions before publishing the app.
