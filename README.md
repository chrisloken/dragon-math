# Star Math

A cockpit-view multiplication game. You fly toward a checkpoint while asteroids close in on the windshield. Rocks with times-table facts are destroyed by typing the answer — the ship auto-aims and fires. Rocks without facts drift past and cannot hurt you.

## Play

```bash
npm install
npm run dev
```

Type a product and press Enter. One answer can blast every on-screen rock that equals that number. Unanswered fact rocks that hit the glass drain a shield. Empty shields fail the sector; clearing the quota reaches a checkpoint.

## Scripts

- `npm run dev` — local Vite server
- `npm run build` — typecheck and production build
- `npm run lint` — oxlint
- `npm run preview` — preview the production build
