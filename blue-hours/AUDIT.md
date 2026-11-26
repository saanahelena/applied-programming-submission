# Publication audit: Blue Hours

Audit date: 26 November 2026

## First audit

Checked the tracked files, Git status, Git history, common credential patterns, local configuration, generated files, dependencies, setup instructions, and required documentation.

Confirmed issues:

- The README did not explicitly cover every submission heading or include a demonstration image.
- The project had no `AUDIT.md`.
- Saved task or note data with an unexpected shape could reach the renderer and cause an error.
- The ignore rules were much broader than this small JavaScript project needed and did not clearly describe its actual local files.

Possible concerns reviewed:

- Spotify and TikTok are external services, but no account tokens or API secrets are stored. Their use is optional and documented.
- The image and audio assets were checked as tracked project assets. No credential-like strings were found in the current files or reachable Git history.

## Fixes made

- Reorganized and expanded the README around purpose, data collection, persistence, interaction, setup, learning, limitations, assistance, and a screenshot.
- Added this audit record and a focused `.gitignore`.
- Added validation for restored tasks and notes, including a maximum of eight notes.
- Re-ran the existing automated checks and visually opened the page in a browser.

## Second audit

- Secret-pattern scan of tracked files and reachable Git history: no matches found.
- `node --test tests/*.cjs`: 9 tests passed, 0 failed.
- Browser check: clock, task creation, focus controls, media controls, and layout loaded; the demo image was captured after adding a task.
- Required documentation and setup instructions are present.

## Remaining limitations

- Real Spotify and TikTok playback depends on their services, browser settings, and sign-in rules.
- Real generated wave audio was not listened to during this automated audit.
- Chrome installation still requires the user to load the folder as an unpacked extension.

No secret values, private data, dependency folders, or local configuration files are included.
