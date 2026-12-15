# VANTAGE

A focused Valorant match review and coaching workspace.

## Project status

The first responsive frontend shell is in place. It currently includes:
- Overview dashboard and navigation
- Match recording selection UI (local file selection only)
- Sign-in and account creation interface (not connected to Supabase yet)
- Coach room, progress and settings placeholders
- Responsive dark, red-accented visual system

Authentication, secure video storage, Gemini analysis, chat persistence and admin authorization are not implemented yet. Do not treat the current interface as a production-ready service.

## Run locally

Open `index.html` in a browser, or use the VS Code Live Server extension.

## Repository structure

- `index.html` — application shell
- `css/styles.css` — layout and visual styles
- `js/app.js` — frontend interactions

## Security notes

Never commit API keys, service-role keys, passwords, or private environment files. Gemini requests and privileged operations will be implemented server-side using Supabase Edge Functions. Admin permissions must be enforced by database policies and server-side authorization, not by hiding UI elements.

## Disclaimer

VANTAGE is an unofficial community project and is not affiliated with or endorsed by Riot Games.
