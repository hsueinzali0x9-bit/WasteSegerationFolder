## Run Locally

### Option 1: Using Docker (Easiest)

**Prerequisites:** [Docker Desktop](https://www.docker.com/products/docker-desktop/)

1. Set your `GEMINI_API_KEY` in the `.env` file.
2. Start the application:
   ```bash
   docker compose up
   ```
3. Open http://localhost:3000 in your browser.

### Option 2: Using Node.js

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env](.env) or [.env.local](.env.local).
3. Run the app:
   `npm run dev`

