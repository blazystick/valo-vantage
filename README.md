# VANTAGE

**A Valorant gameplay analysis and coaching platform.**

VANTAGE helps players review their gameplay, understand recurring mistakes, and improve their decision-making with AI-assisted feedback.

## Features

- **Video analysis:** Upload match recordings in MP4, MOV, or WEBM format and receive gameplay feedback.
- **AI coach:** Chat with a coaching assistant about gameplay, decisions, and improvement.
- **Timestamped feedback:** Review important moments from an analysis and jump to the related point in the video.
- **Account system:** Username-based registration and login powered by Supabase Auth.
- **Account settings:** Manage account details from the user interface.
- **Admin panel:** Manage accounts, review account activity, and apply or remove account restrictions.
- **Abuse controls:** Optional IP-based restrictions using keyed IP hashes rather than storing raw IP addresses.
- **Localization:** Turkish and English interface options.

## Tech stack

- HTML, CSS, and JavaScript
- Supabase Auth, Database, Storage, and Edge Functions
- Deno and TypeScript for server-side functions
- Google Gemini API for AI-powered analysis and coaching

## Project structure

```text
.
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── supabase/
    ├── config.toml
    ├── schema.sql
    ├── ip-ban.sql
    └── functions/
        ├── admin-users/
        ├── ai-coach/
        ├── auth-gateway/
        ├── coach-chat/
        └── video-analysis/
```

## Getting started

### Requirements

- A Supabase project
- A Google Gemini API key
- Node.js and the Supabase CLI for deploying Edge Functions
- A static web host or a local development server

### 1. Configure Supabase

```bash
npx supabase login
npx supabase link --project-ref YOUR_SUPABASE_PROJECT_REF
```

Run these files in the Supabase Dashboard under **SQL Editor**:

1. `supabase/schema.sql` creates the application tables, policies, storage bucket, and triggers.
2. `supabase/ip-ban.sql` creates the IP history and IP-ban tables.

### 2. Configure server secrets

Set the Gemini API key:

```bash
npx supabase secrets set GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

The authentication gateway also requires a strong random `IP_HASH_SECRET`:

```bash
npx supabase secrets set IP_HASH_SECRET=YOUR_RANDOM_SECRET
```

Never commit API keys, service-role keys, or generated secrets to this repository. Supabase provides the project URL and API keys to Edge Functions through its runtime environment. Optional settings include `GEMINI_MODEL`, `GEMINI_FALLBACK_MODELS`, and `VANTAGE_ALLOWED_ORIGINS`.

### 3. Deploy Edge Functions

```bash
npx supabase functions deploy admin-users --no-verify-jwt
npx supabase functions deploy ai-coach --no-verify-jwt
npx supabase functions deploy auth-gateway --no-verify-jwt
npx supabase functions deploy coach-chat --no-verify-jwt
npx supabase functions deploy video-analysis --no-verify-jwt
```

The functions perform their own authentication and authorization checks where required. Keep the Supabase service-role key server-side only.

### 4. Run the frontend

Open `index.html` in a browser, or use a local static server such as VS Code Live Server. For production, publish the frontend through a static hosting provider and configure the Supabase project and allowed origins for the deployed site.

## Security

- Never expose the Supabase service-role key or Gemini API key in frontend code.
- Keep Row Level Security enabled and review database policies before deployment.
- The IP-ban feature stores keyed hashes, not plaintext IP addresses.
- IP-based restrictions depend on the address observed by the server; they are not device identification.
- Rotating `IP_HASH_SECRET` makes existing IP hashes incompatible with newly generated hashes.

## Disclaimer

VANTAGE is an independent community project and is not affiliated with, endorsed by, or sponsored by Riot Games. VALORANT and related marks are trademarks of Riot Games, Inc.
