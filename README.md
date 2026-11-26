# Applied Programming and AI Fundamentals

This repository contains my three individual course projects. Each folder has its own setup guide, demonstration image, learning reflection, limitations, assistance disclosure, and publication audit.

## Projects

1. [Blue Hours - Momentum Dash replica](blue-hours/README.md)  
   A Chrome new-tab extension with search, tasks, sticky notes, optional media, and a focus timer that grows a local coral collection.

2. [Books to Scrape and Book Finder](books-to-scrape/README.md)  
   A Python scraper that stores catalogue data in Supabase and a React interface for searching, filtering, paging, and saving books locally.

3. [Episode - TVmaze API](episode/README.md)  
   A browser application that searches TVmaze, loads episode data, and filters episodes by season, title, code, and special status.

## Repository structure

```text
blue-hours/       Chrome extension
books-to-scrape/  Python scraper, database schema, and React interface
episode/          Static TVmaze API application
```

The projects deliberately use different kinds of data handling: local browser storage, a persisted Supabase database, and a live public API. Each project README explains how to install and run it. Each `AUDIT.md` records the initial publication findings, fixes, second check, and remaining limitations.

## Submission checks

- No secrets or private `.env` files are included.
- Each project has a screenshot and complete documentation.
- All three project histories are preserved in this repository's commit graph.
- Blue Hours: 9 automated tests passed.
- Books to Scrape: lint, production build, bookshelf checks, and cover-permission checks passed.
- Episode: JavaScript syntax and a live TVmaze browser flow passed.

The separate audit evidence PDF submitted with this repository summarizes the same checks in a convenient review format.
