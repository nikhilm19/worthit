# Worth It?

**Is it worth watching?** Stop the endless scroll and let the Prophet decide.

**Worth It?** is a real-time cinematic "Decision Engine" that analyzes Reddit sentiment using Gemini 1.5 Flash to provide an instant **WATCH** or **SKIP** verdict on movies and shows.

## Features
- **Real-time Synthesis:** Scrapes Reddit comments and uses AI to distill the hivemind into a single verdict.
- **Cinematic Experience:** High-end, atmospheric UI designed for the modern cinephile.
- **Chrome Extension:** Get the buttery truth directly in your browser while scrolling through streaming catalogs.

## How it Works
1. Enter a movie or TV show title.
2. The engine fetches top Reddit comments in real-time.
3. Gemini 1.5 Flash analyzes the sentiment, vibe, and potential dealbreakers.
4. You get a definitive "WATCH" or "SKIP" verdict with a confidence score.

---

## Chrome Extension Setup
1. Go to `chrome://extensions/`.
2. Enable **Developer mode**.
3. Click **Load unpacked** and select the `chrome-extension` folder.
4. Ensure your local server is running (`npm run dev`).

---

## Tech Stack
- **Framework:** Next.js 15+ (App Router)
- **AI:** Google Gemini 1.5 Flash
- **Database/Cache:** Redis (Upstash)
- **Styling:** Tailwind CSS + Framer Motion
- **Scraping:** Custom Reddit Scraper
