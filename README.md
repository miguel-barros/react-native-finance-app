# finance app (react native)

Everybody builds a finance app at some point, and there's a reason for that: you get a screen, some state, and a list, without having to invent a weird domain first. That's what this is: two screens, made-up transactions, and the structure I usually reach for in a React Native project with TypeScript.

Local state (what the user adds or removes) lives in Redux Toolkit, in a single slice. Data fetching goes through React Query instead, with a mock fetcher standing in for the API call. That split is really the point of the project: Redux for UI state, React Query for state that comes from a server. Mixing the two in the same place has bitten me before, so these days I separate them from the start.

Navigation between Home and Transactions is deliberately simplified. It's just a piece of state in `App.tsx`, no navigation library. In a real app I'd use React Navigation, but here the focus was state, not navigation, and I'd rather say that out loud than pretend this is a finished app.

## Running it

```bash
npm install
npm test
npm run typecheck
```

The test covers the slice reducer, which is where the add/remove and balance logic lives. To actually see the screens you'll need a React Native setup (Expo or the CLI). The screen code only uses core components, so it should drop into a fresh project without much fuss.

## Next steps

- Persist transactions (AsyncStorage or SQLite). Right now you close the app, it's gone
- A real new-transaction form, with validation
- A spending-by-category chart on Home

Some notes on the choices behind this are in [docs/decisions.md](docs/decisions.md).
