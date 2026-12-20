# Nusantarenz Kitchen & Coffee

**Live demo:** [nusantarenz-aiconnect.vercel.app](https://nusantarenz-aiconnect.vercel.app/)

A Next.js reference app for a fictional Indonesian restaurant group with branches in Kemang, BSD Breeze, and Menteng. Menu, location, availability, and reservation data are simulated; reservations are held in memory and do not reach a real restaurant.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app includes the home page, menu and allergen filters, location details, a local `/api/mcp` endpoint, and the Nusantarenz hero image at `public/images/nusantarenz-hero.jpg`.

The visual palette uses archival paper (`#EAE4D7` / `#F4F0E6`), charred ink (`#11100E`), vermilion lacquer (`#C23B22`), and hairline rules (`#CFC7B8`), with Instrument Serif display type, Hanken Grotesk for interface text, and Framer Motion for masked reveals and interactive dish/house transitions.

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run test:tools
npm run build
```

## TensorPass and MCP

The app uses `@tensorpass/aiconnect` and `@tensorpass/aiconnect-react` v0.1.23 for homepage search, the menu helper, and the concierge panel. The stateless Streamable HTTP endpoint at `/api/mcp` exposes five tools:

- `list_locations` and `get_location` for branch information
- `get_menu` with `branchId`, `category`, `dietary`, `excludeAllergens`, `maxPriceIdr`, and `search` filters
- `check_availability` for simulated seating slots
- `reserve_table` for an in-memory simulated reservation, with `readOnlyHint: false` and an explicit approval prompt

The first four tools are marked `readOnlyHint: true`. The reservation store is process-local and resets when the server restarts.

Claude Sonnet Low was verified end-to-end for the full discovery-to-reservation flow. Gemini tool-calling follow-up behavior is tracked in [tensorpass/aiconnect#409](https://github.com/tensorpass/aiconnect/issues/409).

For a direct endpoint check, start the app and run:

```bash
curl -sS -X POST http://localhost:3000/api/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'

curl -sS -X POST http://localhost:3000/api/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"get_menu","arguments":{"excludeAllergens":["peanuts"],"dietary":"vegan","maxPriceIdr":120000,"branchId":"kemang"}}}'
```
