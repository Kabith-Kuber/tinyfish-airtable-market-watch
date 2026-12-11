# Why Airtable

**User problem.** Airtable teams maintain competitive pricing, vendor, and market trackers, but public website facts change faster than manually updated tables. The recurring work is reading the current page, extracting comparable values, and writing trustworthy, source-linked records.

**Integration thesis.** TinyFish supplies live-web navigation and structured extraction. Airtable provides the shared, editable working surface. This demo shows a pricing intelligence workflow: four plans are extracted from Notion's current pricing page, validated, upserted, and read back. A source URL and timestamp are preserved in each record's notes.

**Value to Airtable.** A useful example for teams already working in a base, with fewer manual copy steps and a reviewable source. **Value to TinyFish.** A concrete destination that turns agent output into working records and exposes the importance of live-web access. **Launch angle.** “From live pages to working records.”

This is an independent proposal, not an official partnership. A production partnership would need a richer Airtable schema, OAuth or scoped token provisioning, permission review, scheduled runs, and record-level change history. The current prototype proves the core handoff without claiming those features.
