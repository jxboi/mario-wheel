# Singapore Food Wheel

A mobile-first Wheel of Fortune-style food picker for Singapore meals, cafe hops,
dessert runs, supper plans, and group decisions.

## Run locally

```sh
npm run dev
```

Then open `http://127.0.0.1:5173`.

## What is included

- Animated canvas wheel with suspenseful slowdown, tick sounds, haptic vibration,
  and result confetti.
- Singapore-only seed data with areas, cuisines, price levels, sample hours,
  coordinates, best dishes, vibe notes, and tags.
- Manual area mode and browser geolocation mode with denial fallback.
- Filters for nearby, open now, cheap eats, food type, meal mood, aircon, spicy,
  healthy, hidden gems, and chaos mode.
- Result actions for Maps, spin again, save, share, shortlist, and remove.
- Shortlist mode with a final-only wheel.
- Group mode simulation with invite copy, friend-added places, vetoes, category
  votes, and a shared wheel.

## Integration points

The sample data lives in `src/app.js` as `FOOD_SPOTS`. The UI already expects
fields that map cleanly to a Places-backed model:

- `lat` and `lng` can come from browser location and Google Maps Places API.
- `hours` and `openLabel` can be replaced with Places opening-hours data.
- `price`, `cuisine`, `tags`, `dish`, `vibe`, and `why` can be enriched from
  editorial rules, reviews, saved favourites, or user preferences.
- `state.shortlistedIds`, `state.savedIds`, and `state.groupPlaces` can move
  from local storage into a backend keyed by shareable group room links.
