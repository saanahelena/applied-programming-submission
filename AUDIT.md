# Publication audit: Books to Scrape and Book Finder

Audit date: 26 November 2026

## First audit

Checked tracked files, Git status, Git history, common credential patterns, environment-file rules, dependencies, database setup, source behavior, and required documentation.

Confirmed issues:

- A new evaluator could not create the required `books` table from the repository alone.
- The top-level README did not explicitly cover every required heading or include a demonstration image.
- The project had no `AUDIT.md`.
- Reading Room selected four hard-coded record IDs, so it could appear empty in a valid database whose IDs started elsewhere.
- A page could become invalid if the matching record count shrank while the user was on a later page.
- Ignore rules did not explicitly cover frontend dependency folders and common test output.

Possible concerns reviewed:

- The Python secret key stays in ignored `.env`; the React app rejects keys that do not start with `sb_publishable_`.
- `.env.example` files contain placeholders only.
- Prepared cover metadata does not display third-party images without recorded approval.
- No credential-like strings were found in current tracked files or reachable Git history.

## Fixes made

- Added `schema.sql` with a new-project table, nonnegative price check, RLS, SELECT-only anonymous access, and service-role access for the trusted scraper.
- Expanded the README and added the demonstration image and this audit record.
- Changed Reading Room to select the first four records by stable ID order instead of requiring specific IDs.
- Added page correction when a result set shrinks.
- Expanded `.gitignore` for dependency, log, test-cache, and coverage output.

## Second audit

- Secret-pattern scan of tracked files and reachable Git history: no matches found.
- `npm run lint`: passed.
- `npm run build`: passed (66 modules transformed).
- Bookshelf parsing checks: passed, including corrupt data, duplicates, invalid values, and the size limit.
- Cover-permission checks: passed without downloading images.
- Browser flow: checked with a local read-only PostgREST-style response because the audit sandbox could not resolve the live Supabase host. The Reading Room and eight sorted books rendered and the demo image was captured.
- Python dependencies import successfully. The existing live database was not modified during this audit.

## Remaining limitations

- Live Supabase connectivity, policies, and the full 1,000-row result were not independently verified from the audit sandbox.
- A full scrape was not repeated because it writes to the user's existing database; the scraper was reviewed without executing project code during the initial audit.
- Strict duplicate prevention across simultaneous writers would require a database uniqueness constraint chosen with care for existing records.
- Cover images remain intentionally disabled pending a permission decision.

No secrets, private data, local `.env` files, dependency folders, or generated build output are included in the tracked submission files.
