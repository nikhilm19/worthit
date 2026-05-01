C# Worth It? Chrome Extension

The ultimate verdict on what's actually worth watching.

## How to Install (Local Development)

1. Open Chrome and navigate to `chrome://extensions/`.
2. Enable **Developer mode** (toggle in the top right corner).
3. Click **Load unpacked**.
4. Select the `chrome-extension` folder from this project.

## How to Use

1. Ensure your Worth It? (Next.js) server is running (`npm run dev`).
2. Click the Worth It? icon in your Chrome toolbar while browsing Netflix, Prime Video, or anywhere else.
3. Enter the name of the movie or show you're considering.
4. Let the app consult the Reddit scrolls and give you the verdict.

## Configuration

By default, the extension points to `http://localhost:3000`. If you have deployed your backend, update the `API_BASE` constant in `popup/popup.js`.
