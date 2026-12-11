# Architecture

```text
Browser → localhost control room → run.mjs → TinyFish live-web API
                                      ↓ validated plans
                                    Airtable REST API → read-back → evidence JSON
```

`server.mjs` serves the local UI and starts one child process per run. The child keeps credentials server-side, validates the TinyFish result, upserts each plan by `Name`, and verifies exact `Name` and `Notes` values by reading the saved record. A nonzero exit gives the UI an error state. The local server is bound to `127.0.0.1` and is not deployed. Vercel receives only `site/` and saved evidence, so the public site is an evidence replay, not a claimed live API session. Airtable's public shared view lets reviewers independently inspect the destination.

The current input template is the Notion pricing page. Extending to arbitrary URLs would require per-source validation rules and a schema that can represent different fact types.
