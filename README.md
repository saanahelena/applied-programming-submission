# Episode — TV explorer

Search TV shows and explore their episodes using the TVmaze API.

![Episode demonstration](demo.png)

## Purpose

Episode is a small TV explorer. It lets a user search for a show, browse every season, include or exclude specials, and find an episode by title or an `S01E01`-style code.

## Features

- Search shows by name
- Browse seasons and include or exclude specials
- Find episode titles or codes such as S01E01
- Reveal episode summaries on demand
- Responsive layout

## Run locally

No build step, API key, or package installation is needed. With Python 3 installed:

```sh
python3 -m http.server 8765 --directory dist
```

Open http://localhost:8765.

## Data collection

The application requests show search results, show details, images, and episode lists from the public [TVmaze API](https://www.tvmaze.com/api). It requests data only when the page loads, the user searches, or the user opens a show. TVmaze needs no API key for these endpoints.

## Data persistence

Not applicable. The app keeps responses in an in-memory cache while the page is open to avoid repeating requests. It does not write data to a database or browser storage. Reloading the page clears the cache.

## User interaction

Search for a show or choose a suggested title, then open a result. Filter by season, decide whether to include specials, and type an episode name or code. Opening an episode reveals its summary and a link to TVmaze.

## Project files

- `dist/index.html` — page structure
- `dist/style.css` — styles
- `dist/app.js` — TVmaze requests, search, and filters
- `.openai/hosting.json` — existing Sites hosting configuration

## Attribution

Data and images are provided by [TVmaze](https://www.tvmaze.com/) under [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/). The app fetches data directly from the [TVmaze API](https://www.tvmaze.com/api). Fonts load from Google Fonts.

## Hosting

The live site is hosted separately on Sites. This repository contains its source; GitHub pushes do not automatically deploy the site.

## Learning and challenge

The hardest part for me was getting started and understanding how to connect a page to an API. TVmaze helped me learn that an API is a structured way for one application to request data from another. Once the data flow made sense, the design part was fun: I tried different layouts and ways to make a large episode list easier to search. I also learned to handle loading, empty results, network errors, and quick changes between shows.

## Limitations and assistance

The app needs internet access and depends on TVmaze's availability and data quality. It has no offline mode, accounts, watch history, or saved favorites. Results use TVmaze's ordering and metadata. The interface is plain HTML, CSS, and JavaScript with no build step.

I used AI coding assistance for interface ideas, explanations of API requests, code review, accessibility suggestions, testing, and the publication audit. I reviewed the result and can explain the fetch, filtering, caching, and rendering logic. TVmaze supplies the data and images under its stated attribution terms.

See [AUDIT.md](AUDIT.md) for the publication review and follow-up check.
