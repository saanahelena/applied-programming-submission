# Blue Hours

A cozy ocean new-tab Chrome extension with two independently swimming photorealistic orcas, Google search, a clock, a to-do list, draggable sticky notes, and an optional Spotify embed.

## Install

1. On this GitHub page, choose **Code → Download ZIP** and unzip the downloaded file (or clone the repository).
2. In Chrome, open `chrome://extensions`.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the extracted project folder containing `manifest.json`.
5. Open a new tab and accept the new-tab change if Chrome asks.

No build step or package installation is required.

After code changes, use the extension card's reload button and open a new tab.

## Using your ocean

- Add tasks, mark them done, or remove them individually. Clear done removes completed tasks.
- Add up to eight sticky notes. Drag the note header to move it, or focus the header and use arrow keys. Text saves as you type.
- Pause ocean stops animation. The system's reduced-motion preference is also respected.
- Paste a full Spotify playlist, album, song, episode, show, or artist link. Playback uses Spotify's official embedded player. This does not connect or import your Spotify account. Full playback, previews, and sign-in behavior depend on Spotify and browser settings. Open Spotify is available as a fallback. Playback stops when the tab closes.

## Privacy and storage

Tasks, notes, motion preference, and your saved Spotify link are stored locally in this browser profile using localStorage. They are not uploaded to GitHub or synced between devices. Removing the extension or clearing its storage can erase them. The ocean artwork, styles, and scripts are bundled locally and work offline. Spotify contacts Spotify only once a valid link is saved. No analytics, API keys, account tokens, or extra Chrome permissions are used.

## Validation

JavaScript syntax checked. A lightweight DOM test harness verified task creation/completion/removal, note persistence and keyboard movement, Spotify URL restrictions and removal, and the animation preference. Chrome installation, the new-tab page, layout, Google search, and TikTok player playback were checked in Chrome. Real Spotify playback still depends on the selected content and Spotify sign-in requirements.

Google searches open in the current tab and are sent to Google only when submitted.

## Focus reef and ocean sounds

Choose Rose, Gold, or Mint coral and a 15-, 25-, or 50-minute session. Plant & focus starts growth. Pause freezes the timer; Resume continues. Ending early requires confirmation and gives no coral. Completed sessions add one permanent local collectible and focus minutes to Your reef; click a collectible to see its session details. The collection displays the latest 60 corals while totals include all completed sessions.

The timer is based on elapsed wall-clock time, persists locally, and coordinates across open tabs to prevent duplicate rewards. It continues when you switch tabs or close Chrome; completion is recorded when an ocean tab next runs. There are no background notifications, website blocking, or automatic assessment of whether you were focusing. This is a gentle self-directed timer.

Gentle waves uses locally synthesized filtered noise with slow wave swells. Press Play to start and use the volume slider. No autoplay or remote sound downloads. Audio lasts only while its tab remains open; starting waves in more than one tab can layer playback. This is an original generated surf sound, not a TikTok recording. The exact sound reference is WaterCore’s TikTok original sound (video 7267630222495730950). Your ocean sound loads that post via TikTok’s official looping iframe player on request. Press play in the player; its own controls handle volume. Close player stops playback and unloads TikTok. Requires internet and TikTok availability; Open original on TikTok is a fallback. No TikTok recording is copied into the extension.

Validation: `node --test tests/*.cjs` covers timing after background/restart, pause/resume, cancellation, exactly-once rewards, UI state, and audio controls with a simulated audio context. Reef layout checked visually in Chrome. Real audio playback has not yet been listened to.
