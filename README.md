# Blue Hours

A cozy ocean new-tab Chrome extension with two independently swimming photorealistic orcas, Google search, a clock, a to-do list, draggable sticky notes, and an optional Spotify embed.

![Blue Hours demonstration](demo.png)

## Purpose

Blue Hours is my version of a Momentum-style browser extension. It replaces Chrome's new-tab page with a calmer place to search, plan small tasks, keep notes, play optional music or ocean sounds, and run a focus timer that grows a local coral collection.

## Data collection

The extension does not collect analytics or personal data. The clock and date come from the device. Google receives a query only when the user submits the search form. Spotify and TikTok are contacted only when the user chooses their optional players.

## Data persistence

Tasks, notes, focus sessions and coral rewards, motion and sound preferences, and the saved Spotify link use browser `localStorage`. This keeps the project simple and private, but the data belongs to one browser profile and can be erased with site data.

## User interaction

Users can search Google, add and complete tasks, move sticky notes, pause the ocean animation, choose a focus duration and coral colour, play generated waves, and optionally load media from Spotify or TikTok. Keyboard labels and reduced-motion support are included.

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

## Learning and challenge

The hardest part for me was getting started and setting up the extension structure so Chrome could load it correctly. I also needed time to understand what an API or external embed does and what data leaves the extension. The design work was the most enjoyable part: I tried several layouts, colours, interactions, and ocean details before choosing this version. Building the focus timer also taught me that browser tabs can pause or restart, so a timer has to use real elapsed time instead of only counting intervals.

## Limitations and assistance

The project has no account or cloud sync. Local data can disappear when the extension is removed or browser storage is cleared. Google search, Spotify, and TikTok need internet access, and the media services control their own playback and availability. The reef shows the latest 60 corals even though totals include every completed session. There are no background notifications or website blocking.

I used AI coding assistance to help plan the interface, explain Chrome extension concepts, review the code, suggest tests, and identify publication issues. I reviewed the changes and can explain the storage, timer, and UI logic. External documentation and official embeds were used for Chrome, Spotify, and TikTok behavior; no copied third-party application code is included.

See [AUDIT.md](AUDIT.md) for the publication review and follow-up check.
