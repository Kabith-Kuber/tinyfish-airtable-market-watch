# Architecture

Market Watch demonstrates one focused workflow: public product release monitoring for Linear and Asana. The static front end lives in `site/`; the home page embeds the interactive workspace from `site/home/`.

## Request flow

1. The workspace sends only selected source names to `POST /api/run`.
2. The local `server.mjs` or the Vercel function in `api/run.mjs` calls the shared integration in `run.mjs`.
3. `run.mjs` reads Airtable first, asks TinyFish to research each live changelog, validates returned fields and source hostname, then creates or updates matching records.
4. Each changed Airtable record is fetched again. The app marks it verified only after `Name` and `Notes` match the saved values.
5. Actual execution events stream to the hosted browser as newline-delimited JSON. The local runner polls `/api/state` and persists evidence under `evidence/`.

Credentials are kept in local `.env` files or Vercel server-side environment variables. The static client never receives tokens. The hosted endpoints are in the root `api/` directory; deployed static output is `site/`.

## Data model

The `Name` field stores `Company: Release title`. `Notes` stores the product-update label, company, release date, summary, original source, and check timestamp. Matching by normalized company/title updates an existing record instead of duplicating it when letter casing changes. The Airtable table retains its legacy name `Pricing Intelligence` from an earlier prototype; the data now represents product launches.

## Limits

The TinyFish endpoint is synchronous; the app reports actual completed server milestones but does not expose an agent browser stream. Vercel allows up to 300 seconds for this handler in the current configuration. Multiple selected sources run sequentially, so a slow provider request can exceed the function limit. Airtable writes are not transactional; a retry updates a partially written record when its normalized title matches.
