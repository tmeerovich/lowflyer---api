# LowFlyer API

A complete beginner-friendly Node + TypeScript flight-search demo project.

## What is included

- Express API
- Health endpoint
- Airport places search
- Flight search with validation
- Mock flight provider
- Skyscanner-ready provider skeleton
- External API connectivity test
- Static frontend demo page
- Airport autocomplete
- Flight result cards
- Render deployment file

## Quick start

1. Copy `.env.example` to `.env`
2. Run `npm install`
3. Run `npm run dev`
4. Open `http://localhost:4000`

## API endpoints

- `GET /api/v1/health`
- `GET /api/v1/places?q=miami`
- `POST /api/v1/search`
- `GET /api/v1/external-test`

## Example flight search body

```json
{
  "origin": "MIA",
  "destination": "ATL",
  "departDate": "2026-05-28",
  "returnDate": "2026-06-03"
}
```

## Render deployment

The project includes a `render.yaml` file. You can deploy it on Render by importing the repo and keeping the default build and start commands.

## Notes

- `FLIGHT_PROVIDER=mock` is the easiest mode for local testing.
- `FLIGHT_PROVIDER=skyscanner` requires real Skyscanner credentials.
- The Skyscanner integration is a skeleton and may need field adjustments once you have a live partner account and real responses.
