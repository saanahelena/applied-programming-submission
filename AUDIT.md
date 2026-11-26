# Publication audit: Episode

Audit date: 26 November 2026

## First audit

Checked tracked files, Git status, Git history, common credential patterns, exclusions, external requests, setup instructions, and required documentation.

Confirmed issues:

- The README did not cover persistence, learning, limitations, assistance, or a demonstration image.
- The project had no `AUDIT.md`.
- Opening two shows quickly could allow the first show's slower episode request to overwrite the second show's episode state.
- A host-specific `.openai/hosting.json` file was tracked even though it was not needed to run or assess the project.

Possible concerns reviewed:

- API content is inserted through escaping and HTML summaries are converted to text before rendering.
- External links use `noopener`; TVmaze requests require no key.
- No credential-like strings were found in current files or reachable Git history.

## Fixes made

- Expanded the README and added the browser demonstration.
- Added this audit file and clarified the `.gitignore`.
- Assigned episode data only after confirming that the response still belongs to the currently opened show.
- Removed host-specific deployment metadata from the submission copy.

## Second audit

- Secret-pattern scan of tracked files and reachable Git history: no matches found.
- JavaScript syntax check: passed.
- Live browser check against TVmaze: show cards loaded, Black Mirror opened with 34 episodes, and searching `S03E04` returned “San Junipero.”
- Required documentation and setup instructions are present.

## Remaining limitations

- There is no automated unit-test suite; the final check used syntax validation and a live browser flow.
- Availability and content depend on TVmaze and the user's internet connection.
- The separate hosted copy is not automatically updated by GitHub.

No secrets, private data, dependency folders, or local configuration files are included.
