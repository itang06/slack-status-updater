# slack-status-updater

Automatically updates your Slack status based on what's on your screen.

Takes a screenshot every 10 seconds and sends it to a local Ollama vision model (llava), and sets your Slack status to a short description of what you're doing.

## Requirements

- Node.js
- Ollama running locally with llava pulled (`ollama pull llava`)
- A Slack user OAuth token (`xoxp-`) with the `users.profile:write` scope

## Setup

1. Clone the repo and install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file:
   ```
   SLACK_TOKEN=xoxp-your-token-here
   ```

3. Start Ollama:
   ```bash
   ollama run llava
   ```

4. Run:
   ```bash
   npm start
   ```
