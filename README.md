# Japan Trip Companion

Mobile-first static site for a family trip from Honolulu to Tokyo and Yokosuka, **Dec 28, 2026 – Jan 5, 2027**. Built to use on phones in Japan, including offline on the Metro after Add to Home Screen.

No build step. Serve the repository root.

## What is public

- Day-by-day schedule with JST times, venues, addresses, Google Maps and Apple Maps directions, station exits, transit, payment notes, and cancellation reminders
- Daily cash / payment strip, Tokyo & Yokosuka weather and layering tips, and a Tokyo Disneyland mini playbook
- Day-by-day route map with numbered stops, connecting legs, OpenStreetMap tiles, whiskey-shop pins, and an offline SVG/list fallback
- Branch plans: Explore Nearby ideas for Harajuku, Shibuya, Asakusa, and Tokyo whiskey shops, plus Plan B backups if a walk-in is closed
- Kids' Japan scavenger hunt with separate Colette and Beckett boards, a kids' spending tracker with $100 budgets, plus a shopping / tax-free / whiskey wishlist, all saved on the phone
- Live Tokyo (JST) and Honolulu (HST) clocks
- JPY ↔ USD converter and kids' spending tracker share one live USD→JPY rate, with offline cache and a manual override
- Hotel taxi address cards
- Transit cheatsheet, 7-Bank ATM / Suica reminder, packing/rules checklist, emergency numbers, and hotel public phones

## What stays locked

Family names, personal emails and phones, confirmation numbers, eTickets, seats, card last-4 references, and personal booking URLs are encrypted in `app.js` with PBKDF2 + AES-GCM. Unlock in the header, then Lock again with one tap. Unlocked state persists on that phone until Lock.

## GitHub Pages

1. Merge to `main`.
2. In the repo: **Settings → Pages → Deploy from a branch → `main` / `/` (root)**.
3. Open the published URL. Relative paths work at the project Pages URL.

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080`.

## Offline / iPhone

Open the site in Safari, tap Share, then **Add to Home Screen**. The service worker caches the itinerary for Metro use. The Map tab falls back to a numbered SVG/list route when tiles cannot load.
